import{an as x,Y as G,aR as M,U as B,T as d,al as u,eJ as y,ak as _,df as O,aI as $}from"./index-DO3wm9j1.js";const v=`
  id
  ownerWorkspaceId
  status
  pickupType
  title
  observations
  expiresAt
  metadata
  workspaceClientId
  clientGroupWorkspaceLinkId
  fileUploadId
  creatorUserId
  areaId
  passageId
  createdAt
  updatedAt
  workspaceClient {
    id
    email
    type
    firstName
    lastName
    legalName
    brandingName
    phone
    ownerWorkspaceId
  }
  fileUpload {
    id
    url
    key
  }
  creatorWorkspace {
    id
    type
    email
    phone
    firstName
    lastName
    legalName
    brandingName
  }
  groupName
  groupNumber
`,F=`
  query GetDeliveriesByWorkspace($input: GetDeliveriesByWorkspaceInput!) {
    deliveriesByWorkspace(input: $input) {
      success
      errorMessages
      payload {
        items {
          ${v}
        }
        nextCursor
        hasNextPage
      }
    }
  }
`,J=`
  query GetDeliveriesByRecipient($input: GetDeliveriesByRecipientInput!) {
    deliveriesByRecipient(input: $input) {
      success
      errorMessages
      payload {
        items {
          ${v}
        }
        nextCursor
        hasNextPage
      }
    }
  }
`,V=`
  mutation SetDelivery($input: SetDeliveryInput!) {
    setDelivery(input: $input) {
      success
      errorMessages
      payload {
        ${v}
      }
    }
  }
`,Y=`
  mutation CreateDelivery($input: CreateDeliveryInput!) {
    createDelivery(input: $input) {
      success
      errorMessages
      payload {
        ${v}
      }
    }
  }
`,w=`
  query GetDeliveriesByWorkspaceJava($p_input: Any!) {
    prod_deliveries_by_workspace_json(p_input: $p_input) {
      json
    }
  }
`,K=`
  query GetDeliveriesByRecipientJava($p_input: Any!) {
    prod_deliveries_by_recipient_json(p_input: $p_input) {
      json
    }
  }
`,q=`
  mutation SetDeliveryJava($p_input: Any!) {
    prod_set_delivery_json(p_input: $p_input) {
      json
    }
  }
`,z=`
  mutation CreateDeliveryJava($p_input: Any!) {
    prod_create_delivery_json(p_input: $p_input) {
      json
    }
  }
`,Q=`
  query GetMyWorkspaceClientJson($p_workspace_id: uuid!) {
    get_my_workspace_client_json(args: { p_workspace_id: $p_workspace_id }) {
      json
    }
  }
`,X=`
  query GetWorkspaceClientById($clientId: uuid!) {
    getclientbyidjson(args: { selectedclientid: $clientId }) {
      json
    }
  }
`,H=`
  query FnClientById($clientId: String!) {
    __typename
    fn_getclientbyidjson(clientId: $clientId) {
      __typename
      json
    }
  }
`,p={endpoint:B.hailaJavaGraphqlEndpoint},ge=140,Ee=["upcoming","pending","pickedUp","expired","cancelled"],ke=["manual","lockerBiccateca","lockerGolocker"],Ne={upcoming:"deliveries.status.upcoming",pending:"deliveries.status.pending",pickedUp:"deliveries.status.pickedUp",expired:"deliveries.status.expired",cancelled:"deliveries.status.cancelled"},Ae={manual:"deliveries.pickup.manual",lockerBiccateca:"deliveries.pickup.lockerBiccateca",lockerGolocker:"deliveries.pickup.lockerGolocker"};function De(e){return e==="lockerBiccateca"||e==="lockerGolocker"}const Z={upcoming:"UPCOMING",pending:"PENDING",pickedUp:"PICKED_UP",expired:"EXPIRED",cancelled:"CANCELLED"},ee={manual:"MANUAL",lockerBiccateca:"LOCKER_BICCATECA",lockerGolocker:"LOCKER_GOLOCKER"};function re(e){return Z[e]}function L(e){return ee[e]}function R(e){return e==null?"":String(e).trim().toUpperCase().replace(/[_\-\s]/g,"")}function T(e){if(e==null)return null;if(typeof e=="number"&&Number.isFinite(e))return Math.trunc(e);if(typeof e=="string"){const r=Number.parseInt(e,10);return Number.isNaN(r)?null:r}return null}function te(e){switch(R(e)){case"UPCOMING":return"upcoming";case"PICKEDUP":return"pickedUp";case"EXPIRED":return"expired";case"CANCELLED":case"CANCELED":return"cancelled";case"PENDING":return"pending";default:{const r=T(e);return r===1?"pickedUp":r===2?"expired":r===3?"cancelled":"pending"}}}function ne(e){switch(R(e)){case"LOCKERBICCATECA":return"lockerBiccateca";case"LOCKERGOLOCKER":return"lockerGolocker";case"MANUAL":return"manual";default:{const r=T(e);return r===1?"lockerBiccateca":r===2?"lockerGolocker":"manual"}}}function a(e){return!e||typeof e!="object"||Array.isArray(e)?null:e}function n(e){if(e==null)return null;const r=String(e).trim();return r||null}function f(e){if(e==null)return null;const r=typeof e=="string"?e.trim():"";if(!r)return null;const t=new Date(r);return Number.isNaN(t.getTime())?null:t.toISOString()}function b(e){return Array.isArray(e)?e.map(r=>String(r)).filter(r=>r.length>0):[]}function s(e){const r=e?.trim();return r||null}function E(e){return{id:n(e.id)??"",email:n(e.email),type:n(e.type),firstName:n(e.firstName),lastName:n(e.lastName),legalName:n(e.legalName),brandingName:n(e.brandingName),phone:n(e.phone),ownerWorkspaceId:n(e.ownerWorkspaceId)}}function ie(e){return{id:n(e.id)??"",url:n(e.url),key:n(e.key)}}function k(e){return{id:n(e.id)??"",ownerWorkspaceId:n(e.ownerWorkspaceId)??"",status:te(e.status),pickupType:ne(e.pickupType),title:n(e.title)??"",observations:n(e.observations),expiresAt:f(e.expiresAt),metadata:n(e.metadata),workspaceClientId:n(e.workspaceClientId),clientGroupWorkspaceLinkId:n(e.clientGroupWorkspaceLinkId),fileUploadId:n(e.fileUploadId),creatorUserId:n(e.creatorUserId),areaId:n(e.areaId),passageId:n(e.passageId),workspaceClient:a(e.workspaceClient)?E(a(e.workspaceClient)):null,fileUpload:a(e.fileUpload)?ie(a(e.fileUpload)):null,creatorWorkspace:a(e.creatorWorkspace)?E(a(e.creatorWorkspace)):null,groupName:n(e.groupName),groupNumber:n(e.groupNumber),createdAt:f(e.createdAt)??new Date().toISOString(),updatedAt:f(e.updatedAt)??new Date().toISOString()}}function j(e){if(!e)return"";const r=e.brandingName?.trim();if(r)return r;const t=e.legalName?.trim();if((e.type??"").trim().toUpperCase()==="LEGAL_PERSON"&&t)return t;const i=[e.firstName,e.lastName].map(o=>o?.trim()??"").filter(Boolean).join(" ");return i||t||(e.email?.trim()??"")}function he(e){return j(e.workspaceClient)}function Ce(e){return j(e.creatorWorkspace)}function Ue(e){const r=e.groupName?.trim()??"",t=e.groupNumber?.trim()??"";return r?!t||r.toLowerCase().endsWith(t.toLowerCase())?r:`${r} ${t}`:t}function ae(e){return{fileUploadId:n(e.fileUploadId)??n(e.fileId)??"",url:n(e.url)??n(e.fileUrl)}}function oe(e){const r={fileUploadId:e.fileUploadId};return e.url&&(r.url=e.url),r}function se(e){return{id:n(e.id)??"",description:n(e.description)??"",fileUploadId:n(e.fileUploadId),url:n(e.url),createdAt:f(e.createdAt),createdByUserId:n(e.createdByUserId),createdByName:n(e.createdByName)}}function le(e){const r={id:e.id,description:e.description};return e.fileUploadId&&(r.fileUploadId=e.fileUploadId),e.url&&(r.url=e.url),e.createdAt&&(r.createdAt=e.createdAt),e.createdByUserId&&(r.createdByUserId=e.createdByUserId),e.createdByName&&(r.createdByName=e.createdByName),r}function ce(e){const r=Array.isArray(e.files)?e.files:[];return{id:n(e.id)??"",content:n(e.content)??"",files:r.map(t=>a(t)).filter(t=>t!==null).map(ae).filter(t=>t.fileUploadId!==""||(t.url??"")!==""),createdAt:f(e.createdAt),createdByUserId:n(e.createdByUserId),createdByName:n(e.createdByName)}}function de(e){const r={id:e.id,content:e.content,files:e.files.map(oe)};return e.createdAt&&(r.createdAt=e.createdAt),e.createdByUserId&&(r.createdByUserId=e.createdByUserId),e.createdByName&&(r.createdByName=e.createdByName),r}function Se(e){if(!e||!e.trim())return{};try{const r=JSON.parse(e),t=a(r);if(t)return{...t}}catch{}return{}}function Be(e){return n(e.carrier)}function Le(e){const r=e.statusFiles;return Array.isArray(r)?r.map(t=>a(t)).filter(t=>t!==null).map(se):[]}function Re(e){const r=e.notes;return Array.isArray(r)?r.map(t=>a(t)).filter(t=>t!==null).map(ce):[]}function ue(e){return Object.keys(e).length?JSON.stringify(e):null}function Te(e,r){const t={...e};if(r.carrier!==void 0){const i=r.carrier?.trim();i?t.carrier=i:delete t.carrier}return r.statusFiles&&(r.statusFiles.length===0?delete t.statusFiles:t.statusFiles=r.statusFiles.map(le)),r.notes&&(r.notes.length===0?delete t.notes:t.notes=r.notes.map(de)),ue(t)}function N(e){const r=!!e.id,t={};return r&&(t.id=e.id),t.workspaceId=e.workspaceId,t.status=re(e.status),t.pickupType=L(e.pickupType),t.title=e.title,(e.observations!=null||r)&&(t.observations=e.observations??null),(e.expiresAt!=null||r)&&(t.expiresAt=e.expiresAt?e.expiresAt.toISOString():null),(e.metadata!=null||r)&&(t.metadata=e.metadata??null),s(e.workspaceClientId)&&(t.workspaceClientId=e.workspaceClientId),s(e.clientGroupWorkspaceLinkId)&&(t.clientGroupWorkspaceLinkId=e.clientGroupWorkspaceLinkId),s(e.fileUploadId)?t.fileUploadId=e.fileUploadId:r&&(t.fileUploadId=null),s(e.creatorUserId)&&(t.creatorUserId=e.creatorUserId),s(e.areaId)?t.areaId=e.areaId:r&&(t.areaId=null),s(e.passageId)?t.passageId=e.passageId:r&&(t.passageId=null),!r&&e.notify!==void 0&&(t.notify=e.notify),t}function A(e){const r={workspaceId:e.workspaceId,pickupType:L(e.pickupType),title:e.title};return s(e.observations)&&(r.observations=e.observations?.trim()),e.expiresAt!=null&&(r.expiresAt=e.expiresAt.toISOString()),s(e.metadata)&&(r.metadata=e.metadata),s(e.fileUploadId)&&(r.fileUploadId=e.fileUploadId),s(e.areaId)&&(r.areaId=e.areaId),s(e.passageId)&&(r.passageId=e.passageId),r}class l extends Error{slugs;constructor(r){const t=r.length?r:["operation_failed"];super(t.join(", ")),this.name="DeliveryEnvelopeError",this.slugs=t}}function g(e,r){const t=a(e?.[r]);if(!t)throw new l(["invalid_response"]);const i=t.success===!0,o=b(t.errorMessages);if(!i)throw new l(o.length?o:["operation_failed"]);return t}function P(e){const t={items:(Array.isArray(e.items)?e.items:[]).map(i=>a(i)).filter(i=>i!==null).map(k),nextCursor:n(e.nextCursor),hasNextPage:e.hasNextPage===!0};return typeof e.deliveryEnabled=="boolean"&&(t.deliveryEnabled=e.deliveryEnabled),t}function pe(e){if(e==null)return null;const r=Array.isArray(e)?e:[e],t=a(r[0]);let i=r[0];if(t&&Object.prototype.hasOwnProperty.call(t,"json")&&(i=t.json),typeof i=="string")try{i=JSON.parse(i)}catch{return null}return i}function m(e){const r=a(pe(e));if(!r)throw new l(["invalid_response"]);return r}function I(e){if(e instanceof l)throw e;const r=[];e instanceof $?r.push(...e.graphqlErrors,e.message):e instanceof Error&&r.push(e.message);const t=r.join(" ");if(/ability not allowed|user_not_authorized|not authorized/i.test(t))throw new l(["user_not_authorized"]);const i=t.match(/\b(user_not_authorized|delivery_title_required|delivery_destination_required|workspace_client_not_found|client_group_not_found|invalid_client_group|area_not_found|passage_not_found|file_upload_not_found|delivery_not_found|delivery_recipient_required|delivery_recipient_not_found|invalid_cursor|could_not_set_delivery|could_not_create_delivery)\b/);throw i?new l([i[0]]):e}function D(e){const r=g(e,"deliveriesByWorkspace"),t=a(r.payload);return t?P(t):{items:[],nextCursor:null,hasNextPage:!1}}function h(e){const r=g(e,"deliveriesByRecipient"),t=a(r.payload);return t?P(t):{items:[],nextCursor:null,hasNextPage:!1}}function C(e){const r=g(e,"setDelivery"),t=a(r.payload);if(!t)throw new l(["could_not_set_delivery"]);return k(t)}function U(e){const r=g(e,"createDelivery"),t=a(r.payload);if(!t)throw new l(["could_not_create_delivery"]);return k(t)}const fe={user_not_authorized:"Você não tem permissão para esta ação.",delivery_title_required:"Informe o nome da encomenda.",delivery_destination_required:"Selecione ao menos um destinatário ou unidade.",workspace_client_not_found:"Destinatário não encontrado neste workspace.",client_group_not_found:"Unidade ou grupo não encontrado neste workspace.",invalid_client_group:"O vínculo selecionado não é uma unidade/grupo válido.",area_not_found:"Área de retirada não encontrada neste workspace.",passage_not_found:"Passagem de retirada inválida para a área selecionada.",file_upload_not_found:"Foto da encomenda não encontrada. Envie novamente.",delivery_not_found:"Encomenda não encontrada.",delivery_recipient_required:"Não foi possível identificar o destinatário.",delivery_recipient_not_found:"Destinatário ou grupo inválido para este workspace.",invalid_cursor:"Não foi possível carregar mais encomendas.",could_not_set_delivery:"Não foi possível salvar a encomenda. Tente novamente.",could_not_create_delivery:"Não foi possível salvar a encomenda. Tente novamente.",invalid_response:"Não foi possível concluir a operação.",operation_failed:"Não foi possível concluir a operação."};function W(e){const r=fe[e];return r||(e.startsWith("could_not_")?"Não foi possível salvar. Tente novamente.":e)}function ye(e){return e.length===0?"Não foi possível concluir a operação.":e.map(W).join(`
`)}function be(e){if(e instanceof l)return ye(e.slugs);const r=e instanceof Error?e.message.replace(/^Exception:\s*/,""):String(e??"");return W(r)}function _e(e){if(e==null)return null;if(Array.isArray(e)){const t=a(e[0]);return t?t.json??null:null}const r=a(e);return r?r.json??null:null}function me(e){if(e==null)return null;let r=null;const t=a(e);if(t){if(t.success===!1){const c=b(t.errorMessages);throw new l(c.length?c:["delivery_recipient_not_found"])}const o=t.payload??t.client??t;r=S(o)}else Array.isArray(e)&&e.length>0&&(r=S(e[0]));if(!r)return null;const i=E(r);return i.id?i:null}function S(e){const r=a(e);return r||(Array.isArray(e)&&e.length>0?a(e[0]):null)}function Ie(e){return{id:n(e.id)??"",type:n(e.type)??"PERSON",email:n(e.email),phone:n(e.phone),firstName:n(e.firstName),lastName:n(e.lastName),legalName:n(e.legalName),brandingName:n(e.brandingName)}}const je={async getDeliveriesByWorkspace(e){const r={workspaceId:e.workspaceId,first:Math.min(Math.max(e.first??20,1),50)};if(e.after&&(r.after=e.after),u(y)==="java")try{const i=await d(w,{p_input:r},p),o=m(i.prod_deliveries_by_workspace_json);return D({deliveriesByWorkspace:o})}catch(i){return I(i)}const t=await d(F,{input:r});return D(t)},async getDeliveriesByRecipient(e){const r={workspaceId:e.workspaceId,first:Math.min(Math.max(e.first??20,1),50)};if(e.after&&(r.after=e.after),u(y)==="java")try{const i=await d(K,{p_input:r},p),o=m(i.prod_deliveries_by_recipient_json);return h({deliveriesByRecipient:o})}catch(i){return I(i)}const t=await d(J,{input:r});return h(t)},async setDelivery(e){if(u(y)==="java")try{const t=await _(q,{p_input:N(e)},p),i=m(t.prod_set_delivery_json);return C({setDelivery:i})}catch(t){return I(t)}const r=await _(V,{input:N(e)});return C(r)},async createDelivery(e){if(u(y)==="java")try{const t=await _(z,{p_input:A(e)},p),i=m(t.prod_create_delivery_json);return U({createDelivery:i})}catch(t){return I(t)}const r=await _(Y,{input:A(e)});return U(r)},async getMyWorkspaceClient(e){const r=await d(Q,{p_workspace_id:e});return me(_e(r.get_my_workspace_client_json))},async getWorkspaceClientById(e){const r=u(O)==="java",t=r?await d(H,{clientId:e},p):await d(X,{clientId:e}),i=r?t.fn_getclientbyidjson:t.getclientbyidjson;if(!Array.isArray(i)||i.length===0)return null;const o=a(i[0]?.json);if(!o)return null;const c=Ie(o);return c.id?c:null},async getFileUploadUrl(e){const r=e.trim();if(!r)return null;const i=await x()?G():null;if(!i)throw new M;const o=await fetch(B.fileUploadMetadataUrl(r),{headers:{Authorization:`Bearer ${i}`,Accept:"*/*"}});if(!o.ok)return null;const c=await o.json().catch(()=>null);return c?n(c.url)??n(c.fileUrl):null}};export{Ne as D,ge as K,be as a,ye as b,Be as c,je as d,Re as e,Le as f,Ae as g,Ce as h,he as i,Ue as j,De as k,Ee as l,Te as m,ke as n,Se as p};
