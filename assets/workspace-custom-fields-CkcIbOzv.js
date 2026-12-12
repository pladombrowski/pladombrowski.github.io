import{aj as y,T as $,S as I}from"./index-DQPgWm32.js";const v=["text","long_text","number","email","phone","date","document","select","multiselect","boolean"],m=$.hailaJavaGraphqlEndpoint,T=`
  query ClientWorkspaceCustomFieldList(
    $workspaceId: String!
    $personType: String
    $sessionAmbienteId: String
  ) {
    prod_workspace_custom_field_list(
      p_workspace_id: $workspaceId
      p_person_type: $personType
      p_session_ambiente_id: $sessionAmbienteId
    ) {
      json
    }
  }
`,D=`
  mutation ClientWorkspaceCustomFieldSave($input: Any!) {
    prod_workspace_custom_field_save(p_input: $input) {
      json
    }
  }
`,S=`
  mutation ClientWorkspaceCustomFieldArchive($input: Any!) {
    prod_workspace_custom_field_archive(p_input: $input) {
      json
    }
  }
`,O=`
  mutation ClientWorkspaceCustomFieldRestore(
    $workspaceId: String!
    $id: String!
    $sessionAmbienteId: String
  ) {
    prod_workspace_custom_field_restore(
      p_workspace_id: $workspaceId
      p_id: $id
      p_session_ambiente_id: $sessionAmbienteId
    ) {
      json
    }
  }
`,V=`
  query ClientWorkspaceCustomFieldForArea(
    $workspaceId: String!
    $area: String!
    $context: Any
    $sessionAmbienteId: String
  ) {
    prod_workspace_custom_field_for_area_json(
      p_workspace_id: $workspaceId
      p_area_code: $area
      p_context: $context
      p_session_ambiente_id: $sessionAmbienteId
    ) {
      json
    }
  }
`,x=`
  query ClientWorkspaceCustomFieldValueGet(
    $workspaceId: String!
    $area: String!
    $entityId: String!
    $sessionAmbienteId: String
  ) {
    prod_workspace_custom_field_value_get_json(
      p_workspace_id: $workspaceId
      p_area_code: $area
      p_entity_id: $entityId
      p_session_ambiente_id: $sessionAmbienteId
    ) {
      json
    }
  }
`,j=`
  mutation ClientWorkspaceCustomFieldValueSave($input: Any!) {
    prod_workspace_custom_field_value_save_json(p_input: $input) {
      json
    }
  }
`;function p(s){return s&&typeof s=="object"&&!Array.isArray(s)?s:null}function a(s){return typeof s=="string"&&s.trim()?s.trim():null}function f(s){return typeof s=="number"&&Number.isFinite(s)?s:null}function z(s){const e=Array.isArray(s)?s:s?[s]:[];return p(e[0])}function R(s){if(s&&typeof s=="object")return s;if(typeof s!="string")return null;const e=s.trim();if(!e.startsWith("{")&&!e.startsWith("["))return null;try{return JSON.parse(e)}catch{return null}}function q(s){const e=z(s);return p(R(e?.json))}function M(s){return Array.isArray(s.errorMessages)?s.errorMessages.filter(e=>typeof e=="string"):[]}function _(s,e){const r=q(s);if(!r)throw new Error(e);if(r.success!==!0)throw new Error(M(r)[0]??e);return r}function w(s){const e=a(s);return e&&v.includes(e)?e:"text"}function E(s){const e=a(s);return e==="dropdown"||e==="radio"?e:null}function C(s){return Array.isArray(s)?s.map(e=>p(e)).filter(e=>e!==null).map(e=>({value:a(e.value)??"",label:a(e.label)??"",...e.active===!1?{active:!1}:{}})).filter(e=>e.value!==""&&e.label!==""):[]}function W(s){return Array.isArray(s)?s.map(e=>p(e)).filter(e=>e!==null).map(e=>({area:a(e.area)??"",restriction:p(e.restriction),required:e.required===!0,sortOrder:f(e.sortOrder)??0})).filter(e=>e.area!==""):[]}function P(s){return Array.isArray(s)?s.map(e=>p(e)).filter(e=>e!==null).map(e=>({code:w(e.code),label:a(e.label)??"",maxLength:f(e.maxLength),supportsMask:e.supportsMask===!0,supportsOptions:e.supportsOptions===!0,supportsLength:e.supportsLength===!0})):[]}function U(s){const e=p(s),r=a(e?.id),t=a(e?.label);return!e||!r||!t?null:{id:r,key:a(e.key)??r,label:t,type:w(e.type),options:C(e.options),required:e.required===!0,areas:W(e.areas),mask:a(e.mask),display:E(e.display),placeholder:a(e.placeholder),help:a(e.help),minLength:f(e.minLength),maxLength:f(e.maxLength),archived:e.archived===!0}}function G(s){return Array.isArray(s)?s.map(U).filter(e=>e!==null):[]}function K(s){const e=p(s);if(!e)return null;const r=a(e.id);return r?{id:r,key:a(e.key)??"",label:a(e.label)??"",type:w(e.type),options:C(e.options),mask:a(e.mask),display:E(e.display),placeholder:a(e.placeholder),help:a(e.help),minLength:f(e.minLength),maxLength:f(e.maxLength),required:e.required===!0,sortOrder:f(e.sortOrder)??0,value:e.value??null}:null}function g(s){return Array.isArray(s)?s.map(K).filter(e=>e!==null):[]}const ie={async list(s,e={}){const r=await I(T,{workspaceId:s,personType:e.personType??null,sessionAmbienteId:e.sessionAmbienteId??null},{endpoint:m}),t=_(r.prod_workspace_custom_field_list,"Falha ao carregar os campos personalizados");return{items:G(t.payload),types:P(t.types),canManage:p(t.abilities)?.manage===!0}},async save(s){const e=s.type==="select"||s.type==="multiselect"?s.display??"dropdown":null,r=await y(D,{input:{workspaceId:s.workspaceId,sessionAmbienteId:s.sessionAmbienteId??null,id:s.id??null,key:s.key.trim().toLowerCase(),label:s.label.trim(),type:s.type,options:s.options,required:s.required,areas:s.areas,mask:s.mask??null,display:e,placeholder:s.placeholder??null,help:s.help??null,minLength:s.minLength??null,maxLength:s.maxLength??null}},{endpoint:m}),t=_(r.prod_workspace_custom_field_save,"Falha ao salvar o campo personalizado"),n=a(p(t.payload)?.id);if(!n)throw new Error("Falha ao salvar o campo personalizado");return n},async archive(s,e,r){const t=await y(S,{input:{workspaceId:s,id:e,sessionAmbienteId:r??null}},{endpoint:m});_(t.prod_workspace_custom_field_archive,"Falha ao arquivar o campo personalizado")},async restore(s,e,r){const t=await y(O,{workspaceId:s,id:e,sessionAmbienteId:r??null},{endpoint:m});_(t.prod_workspace_custom_field_restore,"Falha ao reativar o campo personalizado")},async forArea(s,e,r,t){const n=await I(V,{workspaceId:s,area:e,context:r,sessionAmbienteId:t??null},{endpoint:m}),i=_(n.prod_workspace_custom_field_for_area_json,"Falha ao carregar os campos personalizados");return g(i.payload)},async getValue(s,e,r,t){const n=await I(x,{workspaceId:s,area:e,entityId:r,sessionAmbienteId:t??null},{endpoint:m}),i=_(n.prod_workspace_custom_field_value_get_json,"Falha ao carregar os campos personalizados");return g(i.payload)},async saveValue(s){const e=await y(j,{input:{workspaceId:s.workspaceId,sessionAmbienteId:s.sessionAmbienteId??null,area:s.area,entityId:s.entityId,values:s.values}},{endpoint:m});_(e.prod_workspace_custom_field_value_save_json,"Falha ao salvar os campos personalizados")}},Y=/^[a-z][a-z0-9_]{1,63}$/,J=/^[a-z][a-z0-9_]{0,63}$/,H=/^[^\s@]+@[^\s@]+\.[^\s@]+$/,Q=10,X={text:100,long_text:500,number:20};function ae(s){return H.test(s.trim())}function L(s){return s.replace(/\D+/g,"")}function le(s){return L(s).length}function B(s){const e=L(s);if(e.length!==11||/^(\d)\1{10}$/.test(e))return!1;const r=t=>{let n=0;for(let u=0;u<t;u+=1)n+=Number(e[u])*(t+1-u);const i=n*10%11;return i===10?0:i};return r(9)===Number(e[9])&&r(10)===Number(e[10])}function Z(s){const e=L(s);if(e.length!==14||/^(\d)\1{13}$/.test(e))return!1;const r=t=>{const n=t===12?[5,4,3,2,9,8,7,6,5,4,3,2]:[6,5,4,3,2,9,8,7,6,5,4,3,2];let i=0;for(let o=0;o<t;o+=1)i+=Number(e[o])*n[o];const u=i%11;return u<2?0:11-u};return r(12)===Number(e[12])&&r(13)===Number(e[13])}function ue(s,e){return e==="cpf"?B(s):Z(s)}function k(s){return s==="select"||s==="multiselect"}function ee(s){return s==="document"}function se(s){return s==="text"||s==="long_text"||s==="number"}function ce(s){return k(s)?"dropdown":null}function te(s){const e=s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"").slice(0,64);return e?/^[a-z]/.test(e)?e.length<2?`${e}_1`:e:`campo_${e}`.slice(0,64):"campo"}function pe(s,e){const r=new Set(e);if(!r.has(s))return s;const t=s.slice(0,56);let n=2;for(;r.has(`${t}_${n}`);)n+=1;return`${t}_${n}`}function de(s,e){const r=te(s).slice(0,56),t=new Set(e);if(!t.has(r))return r;let n=2;for(;t.has(`${r}_${n}`);)n+=1;return`${r}_${n}`}function b(s){return s.map(e=>({value:e.value.trim(),label:e.label.trim(),...e.active===!1?{active:!1}:{}})).filter(e=>e.value!==""||e.label!=="")}function re(s){return s.active!==!1}function me(s,e,r){const t=s.trim();return t?r==="cpf"||r==="cnpj"?!/[a-z]/i.test(t):e==="number"?!/[a-z]/i.test(t):!((e==="date"||e==="phone")&&(/[a-z]/i.test(t)||e==="phone"&&t.replace(/\D/g,"").length>15)):!1}function _e(s,e=[],r=[],t=null){const n=[],i=s.label.trim(),u=s.key.trim();if((!i||i.length>50)&&n.push("label"),Y.test(u)?new Set(e).has(u)&&n.push("duplicate_key"):n.push("key"),i&&new Set([...r].map(o=>o.trim().toLowerCase())).has(i.toLowerCase())&&n.push("duplicate_name"),k(s.type)){const o=b(s.options),c=o.map(l=>l.value),d=o.map(l=>l.label.toLowerCase());(o.filter(re).length<1||o.length>Q||o.some(l=>!J.test(l.value)||l.label===""||l.label.length>50)||new Set(c).size!==c.length||new Set(d).size!==d.length)&&n.push("options"),s.display!=null&&s.display!=="dropdown"&&s.display!=="radio"&&n.push("display")}if(ee(s.type)&&s.mask!=null){const o=s.mask.trim();o!=="cpf"&&o!=="cnpj"&&n.push("mask")}if(se(s.type)){const{minLength:o,maxLength:c}=s,d=X[s.type]??Number.MAX_SAFE_INTEGER,h=t?Math.max(d,t.minLength??0,t.maxLength??0):d,l=o!=null&&(!Number.isInteger(o)||o<0||o>h),F=c!=null&&(!Number.isInteger(c)||c<0||c>h),N=o!=null&&c!=null&&o>c;(l||F||N)&&n.push("length")}if(((s.placeholder??"").length>50||(s.help??"").length>150)&&n.push("help"),t){s.type!==t.type&&n.push("immutable_type");const o=(t.key??"").trim().toLowerCase();o&&u.toLowerCase()!==o&&n.push("immutable_key");const c=(t.mask??"").trim().toLowerCase();if((c==="cpf"||c==="cnpj")&&(s.mask??null)!==c&&n.push("immutable_mask"),k(t.type)){const d=new Set(b(s.options).map(l=>l.value));(t.options??[]).some(l=>l.value!==""&&!d.has(l.value))&&n.push("immutable_options")}}return n}const A={CLIENT_FIELD_REQUIRED:"workspaceCustomFields.errors.required",CLIENT_FIELD_INVALID_VALUE:"workspaceCustomFields.errors.invalidValue",CLIENT_FIELD_INVALID_LENGTH:"workspaceCustomFields.errors.invalidLength",CLIENT_FIELD_INVALID_OPTION:"workspaceCustomFields.errors.invalidOption",CLIENT_FIELD_INVALID_EMAIL:"workspaceCustomFields.errors.email",CLIENT_FIELD_INVALID_DATE:"workspaceCustomFields.errors.date",CLIENT_FIELD_INVALID_DOCUMENT:"workspaceCustomFields.errors.document_invalid",CLIENT_FIELD_INVALID_PERSON_TYPE:"workspaceCustomFields.errors.invalidValue",CLIENT_FIELD_INVALID_RESTRICTION:"workspaceCustomFields.errors.invalidValue",CLIENT_FIELD_INVALID_ENTITY:"workspaceCustomFields.errors.entity",CLIENT_FIELD_ENTITY_NOT_FOUND:"workspaceCustomFields.errors.entity",CLIENT_FIELD_INVALID_AREA:"workspaceCustomFields.errors.area",CLIENT_FIELD_INVALID_FIELD:"workspaceCustomFields.errors.field","ability not allowed":"workspaceCustomFields.errors.permission"};function fe(s){const e=Object.keys(A).find(r=>s.includes(r));return e?A[e]:"workspaceCustomFields.errors.saveGeneric"}function ne(s,e){return s.type==="boolean"?e==null:s.type==="multiselect"?!Array.isArray(e)||e.length===0:s.type==="number"?e==null||e==="":typeof e!="string"||e.trim()===""}function he(s,e,r){const t={};for(const n of s){const i=e[n.id]??null,u=r[n.id]??null;JSON.stringify(i)!==JSON.stringify(u)&&(n.type==="boolean"?t[n.id]=i===!0:ne(n,i)?t[n.id]=null:t[n.id]=i)}return t}export{X as L,v as W,ie as a,k as b,se as c,me as d,ae as e,le as f,ue as g,te as h,re as i,ce as j,de as k,he as l,ne as m,b as n,B as o,Z as p,ee as s,pe as u,_e as v,fe as w};
