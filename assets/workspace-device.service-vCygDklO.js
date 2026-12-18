import{ad as m,U as l}from"./index-Hvcoe2dV.js";const p="area",u="passage";function d(a){return!a||typeof a!="object"||Array.isArray(a)?null:a}function c(a,e){return m(a,{variables:e,endpoint:l.hailaJavaGraphqlEndpoint,timeoutMs:3e4})}function i(a,e,o,t){const n=d(a?.[e]);if(!n)throw new Error(o);if(n.success===!0)return;const s=Array.isArray(n.errorMessages)?n.errorMessages.map(r=>String(r)).filter(Boolean):[];throw new Error(s[0]??t)}const A=`
  mutation RemoveCamera($deviceId: String!) {
    camera_removal(deviceId: $deviceId)
  }
`,v=`
  query CameraLocationSearch($workspaceId: String!, $query: String!) {
    camera_locationSearch(workspaceId: $workspaceId, query: $query)
  }
`,g=`
  mutation MoveCamera($deviceId: String!, $targetKind: String!, $targetId: String!) {
    camera_move(deviceId: $deviceId, targetKind: $targetKind, targetId: $targetId)
  }
`,y={async removeCamera(a){const e=await c(A,{deviceId:a});i(e,"camera_removal","Resposta invalida ao remover camera","Falha ao remover camera")},async searchCameraLocations(a,e){const o=await c(v,{workspaceId:a,query:e});i(o,"camera_locationSearch","Resposta invalida ao procurar areas e acessos","Falha ao procurar areas e acessos");const t=d(o.camera_locationSearch),s=d(t?.payload)?.locations;if(!Array.isArray(s))throw new Error("Resposta invalida ao procurar areas e acessos");return s.filter(r=>!!r&&typeof r=="object").map(r=>({kind:String(r.kind??""),id:String(r.id??""),name:String(r.name??""),parentName:r.parentName??null})).filter(r=>r.id&&(r.kind===p||r.kind===u))},async moveCamera(a,e,o){const t=await c(g,{deviceId:a,targetKind:e,targetId:o});i(t,"camera_move","Resposta invalida ao mover camera","Falha ao mover camera")}};export{u as C,p as a,y as w};
