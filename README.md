# SailPoint Identity Security Cloud for Visual Studio Code

> This extension is not developed, maintained or supported by SailPoint.
> It is a community effort to help manage Identity Security Cloud from Visual Studio Code.

The SailPoint Identity Security Cloud extension makes it easy to:

- Connect to several tenants
- Import and export config of a tenant
- Edit access request, public identities, password, and org configuration for a tenant
- View, edit, aggregate, test, peek, ping, clone, or reset sources
- View, create, edit, delete, clone, and test transforms
- View, create, edit, delete provisioning policies of a source
- View, create, edit, delete schemas of a source
- View, edit privilege classification and criteria of a source
- View, edit machine account subtypes and their approval of a source
- View, edit, enable, disable, export, import workflows and view execution history
- View, create, edit, delete connector rules and export/import the script of a rule
- View, export cloud rules (JSON, script, or XML)
- View, edit, delete service desk integrations
- View, edit, delete identity profiles and lifecycle states, and refreshes all the identities under a profile
- Import/Export Accounts (import for delimited files only), uncorrelated accounts, entitlement details
- View, enable, disable, unlock, aggregate, or remove accounts
- View, edit, create, delete, export, import access profiles
- View, edit, create, delete, export, import roles, and dimensions
- View, edit, create, delete, export, import forms
- View, edit, create, delete search attribute config
- View, edit, create, delete identity attribute
- View, trigger attribute sync or process, delete identities
- View identity access (roles, access profiles, entitlements), grant access, and revoke access
- View identity audit events
- Track access request status after grant or revoke
- Reveal matching identity in the tree when filtering identities
- View, edit, create, delete applications
- View, report, escalate, send reminders, reassign to access item owners or reassign based on a file, approve in bulk certification campaigns
- View, edit, delete Machine Identities
- View, edit, create, delete General and SoD policies
- View, edit, create, delete Segments


## Installation

Go to the extension menu or press `Ctrl`+`Shift`+`X` and look for the extension "Identity Security Cloud". Click on the button `Install`.

The VSIX can be installed from the extension menu. Press `Ctrl`+`Shift`+`X` and in the menu, click `Install from VSIX...`.

## Add new tenant

The extension supports several tenants.

Open the **Command Palette** with `Ctrl+Shift+P` (Windows or Linux) or `Cmd+Shift+P` (macOS) to find the command "ISC: Add tenant...".

Alternatively, you can click on the `+` in the SailPoint view.

