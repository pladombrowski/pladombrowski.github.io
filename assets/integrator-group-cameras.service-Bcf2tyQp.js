import{ak as i,aO as d,U as g,a3 as u,aP as _}from"./index-BjjkMmZW.js";const p={endpoint:g.hailaJavaGraphqlEndpoint,timeoutMs:3e4},f=`
  mutation GetIntegratorGroupCameraGroups(
    $groupId: String!
    $sessionWorkspaceId: String
  ) {
    prod_get_integrator_group_camera_groups_json(
      p_group_id: $groupId
      p_session_workspace_id: $sessionWorkspaceId
    ) {
      json
    }
  }
`,I=`
  mutation UpdateIntegratorGroupCameraShare(
    $input: ProdUpdateIntegratorGroupCameraShareJsonPInput
  ) {
    prod_update_integrator_group_camera_share_json(p_input: $input) {
      json
    }
  }
`;function n(a){return!a||typeof a!="object"||Array.isArray(a)?null:a}function c(a){if(Array.isArray(a)){if(a.length===0)return null;const t=n(a[0]);return t?t.json??null:null}const r=n(a);return r?r.json??r:null}function A(a){const r=n(a);if(!r)return null;const t=String(r.id??"").trim();return t?{id:t,name:String(r.name??"").trim()||"Câmera",order:typeof r.order=="number"?r.order:Number(r.order)||0,passageId:typeof r.passageId=="string"&&r.passageId.trim()?r.passageId.trim():null,passageName:typeof r.passageName=="string"&&r.passageName.trim()?r.passageName.trim():null,areaId:typeof r.areaId=="string"&&r.areaId.trim()?r.areaId.trim():null,areaName:typeof r.areaName=="string"&&r.areaName.trim()?r.areaName.trim():null,locationLabel:typeof r.locationLabel=="string"&&r.locationLabel.trim()?r.locationLabel.trim():null}:null}function m(a){const r=n(a);if(!r)return null;const t=String(r.id??"").trim();if(!t)return null;const e=(Array.isArray(r.cameras)?r.cameras:[]).map(A).filter(o=>!!o);return{id:t,name:String(r.name??"").trim()||"Grupo de câmeras",cameras:e}}function G(a){const r=n(a);if(!r)return null;const t=String(r.groupId??"").trim(),e=String(r.workspaceId??"").trim();if(!t)return null;const o=(Array.isArray(r.cameraGroups)?r.cameraGroups:[]).map(m).filter(s=>!!s);return{groupId:t,workspaceId:e,cameraGroups:o}}function y(a){const r=n(a);if(!r)return null;const t=String(r.action??"").trim().toUpperCase();if(t!=="SHARE"&&t!=="UNSHARE")return null;const e=String(r.groupId??"").trim(),o=String(r.cameraGroupId??"").trim();if(!e||!o)return null;const s=Array.isArray(r.cameraGroups)?r.cameraGroups.map(m).filter(l=>!!l):void 0;return{success:r.success!==!1&&r.ok!==!1,action:t,groupId:e,cameraGroupId:o,cameraGroups:s}}const h={async getCameraGroups(a,r){try{const t=await i(f,{groupId:a,..._(r)},p),e=G(c(t.prod_get_integrator_group_camera_groups_json));return e||{groupId:a,workspaceId:"",cameraGroups:[]}}catch(t){throw new Error(u(t,"Falha ao carregar grupos de câmeras"))}},async updateShare(a){try{const r=await i(I,{input:d({action:a.action,groupId:a.groupId,cameraGroupId:a.cameraGroupId},a.sessionWorkspaceId)},p),t=y(c(r.prod_update_integrator_group_camera_share_json));if(!t)throw new Error("Resposta inválida ao atualizar compartilhamento de câmeras");return t}catch(r){throw new Error(u(r,"Falha ao atualizar compartilhamento de câmeras"))}}};export{h as i};
