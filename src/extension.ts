import * as vscode from 'vscode';
import * as commands from './commands/constants.js';
import { AccessProfileImporterExplorerCommand } from './commands/access-profile/AccessProfileImporterExplorerCommand.js';
import { AccessProfileImporterTreeViewCommand } from './commands/access-profile/AccessProfileImporterTreeViewCommand.js';
import { AccessProfileExporterCommand } from './commands/access-profile/ExportAccessProfiles.js';
import { NewAccessProfileCommand } from './commands/access-profile/NewAccessProfileCommand.js';
import { AddTenantCommand } from './commands/addTenant.js';
import { ConnectorRuleCommand } from './commands/rule/connectorRuleCommand.js';
import { DeleteResourceCommand } from './commands/deleteResourceCommand.js';
import { AccountExporterCommand, UncorrelatedAccountExporterCommand } from './commands/source/exportAccounts.js';
import { EntitlementExporterCommand as EntitlementDetailsExporterCommand } from './commands/source/exportEntitlementDetails.js';
import { ExportScriptFromRuleCommand } from './commands/rule/exportScriptFromRuleCommand.js';
import { AccessProfileFilterCommand, RoleFilterCommand, IdentityDefinitionFilterCommand } from './commands/filterCommand.js';
import { MachineIdentityFilterCommand } from './commands/machine-identity/machineIdentityFilterCommand.js';
import { DeleteSourceWithDependenciesCommand } from './commands/source/DeleteSourceWithDependenciesCommand.js';
import { ManageAccountsCommand } from './commands/source/ManageAccountsCommand.js';
import { AccountImportNodeCommand } from './commands/source/importAccount.js';
import { EntitlementDetailsImportNodeCommand } from './commands/source/importEntitlementDetails.js';
import { UncorrelatedAccountImportNodeCommand } from './commands/source/importUncorrelatedAccount.js';
import { NewProvisioningPolicyCommand } from './commands/newProvisioningPolicy.js';
import { NewSchemaCommand } from './commands/newSchemaCommand.js';
import { NewTransformCommand } from './commands/newTransformCommand.js';
import { OpenResourceCommand } from './commands/openResource.js';
import { refreshIdentityProfile } from './commands/refreshIdentityProfile.js';
import { RenameTenantCommand } from './commands/renameTenant.js';
import { RoleExporterCommand } from './commands/role/ExportRoles.js';
import { NewRoleCommand } from './commands/role/NewRoleCommand.js';
import { RoleImporterExplorerCommand } from './commands/role/RoleImporterExplorerCommand.js';
import { RoleImporterTreeViewCommand } from './commands/role/RoleImporterTreeViewCommand.js';
import { SortIdentityProfileCommand } from './commands/sortIdentityProfile.js';
import { ExportConfigNodeTreeViewCommand } from './commands/spconfig-export/ExportConfigNodeTreeViewCommand.js';
import { ExportConfigPaletteCommand } from './commands/spconfig-export/ExportConfigPaletteCommand.js';
import { ExportConfigTreeViewCommand } from './commands/spconfig-export/ExportConfigTreeViewCommand.js';
import { ImportConfigExplorerCommand } from './commands/spconfig-import/ImportConfigExplorerCommand.js';
import { ImportConfigPaletteCommand } from './commands/spconfig-import/ImportConfigPaletteCommand.js';
import { ImportConfigTreeViewCommand } from './commands/spconfig-import/ImportConfigTreeViewCommand.js';
import { viewWorkflowExecutionHistory } from './commands/workflow/viewWorkflowExecutionHistory.js';
import { UpdateWorkflowStatusCommand } from './commands/workflow/updateWorkflowStatusCommand.js';
import { URL_PREFIX } from './constants.js';
import { SECTION_CONF, TREE_VIEW_REVEAL_ON_EDITOR_CHANGE_CONF, TREE_VIEW_REVEAL_ON_EDITOR_CHANGE_CONF_FORCED } from './configurationConstants.js';
import { FileHandler } from './files/FileHandler.js';
import { ISCResourceProvider } from './files/ISCResourceProvider.js';
import { LoadMoreNode } from './models/ISCTreeItem.js';
import { SailPointISCAuthenticationProvider } from './services/AuthenticationProvider.js';
import { TenantService } from './services/TenantService.js';
import { TenantServiceEventType } from './services/TenantServiceEventType.js';
import { TransformEvaluator } from './services/TransformEvaluator.js';
import { TreeManager } from './services/TreeManager.js';
import { ISCUriHandler } from './ISCUriHandler.js';
import { ISCTreeDataProvider } from './views/ISCTreeDataProvider.js';
import { TestConnectionCommand } from './commands/source/TestConnectionCommand.js';
import { PeekSourceCommand } from './commands/source/PeekSourceCommand.js';
import { PingClusterCommand } from './commands/source/PingClusterCommand.js';
import { CloneSourceCommand } from './commands/source/CloneSourceCommand.js';
import { FormDefinitionExportCommand } from './commands/form/FormDefinitionExportCommand.js';
import { FormDefinitionImporterTreeViewCommand } from './commands/form/FormDefinitionImporterTreeViewCommand.js';
import { WorkflowExportCommand } from './commands/workflow/WorkflowExportCommand.js';
import { FormDefinitionCloneCommand } from './commands/form/FormDefinitionCloneCommand.js';
import { WorkflowCloneCommand } from './commands/workflow/WorkflowCloneCommand.js';
import { WorkflowImporterTreeViewCommand } from './commands/workflow/WorkflowImporterTreeViewCommand.js';
import { EditPublicIdentitiesConfigCommand } from './commands/tenant/editPublicIdentitiesConfigCommand.js';
import { EditAccessRequestConfigCommand } from './commands/tenant/editAccessRequestConfigCommand.js';
import { EditMachineAccountSubtypeApprovalConfigCommand } from './commands/source/editMachineAccountSubtypeApprovalConfigCommand.js';
import { NewAttributeSearchConfigCommand } from './commands/NewAttributeSearchConfigCommand.js';
import { EditPasswordConfigCommand } from './commands/tenant/editPasswordConfigCommand.js';
import { GenerateDigitTokenCommand } from './commands/tenant/generateDigitTokenCommand.js';
import { OpenScriptCommand } from './commands/rule/openScriptCommand.js';
import { CloudRuleCommand } from './commands/rule/cloudRuleCommand.js';
import { ExportRuleXmlCommand } from './commands/rule/exportRuleXmlCommand.js';
import { OpenNotificationTemplateBodyCommand } from './commands/notification-template/openBodyCommand.js';
import { registerNotificationTemplateVariableCompletion } from './commands/notification-template/variableCompletionProvider.js';
import { PreviewNotificationTemplateBodyCommand } from './commands/notification-template/previewBodyCommand.js';
import { SendNotificationTemplateTestCommand } from './commands/notification-template/sendTestCommand.js';
import { NotificationTemplateFilterCommand, NotificationTemplateMediumFilterCommand } from './commands/notification-template/filterCommand.js';
import { IdentityTreeViewCommand } from './commands/identity/IdentityTreeViewCommand.js';
import { ViewIdentityEventsCommand } from './commands/identity/viewIdentityEventsCommand.js';
import { ViewIdentityAccessCommand } from './commands/identity/viewIdentityAccessCommand.js';
import { RequestIdentityAccessCommand } from './commands/identity/requestIdentityAccessCommand.js';
import { AccountTreeViewCommand } from './commands/account/AccountTreeViewCommand.js';
import { ReassignOwnershipCommand } from './commands/identity/ReassignOwnershipCommand.js';
import { TenantReadOnlyConfigCommand } from './commands/tenant/tenantReadOnlyConfigCommand.js';
import { NewIdentityAttributeCommand } from './commands/newIdentityAttributeCommand.js';
import { EnableLoggingCommand } from './commands/source/enableLoggingCommand.js';
import { ApplicationSourceFilterCommand } from './commands/applications/applicationSourceFilterCommand.js';
import { ApplicationNameFilterCommand } from './commands/applications/applicationNameFilterCommand.js';
import { RemoveAccessProfileFromAppCommand } from './commands/applications/removeAccessProfileFromAppCommand.js';
import { AddAccessProfileToApplication } from './commands/applications/addAccessProfileToApplication.js';
import { NewApplicationCommand } from './commands/applications/newApplicationCommand.js';
import { OpenCampaignPanelCommand } from './campaign-webview/openCampaignPanelCommand.js';
import { OpenDependencyPanelCommand } from './dependency-webview/openDependencyPanelCommand.js';
import { ConfigureReminderWorkflowCommand } from './campaign-webview/configureReminderWorkflow.js';
import { ExportCampaignReportCommand } from './campaign-webview/exportCampaignReportCommand.js';
import { SendReminderCommand } from './campaign-webview/sendReminderCommand.js';
import { EscalateCertificationCommand } from './campaign-webview/escalateCertificationCommand.js';
import { CampaignConfigurationService } from './services/CampaignConfigurationService.js';
import { ReassignOwnersCommand } from './campaign-webview/reassignOwnersCommand.js';
import { CustomReassignCommand } from './campaign-webview/customReassignCommand.js';
import { CertificationCampaignStatusFilterCommand } from './campaign-webview/CertificationCampaignStatusFilterCommand.js';
import { CertificationCampaignNameFilterCommand } from './campaign-webview/CertificationCampaignNameFilterCommand.js';
import { EditServiceDeskTimeCheckConfiguration } from './commands/tenant/editServiceDeskTimeCheckConfiguration.js';
import { EntitlementImportNodeCommand } from './commands/source/importEntitlements.js';
import { UploadBackupTreeViewCommand } from './commands/spconfig-import/uploadBackupTreeViewCommand.js';
import { RemoveFolderCommand } from './commands/folder/removeFolder.js';
import { AddFolderCommand } from './commands/folder/addFolder.js';
import { RenameFolderCommand } from './commands/folder/renameFolder.js';
import { Observer } from './services/Observer.js';
import { TenantInfo } from './models/TenantInfo.js';
import { FolderTreeNode } from './models/TreeNode.js';
import { isTenantReadonly } from './commands/validateTenantReadonly.js';
import { OpenUrlCommand } from './commands/openUrlCommand.js';
import { EmailSettingsCommand } from './commands/EmailSettingsCommand.js';
import { EvaluateTransformCloudCommand } from './commands/EvaluateTransformCloudCommand.js';
import { CloneTransformCommand } from './commands/CloneTransformCommand.js';
import { DimensionExporterCommand } from './commands/role/ExportDimensions.js';
import { DimensionImporterTreeViewCommand } from './commands/role/DimensionImporterTreeViewCommand.js';
import { EditOrgConfigCommand } from './commands/tenant/EditOrgConfigCommand.js';
import { NewSegmentCommand } from './commands/segment/NewSegmentCommand.js';
import { SegmentContentCommand } from './commands/segment/SegmentContentCommand.js';
import { NewSodPolicyCommand } from './commands/sod-policy/NewSodPolicyCommand.js';
import { McpServerManager } from './mcp/McpServerManager.js'

