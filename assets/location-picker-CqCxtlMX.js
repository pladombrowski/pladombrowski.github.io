import{ak as g,U as I}from"./index-OVjJ1ez7.js";import{n as l,I as T,a as d,b as y,c as A}from"./integrator.service-DPgeXrqO.js";const h={endpoint:I.hailaJavaGraphqlEndpoint,timeoutMs:3e4},v=`
  mutation SetDeviceHeartbeatTimeout(
    $deviceId: String!
    $seconds: Int!
    $sessionWorkspaceId: String
  ) {
    integrator_setDeviceHeartbeatTimeout(
      deviceId: $deviceId
      seconds: $seconds
      sessionWorkspaceId: $sessionWorkspaceId
    )
  }
`,k={async setHeartbeatTimeout(e,a,t){const n=t?.trim()||null,s=(await g(v,{deviceId:e,seconds:a,sessionWorkspaceId:n},h)).integrator_setDeviceHeartbeatTimeout;if(s?.success!==!0)throw new Error(s?.errorMessages?.[0]??"Falha ao atualizar a janela de alerta do dispositivo")}},i=["passage","area"],P=new Set(i);function o(e){return l(e)}function C(e){if(!e||e.length===0)return[...i];const a=new Set(e.filter(n=>P.has(n))),t=i.filter(n=>a.has(n));return t.length>0?t:[...i]}function f(e,a){return a?[e.name,e.hierarchyName??"",e.typeLabel??""].map(t=>o(t)).some(t=>t.includes(a)):!0}const E=l(T);function u(e){const a=l(e);return a?a.includes(E):!1}function S(e){return[e.areaCategoryName,e.areaTypeName,e.typeLabel].some(t=>y(t)||u(t))}function _(e){return d(e.areaTypeId)||d(e.areaCategoryId)||S({areaCategoryName:e.areaCategoryName,areaTypeName:e.areaTypeName,typeLabel:""})}function L(e){return u(e.passageCategoryName)||u(e.name)}function D(e){const a=[];for(const t of e)_(t)||a.push({...t,passages:(t.passages??[]).filter(n=>!L(n))});return a}function N(e){const a=[e.areaCategoryName,e.areaTypeName,e.typeLabel].map(n=>o(n??"")).filter(Boolean);return a.some(n=>n.includes("condominio"))?0:a.some(n=>A(n))?2:1}function c(e){return e.map((a,t)=>({area:a,index:t,priority:N(a)})).sort((a,t)=>a.priority-t.priority||a.index-t.index).map(({area:a})=>a)}function R(e,a,t){const n=o(t);if(a==="area")return c(e.filter(s=>f(s,n)).map(s=>({...s,passages:[...s.passages]})));if(!n)return c(e.filter(s=>s.passages.length>0).map(s=>({...s,passages:[...s.passages]})));const r=[];for(const s of e){if(s.passages.length===0)continue;if(f(s,n)){r.push({...s,passages:[...s.passages]});continue}const p=s.passages.filter(m=>o(m.name).includes(n));p.length>0&&r.push({...s,passages:p})}return c(r)}function w(e,a){return{shown:e.length,total:a}}function W(e,a){return!e||!a?e===a:e.kind===a.kind&&e.areaId===a.areaId&&(e.passageId??null)===(a.passageId??null)}export{C as a,R as b,k as d,D as f,w as l,o as n,W as s};
