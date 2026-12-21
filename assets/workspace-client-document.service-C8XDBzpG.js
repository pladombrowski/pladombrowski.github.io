import{ak as p,U as m,T as f}from"./index-CFyNd9bO.js";const l={endpoint:m.hailaJavaGraphqlEndpoint,timeoutMs:3e4},k=`
  query WorkspaceClientDocumentSettings(
    $p_workspace_id: String!
    $p_session_ambiente_id: String
  ) {
    prod_workspace_client_document_settings_json(
      p_workspace_id: $p_workspace_id
      p_session_ambiente_id: $p_session_ambiente_id
    ) {
      json
    }
  }
`,y=`
  mutation WorkspaceClientDocumentSettingsSave(
    $input: ProdWorkspaceClientDocumentSettingsSaveJsonPInput
  ) {
    prod_workspace_client_document_settings_save_json(p_input: $input) {
      json
    }
  }
`,I=`
  mutation WorkspaceClientDocumentosUpsert(
    $input: ProdWorkspaceClientDocumentosUpsertJsonPInput
  ) {
    prod_workspace_client_documentos_upsert_json(p_input: $input) {
      json
    }
  }
`;function i(t){return!t||typeof t!="object"||Array.isArray(t)?null:t}function u(t){if(typeof t!="string")return t;const e=t.trim();if(!e)return null;try{return JSON.parse(e)}catch{return null}}function d(t){if(Array.isArray(t)){if(t.length===0)return null;const n=i(t[0]);return n?u("json"in n?n.json:n):null}const e=i(t);return e?u("json"in e?e.json:e):null}function c(t){if(typeof t!="string")return null;const e=t.trim();return e||null}function w(t){const e=i(t);if(!e)return null;const n=String(e.templateId??"").trim();if(!n)return null;const r=typeof e.order=="number"?e.order:Number(e.order);return{templateId:n,fieldId:c(e.fieldId),label:String(e.label??"").trim()||"Documento",mask:c(e.mask),personType:c(e.personType),validationRegex:c(e.validationRegex),enabled:e.enabled===!0,mandatory:e.mandatory===!0,mandatoryFile:e.mandatoryFile===!0,order:Number.isFinite(r)?r:0}}function _(t){const e=i(t)??{},n=(Array.isArray(e.fields)?e.fields:[]).map(w).filter(r=>r!==null).sort((r,o)=>r.order-o.order||r.label.localeCompare(o.label));return{workspaceId:String(e.workspaceId??"").trim(),fields:n}}const j={async listFields(t,e){const n=t.trim();if(!n)return[];const r=await f(k,{p_workspace_id:n,p_session_ambiente_id:e?.trim()||null},l),o=d(r.prod_workspace_client_document_settings_json);return _(o).fields},async saveFields(t){const e=t.workspaceId.trim();if(!e)return[];const n=await p(y,{input:{workspaceId:e,sessionWorkspaceId:t.sessionAmbienteId?.trim()||null,fields:t.fields}},l),r=d(n.prod_workspace_client_document_settings_save_json);return _(r).fields},async saveClientDocuments(t){const e=t.workspaceId.trim(),n=t.workspaceClientId.trim();if(!e||!n)return!1;const r=t.documents.map(s=>{const a={templateId:s.templateId.trim(),value:s.value};return s.sync!==void 0&&(a.sync=s.sync),s.type!==void 0&&(a.type=s.type),s.fileUploadIds!==void 0&&(a.fileUploadIds=s.fileUploadIds),a}),o=await p(I,{input:{workspaceId:e,workspaceClientId:n,sessionWorkspaceId:t.sessionWorkspaceId?.trim()||null,documents:r}},l);return i(d(o.prod_workspace_client_documentos_upsert_json))?.ok===!0}};export{j as w};
