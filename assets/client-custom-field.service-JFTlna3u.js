import{aj as d,T as _,S as A}from"./index-DPP3wJ-m.js";const h=["text","number","date","boolean","email","phone"],c=_.hailaJavaGraphqlEndpoint,T=`
  query ClientCustomFieldList(
    $workspaceId: String!
    $personType: String
    $sessionAmbienteId: String
  ) {
    prod_client_custom_field_list(
      p_workspace_id: $workspaceId
      p_person_type: $personType
      p_session_ambiente_id: $sessionAmbienteId
    ) {
      json
    }
  }
`,E=`
  mutation ClientCustomFieldSave($input: Any!) {
    prod_client_custom_field_save(p_input: $input) {
      json
    }
  }
`,g=`
  mutation ClientCustomFieldArchive($input: Any!) {
    prod_client_custom_field_archive(p_input: $input) {
      json
    }
  }
`;function o(e){return e&&typeof e=="object"&&!Array.isArray(e)?e:null}function a(e){return typeof e=="string"&&e.trim()?e.trim():null}function u(e){return typeof e=="number"&&Number.isFinite(e)?e:0}function I(e){const r=Array.isArray(e)?e:e?[e]:[];return o(r[0])}function w(e){if(e&&typeof e=="object")return e;if(typeof e!="string")return null;const r=e.trim();if(!r.startsWith("{")&&!r.startsWith("["))return null;try{return JSON.parse(r)}catch{return null}}function y(e){const r=I(e);return o(w(r?.json))}function f(e){return Array.isArray(e.errorMessages)?e.errorMessages.filter(r=>typeof r=="string"):[]}function m(e,r){const n=y(e);if(!n)throw new Error(r);if(n.success!==!0)throw new Error(f(n)[0]??r);return n}function k(e){const r=a(e);return r&&h.includes(r)?r:"text"}function v(e){const r=o(e),n=a(r?.id),t=a(r?.name);if(!r||!n||!t)return null;const s=a(r.personType),i=o(r.usage);return{id:n,name:t,valueType:k(r.valueType),personType:s==="PERSON"||s==="LEGAL_PERSON"?s:null,mandatory:r.mandatory===!0,mask:a(r.mask),archived:r.archived===!0,usage:{links:u(i?.links),templates:u(i?.templates),clients:u(i?.clients)}}}function S(e){return Array.isArray(e)?e.map(v).filter(r=>r!==null):[]}const F={async list(e,r={}){const n=await A(T,{workspaceId:e,personType:r.personType??null,sessionAmbienteId:r.sessionAmbienteId??null},{endpoint:c}),t=m(n.prod_client_custom_field_list,"Falha ao carregar os campos personalizados");return{items:S(t.payload),canManage:o(t.abilities)?.manage===!0}},async save(e){const r=await d(E,{input:{workspaceId:e.workspaceId,sessionAmbienteId:e.sessionAmbienteId??null,id:e.id??null,name:e.name.trim(),valueType:e.valueType,personType:e.personType,mandatory:e.mandatory,mask:e.mask??null}},{endpoint:c}),n=m(r.prod_client_custom_field_save,"Falha ao salvar o campo personalizado"),t=a(o(n.payload)?.id);if(!t)throw new Error("Falha ao salvar o campo personalizado");return t},async archive(e,r,n=null){const t=await d(g,{input:{workspaceId:e,id:r,sessionAmbienteId:n}},{endpoint:c}),s=y(t.prod_client_custom_field_archive);if(!s)throw new Error("Falha ao arquivar o campo personalizado");const i=f(s);if(i.includes("CLIENT_FIELD_IN_USE")){const l=o(s.payload);return{ok:!1,reason:"in-use",links:Array.isArray(l?.links)?l.links.filter(p=>typeof p=="string"):[],templates:Array.isArray(l?.templates)?l.templates.filter(p=>typeof p=="string"):[]}}if(s.success!==!0)throw new Error(i[0]??"Falha ao arquivar o campo personalizado");return{ok:!0,id:a(o(s.payload)?.id)??r}}};export{h as C,F as c};
