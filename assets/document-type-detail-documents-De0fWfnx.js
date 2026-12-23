import{ak as u,U as k,a3 as c,T as l,aV as w}from"./index-DoIYtcTT.js";import{b as T,v as D}from"./document-files-BcbTijjX.js";const d={endpoint:k.hailaJavaGraphqlEndpoint,timeoutMs:3e4},S=`
  query DocumentTypeIntegratorPessoaDocumentosFields(
    $p_workspace_id: String!
    $p_type: String
    $p_session_workspace_id: String
  ) {
    prod_get_document_type_integrator_pessoa_documentos_fields_json(
      p_workspace_id: $p_workspace_id
      p_type: $p_type
      p_session_workspace_id: $p_session_workspace_id
    ) { json }
  }
`,E=`
  mutation DocumentTypeIntegratorPessoaDocumentos(
    $p_workspace_client_id: String!
    $p_session_workspace_id: String
  ) {
    prod_get_document_type_integrator_pessoa_documentos_json(
      p_workspace_client_id: $p_workspace_client_id
      p_session_workspace_id: $p_session_workspace_id
    ) { json }
  }
`,h=`
  mutation DocumentTypeIntegratorPessoaDocumentosSave(
    $input: ProdUpdateDocumentTypeIntegratorPessoaDocumentosJsonPInput
  ) {
    prod_update_document_type_integrator_pessoa_documentos_json(p_input: $input) { json }
  }
`,v=`
  query DocumentTypeManagerDocumentFields(
    $input: ProdGetDocumentTypeManagerDocumentFieldsJsonPInput
  ) {
    prod_get_document_type_manager_document_fields_json(p_input: $input) { json }
  }
`,A=`
  query DocumentTypeManagerWorkspaceClientDocuments(
    $input: ProdGetDocumentTypeManagerWorkspaceClientDocumentsJsonPInput
  ) {
    prod_get_document_type_manager_workspace_client_documents_json(p_input: $input) { json }
  }
`,F=`
  mutation DocumentTypeManagerWorkspaceClientDocumentsSave(
    $input: ProdUpdateDocumentTypeManagerWorkspaceClientDocumentsJsonPInput
  ) {
    prod_update_document_type_manager_workspace_client_documents_json(p_input: $input) { json }
  }
`;function a(t){return!t||typeof t!="object"||Array.isArray(t)?null:t}function _(t){if(typeof t!="string")return t;const e=t.trim();if(!e)return null;try{return JSON.parse(e)}catch{return null}}function p(t){if(Array.isArray(t)){if(t.length===0)return null;const n=a(t[0]);return n?_("json"in n?n.json:n):null}const e=a(t);return e?_("json"in e?e.json:e):null}function i(t){if(typeof t!="string")return null;const e=t.trim();return e||null}function j(t){const e=a(t);if(!e)return null;const n=String(e.documentTypeId??e.templateId??"").trim();if(!n)return null;const o=typeof e.order=="number"?e.order:Number(e.order);return{id:String(e.id??"").trim()||n,documentTypeId:n,code:i(e.code),label:String(e.label??"").trim()||"Documento",mandatory:e.mandatory===!0,mandatoryFile:e.mandatoryFile===!0,mask:i(e.mask),order:Number.isFinite(o)?o:0,personType:i(e.personType),validationRegex:i(e.validationRegex)}}function P(t){const e=a(t);if(!e)return null;const n=String(e.fileUploadId??e.file_upload_id??"").trim();return n?{id:String(e.id??"").trim()||n,fileUploadId:n,url:i(e.url),name:i(e.name)}:null}function C(t){const e=a(t);if(!e)return null;const n=String(e.documentTypeId??e.templateId??"").trim();return n?{id:String(e.id??"").trim(),documentTypeId:n,value:typeof e.value=="string"?e.value:"",sync:typeof e.sync=="string"&&e.sync.trim()?e.sync.trim():"REQUESTED",type:i(e.type),files:(Array.isArray(e.files)?e.files:[]).map(P).filter(o=>o!==null)}:null}function g(t){return(Array.isArray(t)?t:[]).map(j).filter(e=>e!==null).sort((e,n)=>e.order-n.order||e.label.localeCompare(n.label))}function y(t){const e=a(t)??{},n=g(e.fields);return{available:!!e.available||n.length>0,fields:n}}function f(t){const e=a(t);if(!e)return null;const n=String(e.workspaceClientId??"").trim();if(!n)return null;const o=g(e.fields),s=(Array.isArray(e.values)?e.values:[]).map(C).filter(r=>r!==null);return{workspaceClientId:n,type:String(e.type??"PERSON").trim().toUpperCase()||"PERSON",available:!!e.available||o.length>0,fields:o,values:s}}function I(t){return t.map(e=>({documentTypeId:e.documentTypeId.trim(),value:e.value,sync:e.sync.trim()||"REQUESTED",...e.type?{type:e.type}:{},...e.files!==void 0?{files:e.files.map(n=>n.id?{id:n.id,fileUploadId:n.fileUploadId}:{fileUploadId:n.fileUploadId})}:{}}))}const U={async integratorFields(t,e,n){const o=t.trim();if(!o)return{available:!1,fields:[]};try{const s=await l(S,{p_workspace_id:o,p_type:e||"PERSON",p_session_workspace_id:n?.trim()||null},d);return y(p(s.prod_get_document_type_integrator_pessoa_documentos_fields_json))}catch(s){throw new Error(c(s,"Falha ao carregar documentos"))}},async integratorGetDocuments(t,e){const n=t.trim();if(!n)return null;try{const o=await u(E,{p_workspace_client_id:n,p_session_workspace_id:e?.trim()||null},d);return f(p(o.prod_get_document_type_integrator_pessoa_documentos_json))}catch(o){throw new Error(c(o,"Falha ao carregar documentos"))}},async integratorSaveDocuments(t,e){const n=t.workspaceClientId.trim();if(!n)return!1;try{const o=await u(h,{input:w({workspaceClientId:n,documents:I(t.documents)},e)},d);return a(p(o.prod_update_document_type_integrator_pessoa_documentos_json))?.ok===!0}catch(o){throw new Error(c(o,"Falha ao salvar documentos"))}},async managerFields(t){const e=t.workspaceId.trim();if(!e)return{available:!1,fields:[]};try{const n=await l(v,{input:{workspaceId:e,type:t.type||"PERSON",sessionWorkspaceId:t.sessionWorkspaceId?.trim()||null}},d);return y(p(n.prod_get_document_type_manager_document_fields_json))}catch(n){throw new Error(c(n,"Falha ao carregar documentos"))}},async managerGetDocuments(t){const e=t.workspaceId.trim(),n=t.workspaceClientId.trim();if(!e||!n)return null;try{const o=await l(A,{input:{workspaceId:e,workspaceClientId:n,sessionWorkspaceId:t.sessionWorkspaceId?.trim()||null}},d);return f(p(o.prod_get_document_type_manager_workspace_client_documents_json))}catch(o){throw new Error(c(o,"Falha ao carregar documentos"))}},async managerSaveDocuments(t){const e=t.workspaceId.trim(),n=t.workspaceClientId.trim();if(!e||!n)return!1;try{const o=await u(F,{input:{workspaceId:e,workspaceClientId:n,sessionWorkspaceId:t.sessionWorkspaceId?.trim()||null,documents:I(t.documents)}},d);return a(p(o.prod_update_document_type_manager_workspace_client_documents_json))?.ok===!0}catch(o){throw new Error(c(o,"Falha ao salvar documentos"))}}};function $(t,e,n,o){const s={};for(const r of t){const m=D({mandatory:r.mandatory,mandatoryFile:r.mandatoryFile,mask:r.mask,code:r.code,validationRegex:r.validationRegex},e[r.documentTypeId]??"",(n[r.documentTypeId]??[]).length,{locked:o.isLocked(r)});m&&(s[r.documentTypeId]=o.translate(r,m))}return s}function N(t){return t.fields.map(e=>{const n=e.documentTypeId;return{documentTypeId:n,value:T(t.values[n]??"",e.mask,e.code),sync:t.syncFor(n)||"REQUESTED",...t.type?{type:t.type}:{},files:(t.files[n]??[]).filter(o=>!!o.fileUploadId).map(o=>o.id?{id:o.id,fileUploadId:o.fileUploadId}:{fileUploadId:o.fileUploadId})}})}async function W(t,e){if(await t.updateWorkspaceClient(e.profileInput),e.documents.length===0)return;if(!await t.managerSaveDocuments({workspaceId:e.workspaceId,workspaceClientId:e.workspaceClientId,sessionWorkspaceId:e.sessionWorkspaceId??null,documents:e.documents}))throw new Error(e.documentsSaveError)}export{$ as a,N as b,U as d,W as p};
