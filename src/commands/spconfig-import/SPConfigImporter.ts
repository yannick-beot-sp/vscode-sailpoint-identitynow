import * as vscode from 'vscode';
import { ISCClient } from '../../services/ISCClient.js';
import { IMPORTABLE_OBJECT_TYPE_ITEMS } from '../../models/ObjectTypeQuickPickItem.js';
import { ImportOptions } from 'sailpoint-api-client/dist/sp_config/api.js';
import { ImportJobResults } from '../../models/JobStatus.js';
import { waitForImportJob } from './utils.js';

export interface ImportOutcome {
    success: boolean;
    errors: string[];
}

/**
 * Base class for all importer
 */
export class SPConfigImporter {
    private client: ISCClient;

    constructor(
        private readonly tenantId: string,
        private readonly tenantName: string,
        private readonly tenantDisplayName: string,
        private readonly importOptions: ImportOptions = {},
        private data: string

    ) {
        this.client = new ISCClient(this.tenantId, this.tenantName);
    }

    /**
     * Create the import job and follow-up the result
     */
    public async importConfig(options: { silentErrors?: boolean } = {}): Promise<ImportOutcome> {
        const outcome: ImportOutcome = { success: false, errors: [] };
        await vscode.window.withProgress({
            location: vscode.ProgressLocation.Notification,
            title: `Importing configuration to ${this.tenantDisplayName}...`,
            cancellable: false
        }, async (task, token) => {
            const jobId = await this.client.startImportJob(this.data, this.importOptions);
            const jobStatus = await waitForImportJob(this.client, jobId, token)
            const importJobresult = await this.client.getImportJobResult(jobId);
            const result = { ...importJobresult, ...jobStatus };
            return result;

        },).then(async (importJobresult) => {
            console.log("importJobresult=", importJobresult);
            const errors = [] as string[];
            let objectType: keyof typeof importJobresult.results;
            for (objectType in importJobresult.results) {
                importJobresult.results[objectType]?.errors
                    .forEach((element) => {
                        // cf. https://github.com/sailpoint-oss/developer.sailpoint.com/issues/785
                        // @ts-ignore
                        errors.push(element.details?.exceptionMessage ?? element.detail?.exceptionMessage ?? element.text);
                    });
            }

            if (errors.length > 0) {
                // Errors are detailed
                let message = "Could not import config: ";
                message += errors.join(". ");
                message += ". ";
                message += this.formatImportedObjects(importJobresult);
                outcome.errors = errors;
                if (!options.silentErrors) { vscode.window.showErrorMessage(message); }
            } else if (importJobresult.status === "FAILED") {
                // If error but not details in the job result, takes the initial message
                // cf. https://github.com/sailpoint-oss/developer.sailpoint.com/issues/785
                // @ts-ignore
                const failMessage: string = importJobresult.message;
                outcome.errors = [failMessage];
                if (!options.silentErrors) { vscode.window.showErrorMessage(failMessage); }
            } else {
                // It is a success
                outcome.success = true;
                const message = this.formatImportedObjects(importJobresult);
                // At this moment it is not possible to have a multi-line notification
                vscode.window.showInformationMessage(
                    `Successfully imported configuration to ${this.tenantDisplayName}. ${message}`);
            }
        }, (error) => {
            outcome.errors = [error.message];
            if (!options.silentErrors) { vscode.window.showErrorMessage(`Could not import config: ${error.message}`); }
        });
        return outcome;
    }


    private formatImportedObjects(importJobresult: ImportJobResults): string {
        let message = "";
        let objectType: keyof typeof importJobresult.results;

        for (objectType in importJobresult.results) {
            if ((importJobresult.results[objectType]?.importedObjects ?? []).length > 0) {

                message += `Successfully imported ${this.mapObjectTypeToLabel(objectType)}: `;
                message += importJobresult.results[objectType]?.importedObjects.map(x => x.name).join(', ');
                message += ". ";
            }
        }
        return message;
    }

    private mapObjectTypeToLabel(objectType: string): string {
        return IMPORTABLE_OBJECT_TYPE_ITEMS.find(x => x.objectType === objectType)?.label ?? "UNKOWN";
    }


}
