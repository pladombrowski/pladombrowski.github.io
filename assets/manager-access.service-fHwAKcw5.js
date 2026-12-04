import{ac as _,aj as S,T as w,aC as M}from"./index-BXGTWLPk.js";import{a as m}from"./authorization.service-BcYLLetg.js";import{r as L}from"./registration.service-DTjwRaon.js";function v(t){const e=(t?.accessReason??"").trim();return e==="group-authorization-member"||e==="group-hierarchy-authorization"}function z(t){return!v(t)||!(t?.groupLinkId??"").trim()?!1:(t?.authorizingLinkType??"").trim()==="group-authorization"}function N(t){return t.some(e=>z(e))}const $=["ACTIVE","PENDING","EXPIRED","CANCELLED"],T=["CONFIRMED","SENDING","FAILED","REMOVED","NONE"],R=`
  query ManagerWorkspaceLinkList($input: Any) {
    access_workspaceLinkList(input: $input)
  }
`,b=`
  query ManagerWorkspaceLinkDetail($input: Any) {
    access_workspaceLinkDetail(input: $input)
  }
`,V=`
  mutation ManagerWorkspaceLinkCancel($input: Any) {
    access_workspaceLinkCancel(input: $input)
  }
`,j=`
  mutation ManagerWorkspaceLinkCancelAll($input: Any) {
    access_workspaceLinkCancelAll(input: $input)
  }
`,F=`
  query ManagerSavedViewList($input: Any) {
    access_savedViewList(input: $input)
  }
`,P=`
  mutation ManagerSavedViewSave($input: Any) {
    access_savedViewSave(input: $input)
  }
`,K=`
  mutation ManagerSavedViewDelete($input: Any) {
    access_savedViewDelete(input: $input)
  }
`,G=`
  mutation ManagerSavedViewSetDefault($input: Any) {
    access_savedViewSetDefault(input: $input)
  }
`,U=`
  query ManagerWorkspaceClientDetail($input: Any) {
    access_workspaceClientDetail(input: $input)
  }
`,W=`
  query ManagerWorkspaceClientDetailProd($input: Any) {
    prod_manager_client_detail_json(p_input: $input) {
      json
    }
  }
`,q=`
  mutation ManagerWorkspaceLinkCancelAllProd($input: Any) {
    prod_workspace_link_cancel_all_json(p_input: $input) {
      json
    }
  }
`,O=`
  query ManagerDeviceDelivery($input: ProdGetWorkspaceClientProcessedDeviceLinkStatusJsonPInput) {
    prod_get_workspace_client_processed_device_link_status_json(p_input: $input) {
      json
    }
  }
`,Y=`
  query ManagerClientActiveAuthorizations($input: Any) {
    access_clientActiveAuthorizations(input: $input)
  }
`,x=`
  query ManagerClientActiveAuthorizationsProd($input: Any) {
    prod_manager_client_active_authorizations_json(p_input: $input) {
      json
    }
  }
`,J=`
  mutation ManagerWorkspaceLinkCreate($input: Any) {
    access_workspaceLinkCreate(input: $input)
  }
`,B=`
  mutation ManagerWorkspaceLinkCreateProd($input: Any) {
    prod_manager_authorization_create_json(p_input: $input) {
      json
    }
  }
`,H=`
  query ManagerMasterKeyList($input: Any) {
    access_masterKeyList(input: $input)
  }
`,Q=`
  query ManagerMasterKeyListProd($input: Any) {
    prod_manager_master_key_list_json(p_input: $input) {
      json
    }
  }
`,X=`
  mutation ManagerMasterKeyCreate($input: Any) {
    access_masterKeyCreate(input: $input)
  }
`,Z=`
  mutation ManagerMasterKeyCreateProd($input: Any) {
    prod_manager_master_key_create_json(p_input: $input) {
      json
    }
  }
`,ee=`
  mutation ManagerMasterKeyCancel($input: Any) {
    access_masterKeyCancel(input: $input)
  }
`,te=`
  mutation ManagerMasterKeyCancelProd($input: Any) {
    prod_manager_master_key_cancel_json(p_input: $input) {
      json
    }
  }
`,y={endpoint:w.hailaJavaGraphqlEndpoint},C=new Set($),E=new Set(T);async function l(t,e,n=!1){const a=n?await S(t,{input:e},y):await _(t,{variables:{input:e},...y});return!a||typeof a!="object"?null:Object.values(a)[0]??null}function ne(t){return t instanceof M?t.graphqlErrors.some(e=>/cannot query field|unknown field|field .* is undefined/i.test(e)):!1}async function d(t,e,n,a){try{return await l(t,n,a)}catch(o){if(!ne(o))throw o;return await l(e,n,a)}}function i(t){return!t||typeof t!="object"||Array.isArray(t)?null:t}function h(t){const e=t.errorMessages;return Array.isArray(e)&&typeof e[0]=="string"?e[0]:"manager access request failed"}function s(t){if(typeof t=="string"){const n=t.trim();if(!n)return null;try{return s(JSON.parse(n))}catch{return null}}if(Array.isArray(t))return t.length?s(t[0]):null;const e=i(t);if(!e)return null;if(e.success===!1)throw new Error(h(e));return"json"in e?s(e.json):e}function r(t){return typeof t=="string"&&t.trim()!==""?t:null}function c(t,e=0){return typeof t=="number"&&Number.isFinite(t)?t:e}function p(t){return Array.isArray(t)?t.filter(e=>typeof e=="string"):[]}function D(t){return typeof t=="string"&&C.has(t)?t:"ACTIVE"}function re(t){return typeof t=="string"&&E.has(t)?t:"NONE"}function g(t){return t==="smart-auth"?"smart-auth":"authorization"}function I(t){const e=i(t);if(!e||typeof e.id!="string")return null;const n=typeof e.name=="string"?e.name:"",a=r(e.parentName);return{id:e.id,name:n,parentName:a,label:r(e.label)??(a?`${a} > ${n}`:n)}}function A(t){return Array.isArray(t)?t.map(I).filter(e=>e!==null):[]}function ae(t){const e=i(t);if(!e)return null;const n=r(e.id),a=r(e.name);return!n&&!a?null:{id:n,name:a,email:r(e.email),phone:r(e.phone),avatarFileUploadId:r(e.avatarFileUploadId)}}function ie(t){const e=i(t);if(!e)return null;const n=r(e.status);return!n&&e.online!==!0&&e.hasEverLoggedIn==null?null:{status:n,online:e.online===!0,hasEverLoggedIn:typeof e.hasEverLoggedIn=="boolean"?e.hasEverLoggedIn:null,presenceMode:r(e.presenceMode),lastSeenAt:r(e.lastSeenAt)}}function se(t){const e=i(t);return{deviceCount:c(e?.deviceCount),hasFaceDevices:e?.hasFaceDevices!==!1}}function oe(t){return Array.isArray(t)?t.flatMap(e=>{const n=i(e);return!n||typeof n.id!="string"?[]:[{id:n.id,name:typeof n.name=="string"?n.name:""}]}):[]}function k(t){const e=i(t);return!e||typeof e.id!="string"?null:{id:e.id,label:r(e.label)??e.id}}function ce(t){const e=i(t);if(!e||typeof e.id!="string")return null;const n=i(e.recipient)??{},a=i(e.deliveryDetail)??{},o=r(e.endDate);return{id:e.id,kind:g(e.kind),status:D(e.status),rawStatus:r(e.rawStatus),delivery:re(e.delivery),deliveryDetail:{deliveredCount:c(a.deliveredCount),failedCount:c(a.failedCount),pendingCount:c(a.pendingCount)},recipient:{id:typeof n.id=="string"?n.id:"",name:typeof n.name=="string"?n.name:"",email:r(n.email),phone:r(n.phone),avatarFileUploadId:r(n.avatarFileUploadId)},unit:k(e.unit),local:I(e.local),startDate:r(e.startDate),endDate:o,permanent:e.permanent===!0||o===null,daysRemaining:typeof e.daysRemaining=="number"?e.daysRemaining:null,createdAt:r(e.createdAt),canCancel:e.canCancel===!0}}function ue(t){const e=i(s(t));if(!e||typeof e.id!="string")return null;const n=i(e.recipient)??{},a=r(e.endDate);return{id:e.id,kind:g(e.kind),status:D(e.status),rawStatus:r(e.rawStatus),recipient:{id:typeof n.id=="string"?n.id:"",name:typeof n.name=="string"?n.name:"",email:r(n.email),phone:r(n.phone),avatarFileUploadId:r(n.avatarFileUploadId),titularType:r(n.titularType),presence:ie(n.presence)},authorizer:ae(e.authorizer),creatorName:r(e.creatorName),areas:A(e.areas),passages:oe(e.passages),delivery:se(e.delivery),unit:k(e.unit),startDate:r(e.startDate),endDate:a,permanent:e.permanent===!0||a===null}}function le(t){const e=i(t);if(!e)return null;const n=r(e.id);return n?{id:n,deviceId:r(e.device_id),deviceName:r(e.device_name),areaId:r(e.area_id),areaName:r(e.area_name),passageId:r(e.passage_id),passageName:r(e.passage_name),linkStatus:r(e.link_status),sentToDevice:e.sent_to_device===!0,sendFailureCount:c(e.send_failure_count),syncedAt:r(e.synced_at)}:null}function de(t){const e=i(s(t))??{};return(Array.isArray(e.items)?e.items:[]).map(le).filter(a=>a!==null)}function pe(t){const e=i(t);return!e||typeof e.id!="string"?null:{id:e.id,name:typeof e.name=="string"?e.name:"",firstName:r(e.firstName),lastName:r(e.lastName),legalName:r(e.legalName),email:r(e.email),phone:r(e.phone),type:r(e.type),avatarFileUploadId:r(e.avatarFileUploadId),createdAt:r(e.createdAt)}}function fe(t){const e=i(t);return!e||typeof e.id!="string"?null:{id:e.id,startDate:r(e.startDate),endDate:r(e.endDate),permanent:e.permanent===!0,uses:typeof e.uses=="number"?e.uses:null,totalUses:typeof e.totalUses=="number"?e.totalUses:null,areas:A(e.areas)}}function me(t){const e=i(s(t))??{},n=Array.isArray(e.keys)?e.keys.map(fe).filter(a=>a!==null):[];return{client:pe(e.client),keys:n}}function ye(t){const e=i(t);return!e||typeof e.id!="string"?null:{id:e.id,name:typeof e.name=="string"?e.name:"",areaId:r(e.areaId),areaName:r(e.areaName)}}function ge(t){const e=i(t);if(!e||typeof e.linkId!="string")return null;const n=r(e.endDate),a=Array.isArray(e.passages)?e.passages.map(ye).filter(o=>o!==null):[];return{linkId:e.linkId,areas:A(e.areas),passages:a,startDate:r(e.startDate),endDate:n,permanent:e.permanent===!0||n===null}}function Ae(t){return f(t).map(ge).filter(n=>n!==null)}function f(t){if(typeof t=="string"){const n=t.trim();if(!n)return[];try{return f(JSON.parse(n))}catch{return[]}}if(Array.isArray(t))return t.length>0&&t.every(n=>i(n)&&"json"in n)?t.flatMap(n=>f(i(n)?.json)):t;const e=i(t);if(!e)return[];if(e.success===!1)throw new Error(h(e));return"json"in e?f(e.json):[]}function _e(t){const e=i(s(t))??{},a=(Array.isArray(e.payload)?e.payload:[]).flatMap(o=>{const u=i(o);return u&&typeof u.id=="string"?[u.id]:[]});return{success:e.success===!0&&a.length>0,ids:a}}function Ce(t){const e=i(t)??{};return{search:typeof e.search=="string"?e.search:"",statuses:p(e.statuses).filter(n=>C.has(n)),delivery:p(e.delivery).filter(n=>E.has(n)),unitIds:p(e.unitIds),areaIds:p(e.areaIds),from:r(e.from),to:r(e.to)}}function Ee(t){const e=i(t)??{};return{field:e.field==="name"?"name":"recent",dir:e.dir==="asc"?"asc":"desc"}}function he(t){const e=i(s(t))??{},n=i(e.counts)??{},a=i(e.abilities)??{};return{items:Array.isArray(e.items)?e.items.map(ce).filter(u=>u!==null):[],total:c(e.total),totalCapped:e.totalCapped===!0,counts:{active:c(n.active),pending:c(n.pending),expired:c(n.expired),cancelled:c(n.cancelled)},hasMore:e.hasMore===!0,nextCursor:i(e.nextCursor),abilities:{canWrite:a.canWrite===!0,canCancel:a.canCancel===!0,canCreate:a.canCreate===!0,accessSource:typeof a.accessSource=="string"?a.accessSource:""}}}function De(t){const e=i(t);if(!e||typeof e.id!="string")return null;const n=e.isOwner===!0;return{id:e.id,name:typeof e.name=="string"?e.name:"",kind:g(e.kind),isShared:e.isShared===!0,isOwner:n,isDefault:e.isDefault===!0,canSetDefault:e.canSetDefault===!0,canEdit:e.canEdit===!0||n,filters:Ce(e.filters),sort:Ee(e.sort)}}function Ie(t){const e=i(s(t))??{};return{items:Array.isArray(e.items)?e.items.map(De).filter(a=>a!==null):[],canShare:e.canShare===!0}}function ke(t){const e=i(s(t));return e?r(e.error)!==null?{success:!1}:{success:typeof e.id=="string"||e.success===!0}:{success:!1}}function Se(t){const e=i(t)??{};return{id:typeof e.id=="string"?e.id:"",name:typeof e.name=="string"?e.name:"",firstName:r(e.firstName),lastName:r(e.lastName),brandingName:r(e.brandingName),legalName:r(e.legalName),email:r(e.email),phone:r(e.phone),avatarFileUploadId:r(e.avatarFileUploadId)??r(e.avatarPath)}}function we(t){const e=i(t);if(!e)return null;const n=r(e.linkId)??r(e.id);if(!n)return null;const a=r(e.endDate);return{linkId:n,workspaceClientId:r(e.workspaceClientId)??"",recipient:Se(e.recipient),status:r(e.status)??"",startDate:r(e.startDate),endDate:a,permanent:e.permanent===!0||a===null,canCancel:e.canCancel===!0}}function Me(t){const e=i(s(t))??{},n=i(e.abilities)??{},a=Array.isArray(e.items)?e.items.map(we).filter(o=>o!==null):[];return{items:a,total:c(e.total,a.length),abilities:{canCreate:n.canCreate===!0,canCancel:n.canCancel===!0,accessSource:typeof n.accessSource=="string"?n.accessSource:""}}}function Le(t){const e=i(s(t))??{},a=(Array.isArray(e.payload)?e.payload:[]).flatMap(o=>{const u=i(o);return u&&typeof u.id=="string"?[u.id]:[]});return r(e.error)!==null?{success:!1,ids:[]}:{success:e.success===!0&&a.length>0,ids:a}}function ve(t){const e=i(s(t));if(!e)return{success:!1,error:null};const n=r(e.error);return n?{success:!1,error:n}:{success:typeof e.id=="string"||e.success===!0,error:null}}function Te(t){return ue(t)}const Re={async list(t){return he(await l(R,t))},async detail(t){return i(s(await l(b,t)))},async clientDetail(t){return me(await d(U,W,t,!1))},async clientActiveAuthorizations(t){return Ae(await d(Y,x,t,!1))},async createAuthorization(t){return _e(await d(J,B,t,!0))},async searchClients(t){return m.getClients(t)},async searchGroups(t){return m.getClientGroups(t)},async areas(t){return m.getAreasByWorkspace({...t,permission:"{create}",relatedAreaType:"authorization"})},async deviceDelivery(t){const e=await _(O,{variables:{input:t},...y,timeoutMs:45e3});return de(e?.prod_get_workspace_client_processed_device_link_status_json)},async cancel(t){return ke(await l(V,t,!0))},async masterKeys(t){return Me(await d(H,Q,t,!1))},async createMasterKey(t){return Le(await d(X,Z,t,!0))},async cancelMasterKey(t){return ve(await d(ee,te,t,!0))},async cancelAll(t){const e=i(s(await d(j,q,t,!0))),n=i(e?.payload),a=Array.isArray(n?.failedLinkIds)?(n?.failedLinkIds).filter(o=>typeof o=="string"):[];return{cancelled:typeof n?.cancelled=="number"?n.cancelled:0,failed:typeof n?.failed=="number"?n.failed:0,failedLinkIds:a,removedGroupMemberships:c(n?.removedGroupMemberships),groupAuthorizationsCancelled:c(n?.groupAuthorizationsCancelled),groupAuthorizationsFailed:c(n?.groupAuthorizationsFailed),success:e?.success===!0}},async hasClientGroupGrants(t){const e=await L.getClientAuthorizedAreasPassages({clientId:t.workspaceClientId,workspaceId:t.workspaceId,userId:t.userId,mode:"java"});return N(e)},async savedViews(t){return Ie(await l(F,t))},async saveView(t){const e=i(s(await l(P,t,!0)));return{id:e&&typeof e.id=="string"?e.id:null}},async deleteView(t){return{deleted:i(s(await l(K,t,!0)))?.deleted===!0}},async setDefaultView(t){return{ok:i(s(await l(G,t,!0)))?.ok===!0}}};export{$ as M,z as a,T as b,v as i,Re as m,Te as n};
