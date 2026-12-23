import{ak as d,U as h,T as u}from"./index-ByADFNTl.js";const k=["text","long_text","number","email","phone","date","document","select","multiselect","boolean"],n=h.hailaJavaGraphqlEndpoint,A=`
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
`,w=`
  mutation ClientWorkspaceCustomFieldSave($input: Any!) {
    prod_workspace_custom_field_save(p_input: $input) {
      json
    }
  }
`,g=`
  mutation ClientWorkspaceCustomFieldArchive($input: Any!) {
    prod_workspace_custom_field_archive(p_input: $input) {
      json
    }
  }
`,b=`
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
`,I=`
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
`,$=`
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
`,v=`
  mutation ClientWorkspaceCustomFieldValueSave($input: Any!) {
    prod_workspace_custom_field_value_save_json(p_input: $input) {
      json
    }
  }
`;function a(r){return r&&typeof r=="object"&&!Array.isArray(r)?r:null}function t(r){return typeof r=="string"&&r.trim()?r.trim():null}function l(r){return typeof r=="number"&&Number.isFinite(r)?r:null}function F(r){const e=Array.isArray(r)?r:r?[r]:[];return a(e[0])}function S(r){if(r&&typeof r=="object")return r;if(typeof r!="string")return null;const e=r.trim();if(!e.startsWith("{")&&!e.startsWith("["))return null;try{return JSON.parse(e)}catch{return null}}function L(r){const e=F(r);return a(S(e?.json))}function C(r){return Array.isArray(r.errorMessages)?r.errorMessages.filter(e=>typeof e=="string"):[]}function i(r,e){const s=L(r);if(!s)throw new Error(e);if(s.success!==!0)throw new Error(C(s)[0]??e);return s}function _(r){const e=t(r);return e&&k.includes(e)?e:"text"}function y(r){const e=t(r);return e==="dropdown"||e==="radio"?e:null}function f(r){return Array.isArray(r)?r.map(e=>a(e)).filter(e=>e!==null).map(e=>({value:t(e.value)??"",label:t(e.label)??"",...e.active===!1?{active:!1}:{}})).filter(e=>e.value!==""&&e.label!==""):[]}function E(r){return Array.isArray(r)?r.map(e=>a(e)).filter(e=>e!==null).map(e=>({area:t(e.area)??"",restriction:a(e.restriction),required:e.required===!0,sortOrder:l(e.sortOrder)??0})).filter(e=>e.area!==""):[]}function j(r){return Array.isArray(r)?r.map(e=>a(e)).filter(e=>e!==null).map(e=>({code:_(e.code),label:t(e.label)??"",maxLength:l(e.maxLength),supportsMask:e.supportsMask===!0,supportsOptions:e.supportsOptions===!0,supportsLength:e.supportsLength===!0})):[]}function x(r){const e=a(r),s=t(e?.id),o=t(e?.label);return!e||!s||!o?null:{id:s,key:t(e.key)??s,label:o,type:_(e.type),options:f(e.options),required:e.required===!0,areas:E(e.areas),mask:t(e.mask),display:y(e.display),placeholder:t(e.placeholder),help:t(e.help),minLength:l(e.minLength),maxLength:l(e.maxLength),archived:e.archived===!0}}function q(r){return Array.isArray(r)?r.map(x).filter(e=>e!==null):[]}function T(r){const e=a(r);if(!e)return null;const s=t(e.id);return s?{id:s,key:t(e.key)??"",label:t(e.label)??"",type:_(e.type),options:f(e.options),mask:t(e.mask),display:y(e.display),placeholder:t(e.placeholder),help:t(e.help),minLength:l(e.minLength),maxLength:l(e.maxLength),required:e.required===!0,sortOrder:l(e.sortOrder)??0,value:e.value??null,archived:e.archived===!0}:null}function m(r){return Array.isArray(r)?r.map(T).filter(e=>e!==null):[]}const W={async list(r,e={}){const s=await u(A,{workspaceId:r,personType:e.personType??null,sessionAmbienteId:e.sessionAmbienteId??null},{endpoint:n}),o=i(s.prod_workspace_custom_field_list,"Falha ao carregar os campos personalizados");return{items:q(o.payload),types:j(o.types),canManage:a(o.abilities)?.manage===!0}},async save(r){const e=r.type==="select"||r.type==="multiselect"?r.display??"dropdown":null,s=await d(w,{input:{workspaceId:r.workspaceId,sessionAmbienteId:r.sessionAmbienteId??null,id:r.id??null,key:r.key.trim().toLowerCase(),label:r.label.trim(),type:r.type,options:r.options,required:r.required,areas:r.areas,mask:r.mask??null,display:e,placeholder:r.placeholder??null,help:r.help??null,minLength:r.minLength??null,maxLength:r.maxLength??null}},{endpoint:n}),o=i(s.prod_workspace_custom_field_save,"Falha ao salvar o campo personalizado"),p=t(a(o.payload)?.id);if(!p)throw new Error("Falha ao salvar o campo personalizado");return p},async archive(r,e,s){const o=await d(g,{input:{workspaceId:r,id:e,sessionAmbienteId:s??null}},{endpoint:n});i(o.prod_workspace_custom_field_archive,"Falha ao arquivar o campo personalizado")},async restore(r,e,s){const o=await d(b,{workspaceId:r,id:e,sessionAmbienteId:s??null},{endpoint:n});i(o.prod_workspace_custom_field_restore,"Falha ao reativar o campo personalizado")},async forArea(r,e,s,o){const p=await u(I,{workspaceId:r,area:e,context:s,sessionAmbienteId:o??null},{endpoint:n}),c=i(p.prod_workspace_custom_field_for_area_json,"Falha ao carregar os campos personalizados");return m(c.payload)},async getValue(r,e,s,o){const p=await u($,{workspaceId:r,area:e,entityId:s,sessionAmbienteId:o??null},{endpoint:n}),c=i(p.prod_workspace_custom_field_value_get_json,"Falha ao carregar os campos personalizados");return m(c.payload)},async saveValue(r){const e=await d(v,{input:{workspaceId:r.workspaceId,sessionAmbienteId:r.sessionAmbienteId??null,area:r.area,entityId:r.entityId,values:r.values}},{endpoint:n});i(e.prod_workspace_custom_field_value_save_json,"Falha ao salvar os campos personalizados")}};export{k as W,W as w};
