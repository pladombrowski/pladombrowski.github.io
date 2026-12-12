import{S as _,T as U,aj as w,a2 as J,aD as K,ak as P,aE as M}from"./index-Cg_qtoTa.js";import{g as Y}from"./general-preference.service-Cdkc-2SE.js";import{b as Q}from"./webrtc.service-Cy7al8s1.js";const I={endpoint:U.hailaJavaGraphqlEndpoint,timeoutMs:3e4},z=`
  query DeviceGroupsQuery($senderWorkspaceId: uuid!, $recipientWorkspaceId: uuid!) {
    devicegroupsbysenderandrecipient(
      args: {
        senderworkspaceid: $senderWorkspaceId
        recipientworkspaceid: $recipientWorkspaceId
      }
    ) {
      json
    }
  }
`,X=`
  query DeviceGroupsQuery($senderWorkspaceId: String!, $recipientWorkspaceId: String!) {
    prod_devicegroupsbysenderandrecipient(
      senderworkspaceid: $senderWorkspaceId
      recipientworkspaceid: $recipientWorkspaceId
    ) {
      json
    }
  }
`,Z=`
  query deviceGroupsBySender($workspaceId: UUID!) {
    __typename
    deviceGroupsBySender(senderWorkspaceId: $workspaceId) {
      __typename
      success
      errorMessages
      payload {
        __typename
        id
        name
        groups {
          __typename
          id
        }
        clients {
          __typename
          id
        }
        devices {
          __typename
          id
          order
        }
      }
    }
  }
`,ee=`
  query deviceGroup($groupId: UUID!) {
    __typename
    deviceGroupById(groupId: $groupId) {
      __typename
      success
      errorMessages
      payload {
        __typename
        id
        name
        groups {
          __typename
          id
          name
          categoryName
        }
        clients {
          __typename
          id
          type
          firstName
          lastName
          brandingName
          email
        }
        devices {
          __typename
          id
          order
          device {
            __typename
            id
            name
            deviceTemplateId
            deviceTemplate {
              __typename
              id
              name
            }
            deviceConfigs {
              __typename
              id
              value
              deviceTemplateConfig {
                __typename
                id
                fieldLabel
                fieldMask
                fieldSlug
                fieldType
              }
            }
            passage {
              __typename
              id
              name
              area {
                __typename
                id
                name
              }
            }
            area {
              __typename
              id
              name
            }
          }
        }
      }
    }
  }
`,re=`
  mutation SetGeneralPreference($input: setgeneralpreference_args!) {
    __typename
    setgeneralpreference(args: $input) {
      __typename
      json
    }
  }
`,ae=`
  query GetCameraGroupFlags($cameraGroupId: uuid!) {
    get_camera_group_flags_json(args: { p_camera_group_id: $cameraGroupId }) {
      json
    }
  }
`,se=`
  mutation SetCameraGroupFlags($input: jsonb!) {
    set_camera_group_flags_json(args: { p_input: $input }) {
      json
    }
  }
`,te=`
  mutation DeleteCameraGroup($input: ProdDeleteCameraGroupJsonPInput) {
    prod_delete_camera_group_json(p_input: $input) {
      json
    }
  }
`,oe=`
  query GetCameraGroups($workspaceId: String!, $sessionWorkspaceId: String) {
    prod_get_camera_groups_json(
      p_workspace_id: $workspaceId
      p_session_workspace_id: $sessionWorkspaceId
    ) {
      json
    }
  }
`,ne=`
  query GetCameraGroup($cameraGroupId: String!, $sessionWorkspaceId: String) {
    prod_get_camera_group_json(
      p_camera_group_id: $cameraGroupId
      p_session_workspace_id: $sessionWorkspaceId
    ) {
      json
    }
  }
`,ie=`
  mutation UpsertCameraGroup($input: ProdUpsertCameraGroupJsonPInput) {
    prod_upsert_camera_group_json(p_input: $input) {
      json
    }
  }
`,ce=`
  mutation SetCameraGroupFlagsV2($input: ProdSetCameraGroupFlagsJsonV2PInput) {
    prod_set_camera_group_flags_json_v2(p_input: $input) {
      json
    }
  }
`,de=`
  mutation ShareCameraGroup($input: ProdShareCameraGroupJsonPInput) {
    prod_share_camera_group_json(p_input: $input) {
      json
    }
  }
`,pe=`
  query CameraGroupShareTargets(
    $workspaceId: String!
    $kind: String!
    $search: String
    $limit: Int!
    $sessionWorkspaceId: String
  ) {
    prod_get_camera_group_share_targets_json(
      p_workspace_id: $workspaceId
      p_kind: $kind
      p_search: $search
      p_limit: $limit
      p_session_workspace_id: $sessionWorkspaceId
    ) {
      json
    }
  }
`,ue=`
  query GetWorkspaceAreasWithDevices($args: get_workspace_areas_with_devices_json_args!) {
    get_workspace_areas_with_devices_json(args: $args) {
      json
    }
  }
`,le=`
  query GetWorkspaceAreasWithDevices(
    $p_workspace_id: String!
    $p_offset: Int!
    $p_limit: Int!
  ) {
    prod_get_workspace_areas_with_devices_json(
      p_workspace_id: $p_workspace_id
      p_offset: $p_offset
      p_limit: $p_limit
    ) {
      json
    }
  }
`,me=`
  query GetWorkspaceAreaHierarchyLabels($workspaceId: UUID!) {
    workspaceAreasWithDevices(workspaceId: $workspaceId) {
      id
      areaHierarchy {
        name
      }
    }
  }
`,ge=`
  query devicesByFeatures($workspaceId: UUID!, $features: [String!]!) {
    __typename
    devicesByFeatures(workspaceId: $workspaceId, features: $features) {
      __typename
      success
      errorMessages
      payload {
        __typename
        id
        name
        passage {
          __typename
          id
          name
        }
        area {
          __typename
          id
          name
        }
      }
    }
  }
`,B="camera";function o(e){return typeof e=="string"?e:e==null?"":String(e)}function u(e){const r=o(e).trim();return r||null}function A(e){const r=typeof e=="number"?e:Number(e);return Number.isFinite(r)?r:0}function h(e){if(e==null||e==="")return;const r=typeof e=="number"?e:Number(e);return Number.isFinite(r)?r:void 0}function c(e){return!e||typeof e!="object"||Array.isArray(e)?null:e}function j(e){const r=c(e)??{};return{replaysAllowed:r.replaysAllowed===!0,timeStampClipsExportAllowed:r.timeStampClipsExportAllowed===!0}}function _e(e){if(e&&typeof e=="object")return e;if(typeof e=="string"&&e.trim())try{return JSON.parse(e)}catch{return null}return null}function l(e){if(Array.isArray(e))return e.length===0?null:l(e[0]);const r=c(e);return r?"json"in r?_e(r.json)??r.json:r:null}function fe(e){const r=Array.isArray(e.deviceFeatures)?e.deviceFeatures:[];return{order:Number(e.order??0),areaId:String(e.areaId??""),areaName:String(e.areaName??""),deviceId:String(e.deviceId??""),deviceName:String(e.deviceName??""),passageId:String(e.passageId??""),passageName:String(e.passageName??""),externalAPIKey:e.externalAPIKey??null,deviceFeatures:r.filter(s=>!!s&&typeof s=="object").map(s=>({id:String(s.id??""),name:String(s.name??""),deviceConnection:String(s.deviceConnection??"")}))}}function ye(e){if(!Array.isArray(e))return[];const r=[];for(const s of e){if(!s||typeof s!="object")continue;const t=s.json;if(Array.isArray(t))for(const a of t){if(!a||typeof a!="object")continue;const n=a,i=Array.isArray(n.devices)?n.devices:[];r.push({groupId:String(n.groupId??""),groupName:String(n.groupName??""),devices:i.filter(d=>!!d&&typeof d=="object").map(fe).sort((d,p)=>d.order-p.order)})}}return r}function R(e){const r=c(e);if(!r)return null;const s=o(r.id).trim();if(!s)return null;const t=o(r.brandingName).trim(),a=o(r.firstName).trim(),n=o(r.lastName).trim(),i=u(r.email),d=o(r.displayName).trim()||t||[a,n].filter(Boolean).join(" ")||i||s;return{id:s,displayName:d,email:i}}function N(e){const r=c(e);if(!r)return null;const s=o(r.id).trim();return s?{id:s,name:o(r.name),categoryName:u(r.categoryName)}:null}function b(e){const r=o(e.id).trim();if(!r)return null;const s=e.deletedAt??e.deleted_at;if(s!=null&&String(s).trim()!=="")return null;const t=Array.isArray(e.devices)?e.devices:[];return{id:r,name:o(e.name),groups:(Array.isArray(e.groups)?e.groups:[]).map(N).filter(a=>a!==null),clients:(Array.isArray(e.clients)?e.clients:[]).map(R).filter(a=>a!==null),devices:t.filter(a=>!!a&&typeof a=="object").map(a=>({id:o(a.id),order:A(a.order)})),deviceCount:h(e.deviceCount),clientCount:h(e.clientCount),groupCount:h(e.groupCount)}}function x(e){const r=c(e);if(!r)return null;const s=c(r.deviceTemplateConfig)??r;return{id:o(r.id),value:o(r.value),fieldSlug:o(s.fieldSlug),fieldLabel:o(s.fieldLabel),fieldMask:o(s.fieldMask),fieldType:o(s.fieldType)}}function Ie(e){const r=o(e.id).trim(),s=c(e.device);if(!s)return null;const t=o(s.id).trim();if(!t)return null;const a=c(s.passage),n=c(a?.area),i=c(s.area)??n,d=c(s.deviceTemplate);return{relationId:r,id:t,order:A(e.order),name:o(s.name),deviceTemplateId:u(s.deviceTemplateId),deviceTemplateName:u(d?.name),passageId:u(a?.id),passageName:u(a?.name),areaId:u(i?.id),areaName:u(i?.name),configs:(Array.isArray(s.deviceConfigs)?s.deviceConfigs:[]).map(x).filter(p=>p!==null)}}function Ae(e){const r=o(e.id).trim();return r?{relationId:o(e.relationId).trim()||r,id:r,order:A(e.order),name:o(e.name),deviceTemplateId:u(e.deviceTemplateId),deviceTemplateName:u(e.deviceTemplateName),passageId:u(e.passageId),passageName:u(e.passageName),areaId:u(e.areaId),areaName:u(e.areaName),configs:(Array.isArray(e.configs)?e.configs:[]).map(x).filter(s=>s!==null)}:null}function ve(e){return O(e)}function O(e){const r=c(l(e));if(!r)return null;const s=c(r.payload);if(!s)return null;const t=c(s.flags)??{};return{cameraGroupId:o(s.cameraGroupId),cameraGroupName:o(s.cameraGroupName),workspaceId:o(s.workspaceId),hasSettings:s.hasSettings===!0,flags:{replaysAllowed:t.replaysAllowed===!0,timeStampClipsExportAllowed:t.timeStampClipsExportAllowed===!0},updatedAt:u(s.updatedAt)}}function ke(e){const r=l(e);return c(r)}function we(e){const r=c(l(e));if(!r)return null;const s=[];for(const t of Array.isArray(r.items)?r.items:[]){const a=c(t),n=o(a?.id).trim();!a||!n||s.push({id:n,displayName:u(a.displayName),name:u(a.name),email:u(a.email),categoryName:u(a.categoryName)})}return{workspaceId:o(r.workspaceId),kind:o(r.kind),items:s}}function Se(e){const r=c(l(e));if(!r)return null;const s=o(r.action).trim().toUpperCase();return{ok:r.ok===!0,changed:r.changed===!0,action:s==="UNSHARE"?"UNSHARE":"SHARE",cameraGroupId:o(r.cameraGroupId),workspaceId:o(r.workspaceId),targetType:o(r.targetType).trim().toUpperCase()==="CLIENT"?"CLIENT":"CLIENT_GROUP",targetId:o(r.targetId),clients:(Array.isArray(r.clients)?r.clients:[]).map(c).filter(t=>t!==null).map(t=>({id:o(t.id)})).filter(t=>!!t.id),groups:(Array.isArray(r.groups)?r.groups:[]).map(c).filter(t=>t!==null).map(t=>({id:o(t.id)})).filter(t=>!!t.id)}}function Ee(e){const r=Array.isArray(e.deviceManufacturers)?e.deviceManufacturers:[];for(const s of r){const t=c(s),a=u(t?.externalApiKeyId);if(a)return a}return null}function Ge(e){const r=c(e.template)??c(e.deviceTemplate)??{},s=c(r.deviceType)??c(e.deviceType)??{};return o(s.slug).toLowerCase()}function F(e,r,s){if(Ge(e)!==B)return null;const t=o(e.id).trim();if(!t)return null;const a=c(e.deviceTemplate)??c(e.template)??{},n=Ee(e);let i=null;if(n)try{i=Q(n)}catch{i=null}return{id:t,name:o(e.name),areaId:r.id,areaName:r.name,passageId:s?.id??null,passageName:s?.name??null,deviceTemplateId:u(e.deviceTemplateId)??u(a.id),deviceTemplateName:u(e.deviceTemplateName)??u(a.name),rtspUrl:i}}const Re={async getCameraGroups(e,r){const s=P(M)==="java",t=await _(s?X:z,{senderWorkspaceId:e,recipientWorkspaceId:r},s?I:void 0),a=s?t.prod_devicegroupsbysenderandrecipient:t.devicegroupsbysenderandrecipient;return ye(a)},async getDeviceGroupsBySender(e){const s=(await _(Z,{workspaceId:e})).deviceGroupsBySender;if(!s)return[];if(!s.success){const n=s.errorMessages??[];if(n.some(i=>/could not find groups/i.test(i)))return[];throw new Error(n.join("; ")||"Falha ao carregar grupos de cameras")}const t=new Set,a=[];for(const n of s.payload??[]){const i=b(n);!i||t.has(i.id)||(t.add(i.id),a.push(i))}return a},async getDeviceGroupById(e){const s=(await _(ee,{groupId:e})).deviceGroupById;if(!s?.success||!s.payload)return null;const t=s.payload,a=o(t.id).trim();if(!a)return null;const n=new Set,i=[];for(const d of Array.isArray(t.devices)?t.devices:[]){const p=c(d);if(!p)continue;const m=Ie(p);if(!m)continue;const g=m.relationId||m.id;n.has(g)||(n.add(g),i.push(m))}return i.sort((d,p)=>d.order-p.order),{id:a,name:o(t.name),groups:(Array.isArray(t.groups)?t.groups:[]).map(N).filter(d=>d!==null),clients:(Array.isArray(t.clients)?t.clients:[]).map(R).filter(d=>d!==null),devices:i,flags:j(t.flags)}},async setDeviceGroup(e){const r={name:e.name,workspaceId:e.workspaceId,devices:e.devices,clients:e.clientIds.map(i=>({id:i})),groups:e.groupIds.map(i=>({id:i}))};if(e.groupId&&(r.id=e.groupId),K==="java")return(await Y.setGeneralPreference({id:e.groupId??null,slug:"device-group",payload:r,name:"device-group",referenceOf:"workspace",idReferenceOf:e.workspaceId,sessionWorkspaceId:e.sessionWorkspaceId??e.workspaceId})).id||e.groupId||"";const s=await w(re,{input:{selectedid:e.groupId??null,selectedrecipientworkspace:e.workspaceId,selectedslug:"device-group",selectedpayload:r}}),t=c(l(s.setgeneralpreference));if(!t)throw new Error("Resposta invalida ao salvar grupo de cameras");if(t.success===!1){const i=Array.isArray(t.errorMessages)?t.errorMessages:[];throw new Error(o(t.message)||i.map(o).join("; ")||"Falha ao salvar grupo")}const a=i=>{if(!i)return"";for(const d of["cameraGroupId","groupId","id"]){const p=o(i[d]).trim();if(p)return p}return""};let n=a(t);if(!n){const i=c(t.payload);n=a(i),!n&&Array.isArray(t.payload)&&t.payload.length>0&&(n=a(c(t.payload[0])))}return n||e.groupId||""},async getCameraGroupFlags(e){const r=await _(ae,{cameraGroupId:e});return O(r.get_camera_group_flags_json)},async setCameraGroupFlags(e,r){const s=await w(se,{input:{cameraGroupId:e,flags:{replaysAllowed:r.replaysAllowed,timeStampClipsExportAllowed:r.timeStampClipsExportAllowed}}}),t=c(l(s.set_camera_group_flags_json));if(!t)throw new Error("Resposta invalida ao salvar configuracoes do grupo");if(t.success!==!0){const a=Array.isArray(t.errorMessages)?t.errorMessages:[];throw new Error(o(t.message)||a.map(o).join("; ")||"Falha ao salvar configuracoes do grupo")}},async deleteCameraGroup(e){const r=e.cameraGroupId.trim();if(!r)throw new Error("cameraGroupId is required");const s={cameraGroupId:r},t=e.sessionWorkspaceId?.trim();t&&(s.sessionWorkspaceId=t);try{const a=await w(te,{input:s},I),n=c(l(a.prod_delete_camera_group_json));if(!n||n.ok===!1)throw new Error("Resposta invalida ao excluir grupo de cameras");const i=o(n.id).trim()||r,d=o(n.deletedAt).trim();return{id:i,deletedAt:d}}catch(a){throw new Error(J(a,"Falha ao excluir grupo de cameras"))}},async getCameraGroupsList(e,r){const s=await _(oe,{workspaceId:e,sessionWorkspaceId:r?.trim()||null},I),t=c(l(s.prod_get_camera_groups_json));if(!t)return[];const a=new Set,n=[];for(const i of Array.isArray(t.groups)?t.groups:[]){const d=c(i);if(!d)continue;const p=b(d);!p||a.has(p.id)||(a.add(p.id),n.push(p))}return n},async getCameraGroupDetail(e,r){const s=e.trim();if(!s)return null;const t=await _(ne,{cameraGroupId:s,sessionWorkspaceId:r?.trim()||null},I),a=c(l(t.prod_get_camera_group_json));if(!a)return null;const n=o(a.id).trim();if(!n)return null;const i=new Set,d=[];for(const p of Array.isArray(a.devices)?a.devices:[]){const m=c(p);if(!m)continue;const g=Ae(m);if(!g)continue;const S=g.relationId||g.id;i.has(S)||(i.add(S),d.push(g))}return d.sort((p,m)=>p.order-m.order),{id:n,name:o(a.name),groups:(Array.isArray(a.groups)?a.groups:[]).map(N).filter(p=>p!==null),clients:(Array.isArray(a.clients)?a.clients:[]).map(R).filter(p=>p!==null),devices:d,flags:j(a.flags)}},async upsertCameraGroup(e){const r={workspaceId:e.workspaceId,name:e.name,devices:e.devices.map(n=>({id:n.id,order:n.order})),clients:e.clientIds.map(n=>({id:n})),groups:e.groupIds.map(n=>({id:n})),flags:{replaysAllowed:e.flags.replaysAllowed,timeStampClipsExportAllowed:e.flags.timeStampClipsExportAllowed}};e.id&&(r.id=e.id);const s=e.sessionWorkspaceId?.trim();s&&(r.sessionWorkspaceId=s);const t=await w(ie,{input:r},I),a=c(l(t.prod_upsert_camera_group_json));if(!a)throw new Error("Resposta invalida ao salvar grupo de cameras");if(a.success!==!0){const n=Array.isArray(a.errorMessages)?a.errorMessages:[];throw new Error(o(a.message)||n.map(o).join("; ")||"Falha ao salvar grupo de cameras")}return{id:o(a.id).trim()||e.id||"",name:o(a.name)||e.name,deviceCount:A(a.deviceCount),clientCount:A(a.clientCount),groupCount:A(a.groupCount),flags:j(a.flags??r.flags)}},async setCameraGroupFlagsV2(e){const r={cameraGroupId:e.cameraGroupId,flags:{replaysAllowed:e.flags.replaysAllowed,timeStampClipsExportAllowed:e.flags.timeStampClipsExportAllowed}},s=e.sessionWorkspaceId?.trim();s&&(r.sessionWorkspaceId=s);const t=await w(ce,{input:r},I),a=c(l(t.prod_set_camera_group_flags_json_v2));if(!a)throw new Error("Resposta invalida ao salvar configuracoes do grupo");if(a.success!==!0){const n=Array.isArray(a.errorMessages)?a.errorMessages:[];throw new Error(o(a.message)||n.map(o).join("; ")||"Falha ao salvar configuracoes do grupo")}return ve(t.prod_set_camera_group_flags_json_v2)},async shareCameraGroup(e){const r={cameraGroupId:e.cameraGroupId,targetType:e.targetType,targetId:e.targetId,action:e.action},s=e.sessionWorkspaceId?.trim();s&&(r.sessionWorkspaceId=s);const t=await w(de,{input:r},I),a=Se(t.prod_share_camera_group_json);if(!a)throw new Error("Resposta invalida ao atualizar compartilhamento de cameras");return a},async getCameraGroupShareTargets(e){const r=await _(pe,{workspaceId:e.workspaceId,kind:e.kind,search:e.search?.trim()||null,limit:e.limit??50,sessionWorkspaceId:e.sessionWorkspaceId?.trim()||null},I);return we(r.prod_get_camera_group_share_targets_json)??{workspaceId:e.workspaceId,kind:e.kind,items:[]}},async getPickableCameras(e){const r=P(M)==="java",s=[],t=new Set;let a=0,n=!0,i=0;for(;n&&i<40;){i+=1;const d=await _(r?le:ue,r?{p_workspace_id:e,p_offset:a,p_limit:50}:{args:{p_workspace_id:e,p_offset:a,p_limit:50}},r?{endpoint:U.hailaJavaGraphqlEndpoint,timeoutMs:45e3}:{timeoutMs:45e3}),p=ke(r?d.prod_get_workspace_areas_with_devices_json:d.get_workspace_areas_with_devices_json);if(!p)break;const m=Array.isArray(p.areas)?p.areas:[];for(const L of m){const f=c(L);if(!f)continue;const $=o(f.id).trim(),q=o(f.name);if(!$)continue;const T={id:$,name:q},V=Array.isArray(f.passages)?f.passages:[],W=new Map;for(const C of V){const y=c(C),v=o(y?.id).trim();if(!y||!v)continue;const E={id:v,name:o(y.name)};W.set(v,E);for(const k of Array.isArray(y.devices)?y.devices:[]){const D=c(k);if(!D)continue;const G=F(D,T,E);!G||t.has(G.id)||(t.add(G.id),s.push(G))}}const H=[...Array.isArray(f.devices)?f.devices:[],...Array.isArray(f.areaDevices)?f.areaDevices:[]];for(const C of H){const y=c(C);if(!y)continue;const v=u(y.passageId),E=v?W.get(v)??null:null,k=F(y,T,E);!k||t.has(k.id)||(t.add(k.id),s.push(k))}}const g=c(p.pagination);n=g?.hasMore===!0;const S=A(g?.nextOffset);a=S>0?S:a+50}return s.sort((d,p)=>d.name.toLowerCase().localeCompare(p.name.toLowerCase())),s},async getDevicesByFeatures(e,r=["CAMERA"]){const t=(await _(ge,{workspaceId:e,features:r})).devicesByFeatures;if(!t?.success)throw new Error(t?.errorMessages?.join("; ")||"Falha ao carregar cameras do workspace");return(t.payload??[]).filter(a=>!!a&&typeof a=="object").map(a=>{const n=c(a.passage),i=c(a.area);return{id:o(a.id),name:o(a.name),passageId:u(n?.id),passageName:u(n?.name),areaId:u(i?.id),areaName:u(i?.name)}}).filter(a=>!!a.id)},async getAreaHierarchyLabels(e){try{const r=await _(me,{workspaceId:e}),s={};for(const t of r.workspaceAreasWithDevices??[]){const a=t.areaHierarchy?.name?.trim();t.id&&a&&(s[t.id]=a)}return s}catch{return{}}},cameraDeviceTypeSlug:B};export{Re as c};
