import{a7 as I,T as z,ak as $,aG as O}from"./index-DuvzFA34.js";import{a as D}from"./authorization.service-ZQnEC8i7.js";const V=["ACTIVE","PENDING","EXPIRED","CANCELLED"],F=["CONFIRMED","SENDING","FAILED","REMOVED","NONE"],R=`
  query ManagerWorkspaceLinkList($input: Any) {
    access_workspaceLinkList(input: $input)
  }
`,b=`
  query ManagerWorkspaceLinkDetail($input: Any) {
    access_workspaceLinkDetail(input: $input)
  }
`,W=`
  mutation ManagerWorkspaceLinkCancel($input: Any) {
    access_workspaceLinkCancel(input: $input)
  }
`,U=`
  mutation ManagerWorkspaceLinkCancelAll($input: Any) {
    access_workspaceLinkCancelAll(input: $input)
  }
`,j=`
  query ManagerSavedViewList($input: Any) {
    access_savedViewList(input: $input)
  }
`,P=`
  mutation ManagerSavedViewSave($input: Any) {
    access_savedViewSave(input: $input)
  }
`,H=`
  mutation ManagerSavedViewDelete($input: Any) {
    access_savedViewDelete(input: $input)
  }
`,q=`
  mutation ManagerSavedViewSetDefault($input: Any) {
    access_savedViewSetDefault(input: $input)
  }
`,x=`
  query ManagerWorkspaceClientDetail($input: Any) {
    access_workspaceClientDetail(input: $input)
  }
`,G=`
  query ManagerWorkspaceClientDetailProd($input: Any) {
    prod_manager_client_detail_json(p_input: $input) {
      json
    }
  }
`,Y=`
  mutation ManagerWorkspaceLinkCancelAllProd($input: Any) {
    prod_workspace_link_cancel_all_json(p_input: $input) {
      json
    }
  }
`,K=`
  query ManagerDeviceDelivery($input: ProdGetWorkspaceClientProcessedDeviceLinkStatusJsonPInput) {
    prod_get_workspace_client_processed_device_link_status_json(p_input: $input) {
      json
    }
  }
`,J=`
  query ManagerClientActiveAuthorizations($input: Any) {
    access_clientActiveAuthorizations(input: $input)
  }
`,B=`
  query ManagerClientActiveAuthorizationsProd($input: Any) {
    prod_manager_client_active_authorizations_json(p_input: $input) {
      json
    }
  }
`,Q=`
  mutation ManagerWorkspaceLinkCreate($input: Any) {
    access_workspaceLinkCreate(input: $input)
  }
`,X=`
  mutation ManagerWorkspaceLinkCreateProd($input: Any) {
    prod_manager_authorization_create_json(p_input: $input) {
      json
    }
  }
`,A={endpoint:z.hailaJavaGraphqlEndpoint},S=new Set(V),C=new Set(F);async function d(t,e,n=!1){const r=n?await $(t,{input:e},A):await I(t,{variables:{input:e},...A});return!r||typeof r!="object"?null:Object.values(r)[0]??null}function Z(t){return t instanceof O?t.graphqlErrors.some(e=>/cannot query field|unknown field|field .* is undefined/i.test(e)):!1}async function m(t,e,n,r){try{return await d(t,n,r)}catch(s){if(!Z(s))throw s;return await d(e,n,r)}}function i(t){return!t||typeof t!="object"||Array.isArray(t)?null:t}function v(t){const e=t.errorMessages;return Array.isArray(e)&&typeof e[0]=="string"?e[0]:"manager access request failed"}function c(t){if(typeof t=="string"){const n=t.trim();if(!n)return null;try{return c(JSON.parse(n))}catch{return null}}if(Array.isArray(t))return t.length?c(t[0]):null;const e=i(t);if(!e)return null;if(e.success===!1)throw new Error(v(e));return"json"in e?c(e.json):e}function a(t){return typeof t=="string"&&t.trim()!==""?t:null}function u(t,e=0){return typeof t=="number"&&Number.isFinite(t)?t:e}function f(t){return Array.isArray(t)?t.filter(e=>typeof e=="string"):[]}function L(t){return typeof t=="string"&&S.has(t)?t:"ACTIVE"}function ee(t){return typeof t=="string"&&C.has(t)?t:"NONE"}function h(t){return t==="smart-auth"?"smart-auth":"authorization"}function N(t){const e=i(t);if(!e||typeof e.id!="string")return null;const n=typeof e.name=="string"?e.name:"",r=a(e.parentName);return{id:e.id,name:n,parentName:r,label:a(e.label)??(r?`${r} > ${n}`:n)}}function _(t){return Array.isArray(t)?t.map(N).filter(e=>e!==null):[]}function te(t){const e=i(t);if(!e)return null;const n=a(e.id),r=a(e.name);return!n&&!r?null:{id:n,name:r,email:a(e.email),phone:a(e.phone),avatarFileUploadId:a(e.avatarFileUploadId)}}function ne(t){const e=i(t);if(!e)return null;const n=a(e.status);return!n&&e.online!==!0&&e.hasEverLoggedIn==null?null:{status:n,online:e.online===!0,hasEverLoggedIn:typeof e.hasEverLoggedIn=="boolean"?e.hasEverLoggedIn:null,presenceMode:a(e.presenceMode),lastSeenAt:a(e.lastSeenAt)}}function re(t){const e=i(t);return{deviceCount:u(e?.deviceCount),hasFaceDevices:e?.hasFaceDevices!==!1}}function ae(t){return Array.isArray(t)?t.flatMap(e=>{const n=i(e);return!n||typeof n.id!="string"?[]:[{id:n.id,name:typeof n.name=="string"?n.name:""}]}):[]}function T(t){const e=i(t);return!e||typeof e.id!="string"?null:{id:e.id,label:a(e.label)??e.id}}function ie(t){const e=i(t);if(!e||typeof e.id!="string")return null;const n=i(e.recipient)??{},r=i(e.deliveryDetail)??{},s=a(e.endDate);return{id:e.id,kind:h(e.kind),status:L(e.status),rawStatus:a(e.rawStatus),delivery:ee(e.delivery),deliveryDetail:{deliveredCount:u(r.deliveredCount),failedCount:u(r.failedCount),pendingCount:u(r.pendingCount)},recipient:{id:typeof n.id=="string"?n.id:"",name:typeof n.name=="string"?n.name:"",email:a(n.email),phone:a(n.phone),avatarFileUploadId:a(n.avatarFileUploadId)},unit:T(e.unit),local:N(e.local),startDate:a(e.startDate),endDate:s,permanent:e.permanent===!0||s===null,daysRemaining:typeof e.daysRemaining=="number"?e.daysRemaining:null,createdAt:a(e.createdAt),canCancel:e.canCancel===!0}}function se(t){const e=i(c(t));if(!e||typeof e.id!="string")return null;const n=i(e.recipient)??{},r=a(e.endDate);return{id:e.id,kind:h(e.kind),status:L(e.status),rawStatus:a(e.rawStatus),recipient:{id:typeof n.id=="string"?n.id:"",name:typeof n.name=="string"?n.name:"",email:a(n.email),phone:a(n.phone),avatarFileUploadId:a(n.avatarFileUploadId),titularType:a(n.titularType),presence:ne(n.presence)},authorizer:te(e.authorizer),creatorName:a(e.creatorName),areas:_(e.areas),passages:ae(e.passages),delivery:re(e.delivery),unit:T(e.unit),startDate:a(e.startDate),endDate:r,permanent:e.permanent===!0||r===null}}function oe(t){const e=i(t);if(!e)return null;const n=a(e.id);return n?{id:n,deviceId:a(e.device_id),deviceName:a(e.device_name),areaId:a(e.area_id),areaName:a(e.area_name),passageId:a(e.passage_id),passageName:a(e.passage_name),linkStatus:a(e.link_status),sentToDevice:e.sent_to_device===!0,sendFailureCount:u(e.send_failure_count),syncedAt:a(e.synced_at)}:null}function ce(t){const e=i(c(t))??{};return(Array.isArray(e.items)?e.items:[]).map(oe).filter(r=>r!==null)}function ue(t){const e=i(t);return!e||typeof e.id!="string"?null:{id:e.id,name:typeof e.name=="string"?e.name:"",firstName:a(e.firstName),lastName:a(e.lastName),legalName:a(e.legalName),email:a(e.email),phone:a(e.phone),type:a(e.type),avatarFileUploadId:a(e.avatarFileUploadId),createdAt:a(e.createdAt)}}function le(t){const e=i(t);return!e||typeof e.id!="string"?null:{id:e.id,startDate:a(e.startDate),endDate:a(e.endDate),permanent:e.permanent===!0,uses:typeof e.uses=="number"?e.uses:null,totalUses:typeof e.totalUses=="number"?e.totalUses:null,areas:_(e.areas)}}function de(t){const e=i(c(t))??{},n=Array.isArray(e.keys)?e.keys.map(le).filter(r=>r!==null):[];return{client:ue(e.client),keys:n}}function pe(t){const e=i(t);return!e||typeof e.id!="string"?null:{id:e.id,name:typeof e.name=="string"?e.name:"",areaId:a(e.areaId),areaName:a(e.areaName)}}function ye(t){const e=i(t);if(!e||typeof e.linkId!="string")return null;const n=a(e.endDate),r=Array.isArray(e.passages)?e.passages.map(pe).filter(s=>s!==null):[];return{linkId:e.linkId,areas:_(e.areas),passages:r,startDate:a(e.startDate),endDate:n,permanent:e.permanent===!0||n===null}}function me(t){return g(t).map(ye).filter(n=>n!==null)}function g(t){if(typeof t=="string"){const n=t.trim();if(!n)return[];try{return g(JSON.parse(n))}catch{return[]}}if(Array.isArray(t))return t.length>0&&t.every(n=>i(n)&&"json"in n)?t.flatMap(n=>g(i(n)?.json)):t;const e=i(t);if(!e)return[];if(e.success===!1)throw new Error(v(e));return"json"in e?g(e.json):[]}function fe(t){const e=i(c(t))??{},r=(Array.isArray(e.payload)?e.payload:[]).flatMap(s=>{const o=i(s);return o&&typeof o.id=="string"?[o.id]:[]});return{success:e.success===!0&&r.length>0,ids:r}}function ge(t){const e=i(t)??{};return{search:typeof e.search=="string"?e.search:"",statuses:f(e.statuses).filter(n=>S.has(n)),delivery:f(e.delivery).filter(n=>C.has(n)),unitIds:f(e.unitIds),areaIds:f(e.areaIds),from:a(e.from),to:a(e.to)}}function De(t){const e=i(t)??{};return{field:e.field==="name"?"name":"recent",dir:e.dir==="asc"?"asc":"desc"}}function Ae(t){const e=i(c(t))??{},n=i(e.counts)??{},r=i(e.abilities)??{};return{items:Array.isArray(e.items)?e.items.map(ie).filter(o=>o!==null):[],total:u(e.total),totalCapped:e.totalCapped===!0,counts:{active:u(n.active),pending:u(n.pending),expired:u(n.expired),cancelled:u(n.cancelled)},hasMore:e.hasMore===!0,nextCursor:i(e.nextCursor),abilities:{canWrite:r.canWrite===!0,canCancel:r.canCancel===!0,canCreate:r.canCreate===!0,accessSource:typeof r.accessSource=="string"?r.accessSource:""}}}function he(t){const e=i(t);if(!e||typeof e.id!="string")return null;const n=e.isOwner===!0;return{id:e.id,name:typeof e.name=="string"?e.name:"",kind:h(e.kind),isShared:e.isShared===!0,isOwner:n,isDefault:e.isDefault===!0,canSetDefault:e.canSetDefault===!0,canEdit:e.canEdit===!0||n,filters:ge(e.filters),sort:De(e.sort)}}function _e(t){const e=i(c(t))??{};return{items:Array.isArray(e.items)?e.items.map(he).filter(r=>r!==null):[],canShare:e.canShare===!0}}function Ee(t){const e=i(c(t));return e?a(e.error)!==null?{success:!1}:{success:typeof e.id=="string"||e.success===!0}:{success:!1}}function Ie(t){return se(t)}const Se={async list(t){return Ae(await d(R,t))},async detail(t){return i(c(await d(b,t)))},async clientDetail(t){return de(await m(x,G,t,!1))},async clientActiveAuthorizations(t){return me(await m(J,B,t,!1))},async createAuthorization(t){return fe(await m(Q,X,t,!0))},async searchClients(t){return D.getClients(t)},async searchGroups(t){return D.getClientGroups(t)},async areas(t){return D.getAreasByWorkspace({...t,permission:"{create}",relatedAreaType:"authorization"})},async deviceDelivery(t){const e=await I(K,{variables:{input:t},...A,timeoutMs:45e3});return ce(e?.prod_get_workspace_client_processed_device_link_status_json)},async cancel(t){return Ee(await d(W,t,!0))},async cancelAll(t){const e=i(c(await m(U,Y,t,!0))),n=i(e?.payload),r=Array.isArray(n?.failedLinkIds)?(n?.failedLinkIds).filter(s=>typeof s=="string"):[];return{cancelled:typeof n?.cancelled=="number"?n.cancelled:0,failed:typeof n?.failed=="number"?n.failed:0,failedLinkIds:r,success:e?.success===!0}},async savedViews(t){return _e(await d(j,t))},async saveView(t){const e=i(c(await d(P,t,!0)));return{id:e&&typeof e.id=="string"?e.id:null}},async deleteView(t){return{deleted:i(c(await d(H,t,!0)))?.deleted===!0}},async setDefaultView(t){return{ok:i(c(await d(q,t,!0)))?.ok===!0}}};function w(t){return new Date(t.getFullYear(),t.getMonth()+1,0).getDate()}function p(t,e,n){return new Date(t.getFullYear(),t.getMonth(),t.getDate(),e,n,0,0)}function M(t,e){const n=new Date(t);return n.setDate(n.getDate()+e),n}function k(t){return t.getDay()===0?6:t.getDay()-1}function E(t){const e=t.today??new Date,n=new Date(e.getFullYear(),e.getMonth(),e.getDate()),r={hour:t.startHour,minute:t.startMinute};if(t.recurrence==="WEEK"){const s=[...new Set(t.weekDays)].sort((l,y)=>l-y),o=s.length>0?s:[k(n)];for(let l=0;l<14;l+=1){const y=M(n,l);if(o.includes(k(y)))return p(y,r.hour,r.minute)}return p(n,r.hour,r.minute)}if(t.recurrence==="MONTH"){for(let s=0;s<62;s+=1){const o=M(n,s),l=t.lastDayOfMonth?w(o):Math.min(Math.max(t.dayOfMonth,1),w(o));if(o.getDate()===l)return p(o,r.hour,r.minute)}return p(n,r.hour,r.minute)}for(let s=n.getFullYear();s<=n.getFullYear()+2;s+=1){const o=Math.min(Math.max(t.month,1),12),l=Math.min(Math.max(t.day,1),new Date(s,o,0).getDate()),y=p(new Date(s,o-1,l),r.hour,r.minute);if(y.getTime()>=n.getTime())return y}return p(n,r.hour,r.minute)}function we(t){if(t.recurrence==="WEEK"&&t.weekDays.length===0||t.recurrence==="MONTH"&&!t.lastDayOfMonth&&(t.dayOfMonth<1||t.dayOfMonth>31)||t.recurrence==="YEAR"&&(t.month<1||t.month>12||t.day<1||t.day>31))return"week";const e=t.startHour*60+t.startMinute,n=t.endHour*60+t.endMinute;if(e<0||e>=1440||n<=e)return"time";if(t.limitUntil){const r=E(t);if(p(t.limitUntil,t.endHour,t.endMinute).getTime()<r.getTime())return"limit"}return null}function Ce(t){return we(t)===null}function ve(t){const e=E(t),n=t.limitUntil?p(t.limitUntil,t.endHour,t.endMinute):null,r=t.recurrence==="WEEK"?[0,1,2,3,4,5,6].filter(s=>!t.weekDays.includes(s)):[];return{workspaceLinkRecurrenceItem:{startDate:e.toISOString(),endDate:n?n.toISOString():null,recurrence:t.recurrence,excludeHolidays:t.excludeHolidays,excludedWeekDays:r,lastDayOfMonth:t.recurrence==="MONTH"&&t.lastDayOfMonth,exceptions:[]}}}function Le(t){const e=E(t);return{startDate:e.toISOString(),endDate:p(e,t.endHour,t.endMinute).toISOString()}}function Ne(){const t=new Date,e=t.getHours()*60+t.getMinutes(),n=Math.min(e+240,1439);return{recurrence:"WEEK",weekDays:[t.getDay()===0?6:t.getDay()-1],dayOfMonth:t.getDate(),lastDayOfMonth:!1,month:t.getMonth()+1,day:t.getDate(),startHour:t.getHours(),startMinute:t.getMinutes(),endHour:Math.floor(n/60),endMinute:n%60,excludeHolidays:!1,limitUntil:null,today:t}}export{V as M,Ce as a,ve as b,E as c,Ne as d,we as e,F as f,Se as m,Ie as n,Le as r};
