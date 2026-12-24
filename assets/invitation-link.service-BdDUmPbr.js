import{ak as k,T as I,a5 as $,U as E,f as R}from"./index-B6TBqe6H.js";import{r as L}from"./express-invite-AIILihhS.js";function j(n){const e=n.url??"";if(!e)return"";if(n.source==="legacy")return L(e,n.legacyHost);const t=n.panelOrigin?.trim()||n.legacyHost;return L(e,t)}function d(n){return n&&typeof n=="object"&&!Array.isArray(n)?n:null}function _(n){return Array.isArray(n)?n:[]}function o(n,e=""){return typeof n=="string"?n:e}function s(n){return typeof n=="string"&&n.trim()!==""?n:null}function w(n){if(typeof n!="string")return null;const e=n.trim();return e||null}function m(n){return typeof n=="number"&&Number.isFinite(n)?n:null}function u(n,e=!1){return typeof n=="boolean"?n:e}function v(n){return _(n).filter(e=>typeof e=="string")}function x(n){return n==="radio"||n==="dropdown"?n:null}function A(n){return o(n.documentTypeId).trim()||o(n.templateId).trim()}function G(n){const e=d(n);if(!e)return null;const t=o(e.key).trim(),r=o(e.type);if(!t||!r)return null;const i=d(e.export);return{key:t,fieldId:s(e.fieldId)??void 0,type:r,label:o(e.label,t),required:u(e.required),placeholder:s(e.placeholder),help:s(e.help),minLength:m(e.minLength),maxLength:m(e.maxLength),mask:s(e.mask),display:x(e.display),options:_(e.options).map(a=>{const p=d(a),f=o(p?.value).trim();return f?{value:f,label:o(p?.label,f)}:null}).filter(a=>a!==null),export:i?{enabled:u(i.enabled),clientCustomFieldId:s(i.clientCustomFieldId)??void 0,valueType:s(i.valueType)??void 0}:void 0}}function S(n){const e=d(n);return{version:m(e?.version)??1,fields:_(e?.fields).map(G).filter(t=>t!==null)}}function D(n){return Array.isArray(n)?n.map(e=>{const t=d(e);if(!t)return null;const r=A(t);if(!r)return null;const i=typeof t.order=="number"?t.order:Number(t.order);return{documentTypeId:r,code:w(t.code),label:o(t.label).trim()||"Documento",mask:w(t.mask),personType:w(t.personType),validationRegex:w(t.validationRegex),required:t.required===!0,requireFile:t.requireFile===!0,order:Number.isFinite(i)?i:0}}).filter(e=>e!==null).sort((e,t)=>e.order-t.order||e.label.localeCompare(t.label)):[]}function F(n){if(!Array.isArray(n))return[];const e=new Set;return n.map(t=>{const r=d(t);if(!r)return null;const i=A(r);return!i||e.has(i)?null:(e.add(i),{documentTypeId:i,required:r.required===!0,requireFile:r.requireFile===!0})}).filter(t=>t!==null)}function P(n){const e=d(n);if(!e)return null;const t=A(e);return t?{documentTypeId:t,value:o(e.value),fileUploadIds:v(e.fileUploadIds)}:null}function q(n){const e=d(n);if(!e)return null;const t=o(e.id).trim();if(!t)return null;const r=d(e.permission),i=d(e.template),a=e.requireDocuments===!0;return{id:t,source:o(e.source,"native")==="legacy"?"legacy":"native",readOnly:u(e.readOnly),senderWorkspaceId:o(e.senderWorkspaceId),name:o(e.name),description:s(e.description),status:o(e.status,"INACTIVE"),startsAt:s(e.startsAt),endsAt:s(e.endsAt),maxDependents:m(e.maxDependents),currentDependents:m(e.currentDependents)??0,initialStatus:o(e.initialStatus,"PENDING"),requireGroupSelect:u(e.requireGroupSelect),addOnGroupAsAdmin:u(e.addOnGroupAsAdmin),publicFlavor:s(e.publicFlavor),requireFaceRecognition:u(e.requireFaceRecognition),requireDocuments:a,documentRequirements:a?D(e.documentRequirements):[],allowedDomains:v(e.allowedDomains),allowedWorkspaceTypes:v(e.allowedWorkspaceTypes),permission:r?{id:o(r.id),name:o(r.name)}:null,groups:_(e.groups).map(p=>{const f=d(p),g=o(f?.id).trim();if(!g)return null;const h=s(f?.categoryName);return{id:g,name:o(f?.name,g),...h?{categoryName:h}:{},isPrivateUnit:f?.isPrivateUnit===!0}}).filter(p=>p!==null),excludedGroupIds:v(e.excludedGroupIds),formSchema:S(e.formSchema),template:i?{id:o(i.id),name:s(i.name),version:m(i.version)??0,syncMode:o(i.syncMode,"NONE"),missing:u(i.missing),diff:d(i.diff)??void 0}:null,url:o(e.url),createdAt:o(e.createdAt),updatedAt:o(e.updatedAt)}}function C(n){const e=d(n);if(!e)return null;const t=d(e.sender),r=e.requireDocuments===!0;return{source:o(e.source,"native")==="legacy"?"legacy":"native",available:e.available!==!1,reason:s(e.reason),name:o(e.name),description:s(e.description),sender:t?{id:o(t.id),brandingName:s(t.brandingName),legalName:s(t.legalName),logoPath:s(t.logoPath)}:null,approvalMode:o(e.approvalMode,"ACCEPTED"),startsAt:s(e.startsAt),endsAt:s(e.endsAt),requireGroupSelect:u(e.requireGroupSelect),requireFaceRecognition:u(e.requireFaceRecognition),requireDocuments:r,documentRequirements:r?D(e.documentRequirements):[],publicFlavor:s(e.publicFlavor),groups:_(e.groups).map(i=>{const a=d(i),p=o(a?.id).trim();return p?{id:p,name:o(a?.name,p),...a?.isPrivateUnit===!0?{isPrivateUnit:!0}:{}}:null}).filter(i=>i!==null),allowedWorkspaceTypes:v(e.allowedWorkspaceTypes),formSchema:S(e.formSchema)}}function b(n){const e=d(n)??{};return{description:s(e.description),maxDependents:m(e.maxDependents),initialStatus:o(e.initialStatus,"PENDING"),requireGroupSelect:u(e.requireGroupSelect),addOnGroupAsAdmin:u(e.addOnGroupAsAdmin),requireFaceRecognition:u(e.requireFaceRecognition),requireDocuments:e.requireDocuments===!0,documentRequirements:F(e.documentRequirements),allowedWorkspaceTypes:v(e.allowedWorkspaceTypes),allowedDomains:v(e.allowedDomains),permissionId:s(e.permissionId),formSchema:S(e.formSchema)}}function T(n){const e=d(n);if(!e)return null;const t=o(e.id).trim();return t?{id:t,ownerWorkspaceId:s(e.ownerWorkspaceId)??void 0,name:o(e.name),description:s(e.description),status:o(e.status,"DRAFT"),latestVersion:m(e.latestVersion)??0,draftConfig:b(e.draftConfig),latestConfig:e.latestConfig?b(e.latestConfig):null,versions:_(e.versions).map(r=>{const i=d(r)??{};return{version:m(i.version)??0,config:b(i.config),publishedAt:o(i.publishedAt)}}),updatedAt:s(e.updatedAt)??void 0}:null}function U(n){const e=d(n);if(!e)return null;const t=o(e.id).trim();if(!t)return null;const r=d(e.client)??{};return{id:t,workspaceId:o(e.workspaceId),workspaceClientId:o(e.workspaceClientId),workspaceLinkId:o(e.workspaceLinkId),formSchemaVersion:m(e.formSchemaVersion)??1,answers:d(e.answers)??{},documents:_(e.documents).map(P).filter(i=>i!==null),submittedAt:o(e.submittedAt),exportedAt:s(e.exportedAt),exportedFields:v(e.exportedFields),client:{id:o(r.id),type:o(r.type),firstName:s(r.firstName),lastName:s(r.lastName),email:s(r.email),brandingName:s(r.brandingName),legalName:s(r.legalName),phone:s(r.phone)},values:_(e.values).map(i=>{const a=d(i)??{};return{key:o(a.key),label:s(a.label),type:s(a.type),valueText:s(a.valueText),value:a.value}})}}function O(n){if(typeof n!="string")return n;try{return JSON.parse(n)}catch{return null}}function W(n){const e=d(O(n));if(!e)return[];const r=d(e.payload)??e;return _(r.items).map(i=>{const a=d(i),p=o(a?.id).trim();return p?{id:p,name:o(a?.name),complement:s(a?.complement),categoryName:s(a?.categoryName)}:null}).filter(i=>i!==null)}const l=E.hailaJavaGraphqlEndpoint;function y(n){if(Array.isArray(n)){if(n.length===0)return null;const e=n[0];if(!e||typeof e!="object"||Array.isArray(e))return null;const t=e;return"json"in t?t.json:t}if(n&&typeof n=="object"&&!Array.isArray(n)){const e=n;return"json"in e?e.json:n}return n}function c(n){let e=n;if(typeof e=="string")try{e=JSON.parse(e)}catch{e=null}if(!e||typeof e!="object")return{success:!1,payload:null,errors:["invalid response"]};const t=e,r=t.payload;return{success:t.success===!0,payload:r??null,errors:Array.isArray(t.errorMessages)?t.errorMessages.map(i=>String(i)):[]}}function N(n){return n.url?{...n,url:j({url:n.url,source:n.source,legacyHost:R.officialInviteWebUrl,panelOrigin:typeof window<"u"?window.location.origin:null})}:n}const V={async list(n,e){const t=await I(`
        query InvitationLinkList($p_workspace_id: String!, $p_session_ambiente_id: String) {
          prod_document_type_invitation_link_list_json(
            p_workspace_id: $p_workspace_id
            p_session_ambiente_id: $p_session_ambiente_id
          ) {
            json
          }
        }
      `,{p_workspace_id:n,p_session_ambiente_id:e??null},{endpoint:l}),r=c(y(t.prod_document_type_invitation_link_list_json));if(!r.success)throw new Error(r.errors[0]??"invitation link list failed");return(r.payload??[]).map(q).filter(i=>i!==null).map(N)},async get(n,e,t){const r=await I(`
        query InvitationLinkGet($p_workspace_id: String!, $p_invitation_link_id: String!, $p_session_ambiente_id: String) {
          prod_document_type_invitation_link_get_json(
            p_workspace_id: $p_workspace_id
            p_invitation_link_id: $p_invitation_link_id
            p_session_ambiente_id: $p_session_ambiente_id
          ) {
            json
          }
        }
      `,{p_workspace_id:n,p_invitation_link_id:e,p_session_ambiente_id:t??null},{endpoint:l}),i=c(y(r.prod_document_type_invitation_link_get_json)),a=q(i.payload);if(!i.success||!a)throw new Error(i.errors[0]??"invitation link get failed");return N(a)},async getPublic(n){const e=n.trim();if(!e)throw new Error("invitationLinkId required");const t=await $(`
        query InvitationDocumentTypeLinkGetPublic($invitationLinkId: String!) {
          invitation_documentTypeLinkGetPublic(invitationLinkId: $invitationLinkId)
        }
      `,{invitationLinkId:e},{endpoint:l}),r=c(t.invitation_documentTypeLinkGetPublic),i=C(r.payload);if(!r.success||!i)throw new Error(r.errors[0]??"invitation link public failed");return i},async publicUnits(n){const e=n.trim();if(!e)throw new Error("invitationLinkId required");const t=await $(`
        query InvitationLinkPublicUnits($invitationLinkId: String!) {
          invitation_linkPublicUnits(invitationLinkId: $invitationLinkId)
        }
      `,{invitationLinkId:e},{endpoint:l}),r=c(t.invitation_linkPublicUnits);if(!r.success)throw new Error(r.errors[0]??"invitation link units failed");return W(r.payload)},async accept(n){const e={invitationLinkId:n.invitationLinkId.trim(),workspaceId:n.workspaceId.trim(),answers:n.answers};n.userSelectedGroupId?.trim()&&(e.userSelectedGroupId=n.userSelectedGroupId.trim()),n.documents!==void 0&&(e.documents=n.documents);const t=await k(`
        mutation InvitationLinkAccept($p_invitation_link_id: String!, $p_input: Any!) {
          prod_document_type_invitation_link_accept_json(
            p_invitation_link_id: $p_invitation_link_id
            p_input: $p_input
          ) {
            json
          }
        }
      `,{p_invitation_link_id:n.invitationLinkId.trim(),p_input:e},{endpoint:l}),r=c(y(t.prod_document_type_invitation_link_accept_json));if(!r.success||!r.payload)throw new Error(r.errors[0]??"invitation link accept failed");const i=r.payload;return{invitationLinkId:String(i.invitationLinkId??""),workspaceId:String(i.workspaceId??""),workspaceClientId:String(i.workspaceClientId??""),workspaceLinkId:String(i.workspaceLinkId??""),responseId:String(i.responseId??""),status:String(i.status??"").trim().toUpperCase()}},async save(n){const e=await k(`
        mutation InvitationLinkSave($p_input: Any!) {
          prod_document_type_invitation_link_save_json(p_input: $p_input) {
            json
          }
        }
      `,{p_input:n},{endpoint:l}),t=c(y(e.prod_document_type_invitation_link_save_json));if(!t.success||!t.payload?.id)throw new Error(t.errors[0]??"invitation link save failed");return t.payload.id},async setStatus(n,e,t,r){const i=await k(`
        mutation InvitationLinkSetStatus($invitationLinkId: String!, $status: String!, $workspaceId: String!, $sessionAmbienteId: String) {
          invitation_linkSetStatus(invitationLinkId: $invitationLinkId, status: $status, workspaceId: $workspaceId, sessionAmbienteId: $sessionAmbienteId)
        }
      `,{invitationLinkId:n,status:e,workspaceId:t,sessionAmbienteId:r??null},{endpoint:l}),a=c(i.invitation_linkSetStatus);if(!a.success)throw new Error(a.errors[0]??"invitation link status failed")},async responses(n,e,t){const r=await I(`
        query InvitationLinkResponses($invitationLinkId: String!, $workspaceId: String!, $sessionAmbienteId: String) {
          invitation_linkResponses(invitationLinkId: $invitationLinkId, workspaceId: $workspaceId, sessionAmbienteId: $sessionAmbienteId)
        }
      `,{invitationLinkId:n,workspaceId:e,sessionAmbienteId:t??null},{endpoint:l}),i=c(r.invitation_linkResponses);if(!i.success)throw new Error(i.errors[0]??"invitation responses failed");return(i.payload??[]).map(U).filter(a=>a!==null)},async exportResponse(n){const e=await k(`
        mutation InvitationLinkResponseExport($input: Any!) {
          invitation_linkResponseExport(input: $input)
        }
      `,{input:n},{endpoint:l}),t=c(e.invitation_linkResponseExport);if(!t.success)throw new Error(t.errors[0]??"invitation response export failed");return t.payload},async templates(n,e){const t=await I(`
        query InvitationLinkTemplateList($workspaceId: String!, $sessionAmbienteId: String) {
          invitation_linkTemplateList(workspaceId: $workspaceId, sessionAmbienteId: $sessionAmbienteId)
        }
      `,{workspaceId:n,sessionAmbienteId:e??null},{endpoint:l}),r=c(t.invitation_linkTemplateList);if(!r.success)throw new Error(r.errors[0]??"invitation template list failed");return(r.payload??[]).map(T).filter(i=>i!==null)},async templateGet(n,e){const t=await I(`
        query InvitationLinkTemplateGet($templateId: String!, $sessionAmbienteId: String) {
          invitation_linkTemplateGet(templateId: $templateId, sessionAmbienteId: $sessionAmbienteId)
        }
      `,{templateId:n,sessionAmbienteId:e??null},{endpoint:l}),r=c(t.invitation_linkTemplateGet),i=T(r.payload);if(!r.success||!i)throw new Error(r.errors[0]??"invitation template get failed");return i},async templateSave(n){const e=await k(`
        mutation InvitationLinkTemplateSave($p_input: Any!) {
          prod_document_type_invitation_link_template_save_json(p_input: $p_input) {
            json
          }
        }
      `,{p_input:n},{endpoint:l}),t=c(y(e.prod_document_type_invitation_link_template_save_json));if(!t.success||!t.payload?.id)throw new Error(t.errors[0]??"invitation template save failed");return t.payload.id},async templatePublish(n,e,t){const r=await k(`
        mutation InvitationLinkTemplatePublish($p_template_id: String!, $p_workspace_id: String!, $p_session_ambiente_id: String) {
          prod_document_type_invitation_link_template_publish_json(
            p_template_id: $p_template_id
            p_workspace_id: $p_workspace_id
            p_session_ambiente_id: $p_session_ambiente_id
          ) {
            json
          }
        }
      `,{p_template_id:n,p_workspace_id:e,p_session_ambiente_id:t??null},{endpoint:l}),i=c(y(r.prod_document_type_invitation_link_template_publish_json));if(!i.success)throw new Error(i.errors[0]??"invitation template publish failed");return i.payload},async templateArchive(n,e,t){const r=await k(`
        mutation InvitationLinkTemplateArchive($templateId: String!, $workspaceId: String!, $sessionAmbienteId: String) {
          invitation_linkTemplateArchive(templateId: $templateId, workspaceId: $workspaceId, sessionAmbienteId: $sessionAmbienteId)
        }
      `,{templateId:n,workspaceId:e,sessionAmbienteId:t??null},{endpoint:l}),i=c(r.invitation_linkTemplateArchive);if(!i.success)throw new Error(i.errors[0]??"invitation template archive failed")}};export{V as i};
