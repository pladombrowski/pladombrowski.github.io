import{ak as T,U as b,T as S}from"./index-B-ip1IHn.js";function I(n){return{documentTypeId:n.documentTypeId,code:n.code,name:n.name,aliases:n.aliases,enabled:n.enabled,mandatory:n.mandatory,mandatoryFile:n.mandatoryFile,order:n.order,displayName:n.displayName}}function w(n){return n.map(I)}function D(n,e){return e===n.enabled?n:e?{...n,enabled:!0,mandatory:!1,mandatoryFile:!1}:{...n,enabled:!1,mandatory:!1,mandatoryFile:!1}}function E(n,e){return!n.enabled||e===n.mandatory?n:e?{...n,mandatory:!0}:{...n,mandatory:!1,mandatoryFile:!1}}function x(n,e){return!n.enabled||!n.mandatory||e===n.mandatoryFile?n:{...n,mandatoryFile:e}}function _(n){const e=n.name.trim();for(const a of n.aliases){const t=a.trim();if(t&&t!==e)return t}return null}function C(n){const e=n.name.trim(),a=_(n);return[...new Set([e,a].filter(t=>!!t))]}function A(n){const e=n.name.trim();if(n.displayName==="alias"){const a=n.aliases.map(t=>t.trim()).find(t=>t!==""&&t!==e);if(a)return a}return n.name}function J(n){return A(n)}function O(n,e){const a=e.trim(),t=a&&a===_(n)?"alias":"name";return t===n.displayName?n:{...n,displayName:t}}const N=["enabled","mandatory","mandatoryFile","order","displayName"];function $(n,e){const a=new Map(e.map(r=>[r.documentTypeId,r])),t=[];for(const r of n){const i=a.get(r.documentTypeId);if(!i)continue;const o={};for(const s of N)r[s]!==i[s]&&(o[s]=r[s]);o.enabled!==void 0&&(o.mandatory=r.mandatory,o.mandatoryFile=r.mandatoryFile),Object.keys(o).length>0&&t.push({documentTypeId:r.documentTypeId,fields:o})}return t}const l={endpoint:b.hailaJavaGraphqlEndpoint,timeoutMs:3e4},h=`
  query DocumentTypeSettings(
    $p_workspace_id: String!
    $p_session_ambiente_id: String
  ) {
    prod_document_type_settings_json(
      p_workspace_id: $p_workspace_id
      p_session_ambiente_id: $p_session_ambiente_id
    ) {
      json
    }
  }
`,k=`
  mutation DocumentTypeSettingsSave(
    $input: ProdDocumentTypeSettingsSaveJsonPInput
  ) {
    prod_document_type_settings_save_json(p_input: $input) {
      json
    }
  }
`;function c(n){return!n||typeof n!="object"||Array.isArray(n)?null:n}function u(n){if(typeof n!="string")return n;const e=n.trim();if(!e)return null;try{return JSON.parse(e)}catch{return null}}function p(n){if(Array.isArray(n)){if(n.length===0)return null;const a=c(n[0]);return a?u("json"in a?a.json:a):null}const e=c(n);return e?u("json"in e?e.json:e):null}function m(n){if(typeof n!="string")return null;const e=n.trim();return e||null}function y(n){return Array.isArray(n)?n.filter(e=>typeof e=="string"):[]}function F(n){const e=c(n);if(!e)return null;const a=String(e.documentTypeId??"").trim();if(!a)return null;const t=typeof e.order=="number"?e.order:Number(e.order),r=String(e.name??"").trim(),i=y(e.aliases),o=i.some(g=>{const d=g.trim();return d!==""&&d!==r}),s=e.displayName==="alias"&&o?"alias":"name";return{documentTypeId:a,code:String(e.code??"").trim(),name:r,aliases:i,countryCodes:y(e.countryCodes),mask:m(e.mask),personType:m(e.personType),validationRegex:m(e.validationRegex),defaultEnabled:e.defaultEnabled===!0,enabled:e.enabled===!0,mandatory:e.mandatory===!0,mandatoryFile:e.mandatoryFile===!0,order:Number.isFinite(t)?t:0,displayName:s}}function f(n){const e=c(n)??{},a=(Array.isArray(e.fields)?e.fields:[]).map(F).filter(t=>t!==null).sort((t,r)=>t.order-r.order||t.name.localeCompare(r.name));return{workspaceId:String(e.workspaceId??"").trim(),fields:a}}const M={async listFields(n,e){const a=n.trim();if(!a)return[];const t=await S(h,{p_workspace_id:a,p_session_ambiente_id:e?.trim()||null},l),r=p(t.prod_document_type_settings_json);return f(r).fields},async saveChanges(n){const e=n.workspaceId.trim();if(!e)return[];const a=await T(k,{input:{workspaceId:e,sessionWorkspaceId:n.sessionAmbienteId?.trim()||null,changes:n.changes}},l),t=p(a.prod_document_type_settings_save_json);return f(t).fields}};export{C as a,$ as b,D as c,A as d,J as e,E as f,x as g,O as h,w as t,M as w};
