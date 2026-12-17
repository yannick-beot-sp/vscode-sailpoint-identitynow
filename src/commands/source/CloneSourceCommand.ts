import * as vscode from 'vscode';
import { TenantService } from '../../services/TenantService.js';
import { SourceTreeItem } from '../../models/ISCTreeItem.js';
import { WizardContext } from '../../wizard/wizardContext.js';
import { ISCClient } from '../../services/ISCClient.js';
import { QuickPickTenantStep } from '../../wizard/quickPickTenantStep.js';
import { QuickPickSourceStep } from '../../wizard/quickPickSourceStep.js';
import { runWizard } from '../../wizard/wizard.js';
import { Validator } from '../../validator/validator.js';
import { InputPromptStep } from '../../wizard/inputPromptStep.js';
import { SourceCluster, PasswordPolicyHoldersDtoInner } from 'sailpoint-api-client/dist/sources/api.js';
import { ExportPayloadIncludeTypesEnum as ExportPayloadIncludeTypes } from 'sailpoint-api-client/dist/sp_config/api.js';
import * as crypto from "node:crypto";
import { SPConfigImporter } from '../spconfig-import/SPConfigImporter.js';
import * as commands from '../constants.js';
import { join } from 'path';
import { SimpleSPConfigExporter } from '../spconfig-export/SimpleSPConfigExporter.js';

const sourceNameValidator = new Validator({
    required: true,
    maxLength: 128,
    regexp: '^[A-Za-z0-9 _:;,={}@()#-|^%$!?.*]+$'
});




export class CloneSourceCommand {

    constructor(private readonly tenantService: TenantService) { }