You can add a tenant by using a Personal Access Token (PAT), a short-lived access token (like one you can get from https://yourtenant.identitynow.com/ui/session), or **OAuth Code**.

**OAuth Code** signs you in through the browser, the same way as the SailPoint CLI. The extension opens the tenant sign-in page. After you grant access, [developer.sailpoint.com/sailapps](https://developer.sailpoint.com/sailapps) shows a confirmation code and a one-time code. Check that the confirmation code matches the one in VS Code, then paste the one-time code. The extension exchanges that code for an access token and refreshes it automatically. No client ID or client secret is stored.

![Add tenant](https://raw.githubusercontent.com/yannick-beot-sp/vscode-sailpoint-identitynow/main/resources/readme/add-tenant.gif)

It is also possible to add a tenant by using the following URIs:
`vscode://yannick-beot-sp.vscode-sailpoint-identitynow/addtenant?tenantName=company&accessToken=eyJh...&authenticationMethod=AccessToken` or
`vscode://yannick-beot-sp.vscode-sailpoint-identitynow/addtenant?tenantName=company&clientId=***&clientSecret=***&authenticationMethod=PersonalAccessToken`.

## Import and export the config of a tenant

In the **SailPoint view**, right-click on a tenant to import or export config.

![Import/export config](https://raw.githubusercontent.com/yannick-beot-sp/vscode-sailpoint-identitynow/main/resources/readme/import-export-treeview.png)

You can also export a single source, rule, identity profile or transform by right-clicking it and choosing "Export sp-config...".

![Import/export config](https://raw.githubusercontent.com/yannick-beot-sp/vscode-sailpoint-identitynow/main/resources/readme/export-node.png)

Or, from the **Command Palette**, find the command "ISC: Import config..." or "ISC: Export config...".

![Import/export config](https://raw.githubusercontent.com/yannick-beot-sp/vscode-sailpoint-identitynow/main/resources/readme/import-export-palette.png)

![Export config](https://raw.githubusercontent.com/yannick-beot-sp/vscode-sailpoint-identitynow/main/resources/readme/export-config.gif)

Finally, you can right-click a JSON file in the explorer to import it.

![Import/export config](https://raw.githubusercontent.com/yannick-beot-sp/vscode-sailpoint-identitynow/main/resources/readme/import-file.png)

## Rule management

The extension allows you to manage rules and upload the script to a new or existing rule:

![Export config](https://raw.githubusercontent.com/yannick-beot-sp/vscode-sailpoint-identitynow/main/resources/readme/rules-management.gif)

## Notification templates

The extension lists the notification templates of a tenant in the tree view: product defaults and tenant customizations, with a customization replacing the default that shares its key, medium and locale. The label is the template name; the medium (Email, Slack or Teams) is the item description. The folder can be refreshed, and the list can be filtered locally by text or by medium. Opening a template shows its JSON; saving it updates the template in the tenant.

For e-mail templates, the **Edit body (HTML)** action opens just the `body` as a standalone HTML document. When format-on-open is enabled, the editor formats the HTML with your formatter and settings. A live preview is rendered beside the editor. Saving writes the body back. Use **Preview body** to open the preview on its own. **Send test email** asks for a recipient and sends the stored template through `sendTestNotification`. Unsaved editor changes can be saved first so the test includes them.

Related settings: `vscode-sailpoint-identitynow.notificationTemplates.formatBodyOnOpen`, `vscode-sailpoint-identitynow.notificationTemplates.previewBodyOnOpen`.

## Workflow management

Export and Import workflows automatically:

- Remove the properties `created`, `creator`, `modified`, `modifiedBy`, and `owner`
- Nullify any value that starts with `$.secrets.`

"Open in Web UI" opens the workflow in the read-only view if it is enabled, and in the editor if it is disabled.

The extension allows you to test the workflow:

![Export config](https://raw.githubusercontent.com/yannick-beot-sp/vscode-sailpoint-identitynow/main/resources/readme/test-workflow.gif)

## Snippets

![Snippets for transforms](https://raw.githubusercontent.com/yannick-beot-sp/vscode-sailpoint-identitynow/main/resources/readme/snippet-transforms.gif)

### Transforms

This extension includes the following snippets for transforms:

| Trigger            | Content                          |
| ------------------ | -------------------------------- |
| `tr-acc`           | Account Attribute                |
| `tr-b64-dec`       | Base64 Decode                    |
| `tr-b64-enc`       | Base64 Encode                    |
| `tr-concat`        | Concatenation                    |
| `tr-cond`          | Conditional                      |
| `tr-date-comp`     | Date Compare                     |
| `tr-date-format`   | Date Format                      |
| `tr-date-math`     | Date Math                        |
| `tr-diacritic`     | Decompose Diacritial Marks       |
| `tr-phone`         | E164 Phone                       |
| `tr-first`         | First Valid                      |
| `tr-rand-string`   | Generate Random String           |
| `tr-end`           | Get End of String                |
| `tr-refattr`       | Get Reference Identity Attribute |
| `tr-id`            | Identity Attribute               |
| `tr-indexof`       | Index Of                         |
| `tr-iso3166`       | ISO3166                          |
| `tr-last-index`    | Last Index Of                    |
| `tr-leftpad`       | Left Pad                         |
| `tr-lookup`        | Lookup                           |
| `tr-lower`         | Lower                            |
| `tr-norm`          | Name Normalizer                  |
| `tr-rand-alphanum` | Random Alphanumeric              |
| `tr-rand-num`      | Random Numeric                   |
| `tr-ref`           | Reference                        |
| `tr-replace`       | Replace                          |
| `tr-replace-all`   | Replace All                      |
| `tr-rightpad`      | Right Pad                        |
| `tr-rule`          | Rule                             |
| `tr-split`         | Split                            |
| `tr-static`        | Static                           |
| `tr-sub`           | Substring                        |
| `tr-trim`          | Trim                             |
| `tr-upper`         | Upper                            |
| `tr-uuid`          | UUID Generator                   |

### Schema

This extension includes the following snippets for schemas:

| Trigger         | Content             |
| --------------- | ------------------- |
| `New schema`    | Create a new schema |
| `New attribute` | Add new attribute   |

### Provisioning Policies

This extension includes the following snippets for schemas:

| Trigger                   | Content                          |
| ------------------------- | -------------------------------- |
| `New provisioning policy` | Create a new provisioning policy |
| `New field`               | Create a new field               |

### Forms

This extension includes the following snippets for forms:

| Trigger          | Content                 |
| ---------------- | ----------------------- |
| `New Form Input` | Create a new form input |

### Public Identities Configuration

This extension includes the following snippets for the Public Identities Configuration:

| Trigger                  | Content                                 |
| ------------------------ | --------------------------------------- |
| `New identity attribute` | Create a new identity attribute mapping |

## Import format

### Access Profiles

The following table provides the expected column for the CSV to import Access Profiles:

| Header                               | M[*] | Description                                                                                                                                                                | Default Value |
| ------------------------------------ | ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| `name`                               | Yes  | Name of the access profile                                                                                                                                                 |               |
| `owner`                              | Yes  | Owner of the access profile                                                                                                                                                |               |
| `additionalOwners`                   | No   | Additional owners (identity names or IDs), separated by `;`. Maximum 10 identities. Mutually exclusive with `additionalOwnerGovernanceGroup`.                              |               |
| `additionalOwnerGovernanceGroup`     | No   | Additional owners as a single governance group name. Mutually exclusive with `additionalOwners`.                                                                           | `null`        |
| `source`                             | Yes  | Source associated with the access profile                                                                                                                                  |               |
| `description`                        | No   | Description of the access profile                                                                                                                                          | `null`        |
| `enabled`                            | No   | Is the access profile enabled?                                                                                                                                             | `false`       |
| `requestable`                        | No   | Is the access profile requestable?                                                                                                                                         | `false`       |
| `commentsRequired`                   | No   | Require comments when the user requests access                                                                                                                             | `false`       |
| `denialCommentsRequired`             | No   | Require comments when a reviewer denies the request                                                                                                                        | `false`       |
| `approvalSchemes`                    | No   | List of reviewers among `APP_OWNER`, `OWNER`, `SOURCE_OWNER`, `MANAGER`,`ALL_OWNERS`, `ADDITIONAL_OWNER`, `GOVERNANCE_GROUP:<name>`, or `WORKFLOW:<name>` separated by `;` |               |
| `reauthorizationRequired`            | No   | Indicates whether reauthorization is required for the request.                                                                                                             | `false`       |
| `requireEndDate`                     | No   | Indicates whether the requester of the containing object must provide access end date.                                                                                     | `false`       |
| `maxPermittedAccessDurationValue`    | No   | The numeric value representing the amount of time, which is defined in the timeUnit.                                                                                       |               |
| `maxPermittedAccessDurationTimeUnit` | No   | The unit of time that corresponds to the value among `HOURS`, `DAYS`, `WEEKS`, or `MONTHS`.                                                                                |               |
| `revokeApprovalSchemes`              | No   | List of reviewers among `APP_OWNER`, `OWNER`, `SOURCE_OWNER`, `MANAGER`, `GOVERNANCE_GROUP:<name>`, or `WORKFLOW:<name>` separated by `;`                                  |               |
| `form`                               | No   | Name of the form to display during access request. Left empty for no form                                                                                                  |               |
| `entitlements`                       | No   | Entitlements of the access profile                                                                                                                                         |               |
| `metadata`                           | No   | Metadata of the access profile (cf. below for format)                                                                                                                      |               |

[*]: ## "Mandatory"

### Roles

The following table provides the expected column for the CSV to import Roles:

| Header                               | M[*] | Description                                                                                                                                    | Default Value |
| ------------------------------------ | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| `name`                               | Yes  | Name of the role                                                                                                                               |               |
| `owner`                              | Yes  | Owner of the role                                                                                                                              |               |
| `additionalOwners`                   | No   | Additional owners (identity names or IDs), separated by ;. Maximum 10 identities. Mutually exclusive with `additionalOwnerGovernanceGroup`.    |               |
| `additionalOwnerGovernanceGroup`     | No   | Additional owners as a single governance group name. Mutually exclusive with `additionalOwners`.                                               | `null`        |
| `description`                        | No   | Description of the role                                                                                                                        | `null`        |
| `enabled`                            | No   | Is the role enabled?                                                                                                                           | `false`       |
| `requestable`                        | No   | Is the role requestable?                                                                                                                       | `false`       |
| `commentsRequired`                   | No   | Require comments when the user requests access                                                                                                 | `false`       |
| `denialCommentsRequired`             | No   | Require comments when a reviewer denies the request                                                                                            | `false`       |
| `approvalSchemes`                    | No   | List of reviewers among `OWNER`, `MANAGER`, `ALL_OWNERS`, `ADDITIONAL_OWNER`, `GOVERNANCE_GROUP:<name>`, or `WORKFLOW:<name>` separated by `;` |               |
| `reauthorizationRequired`            | No   | Indicates whether reauthorization is required for the request.                                                                                 | `false`       |
| `requireEndDate`                     | No   | Indicates whether the requester of the containing object must provide access end date.                                                         | `false`       |
| `maxPermittedAccessDurationValue`    | No   | The numeric value representing the amount of time, which is defined in the timeUnit.                                                           |               |
| `maxPermittedAccessDurationTimeUnit` | No   | The unit of time that corresponds to the value among `HOURS`, `DAYS`, `WEEKS`, or `MONTHS`.                                                    |               |
| `revokeCommentsRequired`             | No   | Require comments when the user requests revocation                                                                                             | `false`       |
| `revokeDenialCommentsRequired`       | No   | Require comments when a reviewer denies the revocation request                                                                                 | `false`       |
| `revokeApprovalSchemes`              | No   | List of reviewers among `OWNER`, `MANAGER`, `GOVERNANCE_GROUP:<name>`, or `WORKFLOW:<name>` separated by `;`                                   |               |
| `form`                               | No   | Name of the form to display during access request. Left empty for no form                                                                      |               |
| `entitlements`                       | No   | List of entitlements                                                                                                                           |               |
| `accessProfiles`                     | No   | List of access profiles                                                                                                                        |               |
| `membershipCriteria`                 | No   | Membership criteria for automatic assignment (cf. below for format)                                                                            |               |
| `dimensional`                        | No   | Is the role dynamic? Does it support dimensions?                                                                                               | `false`       |
| `dimensionAttributes`                | No   | List of attributes used for dimension, separated by `;`                                                                                        |               |
| `metadata`                           | No   | Metadata of the role (cf. below for format)                                                                                                    |               |

#### Approval Schemes Format

Approval schemes (`approvalSchemes` and `revokeApprovalSchemes`) are exported and imported using the following format:

- **Standard approvers**: Use enum values directly
  - For Access Profiles: `APP_OWNER`, `OWNER`, `SOURCE_OWNER`, `MANAGER`, `ALL_OWNERS`, `ADDITIONAL_OWNER`
  - For Roles: `OWNER`, `MANAGER`, `ALL_OWNERS`, `ADDITIONAL_OWNER`
- **Governance Groups**: Use the prefix format `GOVERNANCE_GROUP:<Group Name>`
- **Workflows**: Use the prefix format `WORKFLOW:<Workflow Name>`
- **Separator**: Semicolon (`;`)

**Example**:

```csv
approvalSchemes: MANAGER;GOVERNANCE_GROUP:My Approval Group;WORKFLOW:My Approval Workflow;OWNER
```

**Backward Compatibility**:
Older exports without prefixes (e.g., `My Approval Group`) are still supported during import and will be treated as Governance Groups.

#### Entitlements Format

Entitlements are exported and imported with the following format to ensure uniqueness:

- **Access Profiles**: Use the format `<attribute>|<entitlement name>`
  - Example: `groups|All_Users;groups|campusAccess`
  - The attribute field identifies the type of entitlement (e.g., `groups`, `permissions`, `roles`)

- **Roles**: Use the format `<source name>|<attribute>|<entitlement name>`
  - Example: `Active Directory|groups|SupplyChain;Active Directory|groups|TCOMControls`
  - The source name is required because roles can have entitlements from multiple sources

- **Separator**: Semicolon (`;`) separates multiple entitlements
- **Format**: Pipe character (`|`) separates the components

**Examples**:

```csv
# Access Profile entitlements
entitlements: groups|All_Users;permissions|Read;permissions|Write

# Role entitlements
entitlements: Active Directory|groups|Accounting;HR System|permissions|ViewEmployee
```

**Backward Compatibility**:
Older exports without the attribute field are still supported during import:

- **Access Profiles**: Format `<entitlement name>` (e.g., `All_Users;campusAccess`)
- **Roles**: Format `<source name>|<entitlement name>` (e.g., `Active Directory|SupplyChain`)

These legacy formats will be automatically detected and processed correctly during import.

#### Dimensions

The following table provides the expected column for the CSV to import Roles:

| Header               | M[*] | Description                                                         | Default Value |
| -------------------- | ---- | ------------------------------------------------------------------- | ------------- |
| `name`               | Yes  | Name of the dimension                                               |               |
| `roleName`           | Yes  | Name of the role                                                    |               |
| `description`        | No   | Description of the role                                             | `null`        |
| `entitlements`       | No   | List of entitlements                                                |               |
| `accessProfiles`     | No   | List of access profiles                                             |               |
| `membershipCriteria` | No   | Membership criteria for automatic assignment (cf. below for format) |               |

#### Membership criteria

`membershipCriteria` follows _kind of_ SCIM filters

> NOTE: For **Dimensions**, membership criteria only supports identity attributes (no account attribute nor entitlement) and only the `eq` and `in` operators. Multiple values for the same attribute (via `or` or `in`) are grouped together, and multiple attributes are always combined with `and`. 

##### Attributes

There are 3 kind of attributes:

- **Identity Attribute**: the format is `identity.{attribute name}`. Ex: `identity.cloudLifecycleState`, `identity.type`, etc.
- **Account Attribute**: the format is `{source name}.attribute.{attribute name}`. If the source name contains space, the source name must be put between quotes or double-quotes
- **Entitlements**: the format is `{source name}.entitlement.{attribute name}`. If the source name contains space, the source name must be put between quotes or double-quotes

##### Attribute operators

| Operator | Description      |
| -------- | ---------------- |
| eq       | equals           |
| ne       | not equals       |
| co       | contains         |
| sw       | starts with      |
| ew       | ends with        |
| in       | in               |
| gt       | greater than     |
| ge       | greater or equal |
| lt       | less than        |
| le       | less or equal    |

##### Logical operators

| Operator | Description   |
| -------- | ------------- |
| and      | Logical "and" |
| or       | Logical "or"  |

##### Values

Values must be within `"` or `'`.

##### Grouping

Expressions can be grouped by using parenthesis.
Parenthesis are mandatory for 3-level expression but are optional otherwise.

##### Examples

Here are a few examples extracted from the unit tests:

```
identity.department eq 'Customer Service' and identity.cloudLifecycleState eq 'active'
'Active Directory'.entitlement.memberOf eq 'CN=Accounting,OU=Groups,OU=Demo,DC=seri,DC=sailpointdemo,DC=com' and 'Active Directory'.attribute.departmentNumber eq '1234'
(identity.department eq 'Customer Service' and identity.cloudLifecycleState eq 'active') or (identity.cloudLifecycleState eq 'active' and identity.jobTitle co 'Accounts Payable Analyst')

## For dimensions:
identity.country eq 'FR'
identity.country eq 'ES' or identity.country eq 'EN'
identity.country eq 'BE' and identity.department eq 'Accounting'
(identity.country eq 'DE' or identity.country eq 'SE') and (identity.department eq 'Accounting' or identity.department eq 'Finance')
```

#### Metadata

The metadata column will be exported as or will be imported as:

```
<technicalName1>:<value1>,<value2>;<technicalName2>:<value3>
```

> NOTE: Only technical names and values are used.
>
> For custom metadata attribute and values, it's just the Camel Case of the display name. e.g. Domain->`domain`, Back Office->`backOffice`
>
> Default metadata starts with isc. For instance, "Access Type"'s technical name is `iscAccessType`

### Entitlement Details

The following table provides the expected columns for the CSV to import entitlement details (metadata updates):

| Header                           | M[*] | Description                                                                                                                                 | Default Value |
| -------------------------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| `attributeName`                  | Yes  | Entitlement attribute name                                                                                                                  |               |
| `attributeValue`                 | Yes  | Entitlement attribute value                                                                                                                 |               |
| `schema`                         | Yes  | Entitlement schema/object type                                                                                                              |               |
| `displayName`                    | No   | Entitlement display name                                                                                                                    |               |
| `description`                    | No   | Entitlement description                                                                                                                     |               |
| `requestable`                    | No   | Whether entitlement is requestable                                                                                                          |               |
| `owner`                          | No   | Primary owner (identity alias or ID)                                                                                                        |               |
| `additionalOwners`               | No   | Additional owners (identity names or IDs), separated by ;. Maximum 10 identities. Mutually exclusive with `additionalOwnerGovernanceGroup`. |               |
| `additionalOwnerGovernanceGroup` | No   | Additional owners as a single governance group name. Mutually exclusive with `additionalOwners`.                                            | `null`        |
| `privileged`                     | No   | Whether entitlement is privileged                                                                                                           |               |

### Certification Campaign Custom Reviewers

The following table provides the expected column for the CSV to import Custom Reviewer logic:

| Header              | M[*]                                             | Description                                                                                           | Supported Values                                   |
| ------------------- | ------------------------------------------------ | ----------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `reviewerAttribute` | Yes                                              | Identity attribute used to identify the defined reviewer                                              | `id\|name\|email`                                  |
| `reviewerValue`     | Yes                                              | The value of identity attribute for the defined reviewer (e.g. the email address of the reviewer)     |                                                    |
| `itemType`          | Yes                                              | The type of object to scope the reviewer's review items                                               | `IDENTITY\|ENTITLEMENT\|ACCESS_PROFILE\|ROLE\|ALL` |
| `itemSelectorType`  | Yes, unless itemType=ALL                         | The type of selector used to define the reviewer's scope                                              | `id\|name\|query\|all`[**]                         |
| `itemSelectorValue` | Yes, unless itemType=ALL or itemSelectorType=all | The value of the selector used to define the reviewer's scope (e.g. a valid entitlement Search Query) |                                                    |

[**]: ## "`itemSelectorType=name` is not supported with `itemType=ENTITLEMENT`"

#### Examples

Here are a few valid examples:

```
reviewerAttribute,reviewerValue,itemType,itemSelectorType,itemSelectorValue
id,8e5c35894e124e81859f59030f3c4d56,IDENTITY,id,8e5c358d7a124e81859f59030f3c67ae
name,Adam.Kennedy,IDENTITY,query,"attributes.department:""Asset Management"""
email,Alan.Bandero@sailpointdemo.com,ENTITLEMENT,query,"source.name:""Active Directory"" AND privileged:true"
name,Aaron.Nichols,ACCESS_PROFILE,name,"Accounts Payable Access"
email,Anne.Arnold@sailpointdemo.com,ROLE,query,*
email,Anne.Arnold@sailpointdemo.com,ENTITLEMENT,all,
email,Anne.Arnold@sailpointdemo.com,ALL,,
```

### Certification Campaign Report

The report provides a detailed overview of user access rights, including roles, access profiles, and entitlements. Auditors gain a comprehensive understanding of who has access to critical systems and data, enabling them to assess compliance with regulatory requirements and internal policies.

below are the campaign report headers:

```
"Campaign Name","Reviewer Name","Reviewer Email","Identity Name","Review Completed","Review Item ID","Item Review Completed","New Access","Reviewer Decision","Reviewer Comments","Access Type","Role Name","Role Description","Access Profile Name","Access Profile Description","Access Profile Privileged","Entitlement Name","Entitlement Description","Entitlement Privileged","Entitlement Attribute Value","Entitlement Source Schema Object Type","Entitlement Source Name","Entitlement Account Native ID","Entitlement Account Name"
```

You need to configure the path where the report will be exported

### Send Reminder Notification To Reviewers

Copy this below Workflow JSON to a file and save it as `.json` file like: `SendReminderNotificationToReviewersWorkflow.json`

```
{
	"name": "Sends Reminder Notification To Reviewers",
	"description": "Sends Reminder Notification To Reviewers With Pending Items",
	"modified": "2024-11-20T13:05:27.631277905Z",
	"definition": {
		"start": "Send Email",
		"steps": {
			"End Step - Success": {
				"displayName": "End",
				"type": "success"
			},
			"Send Email": {
				"actionId": "sp:send-email",
				"attributes": {
					"body": "<p>Dear {{$.trigger.input.reviewerName}},</p>\n<p>This is a reminder that you have pending certification items requiring your action in the <strong>{{$.trigger.input.campaignName}}</strong> certification campaign.</p>\n<p>Here are your current review progress details:</p>\n<ul>\n<li><strong>Pending Items: </strong>{{$.trigger.input.pendingItems<br>}}</li>\n<li><strong>Pending Identities</strong>: {{$.trigger.input.pendingIdentities}}</li>\n<li><strong>Completed Decisions</strong>: {{$.trigger.input.completedDecisions}}&nbsp;</li>\n<li><strong>Completed Identities</strong>: {{$.trigger.input.completedIdentities}}</li>\n</ul>\n<p>Please note that the due date for completing your reviews is <strong>{{$.trigger.input.dueDate}}</strong>.</p>\n<p>To avoid delays and escalations, Please&nbsp;complete your remaining reviews.</p>\n<p>If you have any questions or need assistance, feel free to contact us.</p>\n<p>Thank you,<br>The Certification Review Team</p>",
					"context": null,
					"from": "",
					"fromEmail": "reviews@company.com",
					"recipientEmailList.$": "$.trigger.input.reviewerEmail",
					"recipientEmails": "$.trigger.reviewerEmail",
					"subject": "Action Required: Pending Items in {{$.trigger.input.campaignName}} Certification"
				},
				"displayName": "Send Reminder Notification",
				"nextStep": "End Step - Success",
				"type": "action",
				"versionNumber": 2
			}
		}
	},
	"trigger": {
		"type": "EXTERNAL",
		"attributes": {
			"clientId": "948fca73-4169-45c5-bbe1-06fc1f2b0a43",
			"url": "/beta/workflows/execute/external/d2062dca-14ac-461d-94bc-daaf25af799c"
		}
	}
}
```

- Login to your ISC tenant as an Admin
- Navigate to Admin -> Workflows -> New Workflow -> Upload File
- Upload the workflow JSON file, then click on "Continue to Build"
- In the builder click on External Trigger node -> + New Access Token
- Save the client ID, client secret as you will need them to later in the SailPoint ISC extension
- Click on the "Send Reminder Notification" node to update the notification template.
- Save the workflow and enable it

The external JSON trigger is:

```
{
  input:
    {
      reviewerName: reviewerName,
      reviewerId: reviewerId,
      reviewerEmail: reviewerEmail,
      campaignName: campaignName,
      completedDecisions: completedDecisions,
      totalDecisions: totalDecisions,
      pendingItems: pendingItems,
      completedIdentities: completedIdentities,
      totalIdentities: totalIdentities,
      pendingIdentities: pendingIdentities,
      dueDate: certificationDueDate
    }
}
```

## MCP Server

The extension includes a built-in [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) server that exposes SailPoint ISC resources and operations to AI assistants (such as Claude). Enable it via the `vscode-sailpoint-identitynow.mCP.enabled` setting.

### Tenants

| Tool            | Description                                                                         |
| --------------- | ----------------------------------------------------------------------------------- |
| `listTenants`   | List all configured tenants with their display name, domain name, and base API URL. |
| `getTenantInfo` | Get the display name, domain name, and base API URL for a specific tenant.          |

### Identities

| Tool                     | Description                                                                                                                |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| `searchIdentities`       | Search identities. Returns id, name, and email for each matching identity.                                                 |
| `getIdentity`            | Get the full details of an identity by name or ID. Returns attributes, accounts, entitlements, access profiles, and roles. |
| `listIdentityAttributes` | List all identity attributes defined in the tenant. Returns name and display name for each attribute.                      |

### Sources

| Tool               | Description                                                                                  |
| ------------------ | -------------------------------------------------------------------------------------------- |
| `listSources`      | List all sources for a given tenant. Returns the id, name and connector name of each source. |
| `getSourceSchemas` | Get the schemas of a source by name or ID.                                                   |

### Entitlements

| Tool                 | Description                                                                                                                                                |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `searchEntitlements` | Search entitlements. Returns id, name, displayName, source, attribute, requestable, privileged, and tags for each match. Supports offset-based pagination. |

### Access Profiles

| Tool                   | Description                                                                                                                                                                |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `searchAccessProfiles` | Search access profiles. Returns id, name, description, enabled, requestable, owner, source, entitlements, apps, and tags for each match. Supports offset-based pagination. |
| `createAccessProfile`  | Create a new access profile. Specify name, source, owner, and optionally description, enabled flag, requestable flag, and entitlement IDs.                                 |
| `updateAccessProfile`  | Update an existing access profile using JSON Patch. Identify it by id or name, then specify only the fields to change.                                                     |

### Roles

| Tool          | Description                                                                                                                                                  |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `searchRoles` | Search roles. Returns id, name, description, enabled, requestable, owner, and tags for each match. Supports offset-based pagination.                         |
| `createRole`  | Create a new role. Specify name, owner, and optionally description, requestable flag, entitlement IDs, access profile names or IDs, and membership criteria. |
| `updateRole`  | Update an existing role using JSON Patch. Identify it by id or name, then specify only the fields to change.                                                 |

### Forms

| Tool         | Description                                                                                                                                          |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `listForms`  | List all form definitions for a given tenant. Returns id, name, description, owner, created, and modified for each form.                             |
| `getForm`    | Get the details of a form definition by GUID or name.                                                                                                |
| `createForm` | Create a new form definition. Specify the form name, owner (identity alias or ID), and optionally a description.                                     |
| `updateForm` | Update an existing form definition using JSON Patch. Identify it by GUID or name, then specify only the fields to change (name, description, owner). |
| `deleteForm` | Delete a form definition by GUID or name.                                                                                                            |

### Transforms

| Tool                | Description                                                                                                                      |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `listTransforms`    | List all transforms for a given tenant.                                                                                          |
| `getTransform`      | Get the full details of a transform by name or ID.                                                                               |
| `createTransform`   | Create a new transform for a given tenant.                                                                                       |
| `updateTransform`   | Update the attributes of an existing transform by name or ID. The transform name and type cannot be changed.                     |
| `deleteTransform`   | Delete an existing transform by name. Fails if the transform is still referenced by an Identity Profile mapping.                 |
| `evaluateTransform` | Evaluate a transform for a given identity. Returns the computed value or error messages if the transform could not be evaluated. |

### Workflows

| Tool                | Description                                                                                                                           |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `listWorkflows`     | List all workflows for a given tenant.                                                                                                |
| `getWorkflow`       | Get the full details of a workflow by name or ID.                                                                                     |
| `createWorkflow`    | Create a new workflow for a given tenant. Workflows are always created in a disabled state.                                           |
| `updateWorkflow`    | Update a workflow by name or ID using a full replacement (PUT). Fetch the workflow first if you need to preserve existing fields.     |
| `deleteWorkflow`    | Delete a workflow by name or ID.                                                                                                      |
| `setWorkflowStatus` | Enable or disable a workflow by name or ID.                                                                                           |
| `testWorkflow`      | Test a workflow with an optional payload. Waits for the execution to finish and returns a summary of all activities and their status. |

### Search

| Tool                      | Description                                                                                                                                                    |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `searchAuditEvents`       | Search audit events. Returns id, action, type, actor, target, status, technicalName, and more for each matching event. Supports offset-based pagination.       |
| `searchAccountActivities` | Search account activities. Returns id, action, status, stage, requester, recipient, trackingNumber, and more for each match. Supports offset-based pagination. |

### Identity Profiles

| Tool                        | Description                                                          |
| --------------------------- | -------------------------------------------------------------------- |
| `listIdentityProfile`       | List all identity profiles for a given tenant.                       |
| `getIdentityProfile`        | Get the details of a single identity profile by name or ID.          |
| `createIdentityProfile`     | Create a new identity profile.                                       |
| `setIdentityProfileMapping` | "Add or update an identity attribute mapping on an identity profile. |

## Extension Settings

The extension supports the following settings:

- `vscode-sailpoint-identitynow.report.accessProfiles.filename`: Define the pattern for the folder to export access profiles.
  - Default value: `%x/reports/%T-AccessProfiles-%y%M%d-%h%m%s.csv`
- `vscode-sailpoint-identitynow.report.accounts.filename`: Define the pattern for the folder to export accounts.
  - Default value: `%x/reports/%T-%S-Accounts-%y%M%d-%h%m%s.csv`
- `vscode-sailpoint-identitynow.report.uncorrelatedAccounts.filename`: Define the pattern for the folder to export uncorrelated accounts.
  - Default value: `%x/reports/%T-%S-Uncorrelated-Accounts-%y%M%d-%h%m%s.csv`
- `vscode-sailpoint-identitynow.report.entitlements.filename`: Define the pattern for the folder to export entitlement details.
  - Default value: `%x/reports/%T-%S-Entitlements-%y%M%d-%h%m%s.csv`
- `vscode-sailpoint-identitynow.report.roles.filename`: Define the pattern for the folder to export roles.
  - Default value: `%x/reports/%T-Roles-%y%M%d-%h%m%s.csv`
- `vscode-sailpoint-identitynow.sP-Config.singleResource.filename`: Define the pattern for the SP-Config file of a single resource (Source, Identity Profile, Connector Rule, or Transform).
  - Default value: `%x/exportedObjects/identitynowconfig-%t-%S-%y%M%d-%h%m%s.json`
- `vscode-sailpoint-identitynow.sP-Config.singleFile.filename`: Define the pattern for the SP-Config file as a single file for multiple resources
  - Default value: `%x/exportedObjects/identitynowconfig-%t-%y%M%d-%h%m%s.json`
- `vscode-sailpoint-identitynow.sP-Config.multipleFiles.folder`: Define the pattern for the SP-Config folder as multiple files for multiple resources. This folder is proposed.
  - Default value: `%x/exportedObjects`
- `vscode-sailpoint-identitynow.sP-Config.multipleFiles.filename`: Define the pattern for the SP-Config filename as multiple files for multiple resources. It will be concatenated to the export folder. These filenames are not confirmed.
  - Default value: `%o/%S.json`
- `vscode-sailpoint-identitynow.export.forms.filename`: Define the pattern to export forms from a tenant
  - Default value: `%x/Forms/Forms-%t-%y%M%d-%h%m%s.json`
- `vscode-sailpoint-identitynow.export.form.filename`: Define the pattern to export a single form from a tenant
  - Default value: `%x/Forms/Form-%t-%S-%y%M%d-%h%m%s.json`
- `vscode-sailpoint-identitynow.export.workflow.filename`: Define the pattern to export a single workflow from a tenant
  - Default value: `%x/Workflows/Workflow-%t-%S-%y%M%d-%h%m%s.json`
- `vscode-sailpoint-identitynow.export.cloudRule.filename`: Define the pattern to export a cloud rule as XML
  - Default value: `%x/exportedObjects/cloud-rules/%t-%S-%y%M%d-%h%m%s.xml`
- `vscode-sailpoint-identitynow.export.cloudRule.script.filename`: Define the pattern to export a cloud rule script
  - Default value: `%x/exportedObjects/cloud-rule-scripts/%t-%S-%y%M%d-%h%m%s.bsh`
- `vscode-sailpoint-identitynow.treeView.pagination`: Define the number of roles and access profiles that are displayed in the tree view
  - Default value: 100
- `vscode-sailpoint-identitynow.treeView.revealOnEditorChange`: Automatically reveal the corresponding object in the ISC tree view each time the active editor changes.
  - Default value: `true`
- `vscode-sailpoint-identitynow.report.campaigns.filename`: Define the pattern for the folder to export access profiles.
  - Default value: `%x/reports/%T-Campaign-%S-%y%M%d-%h%m%s.csv`
- `vscode-sailpoint-identitynow.mCP.enabled`: Enable the MCP server for ISC.
  - Default value: `false`
- `vscode-sailpoint-identitynow.mCP.port`: Port for the MCP HTTP server. 0 = auto-assign a free port.
  - Default value: `0`
- `vscode-sailpoint-identitynow.notificationTemplates.formatBodyOnOpen`: Automatically format the HTML with the editor's formatter when opening a notification template body with "Edit body (HTML)". Indentation and formatting rules follow your editor settings.
  - Default value: `true`
- `vscode-sailpoint-identitynow.notificationTemplates.previewBodyOnOpen`: Open a live rendered preview beside the editor when opening a notification template body with "Edit body (HTML)".
  - Default value: `true`

The patterns defined above use the following tokens:

- `%u`: User Home Dir
- `%w`: Workspace folder
- `%x`: Either workspace folder if defined, or home dir
- `%d`: Day
- `%M`: Month
- `%y`: Year
- `%h`: Hour
- `%m`: Minute
- `%s`: Second
- `%t`: Tenant name
- `%T`: Tenant display name
- `%o`: Object type
- `%S`: Source name for source-based report or object name

## Release Notes

### Unreleased

### 1.3.35

- New command "Request Access" for identities, equivalent to the "Request Access" button of the "Manage Access" view
- New command "Delete with dependencies..." for sources: lists what will be deleted with the source.
- New command "Manage accounts" for sources allowing to list the accounts of a source , enable/disable/unlock/reload/deletion accounts, (re)correlation to an identity and, for Delimited File sources, account creation and edition
- Access Profiles and Roles: export and import of the optional access request form in the new `form` column (form name)
- Source name as the description for Access Profiles
- New command to clone Forms and Workflows
- "Open in Web UI" for workflows opens the read-only view when the workflow is enabled and the editor otherwise

### 1.3.34

- Segments are listed in the tree view. They can be created, edited and deleted. 
- The content of a segment is shown below it, by type (access profiles, entitlements and roles). Items can be added to or removed from a segment
- SoD policies (conflicting access based) are listed in the tree view. They can be created, edited and deleted
- General policies (SoD policies of type `GENERAL`) have their own folder in the tree view. They can be created, edited and deleted, and opened in the Web UI
- Connector name as a description for sources
- Tree items ordered alphabetically
- Drag and drop of a tenant failed when that tenant had already been expanded
- Importing a comma-separated CSV failed when Excel removed quotes around fields that contain semicolons (cf. [#176](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/176))
- Local transform evaluation (everything is computed in the extension, so results may differ from ISC):
  - Velocity templates in `static` transforms, with the Java String methods missing from JavaScript (`length()`, `equals()`, `equalsIgnoreCase()`, `contains()`, etc.)
  - `dateMath`, `displayName`, `rfc5646` and `iso3166` transforms
  - All the `dateFormat` formats: `ISO8601`, `LDAP`, `PEOPLE_SOFT`, `EPOCH_TIME_JAVA`, `EPOCH_TIME_WIN32` and Java `SimpleDateFormat` patterns. Dates are evaluated in UTC
  - `accountAttribute` options: `accountFilter`, `accountPropertyFilter`, `accountSortAttribute`, `accountSortDescending` and `accountReturnFirstLink`
  - `ignoreErrors` in `firstValid` and `static`
  - The input can be read from an account attribute of the identity
  - The identity is searched and picked from a list
  - "Test Again" reuses the last input, account attribute and identity query
  - "Show Trace" shows every evaluated transform with its input and result, and the warnings about unknown attributes
  - Errors give the path of the nested transform that failed
  - The input and the identity are asked once per evaluation
  - `conditional` only evaluates the selected branch, and `firstValid` stops at the first non-null value
  - `split` with `throws` raises an error, and string transforms return null for a null input
  - `e164phone` parses phone numbers with libphonenumber-js, and returns null for invalid numbers
  - `usernameGenerator` explains why it cannot be evaluated locally
  - `identityAttribute` and `getReferenceIdentityAttribute` with the manager always failed
  - Nested transforms overwrote the input of their parent
  - `rule` transforms failed at the top level
  - `leftPad`, `rightPad`, `lastIndexOf`, `reference`, `substring`, `randomAlphaNumeric` and `randomNumeric` gave wrong results or errors in some cases
  - `e164phone` kept national prefixes, e.g. `06...` in France gave `+3306...`
  - API errors were not reported

### 1.3.33

- URI Path changed to display the tenant name
- Renaming a tenant did not update its name in the tree view
- Aggregate datasets and remove its aggregated objects
- Show datasets, resources, and their commands for sources. Resources and datasets open as read-only
- When adding a tenant, a URL is accepted and its hostname is used as the tenant FQDN

### 1.3.32

- Add identity panel to view roles, access profiles, and entitlements for an identity by [@henrique-quintino-sp](https://github.com/henrique-quintino-sp) (cf. [#168](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/pull/168))
- Allow to request or revoke access from the identity panel and add access request status panel with live reload to monitor the request [@henrique-quintino-sp](https://github.com/henrique-quintino-sp) (cf. [#168](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/pull/168))
- Add identity events panel to browse audit events [@henrique-quintino-sp](https://github.com/henrique-quintino-sp) (cf. [#168](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/pull/168))
- Add account commands: enable, disable, unlock, aggregate one, and remove (with guards for authoritative and system accounts) [@henrique-quintino-sp](https://github.com/henrique-quintino-sp) (cf. [#168](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/pull/168))
- Reveal and expand the matching identity node in the tree after an identity search [@henrique-quintino-sp](https://github.com/henrique-quintino-sp) (cf. [#168](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/pull/168))
- Add OAuth Code authentication when adding a tenant (cf. [#169](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/169))
- Notification Templates: browse and edit the notification templates of a tenant in the tree view, with preview and example values. Contribution of [@j-asper-a](https://github.com/j-asper-a) (cf. [#170](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/pull/170))
- Send a test e-mail for an e-mail notification template.
- Use ESM instead of CommonJS
- Use sailpoint-api-client SDK 2.x
- Error opening usageType 'CREATE_MACHINE_ACCOUNT' Provisioning Policies (cf. [#159](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/159))
- Error loading the extension on Windows (cf. [#172](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/172))

### 1.3.31

- Could not aggregate VA-based delimited file
- Sort lifecycle states for an identity profile by name
- Add support for cloud rules by [@animesh-tarodia-sp](https://github.com/animesh-tarodia-sp) (cf. [#163](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/pull/163))
- Export a cloud rule or a `.java`/`.bsh` file as XML
- Fix issue with role dimension pagination (cf. [#164](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/164))
- Issue when Importing Dimensions with bad entitlements (cf. [#160](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/160)). Fix issue with CacheService.

### 1.3.30

- Reassign ownership of artifacts to another identity
- Add support for Machine Identities
- Add support for Machine Account Subtypes and Approvals
- Add support for Privilege Classification and Criteria
- Add dependency graph for Sources, Transforms, and Identity Attributes
- Order dimensions by name
- Issue when importing dimension criteria with criteria on several identity attributes.

### 1.3.29

- Fix issue when updating roles with empty values (cf. [#147](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/147))
- Support of entitlements with attribute for dimension import
- Add MCP tools for forms (`listForms`, `getForm`, `createForm`, `updateForm`, `deleteForm`)
- Add MCP tools for identity profiles (`listIdentityProfile`, `getIdentityProfile`, `createIdentityProfile`, `setIdentityProfileMapping`)
- Add command for status bar to copy MCP URL

### 1.3.28

- Fix issue with loading SDK (cf. [#146](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/146))

### 1.3.27

- Fix issue when exporting SPConfig for chosen forms, segments or connector rules
- Add MCP Server

### Fixed

- Fix issue when exporting SPConfig for chosen forms, segments or connector rules

### 1.3.26

- Escape '\' when exporting and importing roles and access profiles
- Export and import additional owners for Access Profiles and Roles by [@nusrathdev](https://github.com/nusrathdev) (cf. [#138](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/pull/138))
- Export and import max duration config and reauthorization for Access Profiles and Roles
- Support of new approval steps (`ALL_OWNERS`, `ADDITIONAL_OWNER`)
- Update schema for additional owners and max duration.
- Update dependency for `axios`
- Update of roles and access profiles only take into account the columns provided. Mandatory columns are still mandatory (`source` for access profiles for instance)
- Export and import metadata for Entitlements

### 1.3.25

- Issue with creation of temporary file for peek command
- Publication to Open VSX Registry
- Update dependencies (mocha, diff, glob, ESLint, rimraf, axios, sailpoint-api-client)

### 1.3.24

- Add "Role Privileged" column in Campaign Status Report (cf. [#128](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/128))
- Add support for dynamic approval for roles and access profiles (cf. [#133](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/pull/133))
- Add support for entitlement type during import and export for roles and access profiles (cf. [#130](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/130))
- Force X-SailPoint-Experimental header for all deletion. Error while deleting applications.
- Escape newline for export and properly import "\n" (cf. [#129](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/129))
- Update dependencies (mocha)

### 1.3.23

- Add `dimensional` flag and attributes for dimention for role import and export
- Add support for metadata when importing or exporting Roles
- Roles can be updated when importing a CSV (cf. [#84](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/84))
- Access Profiles can be updated when importing a CSV (cf. [#84](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/84))
- Add support for metadata when importing or exporting Access Profiles
- Import/Export of dimensions for dimensional roles
- Edit org settings
- Update to use V2025 by default. Not all endpoints have been updated.
- Fix issue with Access Profile & Entitlement Pie Chart of a campaign (cf. [#125](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/125))
- Remove the cloning of password when cloning a source

### 1.3.22

- Command to clone a transform
- Cloning a source now clones the encrypted credentials.
- Issue Attribute Sync Config export in multiple files if the source have been deleted (cf. [#123](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/123))

### 1.3.21

- Semantic errors do not display cause (cf. [#122](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/122))
- When exporting lifecycle states in multiple files, the name of the lifecycle state is prefixed with the name of the identity profile

### 1.3.20

- Add "Open in Web UI" command (cf. [#15](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/15))
- Add "Edit email settings" command for a tenant
- New command to evaluate transform in the cloud (cf. [#32](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/32))
- Include `input` in the template for substring transform

### 1.3.19

- Issue with missing role entitlements from campaign status report by [@mostafa-helmy-sp](https://github.com/mostafa-helmy-sp) (cf. [#120](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/120))
- Support recent enhancements to role assignment criteria (cf. [#119](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/119))
- Include `input` in the template for lookup transform

### 1.3.18

- Updated the SailPoint SDK (sailpoint-api-client) from v1.4.15 to v1.6.2 by [@mostafa-helmy-sp](https://github.com/mostafa-helmy-sp) (cf. [#118](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/pull/118))
- Updated certification campaign commands to use V2025 APIs by [@mostafa-helmy-sp](https://github.com/mostafa-helmy-sp) (cf. [#118](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/pull/118))
- Add status in the list of workflow executions
- Add logger class for SAP HR
- Issue with duplicate review summaries when reassigning to access owners by [@mostafa-helmy-sp](https://github.com/mostafa-helmy-sp) (cf. [#118](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/pull/118)) (SAASTRIAGE-7886)
- Fix path matching for identities that prevented from saving public identities config

### 1.3.17

- New command to import account without optimization
- Remove aggregation commands from delimited files

### 1.3.16

- Issue when policy provisioning name is empty (cf. [#113](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/113)).
- Can choose forms to export or import
- Support bulk approval in certification campaign by [@mostafa-helmy-sp](https://github.com/mostafa-helmy-sp) (cf. [#115](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/pull/115))
- Enhance performance and progress report for certification reassignment (owner and custom) by [@mostafa-helmy-sp](https://github.com/mostafa-helmy-sp) (cf. [#115](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/pull/115))

### 1.3.15

- Can upload entitlements for a Delimited file
- Can upload a configuration to Configuration Hub
- Support for folders in the tree view
- Add external API: other extension can call a predefined set of method

### 1.3.14

- When exporting roles through SP-Config, it's possible to choose which selectively.
- Allow number in schema name
- Issue with special characters when exporting config to multiple files (cf. [#108](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/108))

### 1.3.13

- Add a new command to update the Time Check Configuration for Service Desk Integrations on the "Service Desk" node
- Add support for Connector Rule and Cloud Rule support (cf. [#104](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/104))
- Add new icon for applications
- Can add several access profiles at once in an application
- Upgrade sailpoint-api-client dependency to 1.4.15
- Refactoring of access review reassignment
- Refresh of Access Profiles after adding applications
- Reassignment of access review to access owner was failing in case of self-reassignment
- Could not modify an app if an app was disabled in the request center

### 1.3.12

- Typo in source reset information message (cf. [#105](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/105))
- When exporting form definitions, the property usedBy is emptied
- Forms with same id between tenant was causing an error

### 1.3.11

- During tenant creation, if the FQDN was not correctly entered, it generates an error. If the FQDN is not resolved, the error is not retryable. (cf. [#103](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/103))

### 1.3.10

- Fix issue when enabling log

### 1.3.9

- List all transforms instead of the first 250 (cf. [#96](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/96))
- Error thrown when workflows have the same id in 2 different tenants (cf. [#101](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/101))

### 1.3.8

- Viewing a workflow does not bring statistics as this can cause timeouts.
- Support of certifications with the help of [@mostafa-helmy-sp](https://github.com/mostafa-helmy-sp) and [@bassem-mohamed-sp](https://github.com/bassem-mohamed-sp):
  - Dashboard
  - Escalation
  - Reminders
  - Report
  - Automatic reassignment to access item owners
  - Custom reassignment
- Fix axios-retry not working

### 1.3.7

- Removed filtering on sources since CC API is decommissioned

### 1.3.6

- Restore command to add new Search Attribute Configuration

### 1.3.5

- Changed axios interceptor for better error management (cf. [#92](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/92))

### 1.3.4

- Fix authentication provider multi account support (as part of [VSCode September's release](https://code.visualstudio.com/updates/v1_94#_change-an-extensions-account-preference)) (cf. [#94](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/94))

### 1.3.3

- Add User Agent
- Add transform evaluation support for `decomposeDiacriticalMarks` (cf. [#90](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/90)) by [@Semperverus](https://github.com/Semperverus)
- Add new command to enable logging
- Fixed dependency (axios, micromatch)
- Refactored code due to [#36](https://github.com/sailpoint-oss/typescript-sdk/issues/36)
- Removed Workflow Tester view due to webview-ui-toolkit deprecation (cf. https://github.com/microsoft/vscode-webview-ui-toolkit/issues/561)
- Add support for Applications
- Error with session management (cf. [#93](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/93))

### 1.3.2

- Updated schema for lifecycle state (`identityState`)
- Filtering server-side for uncorrelated accounts
- Added transforms "RFC5646" and "Display Name" (cf. [#87](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/87))
- Add validation of read-only during SP-Config import
- Can create or delete an identity attribute (cf. [#83](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/83))
- Fixed issue during the account reset (cf. [#85](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/85))

### 1.3.1

- 429 Too Many Requests error during export or import of roles and access profiles (cf. [#82](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/82))
- Role and Access Profile imports are now cancellable

### 1.3.0

- Update for source aggregation and reset to leverage beta endpoints instead of CC endpoints
- Add searching and viewing identities by [@henrique-quintino-sp](https://github.com/henrique-quintino-sp) (cf. [#74](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/pull/74))
- Add attribute sync, process and delete command on identities by [@henrique-quintino-sp](https://github.com/henrique-quintino-sp) (cf. [#74](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/pull/74))
- Fixed normalizeNames (cf. [#73](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/73))
- Lock tenant as read-only to prevent any change (cf. [#75](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/75) and [#81](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/pull/81))
- Fixed with generate digit token to use the username and not the account name
- Automatically update workflow if its status is changed
- Fixed case where a single entitlement or single access profiles is returned during role creation

### 1.2.0

- Add new command to edit connector rule (Edit script)
- Changing IdentityNow to Identity Security Cloud/ISC
- Logging every call to ISC
- Catch error message if peek objects fails

### 1.1.0

- Edit Password Org Config
- Generate a digit token for password reset
- 404 error when sources had '/' in their name (cf. [#71](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/71))

### 1.0.4

- New attempt to publish extension
- Refactoring of IdentityNowTreeItem.ts and fixed refreshing issue with Workflows
- Non-matching schema for lifecycle states

### 1.0.3

- Publication issue

### 1.0.2

- Could not open Identity Attributes from several tenants (cf. [#69](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/69))

### 1.0.1

- Transform not correctly saved (cf. [#68](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/68))

### 1.0.0

- Import/Export entitlements for roles

### 0.0.30

- Add support for Search attribute config (cf. [#64](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/64))
- Add support for Identity Attributes

### 0.0.29

- Display warning if file is too big (cf. [#66](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/66))
- Export/Import workflows (cf. [#57](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/57))
- Edit Public Identities Config
- Edit Access Request Configuration
- Can export everything with SP-Config (cf. [#56](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/56))
- Can select cloud rules for export with SP-Config
- Add IDENTITY_OBJECT_CONFIG as an importable object from SP-Config

### 0.0.28

- Add support for Forms
- Clone a source (cf. [#60](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/60))

### 0.0.27

- Export of roles and access profiles without owner
- Fix pagination during export of roles and access

### 0.0.26

- Add the command "Ping Cluster" on sources by [@henrique-quintino-sp](https://github.com/henrique-quintino-sp) (cf. [#61](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/pull/61))
- Export of roles was failing due to 1-level Membership Criteria
- Pagination during export
- In some unknown condition, source may not have a name. In such case, the source is filtered

### 0.0.25

- Add test connection (cf. [#58](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/58))
- Add peek objects on a source (cf. [#59](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/59))

### 0.0.24

- View, edit, create, delete, export, import access profiles with the help of [@richastral](https://github.com/richastral) (cf. [#55](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/pull/55))
- View, edit, create, delete, export, import roles with the help of [@richastral](https://github.com/richastral) (cf. [#55](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/pull/55))
- Upgrade sailpoint-api-client dependency
- Honor delimiter parameter for account export
- Add better error message when resetting a source fails (cf. [#54](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/54))

### 0.0.23

- Issue when importing SP-Config: when selecting items, the list of object Ids was not properly sent
- Issue when refreshing identities of an identity profile (cf. [#53](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/53))

### 0.0.22

- Provide the ability to create provisioning policy for something else than the CREATE policy (cf. [#29](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/29))
- Issue when creating a provisioning policy (cf. [#52](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/52))

### 0.0.21

- Revert bundle (cf. [#51](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/51))

### 0.0.20

- Issue with fetch (cf. [#50](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/50))
- Remove dependency to client-oauth2, isomorphic-fetch, isomorphic-form-data
- Relies on axios and sailpoint-api-client wherever it is possible
- Better error management for SPConfig import and object type displayed for import
- Workflow icon not properly updated after enabling or disabling the workflow

### 0.0.19

- New command: Aggregation of entitlements
- Settings for export path, including SP Config
- New command: Export of accounts
- New command: Export of uncorrelated accounts
- New command: Export of entitlement details
- New command: Import of accounts
- New command: Import of uncorrelated accounts
- New command: Import of entitlement details
- Better error management of SPConfig Import and message info
- List transforms by name while exporting SP-Config

### 0.0.18

- Export was not creating folders recursively
- Update schema for identity profiles, life cycle states, and provisioning policies
- Update regexp for tenant name for short names

### 0.0.17

- Update length limit for connector rule names and provisioning policy name
- Update regexp for tenant name
- Fix TLS error when trying to get an access token

### 0.0.16

Almost Christmas!

- Capability to export a single source, rule, transform or identity profile from the tree view
- Capability to refine export from the command palette or from a tenant in the tree view
- Capability to import a sp-config
- Can refresh identities under an identity profile (cf. [#30](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/30))
- Fix error when exporting to file (cf. [#35](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/35))

### 0.0.15

- Add supports for Service Desk Integrations ([@fernando-delosrios-sp](https://github.com/fernando-delosrios-sp))
- Fix supports of UTF-8 values in transform (cf. [#33](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/33))

### 0.0.14

- Add 2 commands for sources: reset accounts and reset entitlements
- Add support for Identity Profiles
- Pagination for sources (cf. [#25](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/25))

### 0.0.13

- Regression on transform evaluation (cf. [#20](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/20))

### 0.0.12

- Possibility to add a tenant with an access token (cf. [#18](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/18))
- The extension have an URI handler (cf. [#17](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/17)). If a URL with the following format is called in the system, a tenant is added or updated: vscode://yannick-beot-sp.vscode-sailpoint-identitynow/addtenant?tenantName=XXX&accessToken=eyJh...&authenticationMethod=AccessToken

### 0.0.11

- Can rename tenant display name (cf. [#12](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/12))

### 0.0.9

- Support for connector rules: creation, deletion, update, export, import
- Aggregation without optimization was not working properly

### 0.0.8

Transforms for ever!

- New transforms (E.164 Phone, Random Alphanumeric Random Numeric, Replace All, Rule, UUID Generator), cf. [#8](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/pull/8)
- [#6](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/issues/6) update regexp for transform names

### 0.0.7

Transforms are the best!

Added:

- Add step to creation of transform to have a non-empty file
- If only 1 tenant, automatically selected in the workflow tester
- Added refresh buttons in the view
- Add the capacity to evaluate transforms [#7](https://github.com/yannick-beot-sp/vscode-sailpoint-identitynow/pull/7) thanks to [@cristian-grau-sp](https://github.com/cristian-grau-sp)

### 0.0.6

Fixed:

- Regexp for provisioning policy
- Issue #3 with new transform

### 0.0.5

Fixed:

- Regexp for tenant, with or without domain
- Remove PAT when removing tenant

### 0.0.4

- Fix regexp for PAT secret

### 0.0.3

Workflows for ever!

- Export of tenant config
- Add support for workflows
- Add workflow tester

### 0.0.2

Let's make transform great again!

- Add support for source schemas
- Add support for provision policies
- Add schema and snippets for source schemas
- Add schema and snippets for provisioning policies
- Add snippets for transforms

### 0.0.1

Initial internal release

- Add tenant with Personal Access Token (PAT) authentication
- Remove tenant
- Open Sources and Transforms
- Save Sources and Transforms
- Create Transform
- Remove Transform
