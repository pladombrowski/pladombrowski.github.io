import{U as f,T as c,aG as d}from"./index-B-ip1IHn.js";import{a as m,b as h,d as s,c as i}from"./smart-auth.service-Do7fVgTH.js";function D(e){if(!e)return"";const t=`${e.firstName??""} ${e.lastName??""}`.trim();return t||(e.email??"").trim()}function O(e){const t=(e??"").trim().toUpperCase();return t==="ACCEPTED"||t==="ACTIVE"}function W(e){switch(String(e??"").trim().toLowerCase()){case"sending":return"sending";case"failed":return"failed";case"delivered":return"delivered";default:return"active"}}function K(e){const t=new Map;for(const r of e){const n=r.senderWorkspaceId||"",a=t.get(n);if(a){a.items.push(r);continue}t.set(n,{senderWorkspaceId:n,senderName:r.senderName,items:[r]})}return[...t.values()]}function L(e){if(!e)return null;for(let t=e.events.length-1;t>=0;t-=1){const r=e.events[t]?.text?.trim();if(r)return r}return null}const _=[{value:"MINUTES_5",labelKey:"smartAuth.duration.minutes5"},{value:"HOURS_1",labelKey:"smartAuth.duration.hours1"},{value:"NOW_24H",labelKey:"smartAuth.duration.hours24"},{value:"DAYS_3",labelKey:"smartAuth.duration.days3"},{value:"WEEK_1",labelKey:"smartAuth.duration.week1"},{value:"PERMANENT",labelKey:"smartAuth.duration.permanent"}],g=[{value:"NOW_24H",labelKey:"smartAuth.duration.hours24"},{value:"DAYS_2",labelKey:"smartAuth.duration.days2"},{value:"WEEK_1",labelKey:"smartAuth.duration.week1"}];function $(e){const t=(e??"").trim().toUpperCase();return[..._,...g].find(n=>n.value===t)?.labelKey??"smartAuth.duration.custom"}const l={endpoint:f.hailaJavaGraphqlEndpoint,timeoutMs:4e4},w=`
  query SmartMyCreated($countOnly: Boolean, $query: String, $status: String) {
    smart_myCreated(countOnly: $countOnly, query: $query, status: $status)
  }
`,k=`
  query SmartWorkspacePasses(
    $workspaceId: String
    $countOnly: Boolean
    $query: String
    $status: String
  ) {
    smart_workspacePasses(
      workspaceId: $workspaceId
      countOnly: $countOnly
      query: $query
      status: $status
    )
  }
`,v=`
  query SmartPassSummary {
    prod_get_smart_auth_pass_summary_json {
      json
    }
  }
`,I=`
  query SmartPassActivityManager {
    prod_get_smart_auth_pass_activity_json {
      json
    }
  }
`;function u(e,t=0){if(typeof e=="number"&&Number.isFinite(e))return Math.trunc(e);const r=Number.parseInt(String(e??""),10);return Number.isFinite(r)?r:t}function E(e){const t=i(e)??{};return{id:String(t.id??""),firstName:String(t.firstName??"").trim(),lastName:String(t.lastName??"").trim(),email:s(t.email),phone:s(t.phone)}}function T(e){const t=i(e)??{};return{workspaceLinkId:String(t.workspaceLinkId??""),uploadPath:s(t.uploadPath),url:s(t.url),message:s(t.message),whatsappUrl:s(t.whatsappUrl)}}function b(e){const t=i(e);return t?{id:String(t.id??""),name:s(t.name),complement:s(t.complement),label:s(t.label)}:null}function P(e){const t=i(e);if(!t)return null;const r=String(t.id??"").trim();return r?{id:r,status:String(t.status??"").trim().toUpperCase(),startDate:s(t.startDate),endDate:s(t.endDate),senderWorkspaceId:String(t.senderWorkspaceId??""),creatorWorkspaceId:String(t.creatorWorkspaceId??""),responsibleWorkspaceId:String(t.responsibleWorkspaceId??""),senderName:String(t.senderName??"").trim(),client:E(t.client),share:T(t.share),creatorName:s(t.creatorName),privateUnitLinkId:s(t.privateUnitLinkId),privateUnit:b(t.privateUnit),visitorKind:s(t.visitorKind),observations:s(t.observations)}:null}function p(e){const t=h(e);if(!t.success)throw new m("SMART_AUTH_QUERY_FAILED",t.errors[0]??null);const r=t.payload??{},a=(Array.isArray(r.items)?r.items:[]).map(P).filter(o=>o!==null);return{creatorWorkspaceId:String(r.creatorWorkspaceId??"").trim(),workspaceId:s(r.workspaceId),count:u(r.count,a.length),items:a}}function U(e){const t=i(e)??{};return{active:u(t.active),sending:u(t.sending),failed:u(t.failed),delivered:u(t.delivered)}}function C(e){switch(String(e??"").trim().toLowerCase()){case"sending":return"sending";case"failed":return"failed";case"delivered":return"delivered";default:return"active"}}function N(e){const t=i(e);if(!t)return null;const r=String(t.workspaceLinkId??"").trim();if(!r)return null;const n=Array.isArray(t.events)?t.events:[];return{workspaceLinkId:r,bucket:C(t.bucket),phase:String(t.phase??"").trim(),events:n.map(a=>i(a)).filter(a=>a!==null).map(a=>({at:s(a.at),kind:String(a.kind??"").trim(),text:String(a.text??"").trim()})).filter(a=>a.text.length>0)}}function R(e){const t=i(e)??{},r=Array.isArray(t.items)?t.items:[],n={};for(const a of r){const o=N(a);o&&(n[o.workspaceLinkId]=o)}return n}function y(e){const t=(e??"").trim().toUpperCase();return!t||t==="ALL"?null:t==="ACTIVE"?"ACCEPTED":t}function A(e){const t=(e??"").trim();return t.length?t:null}async function S(e,t,r){try{return(await c(e,t,l))[r]}catch(n){const a=n instanceof Error?n.message:null;throw new m("SMART_AUTH_QUERY_FAILED",a)}}const x={async getPassSummary(){const e=await c(v,{},l),t=d(e.prod_get_smart_auth_pass_summary_json);return U(t)},async getPassActivity(){const e=await c(I,{},l),t=d(e.prod_get_smart_auth_pass_activity_json);return R(t)},async getMine(e={}){const t=await S(w,{countOnly:e.countOnly===!0,query:A(e.query),status:y(e.status)},"smart_myCreated");return p(t)},async getWorkspacePasses(e){const t=e.workspaceId.trim();if(!t)throw new m("SMART_AUTH_QUERY_FAILED","workspaceId");const r=await S(k,{workspaceId:t,countOnly:e.countOnly===!0,query:A(e.query),status:y(e.status)},"smart_workspacePasses");return p(r)}};export{_ as S,L as a,O as b,x as c,g as d,D as e,K as g,W as p,$ as s};