// this method is called when your extension is activated
// your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {

	console.log('Congratulations, your extension "vscode-sailpoint-identitynow" is now active!');

	const tenantService = new TenantService(context.globalState, context.secrets);

	SailPointISCAuthenticationProvider.initialize(tenantService)

	const addTenantCommand = new AddTenantCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.ADD_TENANT, addTenantCommand.execute,
			addTenantCommand));
	const renameTenantCommand = new RenameTenantCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.RENAME_TENANT, renameTenantCommand.execute,
			renameTenantCommand));

	const addFolderCommand = new AddFolderCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.ADD_FOLDER_ROOT, () => addFolderCommand.execute())) // no argument for execute
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.ADD_FOLDER, addFolderCommand.execute,
			addFolderCommand));
	const removeFolderCommand = new RemoveFolderCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.REMOVE_FOLDER, removeFolderCommand.execute,
			removeFolderCommand));
	const renameFolderCommand = new RenameFolderCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.RENAME_FOLDER, renameFolderCommand.execute,
			renameFolderCommand));

	const editPublicIdentitiesConfigCommand = new EditPublicIdentitiesConfigCommand()
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EDIT_PUBLIC_IDENTITIES_CONFIG,
			editPublicIdentitiesConfigCommand.execute,
			editPublicIdentitiesConfigCommand));

	const editAccessRequestConfigCommand = new EditAccessRequestConfigCommand()
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EDIT_ACCESS_REQUEST_CONFIG,
			editAccessRequestConfigCommand.execute,
			editAccessRequestConfigCommand));

	const editMachineAccountSubtypeApprovalConfigCommand = new EditMachineAccountSubtypeApprovalConfigCommand()
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EDIT_MACHINE_ACCOUNT_SUBTYPE_APPROVAL_CONFIG,
			editMachineAccountSubtypeApprovalConfigCommand.execute,
			editMachineAccountSubtypeApprovalConfigCommand));

	const editPasswordConfigCommand = new EditPasswordConfigCommand()
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EDIT_PASSWORD_ORG_CONFIG,
			editPasswordConfigCommand.execute,
			editPasswordConfigCommand));
	const editOrgConfigCommand = new EditOrgConfigCommand()
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EDIT_ORG_CONFIG,
			editOrgConfigCommand.execute,
			editOrgConfigCommand));

	const generateDigitTokenCommand = new GenerateDigitTokenCommand(tenantService)
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.GENERATE_DIGIT_TOKEN,
			generateDigitTokenCommand.execute,
			generateDigitTokenCommand));

	const emailSettingsCommand = new EmailSettingsCommand(tenantService)
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EMAIL_SETTINGS,
			emailSettingsCommand.execute,
			emailSettingsCommand));

	const iscTreeDataProvider = new ISCTreeDataProvider(context, tenantService);
	const iscTreeView = vscode.window.createTreeView(
		commands.TREE_VIEW,
		{ treeDataProvider: iscTreeDataProvider, showCollapseAll: true, canSelectMany: false, dragAndDropController: iscTreeDataProvider });
	iscTreeDataProvider.bindTreeView(iscTreeView);
	context.subscriptions.push(iscTreeView);

	context.subscriptions.push(
		vscode.commands.registerCommand(commands.REFRESH_FORCED, iscTreeDataProvider.forceRefresh, iscTreeDataProvider),
		vscode.commands.registerCommand(commands.REFRESH, iscTreeDataProvider.refresh, iscTreeDataProvider),
		vscode.commands.registerCommand(commands.REVEAL_TREE_ITEM, async (uri?: vscode.Uri) => {
			// Explicit request: make sure the view is visible, otherwise reveal is a no-op
			if (!iscTreeView.visible) {
				await vscode.commands.executeCommand(`${commands.TREE_VIEW}.focus`);
			}
			await iscTreeDataProvider.revealNode(uri ?? vscode.window.activeTextEditor?.document.uri);
		}),
		vscode.commands.registerCommand(commands.EDITOR_TITLE_CONTEXT_REVEAL_TREE_ITEM, (uri: vscode.Uri) => { iscTreeDataProvider.revealNode(uri) }, iscTreeDataProvider),
		vscode.commands.registerCommand(commands.EDITOR_TITLE_CONTEXT_REVEAL_TREE_ITEM_FORCED, (uri: vscode.Uri) => {
			iscTreeDataProvider.revealNode(uri, { "forceReveal": true });
		}),
		vscode.commands.registerCommand(commands.EDITOR_TITLE_CONTEXT_REVEAL_SWITCH_TREE_ITEM, (uri: vscode.Uri) => { iscTreeDataProvider.revealNode(uri, { switch: true}) }),
		vscode.commands.registerCommand(commands.EDITOR_TITLE_CONTEXT_REVEAL_SWITCH_TREE_ITEM_FORCED, (uri: vscode.Uri) => { iscTreeDataProvider.revealNode(uri, { forceReveal: true, switch: true}) }),
		vscode.window.onDidChangeActiveTextEditor((editor) => {
			const revealOnEditorChange = vscode.workspace
				.getConfiguration(SECTION_CONF)
				.get<boolean>(TREE_VIEW_REVEAL_ON_EDITOR_CHANGE_CONF, true);
			const revealOnEditorChangeForced = vscode.workspace
				.getConfiguration(SECTION_CONF)
				.get<boolean>(TREE_VIEW_REVEAL_ON_EDITOR_CHANGE_CONF_FORCED, false);
			if (revealOnEditorChange && (iscTreeView.visible || revealOnEditorChangeForced)) {
				iscTreeDataProvider.revealNode(editor?.document.uri, { "forceReveal": revealOnEditorChangeForced });
			}
		}),
		iscTreeView.onDidChangeVisibility((event) => {
			if (event.visible) {
				iscTreeDataProvider.revealNode(vscode.window.activeTextEditor?.document.uri);
			}
		})
	);

	const transformEvaluator = new TransformEvaluator(tenantService);
	const treeManager = new TreeManager(tenantService, transformEvaluator);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EVALUATE_TRANSFORM_EDITOR, transformEvaluator.evaluate, transformEvaluator));

	context.subscriptions.push(
		vscode.commands.registerCommand(commands.REMOVE_TENANT,
			(tenantTreeItem) => treeManager.removeTenant(tenantTreeItem)));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.AGGREGATE,
			(sourceTreeItem) => treeManager.aggregateSource(sourceTreeItem)));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.AGGREGATE_DISABLE_OPTIMIZATION,
			(sourceTreeItem) => treeManager.aggregateSource(sourceTreeItem, true)));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.AGGREGATE_ENTITLEMENTS,
			(sourceTreeItem) => treeManager.aggregateEntitlements(sourceTreeItem)));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.AGGREGATE_DATASET,
			(datasetTreeItem) => treeManager.aggregateDataset(datasetTreeItem)));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.AGGREGATE_ALL_DATASETS,
			(datasetsTreeItem) => treeManager.aggregateAllDatasets(datasetsTreeItem)));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.REMOVE_DATASET_OBJECTS,
			(datasetTreeItem) => treeManager.removeDatasetObjects(datasetTreeItem)));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.RESET_SOURCE,
			(sourceTreeItem) => treeManager.resetSource(sourceTreeItem)));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.RESET_SOURCE_ACCOUNTS,
			(sourceTreeItem) => treeManager.resetAccounts(sourceTreeItem)));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.RESET_SOURCE_ENTITLEMENTS,
			(tenantTreeItem) => treeManager.resetEntitlements(tenantTreeItem)));
	const testConnectionCommand = new TestConnectionCommand(tenantService);

	const tenantReadOnlyConfigCommand = new TenantReadOnlyConfigCommand(tenantService)
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.TENANT_SET_READONLY,
			tenantReadOnlyConfigCommand.setReadOnly, tenantReadOnlyConfigCommand))
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.TENANT_SET_WRITABLE,
			tenantReadOnlyConfigCommand.setWritable, tenantReadOnlyConfigCommand))

	context.subscriptions.push(
		vscode.commands.registerCommand(commands.TEST_SOURCE,
			testConnectionCommand.execute, testConnectionCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.TEST_SOURCE_PALETTE,
			testConnectionCommand.execute, testConnectionCommand));
	const peekConnectionCommand = new PeekSourceCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.PEEK_SOURCE,
			peekConnectionCommand.execute, peekConnectionCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.PEEK_SOURCE_PALETTE,
			peekConnectionCommand.execute, peekConnectionCommand));
	const pingClusterCommand = new PingClusterCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.PING_SOURCE,
			pingClusterCommand.execute, pingClusterCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.PING_SOURCE_PALETTE,
			pingClusterCommand.execute, pingClusterCommand));

	const cloneSourceCommand = new CloneSourceCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.CLONE_SOURCE,
			cloneSourceCommand.execute, cloneSourceCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.CLONE_SOURCE_PALETTE,
			cloneSourceCommand.execute, cloneSourceCommand));

	const enableLoggingCommand = new EnableLoggingCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.ENABLE_LOGGING,
			enableLoggingCommand.execute, enableLoggingCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.ENABLE_LOGGING_PALETTE,
			enableLoggingCommand.execute, enableLoggingCommand));


	const manageAccountsCommand = new ManageAccountsCommand(context.extensionUri);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.MANAGE_ACCOUNTS_VIEW,
			manageAccountsCommand.execute, manageAccountsCommand));

	const deleteSourceWithDependenciesCommand = new DeleteSourceWithDependenciesCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.DELETE_SOURCE_WITH_DEPENDENCIES,
			deleteSourceWithDependenciesCommand.execute, deleteSourceWithDependenciesCommand));

	const accountImportNodeCommand = new AccountImportNodeCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IMPORT_ACCOUNTS_VIEW,
			accountImportNodeCommand.execute, accountImportNodeCommand));
	const accountImportDisableOptimizationNodeCommand = new AccountImportNodeCommand(tenantService, true);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IMPORT_ACCOUNTS_DISABLE_OPTIMIZATION_VIEW,
			accountImportDisableOptimizationNodeCommand.execute, accountImportDisableOptimizationNodeCommand));

	const entitlementImportNodeCommand = new EntitlementImportNodeCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IMPORT_ENTITLEMENTS_VIEW,
			entitlementImportNodeCommand.execute, entitlementImportNodeCommand));

	const uncorrelatedAccountImportNodeCommand = new UncorrelatedAccountImportNodeCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IMPORT_UNCORRELATED_ACCOUNTS_VIEW,
			uncorrelatedAccountImportNodeCommand.execute, uncorrelatedAccountImportNodeCommand));
	const entitlementDetailsImportNodeCommand = new EntitlementDetailsImportNodeCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IMPORT_ENTITLEMENT_DETAILS_VIEW,
			entitlementDetailsImportNodeCommand.execute, entitlementDetailsImportNodeCommand));

	const accountExporterCommand = new AccountExporterCommand();
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EXPORT_ACCOUNTS_VIEW,
			accountExporterCommand.execute, accountExporterCommand));
	const uncorrelatedAccountExporterCommand = new UncorrelatedAccountExporterCommand();
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EXPORT_UNCORRELATED_ACCOUNTS_VIEW,
			uncorrelatedAccountExporterCommand.execute, uncorrelatedAccountExporterCommand));
	const entitlementDetailsExporterCommand = new EntitlementDetailsExporterCommand();
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EXPORT_ENTITLEMENT_DETAILS_VIEW,
			entitlementDetailsExporterCommand.execute, entitlementDetailsExporterCommand));

	const openResourceCommand = new OpenResourceCommand();
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.OPEN_RESOURCE,
			openResourceCommand.execute));

	const openUrlCommand = new OpenUrlCommand();
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.OPEN_URL,
			openUrlCommand.execute));


	const deleteResourceCommand = new DeleteResourceCommand(tenantService)
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.REMOVE_RESOURCE,
			deleteResourceCommand.execute, deleteResourceCommand));

	context.subscriptions.push(
		vscode.commands.registerCommand(commands.LOAD_MORE,
			async (n: LoadMoreNode) => { await n.loadMore(); }));

	const rolefilterCommand = new RoleFilterCommand();
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.ROLE_FILTER_VIEW,
			rolefilterCommand.execute, rolefilterCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.ROLE_UPDATE_FILTER_VIEW,
			rolefilterCommand.execute, rolefilterCommand));
	const accessProfileFilterCommand = new AccessProfileFilterCommand();
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.ACCESS_PROFILE_FILTER_VIEW,
			accessProfileFilterCommand.execute, accessProfileFilterCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.ACCESS_PROFILE_UPDATE_FILTER_VIEW,
			accessProfileFilterCommand.execute, accessProfileFilterCommand));
	const machineIdentityFilterCommand = new MachineIdentityFilterCommand();
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.MACHINE_IDENTITIES_FILTER_VIEW,
			machineIdentityFilterCommand.execute, machineIdentityFilterCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.MACHINE_IDENTITIES_UPDATE_FILTER_VIEW,
			machineIdentityFilterCommand.execute, machineIdentityFilterCommand));

	const updateWorkflowStatusCommand = new UpdateWorkflowStatusCommand(tenantService)
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.ENABLE_WORKFLOW,
			updateWorkflowStatusCommand.enableWorkflow, updateWorkflowStatusCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.DISABLE_WORKFLOW,
			updateWorkflowStatusCommand.disableWorkflow, updateWorkflowStatusCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.VIEW_WORKFLOW_EXECUTION_HISTORY,
			viewWorkflowExecutionHistory));
	const workflowExportCommand = new WorkflowExportCommand()
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EXPORT_WORKFLOW,
			workflowExportCommand.execute, workflowExportCommand))
	const workflowCloneCommand = new WorkflowCloneCommand(tenantService)
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.CLONE_WORKFLOW,
			workflowCloneCommand.execute, workflowCloneCommand))
	const workflowImporterTreeViewCommand = new WorkflowImporterTreeViewCommand(tenantService)
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IMPORT_WORKFLOW,
			workflowImporterTreeViewCommand.execute, workflowImporterTreeViewCommand))
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IMPORT_WORKFLOW_VIEW_ICON,
			workflowImporterTreeViewCommand.execute, workflowImporterTreeViewCommand))

	const exportConfigViewCommand = new ExportConfigTreeViewCommand();
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EXPORT_CONFIG_VIEW,
			exportConfigViewCommand.execute, exportConfigViewCommand));
	const exportConfigPaletteCommand = new ExportConfigPaletteCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EXPORT_CONFIG_PALETTE,
			exportConfigPaletteCommand.execute, exportConfigPaletteCommand));
	const exportNodeConfig = new ExportConfigNodeTreeViewCommand();
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EXPORT_NODE_CONFIG_VIEW,
			exportNodeConfig.execute, exportNodeConfig));

	const paletteImporterCommand = new ImportConfigPaletteCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IMPORT_CONFIG_PALETTE,
			paletteImporterCommand.execute, paletteImporterCommand));

	const menuImporterCommand = new ImportConfigExplorerCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IMPORT_CONFIG_MENU,
			menuImporterCommand.execute, menuImporterCommand));

	const uploadBackupTreeViewCommand = new UploadBackupTreeViewCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.UPLOAD_CONFIGURATION_VIEW,
			uploadBackupTreeViewCommand.execute, uploadBackupTreeViewCommand));

	const treeviewImporterCommand = new ImportConfigTreeViewCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IMPORT_CONFIG_VIEW,
			treeviewImporterCommand.execute, treeviewImporterCommand));

	const iscClientResourceProvider = new ISCResourceProvider(tenantService)
	context.subscriptions.push(
		vscode.workspace.registerFileSystemProvider(
			URL_PREFIX,
			iscClientResourceProvider
		));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.MODIFIED_RESOURCE,
			iscClientResourceProvider.triggerModified, iscClientResourceProvider));

	const newTransformCommand = new NewTransformCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.NEW_TRANSFORM,
			newTransformCommand.execute, newTransformCommand));


	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EVALUATE_TRANSFORM,
			(tenantTreeItem) => treeManager.evaluateTransform(tenantTreeItem)));

	const evaluateTransformCloudCommand = new EvaluateTransformCloudCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EVALUATE_TRANSFORM_CLOUD, evaluateTransformCloudCommand.executeFromTreeView, evaluateTransformCloudCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EVALUATE_TRANSFORM_CLOUD_EDITOR, evaluateTransformCloudCommand.executeFromEditor, evaluateTransformCloudCommand));

	const cloneTransformCommand = new CloneTransformCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.CLONE_TRANSFORM,
			cloneTransformCommand.execute, cloneTransformCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.CLONE_TRANSFORM_PALETTE,
			cloneTransformCommand.execute, cloneTransformCommand));

	const newProvisioningPolicyCommand = new NewProvisioningPolicyCommand(tenantService)
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.NEW_PROVISIONING_POLICY,
			newProvisioningPolicyCommand.execute, newProvisioningPolicyCommand));

	const newSchemaCommand = new NewSchemaCommand(tenantService)
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.NEW_SCHEMA,
			newSchemaCommand.execute, newSchemaCommand));

	const newConnectorRuleCommand = new ConnectorRuleCommand(tenantService);

	context.subscriptions.push(
		vscode.commands.registerCommand(commands.NEW_CONNECTOR_RULE,
			newConnectorRuleCommand.newRule, newConnectorRuleCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.UPLOAD_CONNECTOR_RULE,
			newConnectorRuleCommand.upload, newConnectorRuleCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.VALIDATE_CONNECTOR_RULE,
			newConnectorRuleCommand.validateScript, newConnectorRuleCommand));

	const openScriptCommand = new OpenScriptCommand()
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EDIT_CONNECTOR_RULE,
			openScriptCommand.execute, openScriptCommand));

	const openNotificationTemplateBodyCommand = new OpenNotificationTemplateBodyCommand()
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EDIT_NOTIFICATION_TEMPLATE_BODY,
			openNotificationTemplateBodyCommand.execute, openNotificationTemplateBodyCommand));
	context.subscriptions.push(registerNotificationTemplateVariableCompletion());

	const previewNotificationTemplateBodyCommand = new PreviewNotificationTemplateBodyCommand()
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.PREVIEW_NOTIFICATION_TEMPLATE_BODY,
			previewNotificationTemplateBodyCommand.execute, previewNotificationTemplateBodyCommand),
		previewNotificationTemplateBodyCommand.registerSerializer(),
		new vscode.Disposable(() => previewNotificationTemplateBodyCommand.dispose()));

	const sendNotificationTemplateTestCommand = new SendNotificationTemplateTestCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.SEND_NOTIFICATION_TEMPLATE_TEST,
			sendNotificationTemplateTestCommand.execute, sendNotificationTemplateTestCommand));

	const notificationTemplateFilterCommand = new NotificationTemplateFilterCommand();
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.NOTIFICATION_TEMPLATES_FILTER,
			notificationTemplateFilterCommand.execute, notificationTemplateFilterCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.NOTIFICATION_TEMPLATES_UPDATE_FILTER,
			notificationTemplateFilterCommand.execute, notificationTemplateFilterCommand));
	const notificationTemplateMediumFilterCommand = new NotificationTemplateMediumFilterCommand();
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.NOTIFICATION_TEMPLATES_FILTER_MEDIUM,
			notificationTemplateMediumFilterCommand.execute, notificationTemplateMediumFilterCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.NOTIFICATION_TEMPLATES_UPDATE_FILTER_MEDIUM,
			notificationTemplateMediumFilterCommand.execute, notificationTemplateMediumFilterCommand));

	const exportScriptFromRuleCommand = new ExportScriptFromRuleCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EXPORT_CONNECTOR_RULE_SCRIPT_EDITOR,
			exportScriptFromRuleCommand.exportScriptEditor, exportScriptFromRuleCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EXPORT_CONNECTOR_RULE_SCRIPT_VIEW,
			exportScriptFromRuleCommand.exportScriptView, exportScriptFromRuleCommand));

	const cloudRuleCommand = new CloudRuleCommand();
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.VIEW_CLOUD_RULE_SCRIPT,
			cloudRuleCommand.openScript, cloudRuleCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EXPORT_CLOUD_RULE_SCRIPT_VIEW,
			cloudRuleCommand.exportScriptView, cloudRuleCommand));

	const exportRuleXmlCommand = new ExportRuleXmlCommand();
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EXPORT_CLOUD_RULE_XML_VIEW,
			exportRuleXmlCommand.exportXmlView, exportRuleXmlCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EXPORT_CLOUD_RULE_XML_FILE,
			exportRuleXmlCommand.exportXmlFromFile, exportRuleXmlCommand));

	context.subscriptions.push(
		vscode.commands.registerCommand(commands.REFRESH_IDENTITY_PROFILE,
			refreshIdentityProfile));

	const sortIdentityProfileCommand = new SortIdentityProfileCommand();
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.SORT_IDENTITY_PROFILES_BY_NAME,
			sortIdentityProfileCommand.sortByName, sortIdentityProfileCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.SORT_IDENTITY_PROFILES_BY_PRIORITY,
			sortIdentityProfileCommand.sortByPriority, sortIdentityProfileCommand));

	const fileHandler = new FileHandler(tenantService);
	vscode.workspace.onDidSaveTextDocument(fileHandler.onFileSaved, fileHandler);

	const uriHandler = new ISCUriHandler(tenantService);
	context.subscriptions.push(
		vscode.window.registerUriHandler(uriHandler));

	// Access Profile Exporter
	const accessProfileExporterCommand = new AccessProfileExporterCommand();
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EXPORT_ACCESS_PROFILE_VIEW,
			accessProfileExporterCommand.execute, accessProfileExporterCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EXPORT_ACCESS_PROFILE_ICON_VIEW,
			accessProfileExporterCommand.execute, accessProfileExporterCommand));

	// Access Profile Importer
	const accessProfileImporterCommand = new AccessProfileImporterTreeViewCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IMPORT_ACCESS_PROFILE_VIEW,
			accessProfileImporterCommand.execute, accessProfileImporterCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IMPORT_ACCESS_PROFILE_ICON_VIEW,
			accessProfileImporterCommand.execute, accessProfileImporterCommand));
	const accessProfileImporterExplorerCommand = new AccessProfileImporterExplorerCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IMPORT_ACCESS_PROFILE_EXPLORER,
			accessProfileImporterExplorerCommand.execute, accessProfileImporterExplorerCommand));

	// Role Exporter
	const roleExporterCommand = new RoleExporterCommand();
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EXPORT_ROLE_VIEW,
			roleExporterCommand.execute, roleExporterCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EXPORT_ROLE_ICON_VIEW,
			roleExporterCommand.execute, roleExporterCommand));

	// Role Importer
	const roleImporterCommand = new RoleImporterTreeViewCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IMPORT_ROLE_VIEW,
			roleImporterCommand.execute, roleImporterCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IMPORT_ROLE_ICON_VIEW,
			roleImporterCommand.execute, roleImporterCommand));
	const roleImporterExplorerCommand = new RoleImporterExplorerCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IMPORT_ROLE_EXPLORER,
			roleImporterExplorerCommand.execute, roleImporterExplorerCommand));

	const newRoleCommand = new NewRoleCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.NEW_ROLE_VIEW,
			newRoleCommand.newRole, newRoleCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.NEW_ROLE_VIEW_ICON,
			newRoleCommand.newRole, newRoleCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.NEW_ROLE_PALETTE,
			newRoleCommand.newRole, newRoleCommand));

	// Dimensions
	const dimensionExporterCommand = new DimensionExporterCommand();
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EXPORT_DIMENSION_VIEW,
			dimensionExporterCommand.execute, dimensionExporterCommand));
	const dimensionImporterCommand = new DimensionImporterTreeViewCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IMPORT_DIMENSION_VIEW,
			dimensionImporterCommand.execute, dimensionImporterCommand));

	// Access Profiles
	const newAccessProfileCommand = new NewAccessProfileCommand(tenantService);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.NEW_ACCESS_PROFILE_VIEW,
			newAccessProfileCommand.newAccessProfile, newAccessProfileCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.NEW_ACCESS_PROFILE_VIEW_ICON,
			newAccessProfileCommand.newAccessProfile, newAccessProfileCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.NEW_ACCESS_PROFILE_PALETTE,
			newAccessProfileCommand.newAccessProfile, newAccessProfileCommand));


	// Segments
	const newSegmentCommand = new NewSegmentCommand(tenantService);
	for (const command of [commands.NEW_SEGMENT_VIEW, commands.NEW_SEGMENT_VIEW_ICON, commands.NEW_SEGMENT_PALETTE]) {
		context.subscriptions.push(
			vscode.commands.registerCommand(command,
				newSegmentCommand.newSegment, newSegmentCommand));
	}

	const segmentContentCommand = new SegmentContentCommand(tenantService);
	for (const command of [commands.SEGMENT_ADD_ITEMS_VIEW, commands.SEGMENT_ADD_ITEMS_VIEW_ICON]) {
		context.subscriptions.push(
			vscode.commands.registerCommand(command,
				segmentContentCommand.addItems, segmentContentCommand));
	}
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.SEGMENT_REMOVE_ITEM,
			segmentContentCommand.removeItem, segmentContentCommand));

	// SoD Policies
	const newSodPolicyCommand = new NewSodPolicyCommand(tenantService, "CONFLICTING_ACCESS_BASED");
	for (const command of [commands.NEW_SOD_POLICY_VIEW, commands.NEW_SOD_POLICY_VIEW_ICON, commands.NEW_SOD_POLICY_PALETTE]) {
		context.subscriptions.push(
			vscode.commands.registerCommand(command,
				newSodPolicyCommand.newPolicy, newSodPolicyCommand));
	}

	// General policies
	const newGeneralPolicyCommand = new NewSodPolicyCommand(tenantService, "GENERAL");
	for (const command of [commands.NEW_GENERAL_POLICY_VIEW, commands.NEW_GENERAL_POLICY_VIEW_ICON, commands.NEW_GENERAL_POLICY_PALETTE]) {
		context.subscriptions.push(
			vscode.commands.registerCommand(command,
				newGeneralPolicyCommand.newPolicy, newGeneralPolicyCommand));
	}

	//Forms
	const formDefinitionCloneCommand = new FormDefinitionCloneCommand(tenantService)
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.CLONE_FORM_VIEW,
			formDefinitionCloneCommand.execute, formDefinitionCloneCommand));
	const formDefinitionExportCommand = new FormDefinitionExportCommand()
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EXPORT_FORM_VIEW,
			formDefinitionExportCommand.execute, formDefinitionExportCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EXPORT_FORMS_VIEW,
			formDefinitionExportCommand.execute, formDefinitionExportCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EXPORT_FORMS_ICON_VIEW,
			formDefinitionExportCommand.execute, formDefinitionExportCommand));

	const formDefinitionImporterTreeViewCommand = new FormDefinitionImporterTreeViewCommand(tenantService)
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IMPORT_FORMS_VIEW,
			formDefinitionImporterTreeViewCommand.execute, formDefinitionImporterTreeViewCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IMPORT_FORMS_ICON_VIEW,
			formDefinitionImporterTreeViewCommand.execute, formDefinitionImporterTreeViewCommand));

	// Attribute Search Config
	const newAttributeSearchConfigCommand = new NewAttributeSearchConfigCommand(tenantService)
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.NEW_SEARCH_ATTRIBUTE,
			newAttributeSearchConfigCommand.execute, newAttributeSearchConfigCommand));
	// Identity Attribute 
	const newIdentityAttributeCommand = new NewIdentityAttributeCommand(tenantService)
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.NEW_IDENTITY_ATTRIBUTE,
			newIdentityAttributeCommand.execute, newIdentityAttributeCommand));

	// Identity Definition Config
	const newIdentityCommand = new IdentityTreeViewCommand()
	const identityFilterCommand = new IdentityDefinitionFilterCommand(iscTreeDataProvider);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IDENTITIES_SEARCH,
			identityFilterCommand.execute, identityFilterCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IDENTITIES_ICON_SEARCH,
			identityFilterCommand.execute, identityFilterCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IDENTITIES_ATT_SYNC,
			newIdentityCommand.attSyncIdentity, newIdentityCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IDENTITIES_DELETE,
			newIdentityCommand.deleteIdentity, newIdentityCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IDENTITIES_PROCESS,
			newIdentityCommand.processIdentity, newIdentityCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IDENTITIES_INVITE,
			newIdentityCommand.inviteIdentity, newIdentityCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IDENTITIES_SET_LIFECYCLE_STATE,
			newIdentityCommand.setLifecycleState, newIdentityCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IDENTITIES_SET_USER_LEVEL,
			newIdentityCommand.setUserLevel, newIdentityCommand));
	const viewIdentityEventsCommand = new ViewIdentityEventsCommand(context.extensionUri);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IDENTITIES_VIEW_EVENTS,
			viewIdentityEventsCommand.execute, viewIdentityEventsCommand));
	const viewIdentityAccessCommand = new ViewIdentityAccessCommand(context.extensionUri);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IDENTITIES_VIEW_ACCESS,
			viewIdentityAccessCommand.execute, viewIdentityAccessCommand));
	const requestIdentityAccessCommand = new RequestIdentityAccessCommand(context.extensionUri);
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IDENTITIES_REQUEST_ACCESS,
			requestIdentityAccessCommand.execute, requestIdentityAccessCommand));
	const reassignOwnershipCommand = new ReassignOwnershipCommand();
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.IDENTITIES_REASSIGN_OWNERSHIP,
			reassignOwnershipCommand.execute, reassignOwnershipCommand));

	// Accounts
	const accountTreeViewCommand = new AccountTreeViewCommand();
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.ACCOUNT_ENABLE,
			accountTreeViewCommand.enable, accountTreeViewCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.ACCOUNT_DISABLE,
			accountTreeViewCommand.disable, accountTreeViewCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.ACCOUNT_UNLOCK,
			accountTreeViewCommand.unlock, accountTreeViewCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.ACCOUNT_AGGREGATE_ONE,
			accountTreeViewCommand.aggregateOne, accountTreeViewCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.ACCOUNT_REMOVE,
			accountTreeViewCommand.remove, accountTreeViewCommand));

	// Applications
	const applicationSourceFilterCommand = new ApplicationSourceFilterCommand()
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.APPLICATIONS_FILTER_SOURCE_VIEW,
			applicationSourceFilterCommand.execute, applicationSourceFilterCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.APPLICATIONS_UPDATE_FILTER_SOURCE_VIEW,
			applicationSourceFilterCommand.removeFilter, applicationSourceFilterCommand));
	const applicationNameFilterCommand = new ApplicationNameFilterCommand()
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.APPLICATIONS_FILTER_NAME_VIEW,
			applicationNameFilterCommand.execute, applicationNameFilterCommand));


	const removeAccessProfileFromAppCommand = new RemoveAccessProfileFromAppCommand(tenantService)
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.REMOVE_ACCESS_PROFILE_FROM_APPLICATION,
			removeAccessProfileFromAppCommand.execute, removeAccessProfileFromAppCommand));

	const addAccessProfileToApplication = new AddAccessProfileToApplication(tenantService)
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.ADD_ACCESS_PROFILE_FROM_APPLICATION,
			addAccessProfileToApplication.execute, addAccessProfileToApplication));

	const newApplicationCommand = new NewApplicationCommand(tenantService)
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.NEW_APPLICATION,
			newApplicationCommand.execute, newApplicationCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.NEW_APPLICATION_ICON,
			newApplicationCommand.execute, newApplicationCommand));
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.NEW_APPLICATION_PALETTE,
			newApplicationCommand.execute, newApplicationCommand));

	// Certification Campaigns


	const exportCampaignReportCommand = new ExportCampaignReportCommand()
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EXPORT_CAMPAIGN_REPORT,
			exportCampaignReportCommand.execute, exportCampaignReportCommand))

	const escalateCertificationCommand = new EscalateCertificationCommand()
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.ESCALATE_CERTIFICATION,
			escalateCertificationCommand.execute, escalateCertificationCommand))

	const campaignService = new CampaignConfigurationService(context.secrets, tenantService)
	const openCampaignPanel = new OpenCampaignPanelCommand(context.extensionUri, campaignService)
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.VIEW_CAMPAIGN_PANEL,
			openCampaignPanel.execute, openCampaignPanel))


	const openDependencyPanel = new OpenDependencyPanelCommand(context.extensionUri)
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.VIEW_DEPENDENCIES,
			openDependencyPanel.execute, openDependencyPanel))

	const configureReminderWorkflow = new ConfigureReminderWorkflowCommand(tenantService, campaignService)
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.CAMPAIGN_CONFIGURE_REMINDER,
			configureReminderWorkflow.execute, configureReminderWorkflow))

	const sendReminderCommand = new SendReminderCommand(tenantService, campaignService)
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.CAMPAIGN_SEND_REMINDER,
			sendReminderCommand.execute, sendReminderCommand))
	const reassignOwnersCommand = new ReassignOwnersCommand(tenantService)
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.REASSIGN_CAMPAIGN_OWNERS,
			reassignOwnersCommand.execute, reassignOwnersCommand))

	const customReassignCommand = new CustomReassignCommand(tenantService)
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.REASSIGN_CAMPAIGN_CUSTOM,
			customReassignCommand.execute, customReassignCommand))

	const certificationCampaignStatusFilterCommand = new CertificationCampaignStatusFilterCommand()
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.CAMPAIGN_FILTER_STATUS,
			certificationCampaignStatusFilterCommand.execute, certificationCampaignStatusFilterCommand))
	const certificationCampaignNameFilterCommand = new CertificationCampaignNameFilterCommand()
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.CAMPAIGN_FILTER_NAME,
			certificationCampaignNameFilterCommand.execute, certificationCampaignNameFilterCommand))


	const editServiceDeskTimeCheckConfiguration = new EditServiceDeskTimeCheckConfiguration()
	context.subscriptions.push(
		vscode.commands.registerCommand(commands.EDIT_SERVICE_DESK_INTEGRATIONS_STATUS_CHECK_CONFIGURATION,
			editServiceDeskTimeCheckConfiguration.execute, editServiceDeskTimeCheckConfiguration))


	// MCP Server
	const mcpServerManager = new McpServerManager(context, tenantService);
	mcpServerManager.initialize()


	let api = {
		getRoots(): Array<TenantInfo | FolderTreeNode> {
			return tenantService.getRoots()
		},
		getChildren(id: string | undefined): Array<TenantInfo | FolderTreeNode> | undefined {
			if (id) {
				return tenantService.getChildren(id)
			}
			return undefined;
		},
		registerTreeUpdate(o: Observer<TenantServiceEventType, any>): void {
			tenantService.registerObserver(TenantServiceEventType.updateTree, o)
		},
		moveNode(nodeIdToMove: string, targetFolderId?: string): void {
			tenantService.move(nodeIdToMove, targetFolderId)
			iscTreeDataProvider.refresh()
		},
		async getAccessToken(tenantId: string): Promise<string> {
			return (await SailPointISCAuthenticationProvider.getInstance().getSessionByTenant(tenantId)).accessToken
		},
		isTenantReadonly(tenantId: string): boolean {
			return isTenantReadonly(tenantService, tenantId)
		},
	};
	// 'export' public api-surface
	return api;

}

// this method is called when your extension is deactivated
export function deactivate() { }