    /**
     * Entry point 
     * @param node 
     * @returns 
     */
    async execute(node?: SourceTreeItem) {

        console.log("> CloneSourceCommand.execute");
        const context: WizardContext = {};

        // if the command is called from the Tree View
        if (node !== undefined && node instanceof SourceTreeItem) {
            context["tenant"] = this.tenantService.getTenant(node.tenantId);
            context["source"] = {
                id: node.id!,
                name: node.label!
            }
        }

        let client: ISCClient | undefined = undefined;
        let targetClient: ISCClient | undefined = undefined;
        let nameCheckSeq = 0;

        const values = await runWizard({
            title: "Clone Source",
            hideStepCount: true,
            promptSteps: [
                new QuickPickTenantStep(
                    this.tenantService,
                    async (wizardContext) => {
                        client = new ISCClient(
                            wizardContext["tenant"].id, wizardContext["tenant"].tenantName);
                    }),

                new QuickPickSourceStep(() => { return client!; }),

                new QuickPickTenantStep(
                    this.tenantService,
                    async (wizardContext) => {
                        targetClient = new ISCClient(
                            wizardContext["targetTenant"].id, wizardContext["targetTenant"].tenantName);
                    },
                    "clone source",
                    "targetTenant"),

                new InputPromptStep({
                    name: "newSourceName",
                    displayName: "new source",
                    options: {
                        validateInput: async (value: string) => {
                            const formatError = sourceNameValidator.validate(value);
                            if (formatError) { return formatError; }
                            // debounce: skip the API call if the user keeps typing
                            const current = ++nameCheckSeq;
                            await new Promise(r => setTimeout(r, 400));
                            if (current !== nameCheckSeq) { return undefined; }
                            try {
                                if (await targetClient!.sourceExistsByName(value)) {
                                    return `A source named "${value}" already exists in the target tenant`;
                                }
                            } catch (error: any) {
                                return `Could not check name uniqueness: ${error.message}`;
                            }
                            return undefined;
                        },
                        default: node?.label as string | undefined
                    }
                }),
            ]
        }, context);

        if (values === undefined) { return; }

        const sameTenant = values["tenant"].id === values["targetTenant"].id;

        const oldSource = await client.getSourceById(values["source"].id)

        const options: any = {};
        options[ExportPayloadIncludeTypes.Source] = {
            "includedIds": [
                values["source"].id
            ]
        };
        const exporter = new SimpleSPConfigExporter(
            client,
            values["tenant"].name,
            options,
            [ExportPayloadIncludeTypes.Source]
        );

        const data = await exporter.exportConfigWithProgression();
        const newid = crypto.randomUUID().replaceAll("-", "")

        data.options.objectOptions[ExportPayloadIncludeTypes.Source].includedIds = [newid];

        const newSourceName = values["newSourceName"];
        data.objects[0].self = {
            "id": newid,
            "type": "SOURCE",
            "name": newSourceName
        }
        data.objects[0].object.id = newid
        data.objects[0].object.name = newSourceName
        data.objects[0].object.connectorAttributes.cloudDisplayName = newSourceName
        // Password policies are remapped by name afterwards (copyPasswordPolicies). Keeping the
        // reference in the import makes it fail when the target has duplicate policy names.
        delete data.objects[0].object.passwordPolicies

        // Import, and on an unresolved IDENTITY reference (e.g. owner) let the user stop
        // or pick a replacement identity in the target tenant, then retry.
        while (true) {
            const importer = new SPConfigImporter(
                values["targetTenant"].id,
                values["targetTenant"].tenantName,
                values["targetTenant"].name,
                {},
                JSON.stringify(data));
            const outcome = await importer.importConfig({ silentErrors: true });
            if (outcome.success) { break; }

            const unresolved = this.findUnresolvedReference(outcome.errors);
            const detail = outcome.errors.join(". ");
            if (!unresolved) {
                vscode.window.showErrorMessage(`Could not import config: ${detail}`);
                return;
            }
            const choice = await vscode.window.showErrorMessage(
                `Could not import config: ${detail}`,
                { modal: true },
                "Change value");
            if (choice !== "Change value") { return; }

            const replacement = await this.pickReplacement(targetClient!, unresolved);
            if (!replacement) { return; }
            this.replaceReference(data, unresolved.type, unresolved.id, replacement);
        }
        const newSource = await targetClient!.getSourceByName(newSourceName)
        if (!newSource?.id) {
            vscode.window.showErrorMessage(
                `Source "${newSourceName}" could not be created in ${values["targetTenant"].name}. Check the import result in the logs.`);
            return;
        }

        // The cluster is a tenant-specific resource: within the same tenant, the reference can be copied
        // as-is. Across tenants, a cluster with the same name must exist in the target tenant.
        let newCluster: SourceCluster | undefined = undefined;
        if (oldSource.cluster) {
            if (sameTenant) {
                newCluster = oldSource.cluster;
            } else {
                const matchingCluster = await targetClient!.getClusterByName(oldSource.cluster.name);
                if (matchingCluster) {
                    newCluster = {
                        type: oldSource.cluster.type,
                        id: matchingCluster.id,
                        name: matchingCluster.name ?? oldSource.cluster.name
                    };
                } else {
                    vscode.window.showWarningMessage(
                        `Could not find a cluster named "${oldSource.cluster.name}" in ${values["targetTenant"].name}. `
                        + `"${newSourceName}" was created without a cluster assigned.`);
                }
            }
        }

        if (newCluster) {
            const operations = [{
                "op": "add",
                "path": "/cluster",
                "value": newCluster
            }]

            await targetClient!.patchResource(
                join('v3', "sources", newSource.id!),
                JSON.stringify(operations)
            )
        }

        await this.copyPasswordPolicies(client!, targetClient!, oldSource.id!, newSource.id!, newSourceName);
        await this.copyPasswordSyncGroups(client!, targetClient!, oldSource.id!, newSource.id!, newSourceName);
        await this.copyAncillaryConfigs(client!, targetClient!, oldSource.id!, newSource.id!, newSourceName);
        await this.copyMachineAccountSubtypes(client!, targetClient!, oldSource.id!, newSource.id!, newSourceName);
        await this.copyPrivilegeCriteria(client!, targetClient!, oldSource.id!, newSource.id!, newSourceName);
        await this.offerConnectorFileUpload(oldSource, targetClient!, newSource.id!, newSourceName);

        await vscode.commands.executeCommand(commands.REFRESH_FORCED);
    }

    private findUnresolvedReference(errors: string[]): { type: "IDENTITY", id: string, name?: string } | undefined {
        for (const error of errors) {
            let m = /Referenced IDENTITY "([^"]+)" was not found/.exec(error);
            if (m) { return { type: "IDENTITY", id: m[1] }; }
            m = /Unable to resolve reference for object \[type: IDENTITY, id: ([^,\]]+), name: ([^\]]*)\]/.exec(error);
            if (m) { return { type: "IDENTITY", id: m[1], name: m[2] }; }
        }
        return undefined;
    }

    private async pickReplacement(
        targetClient: ISCClient,
        unresolved: { type: string, id: string, name?: string }
    ): Promise<{ id: string, name: string } | undefined> {
        const query = await vscode.window.showInputBox({
            title: `Search the identity to replace "${unresolved.name ?? unresolved.id}"`,
            prompt: "Search query (name, display name, email...)",
            validateInput: v => v?.trim() ? undefined : "Required"
        });
        if (!query) { return undefined; }
        const identities = await targetClient.searchAllIdentities(query, 100, ["id", "name", "displayName", "email"]);
        const picked = await vscode.window.showQuickPick(
            identities.map(x => ({
                label: x.name,
                description: x.displayName ? [x.displayName, x.email ? `(${x.email})` : undefined].filter(Boolean).join(' ') : x.email,
                id: x.id
            })),
            { title: "Select the new identity", matchOnDescription: true });
        return picked ? { id: picked.id, name: picked.label } : undefined;
    }

    /** Replace every reference {type, id, name} to the old object by the new one. */
    private replaceReference(node: any, type: string, oldId: string, replacement: { id: string, name: string }): void {
        if (node === null || typeof node !== "object") { return; }
        if (Array.isArray(node)) {
            node.forEach(n => this.replaceReference(n, type, oldId, replacement));
            return;
        }
        if (node.type === type && node.id === oldId) {
            node.id = replacement.id;
            if ("name" in node) { node.name = replacement.name; }
        }
        Object.values(node).forEach(v => this.replaceReference(v, type, oldId, replacement));
    }

    /**
     * Password Policies are not part of a SOURCE SP Config export: they reference the source
     * from the "holders" side, so they have to be discovered and remapped separately.
     */
    private async copyPasswordPolicies(
        client: ISCClient,
        targetClient: ISCClient,
        oldSourceId: string,
        newSourceId: string,
        newSourceName: string
    ): Promise<void> {
        try {
            const holders = await client.getPasswordPolicyHolders(oldSourceId);
            if (holders.length === 0) { return; }

            const sourcePolicies = await client.getPasswordPolicies();
            const newHolders: PasswordPolicyHoldersDtoInner[] = [];
            for (const holder of holders) {
                let targetPolicy = await targetClient.getPasswordPolicyByName(holder.policyName!);
                if (!targetPolicy) {
                    const sourcePolicy = sourcePolicies.find(p => p.id === holder.policyId);
                    if (sourcePolicy) {
                        targetPolicy = await targetClient.createPasswordPolicy({
                            ...sourcePolicy,
                            id: undefined,
                            dateCreated: undefined,
                            lastUpdated: undefined,
                            sourceIds: []
                        });
                    }
                }
                if (targetPolicy) {
                    newHolders.push({ policyId: targetPolicy.id, policyName: targetPolicy.name, selectors: holder.selectors });
                }
            }
            if (newHolders.length > 0) {
                await targetClient.updatePasswordPolicyHolders(newSourceId, newHolders);
            }
        } catch (error: any) {
            vscode.window.showWarningMessage(`Could not copy password policies to "${newSourceName}": ${error.message}`);
        }
    }

    /**
     * Password Sync Groups reference their member sources by ID (sourceIds), so they are
     * never included in a SOURCE SP Config export either.
     */
    private async copyPasswordSyncGroups(
        client: ISCClient,
        targetClient: ISCClient,
        oldSourceId: string,
        newSourceId: string,
        newSourceName: string
    ): Promise<void> {
        try {
            const oldSyncGroups = (await client.getPasswordSyncGroups())
                .filter(g => g.sourceIds?.includes(oldSourceId));
            if (oldSyncGroups.length === 0) { return; }

            const sourcePolicies = await client.getPasswordPolicies();
            for (const group of oldSyncGroups) {
                const targetGroup = await targetClient.getPasswordSyncGroupByName(group.name!);
                if (targetGroup) {
                    const sourceIds = Array.from(new Set([...(targetGroup.sourceIds ?? []), newSourceId]));
                    await targetClient.updatePasswordSyncGroup(targetGroup.id!, { ...targetGroup, sourceIds });
                    continue;
                }

                const sourcePolicy = sourcePolicies.find(p => p.id === group.passwordPolicyId);
                if (!sourcePolicy) { continue; }
                const targetPolicy = (await targetClient.getPasswordPolicyByName(sourcePolicy.name!))
                    ?? await targetClient.createPasswordPolicy({ ...sourcePolicy, id: undefined, sourceIds: [] });

                await targetClient.createPasswordSyncGroup({
                    name: group.name,
                    passwordPolicyId: targetPolicy.id,
                    sourceIds: [newSourceId]
                });
            }
        } catch (error: any) {
            vscode.window.showWarningMessage(`Could not copy password sync groups to "${newSourceName}": ${error.message}`);
        }
    }

    /**
     * Sub-resources hanging off the source ID that are not part of a SOURCE SP Config export.
     * Each is copied independently so that a tenant missing one feature (e.g. no Machine Identity
     * Security license) does not block the rest of the clone.
     */
    private async copyAncillaryConfigs(
        client: ISCClient,
        targetClient: ISCClient,
        oldSourceId: string,
        newSourceId: string,
        newSourceName: string
    ): Promise<void> {
        const copyConfig = async <T>(
            label: string,
            getOld: () => Promise<T | undefined>,
            setNew: (value: T) => Promise<unknown>
        ): Promise<void> => {
            try {
                const value = await getOld();
                if (value) {
                    await setNew(value);
                }
            } catch (error: any) {
                vscode.window.showWarningMessage(`Could not copy ${label} to "${newSourceName}": ${error.message}`);
            }
        };

        await copyConfig(
            "native change detection config",
            () => client.getNativeChangeDetectionConfig(oldSourceId),
            (config) => targetClient.updateNativeChangeDetectionConfig(newSourceId, config)
        );
        await copyConfig(
            "attribute sync config",
            () => client.getAttributeSyncConfig(oldSourceId),
            (config) => targetClient.updateAttributeSyncConfig(newSourceId, config)
        );
        await copyConfig(
            "account delete approval config",
            () => client.getAccountDeleteApprovalConfig(oldSourceId),
            (config) => targetClient.updateAccountDeleteApprovalConfig(newSourceId, config)
        );
        await copyConfig(
            "machine account delete approval config",
            () => client.getMachineAccountDeleteApprovalConfig(oldSourceId),
            (config) => targetClient.updateMachineAccountDeleteApprovalConfig(newSourceId, config)
        );
        await copyConfig(
            "machine classification config",
            () => client.getMachineClassificationConfig(oldSourceId),
            (config) => targetClient.updateMachineClassificationConfig(newSourceId, {
                ...config,
                sourceId: undefined,
                created: undefined,
                modified: undefined,
                // criteria must be empty when classificationMethod is SOURCE
                criteria: config.classificationMethod === "SOURCE" ? undefined : config.criteria
            })
        );
    }

    private async copyMachineAccountSubtypes(
        client: ISCClient,
        targetClient: ISCClient,
        oldSourceId: string,
        newSourceId: string,
        newSourceName: string
    ): Promise<void> {
        try {
            const subtypes = (await client.listMachineAccountSubtypes(oldSourceId))
                .filter(s => !s.systemManaged);
            for (const subtype of subtypes) {
                await targetClient.createSourceSubtype({
                    sourceId: newSourceId,
                    technicalName: subtype.technicalName!,
                    displayName: subtype.displayName!,
                    description: subtype.description ?? "",
                    type: subtype.type
                });
            }
        } catch (error: any) {
            vscode.window.showWarningMessage(`Could not copy machine account subtypes to "${newSourceName}": ${error.message}`);
        }
    }

    private async copyPrivilegeCriteria(
        client: ISCClient,
        targetClient: ISCClient,
        oldSourceId: string,
        newSourceId: string,
        newSourceName: string
    ): Promise<void> {
        let criteria: Awaited<ReturnType<ISCClient["getPrivilegeCriteria"]>>;
        try {
            criteria = (await client.getPrivilegeCriteria(oldSourceId))
                .filter(c => c.type === "CUSTOM");
        } catch (error: any) {
            // Privilege criteria are not available on every tenant (e.g. 403 Forbidden):
            // the interceptor strips the HTTP status, so any read failure is skipped silently.
            console.log(`CloneSourceCommand: privilege criteria not available on source ${oldSourceId}, skipping copy to "${newSourceName}": ${error.message}`);
            return;
        }
        try {
            for (const c of criteria) {
                await targetClient.createPrivilegeCriteria({
                    sourceId: newSourceId,
                    type: "CUSTOM",
                    operator: c.operator,
                    //@ts-ignore
                    groups: c.groups,
                    privilegeLevel: c.privilegeLevel
                });
            }
        } catch (error: any) {
            console.error(`CloneSourceCommand: could not copy privilege criteria to "${newSourceName}"`, error);
            vscode.window.showWarningMessage(`Could not copy privilege criteria to "${newSourceName}": ${error.message}`);
        }
    }

    /**
     * The API only ever exposes the *names* of previously uploaded connector files (e.g. JDBC
     * driver jars), never their content, so an automatic tenant-to-tenant copy is not possible.
     * This offers the user a chance to re-upload their local copy of the file(s) instead.
     */
    private async offerConnectorFileUpload(
        oldSource: { connectorAttributes?: any, name?: string },
        targetClient: ISCClient,
        newSourceId: string,
        newSourceName: string
    ): Promise<void> {
        const uploadHistory = oldSource.connectorAttributes?.connectorFileUploadHistory;
        const uploadedFileNames = uploadHistory ? Object.keys(uploadHistory) : [];
        if (uploadedFileNames.length === 0) { return; }

        const choice = await vscode.window.showWarningMessage(
            `"${oldSource.name}" has uploaded connector file(s) (${uploadedFileNames.join(", ")}) that cannot be copied automatically. `
            + `Do you want to select local copies to upload to "${newSourceName}" now?`,
            "Upload files...", "Skip"
        );
        if (choice !== "Upload files...") { return; }

        const files = await vscode.window.showOpenDialog({
            canSelectMany: true,
            openLabel: `Upload to ${newSourceName}`,
            title: "Select connector file(s) to upload"
        });
        if (!files) { return; }

        for (const file of files) {
            try {
                await targetClient.uploadConnectorFile(newSourceId, file.fsPath);
            } catch (error: any) {
                vscode.window.showWarningMessage(`Could not upload "${file.fsPath}" to "${newSourceName}": ${error.message}`);
            }
        }
    }

}