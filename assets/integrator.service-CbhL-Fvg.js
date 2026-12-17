import{an as ee,Q as re,T as b,aj as m,ac as K,S as f,aD as te,aO as j,f as ae,b3 as ne}from"./index-DvLwRO_C.js";import{g as se}from"./general-preference.service-B3KOYgOI.js";import{a as R}from"./area.service-DVypoYXU.js";import{b as oe}from"./billing.service-U64oAkzH.js";import{i as ie}from"./invite-link.service-CTtePxaC.js";import{f as ce,p as le,b as de,c as pe,d as ue,e as _e,g as ge}from"./integrator-x2lfW96J.js";const Tr="7f8cd27d-5dd4-4d1c-b648-348b5c16c513",wr="b73fa253-3126-45bb-b6cd-4b726092e579",Cr="ef5169ae-da3c-41b3-bb1f-70965ce4f1e0",Sr="cc917e4e-4799-48f6-a03d-f34cb2516edb",S="2313d889-801a-44f1-90dc-1257651ccf4b",me="VERTICAL_BATCH",W="SEQUENTIAL_BATCH",fe="MULTI_BLOCK_BATCH",O=3,B="private_areas",L="DRAFT",Pr="Porta unidade privativa",M="onboarding-draft",H=new Set(["apartment","casa","sala","unidade_privativa","unidade privativa"]);function hr(e){if(!e)return!1;const r=e.trim().toLowerCase().replace(/\s+/g,"_");return H.has(r)||H.has(e.trim().toLowerCase())}function T(e){return!e||typeof e!="object"||Array.isArray(e)?null:e}function g(e,r=""){return typeof e=="string"?e:r}function I(e){return typeof e!="string"?null:e.trim()||null}function A(e,r=0){if(typeof e=="number"&&Number.isFinite(e))return Math.trunc(e);if(typeof e=="string"&&e.trim()){const t=Number.parseInt(e,10);if(Number.isFinite(t))return t}return r}const ye=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;function P(e){return!!(e&&ye.test(e.trim()))}function N(e){const r=e.trim().match(/(\d+)\s*$/);if(!r)return null;const t=Number.parseInt(r[1],10);return Number.isFinite(t)?t:null}function U(e){if(!e)return null;const r=e.replace(/\D/g,"");if(!r)return null;const t=Number.parseInt(r,10);return Number.isFinite(t)?t:null}function v(e,r){const t=(r??"").trim();if(!t)return r;const n=e.trim();return n?`${n}${t}`:t}function w(e){return N(e.name)??U(e.complement)}function V(e){const r=w(e);return r==null?-1:Math.trunc(r/100)}function Rr(e){const r=e.units.map((a,s)=>({index:s,unit:a}));if(e.mode===W){const a=[...r].sort((s,o)=>{const i=w(s.unit),c=w(o.unit);return i!=null&&c!=null&&i!==c?i-c:i==null&&c!=null?1:i!=null&&c==null?-1:s.unit.name.toLowerCase().localeCompare(o.unit.name.toLowerCase())});return a.length?[{floorKey:0,entries:a}]:[]}const t=new Map;for(const a of r){const s=V(a.unit),o=t.get(s)??[];o.push(a),t.set(s,o)}return[...t.keys()].sort((a,s)=>a===-1?1:s===-1?-1:a-s).map(a=>({floorKey:a,entries:(t.get(a)??[]).sort((s,o)=>{const i=w(s.unit),c=w(o.unit);return i!=null&&c!=null&&i!==c?i-c:s.unit.name.toLowerCase().localeCompare(o.unit.name.toLowerCase())})}))}function x(e){return[...e].sort((r,t)=>{const n=w(r.unit),a=w(t.unit);return n!=null&&a!=null&&n!==a?n-a:n==null&&a!=null?1:n!=null&&a==null?-1:r.unit.name.toLowerCase().localeCompare(t.unit.name.toLowerCase())})}function br(e){if(e.mode===W){const l=x(e.units.map((p,_)=>({index:_,unit:p})));return l.length?[{kind:"floor",floorKey:0,entries:l}]:[]}const r=new Map;e.units.forEach((l,p)=>{const _=V(l),d=r.get(_)??[];d.push({index:p,unit:l}),r.set(_,d)});const t=Math.trunc(e.initialFloor),n=Math.trunc(e.finalFloor),a=new Set((e.excludedFloors??[]).map(l=>Math.trunc(l)).filter(l=>Number.isFinite(l))),s=[];if(Number.isFinite(t)&&Number.isFinite(n)&&t<=n)for(let l=t;l<=n;l+=1){const p=x(r.get(l)??[]);if(p.length>0){s.push({kind:"floor",floorKey:l,entries:p});continue}a.has(l)&&s.push({kind:"skipped",floorKey:l})}const o=new Set(s.map(l=>l.floorKey)),i=[...r.keys()].filter(l=>l!==-1&&!o.has(l)).sort((l,p)=>l-p);for(const l of i){const p=x(r.get(l)??[]);p.length&&s.push({kind:"floor",floorKey:l,entries:p})}const c=x(r.get(-1)??[]);return c.length&&s.push({kind:"floor",floorKey:-1,entries:c}),s}function Ie(e){const r=Math.trunc(e.floor),t=String(e.suffix??"").trim(),n=`${r}${t}`;return{name:`${Z(e.prefix)}${n}`.trim(),digitComplement:n,complement:v(e.complementPrefix??"",n)}}function Nr(e){const r=Ie(e);return{id:null,name:r.name,complement:r.complement,areaParentId:e.areaParentId,hasExternalLine:e.hasExternalLine,passages:[G({name:r.name,type:e.passageType,category:e.passageCategory??null,externalLine:e.hasExternalLine?r.complement:null})]}}function vr(e,r){const t=(e.complementByFloor??[]).map(c=>String(c??"").trim()).filter(Boolean),n=Math.max(2,...t.map(c=>c.length),0),a=Math.trunc(r),s=String(a),o=new Set;for(const c of e.units){if(V(c)!==a)continue;const l=w(c);if(l==null)continue;const p=String(l);if(!p.startsWith(s)||p.length<=s.length)continue;const _=Number.parseInt(p.slice(s.length),10);Number.isFinite(_)&&o.add(_)}let i=1;for(;o.has(i);)i+=1;return String(i).padStart(n,"0")}function Ae(e){if(!Number.isFinite(e.initialUnit)||!Number.isFinite(e.finalUnit))return[];if(e.initialUnit>e.finalUnit)return[];const r=e.prefix.trim(),t=[];for(let n=e.initialUnit;n<=e.finalUnit;n+=1)t.push(r?`${r} ${n}`:String(n));return t}function G(e){return{id:null,name:e.name,type:e.type??S,category:e.category??null,externalLine:e.externalLine}}function Ee(e){const r=g(e.name),n=(Array.isArray(e.passages)?e.passages:[]).filter(i=>!!T(i)).map(i=>({id:I(i.id),name:g(i.name),type:I(i.type),category:I(i.category),externalLine:I(i.external_line)??I(i.externalLine)})),a=I(e.complement),s=N(r)??U(r),o=a??(s!=null?String(s):null);return{id:I(e.id),name:r,complement:o,areaParentId:I(e.areaParentId)??I(e.area_parent_id),hasExternalLine:e.has_external_line===!0||e.hasExternalLine===!0,passages:n}}function ke(e,r=new Date().toISOString()){const t=T(e)??{},n=T(t.data)??{},a=T(n.area_forms)??{},s=T(a.generated_units)??{},o=Array.isArray(s.units)?s.units:[],i=Array.isArray(a.complement_by_floor)?a.complement_by_floor.map(d=>String(d??"")):[],l=g(a.condo_format).toLowerCase()==="multi"?"multi":"single",_=(Array.isArray(a.blocks)?a.blocks:[]).filter(d=>!!T(d)).map(d=>({areaId:g(d.areaId??d.area_id),name:g(d.name),mode:g(d.mode),prefix:g(d.prefix),complementPrefix:g(d.complementPrefix??d.complement_prefix).trim(),initialFloor:A(d.initialFloor??d.initial_floor),finalFloor:A(d.finalFloor??d.final_floor),unitsByFloor:A(d.unitsByFloor??d.units_by_floor),complementByFloor:Array.isArray(d.complementByFloor)?d.complementByFloor.map(h=>String(h??"")):Array.isArray(d.complement_by_floor)?d.complement_by_floor.map(h=>String(h??"")):[],excludedFloors:Y(d.excludedFloors??d.excluded_floors),unitCount:A(d.unitCount??d.unit_count)})).filter(d=>!!d.areaId);return{status:g(t.status),step:A(t.step),name:g(t.name),mode:g(a.mode),prefix:g(a.prefix),complementPrefix:g(a.complement_prefix).trim(),initialFloor:A(a.initial_floor),finalFloor:A(a.final_floor),areaParentId:I(a.area_parent_id),unitsByFloor:A(a.units_by_floor),passageCategory:g(a.passage_category),passageType:g(a.passage_type)||S,complementByFloor:i,excludedFloors:Y(a.excluded_floors??a.excludedFloors),units:o.filter(d=>!!T(d)).map(d=>Ee(d)),generatedAt:r,savedItemId:null,generalPreferenceId:null,preferenceName:null,condoFormat:l,masterAreaId:I(a.master_area_id)??I(a.masterAreaId),blocks:_}}function Y(e){if(!Array.isArray(e))return[];const r=[],t=new Set;for(const n of e){const a=A(n,Number.NaN);!Number.isFinite(a)||t.has(a)||(t.add(a),r.push(a))}return r.sort((n,a)=>n-a)}function Z(e){const r=e.trim();return r?r.endsWith(" ")?r:`${r} `:""}function xr(e){const r=Math.trunc(e.initialFloor),t=Math.trunc(e.finalFloor),n=new Set((e.excludedFloors??[]).map(p=>Math.trunc(p)).filter(p=>p>=r&&p<=t)),a=e.complementByFloor.map(p=>String(p??"").trim()).filter(Boolean),s=Z(e.prefix),o=(e.complementPrefix??"").trim(),i=[];if(Number.isFinite(r)&&Number.isFinite(t)&&r<=t&&a.length>0){for(let p=r;p<=t;p+=1)if(!n.has(p))for(const _ of a){const d=`${s}${p}${_}`,h=`${p}${_}`,q=v(o,h);i.push({id:null,name:d,complement:q,areaParentId:e.areaParentId,hasExternalLine:e.insertIntercomExtension,passages:[G({name:d,category:e.passageCategory||null,externalLine:e.insertIntercomExtension?q:null})]})}}const c=[...n].sort((p,_)=>p-_),l=e.blockSnapshot?[{...e.blockSnapshot,excludedFloors:e.blockSnapshot.excludedFloors??c,unitCount:e.blockSnapshot.unitCount??i.length}]:[];return{status:L,step:O,name:B,mode:me,prefix:e.prefix.trim(),complementPrefix:o,initialFloor:r,finalFloor:t,areaParentId:e.areaParentId,unitsByFloor:e.unitsByFloor,passageCategory:e.passageCategory,passageType:S,complementByFloor:a,excludedFloors:c,units:i,generatedAt:new Date().toISOString(),savedItemId:null,generalPreferenceId:null,preferenceName:null,condoFormat:e.condoFormat??"single",masterAreaId:e.masterAreaId??e.areaParentId,blocks:l}}function $r(e){const r=Math.trunc(e.initialUnit),t=Math.trunc(e.finalUnit),n=Ae({prefix:e.prefix,initialUnit:r,finalUnit:t}),a=(e.complementPrefix??"").trim(),s=n.map(i=>{const c=v(a,String(N(i)??""));return{id:null,name:i,complement:c,areaParentId:e.areaParentId,hasExternalLine:e.insertIntercomExtension,passages:[G({name:i,category:e.passageCategory||null,externalLine:e.insertIntercomExtension?c:null})]}}),o=e.blockSnapshot?[{...e.blockSnapshot,excludedFloors:e.blockSnapshot.excludedFloors??[],unitCount:e.blockSnapshot.unitCount??s.length}]:[];return{status:L,step:O,name:B,mode:W,prefix:e.prefix.trim(),complementPrefix:a,initialFloor:r,finalFloor:t,areaParentId:e.areaParentId,unitsByFloor:0,passageCategory:e.passageCategory,passageType:S,complementByFloor:[],excludedFloors:[],units:s,generatedAt:new Date().toISOString(),savedItemId:null,generalPreferenceId:null,preferenceName:null,condoFormat:e.condoFormat??"single",masterAreaId:e.masterAreaId??e.areaParentId,blocks:o}}function Fr(e){const r=e.blocks.filter(a=>a.units.length>0),t=r.flatMap(a=>a.units.map(s=>({...s,areaParentId:a.snapshot.areaId}))),n=r[0];return{status:L,step:O,name:B,mode:fe,prefix:n?.snapshot.prefix??"",complementPrefix:n?.snapshot.complementPrefix??"",initialFloor:n?.snapshot.initialFloor??0,finalFloor:n?.snapshot.finalFloor??0,areaParentId:e.masterAreaId,unitsByFloor:n?.snapshot.unitsByFloor??0,passageCategory:e.passageCategory,passageType:e.passageType||S,complementByFloor:n?.snapshot.complementByFloor??[],excludedFloors:n?.snapshot.excludedFloors??[],units:t,generatedAt:new Date().toISOString(),savedItemId:null,generalPreferenceId:null,preferenceName:null,condoFormat:"multi",masterAreaId:e.masterAreaId,blocks:r.map(a=>({...a.snapshot,excludedFloors:a.snapshot.excludedFloors??[],unitCount:a.units.length}))}}function Dr(e){const r=e.name.trim(),t=e.template?.passages[0]??null,n=N(r)??U(r),a=v(e.complementPrefix,n!=null?String(n):null);return{id:null,name:r,complement:a,areaParentId:e.areaParentId??e.template?.areaParentId??null,hasExternalLine:e.hasExternalLine,passages:[{id:null,name:r,type:t?.type??S,category:t?.category??null,externalLine:e.hasExternalLine?a:null}]}}function Te(e,r,t={}){const n=t.name?.trim()||e.name,a=N(n)??U(n),s=v(r,a!=null?String(a):e.complement),o=t.hasExternalLine??e.hasExternalLine,i=e.passages.length?e.passages.map(c=>({...c,name:n,externalLine:o?s:null})):o?[G({name:n,externalLine:s})]:[];return{...e,name:n,complement:s,hasExternalLine:o,passages:i}}function Or(e,r){return{...e,complementPrefix:r.trim(),units:e.units.map(t=>Te(t,r))}}function we(e){return{data:{area_forms:{mode:e.mode,condo_format:e.condoFormat??"single",master_area_id:e.masterAreaId,area_parent_id:e.areaParentId,prefix:e.prefix,complement_prefix:e.complementPrefix,final_floor:e.finalFloor,passage_type:e.passageType,initial_floor:e.initialFloor,units_by_floor:e.unitsByFloor,passage_category:e.passageCategory,complement_by_floor:e.complementByFloor,excluded_floors:e.excludedFloors??[],blocks:(e.blocks??[]).map(r=>({areaId:r.areaId,name:r.name,mode:r.mode,prefix:r.prefix,complement_prefix:r.complementPrefix,initial_floor:r.initialFloor,final_floor:r.finalFloor,units_by_floor:r.unitsByFloor,complement_by_floor:r.complementByFloor,excluded_floors:r.excludedFloors??[],unit_count:r.unitCount})),generated_units:{area:"",units:e.units.map(r=>({id:r.id,name:r.name,prefix:"",complement:r.complement,passages:r.passages.map(t=>({id:t.id,name:t.name,type:t.type,category:t.category,external_line:t.externalLine})),areaParentId:r.areaParentId,has_external_line:r.hasExternalLine}))}}},name:B,step:O,status:L}}function Br(e,r){const t=we(e),a=t.data.area_forms,s=P(r.passageTypeId)?r.passageTypeId:P(e.passageType)?e.passageType:S;a.passage_type=s,a.passage_category=r.passageCategoryId;const o=a.generated_units,i=Array.isArray(o.units)?o.units:[],c=P(e.areaParentId)?e.areaParentId:null;for(const l of i){const p=P(l.areaParentId)?l.areaParentId:c;p?l.areaParentId=p:delete l.areaParentId;const _=Array.isArray(l.passages)?l.passages:[];for(const d of _)d.category=P(d.category)?d.category:r.passageCategoryId,d.type=P(d.type)?d.type:s}return t}function Ce(e=new Date){const r=t=>String(t).padStart(2,"0");return`Rascunho${r(e.getDate())}${r(e.getMonth()+1)}${e.getFullYear()}${r(e.getHours())}${r(e.getMinutes())}`}function Lr(e,r={}){if(!e)return"Sem data de atualização";const t=ee(e);if(!t)return"Sem data de atualização";const n=re(t,{timeZone:"America/Sao_Paulo",weekday:"short",day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"}),a=n.charAt(0).toUpperCase()+n.slice(1);return r.includeRascunhoPrefix?`Rascunho ${a}`:a}function Se(e){const r=T(e.payload)??{};return{id:g(e.id),generalPreferenceId:I(e.generalPreferenceId),name:g(e.name),slug:g(e.slug),step:A(e.step),status:g(e.status),payload:r,createdAt:I(e.createdAt),updatedAt:I(e.updatedAt)}}function Ur(e){const r=e.updatedAt??e.createdAt??new Date().toISOString();return{...ke(e.payload,r),savedItemId:e.id||null,generalPreferenceId:e.generalPreferenceId,preferenceName:e.name||null}}const Pe=6e4,he=12e4;function u(e){return!e||typeof e!="object"||Array.isArray(e)?null:e}function y(e){if(Array.isArray(e)){if(e.length===0)return null;const t=u(e[0]);return t?t.json??null:null}const r=u(e);return r?r.json??r:null}function $(e,r){if(!e)throw new Error(r);if(e.success===!0)return;const t=Array.isArray(e.errorMessages)?e.errorMessages.map(n=>String(n)).filter(Boolean):[];throw new Error(t[0]??r)}const Re=`
  query GetActiveClientCount($input: getactiveworkspaceclientscountjson_args!) {
    getactiveworkspaceclientscountjson(args: $input) {
      json
    }
  }
`,be=`
  query FetchWorkspaceClients($input: getworkspaceclientsinprivateunitgroupsjson_args!) {
    getworkspaceclientsinprivateunitgroupsjson(args: $input) {
      json
    }
  }
`,Ne=`
  query FetchWorkspaceClients($input: getworkspaceclientsnotinprivateunitgroupsjson_args!) {
    getworkspaceclientsnotinprivateunitgroupsjson(args: $input) {
      json
    }
  }
`,ve=`
  query GetAutoadesaoInviteLinksSummary(
    $workspaceId: String!
    $sessionWorkspaceId: String
  ) {
    prod_get_autoadesao_invite_links_summary_json(
      selectedworkspaceid: $workspaceId
      p_session_workspace_id: $sessionWorkspaceId
    ) {
      json
    }
  }
`,xe=`
  query GetAutoadesaoInviteLinkRegistrants(
    $inviteLinkId: String!
    $sessionWorkspaceId: String
    $limit: Int
    $offset: Int
    $likeParam: String
    $order: String
    $onlyManagerPending: Boolean
  ) {
    prod_get_autoadesao_invite_link_registrants_json(
      selectedinvitelinkid: $inviteLinkId
      p_session_workspace_id: $sessionWorkspaceId
      selectedlimit: $limit
      selectedoffset: $offset
      selectedlikeparam: $likeParam
      selectedorder: $order
      selectedonlymanagerpending: $onlyManagerPending
    ) {
      json
    }
  }
`,$e=`
  query SessionPresenceByClients($input: Any!) {
    session_presenceByClients(input: $input)
  }
`;function Fe(e){if(!e||typeof e!="object"||Array.isArray(e))return null;const r=e,t=typeof r.workspaceClientId=="string"?r.workspaceClientId.trim():"";if(!t)return null;const n=typeof r.status=="string"?r.status.trim():null;return{workspaceClientId:t,clientType:typeof r.clientType=="string"?r.clientType:null,presenceMode:typeof r.presenceMode=="string"?r.presenceMode:null,userId:typeof r.userId=="string"?r.userId:null,status:n,hasEverLoggedIn:r.hasEverLoggedIn===!0,lastSeenAt:typeof r.lastSeenAt=="string"?r.lastSeenAt:null,currentRoute:typeof r.currentRoute=="string"?r.currentRoute:null,online:r.online===!0||n==="online"}}const De=`
  query GetWorkspaceClientFacePhotos(
    $workspaceId: String!
    $clientIds: [String!]
    $sessionWorkspaceId: String
  ) {
    prod_get_workspace_client_face_photos_json(
      selectedworkspaceid: $workspaceId
      selectedworkspaceclientids: $clientIds
      p_session_workspace_id: $sessionWorkspaceId
    ) {
      json
    }
  }
`,F={endpoint:b.hailaJavaGraphqlEndpoint,timeoutMs:3e4},E={endpoint:b.hailaJavaGraphqlEndpoint,timeoutMs:3e4};function k(){return ne==="java"}const Oe=`
  query GetBridgesByWorkspace($workspaceId: uuid!) {
    getbridgesbyworkspacejson(args: { selectedworkspaceid: $workspaceId }) {
      json
    }
  }
`,Be=`
  mutation CreateBridge($name: String!, $workspaceId: uuid!) {
    create_bridge(args: { p_name: $name, p_workspace: $workspaceId }) {
      json
    }
  }
`,Le=`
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
`,Ue=`
  query GetWorkspaceAreaHierarchyLabels($workspaceId: UUID!) {
    workspaceAreasWithDevices(workspaceId: $workspaceId) {
      id
      areaHierarchy {
        name
      }
    }
  }
`,Ge=`
  query GetManufacturers {
    manufacturers {
      id
      name
      deviceTemplates {
        id
        name
        externalApiKeyIdLabel
        deviceFeatures {
          id
          name
        }
        deviceTemplateConfigs {
          id
          fieldLabel
          fieldMask
          fieldSlug
          fieldType
          fieldDefaultValue
        }
        deviceType {
          id
          label
          slug
        }
      }
    }
  }
`,je=`
  query GetDeviceById($deviceId: String!) {
    fn_getdevicebyidjson(deviceId: $deviceId)
  }
`,Me=`
  mutation SetDevice($input: DeviceInputDtoInput!) {
    setDevice(input: $input) {
      success
      errorMessages
      payload {
        id
      }
    }
  }
`,We=`
  mutation DeleteDevice($deviceId: UUID!) {
    deleteDevice(id: $deviceId) {
      success
      errorMessages
    }
  }
`,Ve=`
  mutation CreateWorkspaceLegalPersonFromWorkspace($input: WorkspaceLegalPersonCloneInput!) {
    createWorkspaceLegalPersonFromWorkspace(input: $input) {
      success
      errorMessages
      payload {
        id
      }
    }
  }
`,qe=`
  mutation DeleteWorkspace($id: UUID!) {
    deleteWorkspace(id: $id) {
      success
      errorMessages
    }
  }
`,Ke=`
  query Getareasbyworkspaceidwithoutfiltersjson($workspaceId: uuid!) {
    getareasbyworkspaceidwithoutfiltersjson(args: { selectedworkspaceid: $workspaceId }) {
      json
    }
  }
`,He=`
  mutation GenerateBuildingUnits($p_params: jsonb!, $p_workspace_id: uuid!) {
    generate_building_units(args: { p_params: $p_params, p_workspace_id: $p_workspace_id }) {
      json
    }
  }
`,Ye=`
  mutation RemoveOnboardingPrivateUnit($input: remove_onboarding_private_unit_args!) {
    remove_onboarding_private_unit(args: $input) {
      json
    }
  }
`,Je=`
  mutation GenerateOnboardingPrivateUnits($input: generate_onboarding_private_units_args!) {
    generate_onboarding_private_units(args: $input) {
      json
    }
  }
`,ze=`
  query ListOnboardingDrafts($input: getonboardingdraftsbyworkspacejson_args!) {
    getonboardingdraftsbyworkspacejson(args: $input) {
      json
    }
  }
`,Qe=`
  mutation SaveOnboardingDraft($input: set_general_preference_json_v2_args!) {
    set_general_preference_json_v2(args: $input) {
      json
    }
  }
`,Xe=`
  mutation GenerateBuildingUnits($p_params: jsonb!, $p_workspace_id: uuid!) {
    generate_building_units(args: { p_params: $p_params, p_workspace_id: $p_workspace_id }) {
      json
    }
  }
`,Ze=`
  query GetWorkspaceLinkByExternalApiKey($args: get_workspace_link_by_external_api_key_args!) {
    get_workspace_link_by_external_api_key(args: $args) {
      json
    }
  }
`,er=`
  mutation UpdateWorkspaceLinksUpdatedAtTrigger($args: updateworkspacelinksupdatedattriggerjson_args!) {
    updateworkspacelinksupdatedattriggerjson(args: $args) {
      json
    }
  }
`,rr=`
  query ProdActiveClientCount($workspaceId: String!) {
    prod_getactiveworkspaceclientscountjson(selectedworkspaceid: $workspaceId) {
      json
    }
  }
`,tr=`
  query ProdClientsInPrivateUnitGroups($workspaceId: String!) {
    prod_getworkspaceclientsinprivateunitgroupsjson(selectedworkspaceid: $workspaceId) {
      json
    }
  }
`,ar=`
  query ProdClientsNotInPrivateUnitGroups($workspaceId: String!) {
    prod_getworkspaceclientsnotinprivateunitgroupsjson(selectedworkspaceid: $workspaceId) {
      json
    }
  }
`,nr=`
  query ProdBridgesByWorkspace($workspaceId: String!) {
    prod_getbridgesbyworkspacejson(selectedworkspaceid: $workspaceId) {
      json
    }
  }
`,sr=`
  mutation ProdCreateBridge($name: String!, $workspaceId: String!) {
    prod_create_bridge(p_workspace: $workspaceId, p_name: $name) {
      json
    }
  }
`,J=`
  mutation ProdGenerateBuildingUnits($p_params: Any!, $p_workspace_id: String!) {
    prod_generate_building_units(p_params: $p_params, p_workspace_id: $p_workspace_id) {
      json
    }
  }
`,or=`
  mutation ProdGenerateOnboardingPrivateUnits(
    $p_workspace_id: String!
    $p_onboarding_json: Any!
    $p_creator_user_id: String!
    $p_default_area_type_id: String
    $p_default_area_category_id: String
  ) {
    prod_generate_onboarding_private_units(
      p_workspace_id: $p_workspace_id
      p_onboarding_json: $p_onboarding_json
      p_creator_user_id: $p_creator_user_id
      p_default_area_type_id: $p_default_area_type_id
      p_default_area_category_id: $p_default_area_category_id
    ) {
      json
    }
  }
`,ir=`
  mutation ProdWorkspaceLinkByExternalApiKey($key: String!) {
    prod_get_workspace_link_by_external_api_key(p_external_api_key: $key) {
      json
    }
  }
`,cr=`
  mutation ProdUpdateWorkspaceLinksTrigger($ids: Any!) {
    prod_updateworkspacelinksupdatedattriggerjson(workspacelinkids: $ids) {
      json
    }
  }
`,lr=`
  query GetContractsByRecipient($workspaceId: UUID!, $currencyName: String) {
    contractsByRecipient(workspaceId: $workspaceId, currencyName: $currencyName) {
      success
      payload {
        id
        status
        template {
          id
          name
        }
      }
    }
  }
`,dr=`
  query GetTemplates {
    hailaSubscriptionContractTemplates {
      success
      errorMessages
      payload {
        id
        name
        description
        workspaceLinkContractTemplateCredits {
          id
        }
      }
    }
  }
`,pr=`
  mutation createHailaClientContractsByTemplate($input: CreateHailaClientContractsInput!) {
    createHailaClientContractsByTemplate(input: $input) {
      success
      errorMessages
    }
  }
`,ur=`
  mutation DisableContract($contractId: UUID!) {
    disableContract(workspaceLinkContractId: $contractId) {
      success
      errorMessages
    }
  }
`,z="Unidades privativas",Q="Porta unidade privativa",X="Condomínio",_r="7f8cd27d-5dd4-4d1c-b648-348b5c16c513",gr="ef5169ae-da3c-41b3-bb1f-70965ce4f1e0",D="2313d889-801a-44f1-90dc-1257651ccf4b",mr=Array.from({length:7},(e,r)=>({areaId:null,dayWeek:String(r+1),startHour:"00:00",endHour:"23:59"})),C={filterIntegratorClients(e,r){return e.filter(t=>t.type==="LEGAL_PERSON").filter(t=>t.id!==r).map(t=>t.id)},async getActiveClientCount(e){if(!e)return 0;const r=k(),t=r?await f(rr,{workspaceId:e},E):await f(Re,{input:{selectedworkspaceid:e}}),n=y(r?t.prod_getactiveworkspaceclientscountjson:t.getactiveworkspaceclientscountjson);if(u(n)){const a=n.count;if(typeof a=="number")return a;if(typeof a=="string"&&a.trim())return Number(a)||0}return 0},async getWorkspaceClientsInPrivateUnitGroups(e){return C.fetchWorkspaceClients(e,be,"getworkspaceclientsinprivateunitgroupsjson",{document:tr,key:"prod_getworkspaceclientsinprivateunitgroupsjson"})},async getWorkspaceClientsNotInPrivateUnitGroups(e){return C.fetchWorkspaceClients(e,Ne,"getworkspaceclientsnotinprivateunitgroupsjson",{document:ar,key:"prod_getworkspaceclientsnotinprivateunitgroupsjson"})},async fetchWorkspaceClients(e,r,t,n){if(!e)return[];const a=k()&&!!n,s=a?await f(n.document,{workspaceId:e},E):await f(r,{input:{selectedworkspaceid:e}}),o=y(a?s[n.key]:s[t]);return Array.isArray(o)?o.filter(i=>!!u(i)).map(i=>ge(i)).filter(i=>i.id).sort((i,c)=>i.firstName.toLowerCase().localeCompare(c.firstName.toLowerCase())):[]},async getGroupSelectInviteLinks(e,r){if(!e)return[];const t=await f(ve,{workspaceId:e,...j(r)},F),n=y(t.prod_get_autoadesao_invite_links_summary_json);return Array.isArray(n)?n.filter(a=>!!u(a)).map(a=>_e(a,ae.officialInviteWebUrl)).filter(a=>a.id):[]},async getAutoadesaoInviteLinkRegistrants(e,r){if(!e)return{total:0,items:[]};const t=r?.limit??50,n=r?.offset??0,s=(r?.likeParam?.trim()??"")||null,o=r?.order==="alpha"?"alpha":"recent",i=r?.onlyManagerPending===!0,c=await f(xe,{inviteLinkId:e,...j(r?.sessionWorkspaceId),limit:t,offset:n,likeParam:s,order:o,onlyManagerPending:i},F),l=y(c.prod_get_autoadesao_invite_link_registrants_json),p=u(l);return p?ue(p):{total:0,items:[]}},async getWorkspaceClientFacePhotos(e,r,t){if(!e||r.length===0)return{};const n=[...new Set(r.filter(Boolean))].slice(0,100);if(n.length===0)return{};const a=await f(De,{workspaceId:e,clientIds:n,...j(t)},F),s=y(a.prod_get_workspace_client_face_photos_json);if(!Array.isArray(s))return{};const o={};for(const i of s){const c=u(i);if(!c)continue;const l=String(c.workspaceClientId??"").trim(),p=String(c.photoUrl??"").trim();l&&p&&(o[l]=p)}return o},async getPresenceByClients(e){const r=[...new Set(e.filter(Boolean))].slice(0,500);if(r.length===0)return{};const t=await f($e,{input:{workspaceClientIds:r}},F),n=u(t.session_presenceByClients);if(!n||n.success!==!0)return{};const a=Array.isArray(n.items)?n.items:[],s={};for(const o of a){const i=Fe(o);i&&(s[i.workspaceClientId]=i)}return s},async setSelfEnrollmentInviteLink(e){const r=e.workspaceId;return ie.setWorkspaceInviteLink({workspaceLinkId:null,linkStatus:"ACCEPTED",responsibleWorkspaceId:r,senderWorkspaceId:r,permissionId:"0c8b41d5-2cc1-4674-b9ae-ed62ccf6e5bd",startDate:e.startDate,endDate:e.endDate,name:e.name,description:e.description,allowedWorkspaceTypes:["PERSON"],requireManagerApproval:!0,dependents:-1,allowedDomains:[],newContracts:[],groups:[],showOptionalCustomFields:!1,requireGroupSelectByUser:!0,addOnGroupAsAdmin:!0,reservations:[],cloneDetails:[],contractDependents:[]})},async getBridgesByWorkspace(e){if(!e)return[];const r=k(),t=r?await f(nr,{workspaceId:e},E):await f(Oe,{workspaceId:e}),n=y(r?t.prod_getbridgesbyworkspacejson:t.getbridgesbyworkspacejson);return Array.isArray(n)?n.filter(a=>!!u(a)).map(a=>pe(a)).filter(a=>a.id):[]},async createBridge(e,r){const t=r.trim();if(!e||!t)throw new Error("Nome e workspace sao obrigatorios");const n=k(),a=n?await m(sr,{name:t,workspaceId:e},E):await m(Be,{name:t,workspaceId:e}),s=y(n?a.prod_create_bridge:a.create_bridge),o=u(s);if(o&&o.success===!1){const i=Array.isArray(o.errorMessages)?o.errorMessages.map(c=>String(c)).filter(Boolean):[];throw new Error(i[0]??"")}if(!o||typeof o.id!="string"){const i=Array.isArray(s)?u(s[0])?.error:o?.error;throw new Error(typeof i=="string"&&i.trim()?i:"")}},async getWorkspaceAreasWithDevices(e){if(!e)return[];const r=50,t=[];let n=0,a=!0;for(;a;){const o=await f(Le,{p_workspace_id:e,p_offset:n,p_limit:r},{endpoint:b.hailaJavaGraphqlEndpoint,timeoutMs:45e3}),i=y(o.prod_get_workspace_areas_with_devices_json),c=typeof i=="string"?JSON.parse(i):i,l=u(c);if(!l)throw new Error("Resposta invalida ao carregar dispositivos");const p=Array.isArray(l.areas)?l.areas:[];t.push(...p.filter(d=>!!u(d)).map(d=>de(d)));const _=u(l.pagination);a=_?.hasMore===!0,n=typeof _?.nextOffset=="number"?_.nextOffset:n+r}const s=await C.getAreaHierarchyLabels(e);return Object.keys(s).length===0?t:t.map(o=>{const i=s[o.id];return i?{...o,hierarchyName:i}:o})},async getAreaHierarchyLabels(e){try{const r=await f(Ue,{workspaceId:e}),t=Array.isArray(r.workspaceAreasWithDevices)?r.workspaceAreasWithDevices:[],n={};for(const a of t){const s=u(a),o=typeof s?.id=="string"?s.id:"";if(!o)continue;const i=u(s?.areaHierarchy),c=typeof i?.name=="string"?i.name.trim():"";c&&(n[o]=c)}return n}catch{return{}}},async getManufacturers(){const e=await f(Ge,{});return(Array.isArray(e.manufacturers)?e.manufacturers:[]).filter(t=>!!u(t)).map(t=>le(t))},async getDevice(e,r){const n=(await f(je,{deviceId:e},{endpoint:b.hailaJavaGraphqlEndpoint,timeoutMs:3e4})).fn_getdevicebyidjson,a=y(n),s=u(a);if(!s||s.found===!1||!s.id)throw new Error("Dispositivo nao encontrado");return s},async setDevice(e){const r=!e.deviceId,t=!!e.passageId,n={id:r?null:e.deviceId,name:e.name,workspaceId:e.workspaceId,deviceTemplateId:e.deviceTemplateId,passageId:t?e.passageId:null,areaId:t?null:e.areaId??null,deviceStatus:{name:"NOT_SYNC"},bridgeId:e.bridgeId??null,deviceFeatures:(e.deviceFeatureIds??[]).filter(c=>c).map(c=>({id:c})),configs:e.deviceConfigs.map(c=>({...c.id?{id:c.id}:{},deviceTemplateConfigId:c.deviceTemplateConfigId,value:c.value}))};e.externalApiKey&&(n.externalApiKey=e.externalApiKey);const a=await m(Me,{input:n}),s=u(a.setDevice);$(s,"Falha ao salvar dispositivo");const o=u(s?.payload),i=typeof o?.id=="string"?o.id:e.deviceId??"";if(!i)throw new Error("Dispositivo salvo sem identificador");return i},async deleteDevice(e){const r=await m(We,{deviceId:e});$(u(r.deleteDevice),"Falha ao remover dispositivo")},async createClientWorkspace(e){const r=await m(Ve,{input:{workspaceId:e.workspaceId,legalName:e.legalName,brandingName:e.brandingName,email:e.email,flagType:e.flagType,address:e.address??"",complement:e.complement??"",city:e.city??"",country:e.country??"",state:e.state??"",zipCode:e.zipCode??""}}),t=u(r.createWorkspaceLegalPersonFromWorkspace);if(!t)throw new Error("Resposta invalida ao criar workspace");const n=u(t.payload);return{success:t.success===!0,errorMessages:Array.isArray(t.errorMessages)?t.errorMessages.map(a=>String(a)):[],createdWorkspaceId:typeof n?.id=="string"?n.id:null}},async deleteWorkspace(e){const r=await m(qe,{id:e});$(u(r.deleteWorkspace),"Falha ao excluir condominio")},async getAreasWithoutFilters(e){if(!e)return[];const r=await f(Ke,{workspaceId:e}),t=y(r.getareasbyworkspaceidwithoutfiltersjson);return Array.isArray(t)?t.filter(n=>!!u(n)).map(n=>{const a=n,s=u(a.areaCategory);return{id:typeof a.id=="string"?a.id:"",name:typeof a.name=="string"?a.name:"",areaCategoryId:(typeof a.areaCategoryId=="string"?a.areaCategoryId:null)??(typeof s?.id=="string"?s.id:null),areaCategoryName:(typeof a.areaCategoryName=="string"?a.areaCategoryName:null)??(typeof s?.name=="string"?s.name:null)}}).filter(n=>n.id):[]},async generateSingleUnit(e){const r=e.prefix.trim()?e.prefix.trim().endsWith(" ")?e.prefix.trim():`${e.prefix.trim()} `:"",t={data:{area_forms:{mode:"VERTICAL_BATCH",area_parent_id:e.parentAreaId,prefix:r,final_floor:1,passage_type:e.passageTypeId||D,initial_floor:1,units_by_floor:1,passage_category:e.passageCategoryId,complement_by_floor:[e.complement.trim()]}},name:"private_areas",step:3,status:"DRAFT"},n=k(),a=n?await m(J,{p_params:t,p_workspace_id:e.workspaceId},E):await m(He,{p_params:t,p_workspace_id:e.workspaceId}),s=y(n?a.prod_generate_building_units:a.generate_building_units),o=u(s);return o||{raw:s}},async generateSinglePrivateUnit(e){const r=e.prefix.trim(),t=e.complement.trim(),n=[r,t].filter(Boolean).join(" "),a=e.passageTypeId||D,s=()=>{const o={id:null,name:n,prefix:"",complement:t,passages:[{id:null,name:n,type:a,category:e.passageCategoryId,external_line:e.insertIntercomExtension?t:null}],areaParentId:e.parentAreaId,has_external_line:e.insertIntercomExtension};return{data:{area_forms:{mode:"SEQUENTIAL_BATCH",area_parent_id:e.parentAreaId,prefix:r,complement_prefix:"",final_floor:0,passage_type:a,initial_floor:0,units_by_floor:1,passage_category:e.passageCategoryId,complement_by_floor:[t],generated_units:{area:"",units:[o]}}},name:"private_areas",step:3,status:"DRAFT"}};return C.generateOnboardingPrivateUnits({workspaceId:e.workspaceId,creatorUserId:e.creatorUserId,onboardingJson:s(),defaultAreaCategoryId:e.defaultAreaCategoryId})},async generateOnboardingPrivateUnits(e){const r=k(),t={p_workspace_id:e.workspaceId,p_onboarding_json:e.onboardingJson,p_creator_user_id:e.creatorUserId,p_default_area_type_id:e.defaultAreaTypeId||"b73fa253-3126-45bb-b6cd-4b726092e579",p_default_area_category_id:e.defaultAreaCategoryId},n=r?await m(or,t,E):await m(Je,{input:t}),a=y(r?n.prod_generate_onboarding_private_units:n.generate_onboarding_private_units),s=u(a)??{},o=typeof s.processed=="number"?s.processed:Array.isArray(s.processed)?s.processed.length:0,i=typeof s.message=="string"&&s.message.trim()?s.message.trim():null,c=[];if(Array.isArray(s.errors))for(const l of s.errors){const p=u(l);if(!p)continue;const _=typeof p.error=="string"?p.error.trim():"";if(!_)continue;const d=p.index;c.push(typeof d=="number"?`Unidade ${d}: ${_}`:_)}return s.success!==!0&&!i&&c.length>0?{success:!1,processed:o,message:c[0],errors:c}:{success:s.success===!0,processed:o,message:i,errors:c}},async resolveAreaCategoryIdByName(e,r){if(!e)throw new Error("Workspace invalido");const t=r.trim();if(!t)throw new Error("Categoria de area nao informada");const n=t.toLowerCase(),s=(await R.getAreaOptions(e)).categories.find(c=>c.name.trim().toLowerCase()===n);if(s?.id)return s.id;const i=(await C.getAreasWithoutFilters(e)).find(c=>c.areaCategoryName?.trim().toLowerCase()===n&&c.areaCategoryId);if(i?.areaCategoryId)return i.areaCategoryId;try{return await R.createAreaCategory({workspaceId:e,name:t,description:t})}catch(c){if((c instanceof Error?c.message.toLowerCase():"").includes("already exists")){const _=(await R.getAreaOptions(e)).categories.find(d=>d.name.trim().toLowerCase()===n);if(_?.id)return _.id}throw c}},async resolveCondoAreaCategoryId(e){return C.resolveAreaCategoryIdByName(e,X)},async resolvePrivateUnitAreaCategoryId(e){return C.resolveAreaCategoryIdByName(e,z)},async resolveOrCreatePassageCategoryId(e,r=Q){const t=r.trim();if(!t)throw new Error("Categoria de acesso nao informada");const n=await R.getPassageAccess(e),a=t.toLowerCase(),s=n.passageCategories.find(o=>o.name.trim().toLowerCase()===a);return s?.id?s.id:R.createPassageCategory({workspaceId:e,name:t,description:t})},async removeOnboardingPrivateUnit(e){const r=await m(Ye,{input:{p_workspace_id:e.workspaceId,p_client_group_link_id:e.clientGroupLinkId,p_hard_delete:e.hardDelete,p_force:e.force,p_dry_run:e.dryRun}}),t=y(r.remove_onboarding_private_unit),n=u(t)??{};return{success:n.success===!0,action:typeof n.action=="string"?n.action:null,messages:Array.isArray(n.messages)?n.messages.map(a=>String(a)):[],raw:n}},async generateBuildingUnits(e){const r=e.prefix.trim(),t=r?r.endsWith(" ")?r:`${r} `:"",n=(e.excludedFloors??[]).map(l=>Math.trunc(l)).filter(l=>Number.isFinite(l)),a=k(),s={p_params:{data:{area_forms:{mode:"VERTICAL_BATCH",area_parent_id:e.parentAreaId,prefix:t,final_floor:e.finalFloor,passage_type:e.passageTypeId||D,initial_floor:e.initialFloor,units_by_floor:e.unitsByFloor,passage_category:e.passageCategoryId,complement_by_floor:e.complementByFloor,excluded_floors:n}},name:"private_areas",step:3,status:"DRAFT"},p_workspace_id:e.workspaceId},o=a?await m(J,s,{...E,timeoutMs:12e4}):await m(Xe,s,{timeoutMs:12e4}),i=y(a?o.prod_generate_building_units:o.generate_building_units),c=u(i);if(!c)throw new Error("Resposta invalida ao gerar unidades");return c},async listOnboardingDrafts(e){if(!e)return[];const r=await f(ze,{input:{selectedworkspaceid:e,selectedslug:M}}),t=y(r.getonboardingdraftsbyworkspacejson);return Array.isArray(t)?t.filter(n=>!!u(n)).map(n=>Se(n)).filter(n=>n.id).sort((n,a)=>{const s=n.updatedAt??n.createdAt??"",o=a.updatedAt??a.createdAt??"";return!s&&!o?0:s?o?o.localeCompare(s):-1:1}):[]},async saveOnboardingDraft(e){const r=e.savedAt??new Date,t=e.preferenceName?.trim()||Ce(r);if(te==="java"){const o=await se.setGeneralPreference({id:e.existingDraftId??null,slug:M,payload:e.payload,name:t,referenceOf:"workspace",idReferenceOf:e.recipientWorkspaceId,valueType:"json",sessionWorkspaceId:e.sessionWorkspaceId??e.recipientWorkspaceId});return{id:o.id,generalPreferenceId:o.generalPreferenceId,name:t}}const n=await m(Qe,{input:{p_id:e.existingDraftId??null,p_slug:M,p_payload:e.payload,p_recipient_workspace:e.recipientWorkspaceId,p_name:t,p_reference_of:"workspace",p_valuetype:"json"}}),a=y(n.set_general_preference_json_v2),s=u(a);if(!s||s.success!==!0){const o=Array.isArray(s?.errorMessages)?s?.errorMessages.map(i=>String(i)).filter(Boolean):[];throw new Error(o[0]??"Falha ao salvar rascunho")}return{id:typeof s.id=="string"?s.id:"",generalPreferenceId:typeof s.generalPreferenceId=="string"?s.generalPreferenceId:null,name:t}},async getWorkspaceLinkIdsByExternalApiKey(e){const r=e.trim();if(!r)return[];const t=k(),n=t?await m(ir,{key:r},E):await f(Ze,{args:{p_external_api_key:r}}),a=y(t?n.prod_get_workspace_link_by_external_api_key:n.get_workspace_link_by_external_api_key);return(Array.isArray(a)?a:Array.isArray(a?.links)?a.links:[]).map(o=>u(o)).map(o=>typeof o?.id=="string"?o.id:"").filter(Boolean)},async resyncWorkspaceLinks(e){const r=e.map(n=>n.trim()).filter(Boolean);if(r.length===0)throw new Error("Nenhuma liberação encontrada para ressincronizar");k()?await m(cr,{ids:r},E):await m(er,{args:{workspacelinkids:r}})},async getContractsByRecipient(e,r){if(!e)return{success:!1,payload:[]};const t=await K(lr,{variables:{workspaceId:e,currencyName:r??null},timeoutMs:Pe}),n=u(t.contractsByRecipient);if(!n)return{success:!1,payload:[]};const a=Array.isArray(n.payload)?n.payload:[];return{success:n.success===!0,payload:a.filter(s=>!!u(s)).map(s=>{const o=s,i=u(o.template);return{id:typeof o.id=="string"?o.id:"",status:typeof o.status=="string"?o.status:"",templateId:typeof i?.id=="string"?i.id:"",templateName:typeof i?.name=="string"?i.name:""}}).filter(s=>s.id)}},async getSubscriptionTemplates(){const[e,r]=await Promise.all([f(dr,{}),oe.getFeatureSkuMappings()]),t=u(e.hailaSubscriptionContractTemplates);if(!t)return{success:!1,errorMessages:["Resposta invalida do servidor"],payload:[]};const n=Array.isArray(t.payload)?t.payload:[];return{success:t.success===!0,errorMessages:Array.isArray(t.errorMessages)?t.errorMessages.map(a=>String(a)):[],payload:n.filter(a=>!!u(a)).map(a=>{const s=a,o=Array.isArray(s.workspaceLinkContractTemplateCredits)?s.workspaceLinkContractTemplateCredits:[],i=typeof s.id=="string"?s.id:"",c=r[i]?.trim()||null;return{id:i,name:typeof s.name=="string"?s.name:"",description:typeof s.description=="string"?s.description:null,creditIds:o.map(l=>{const p=u(l);return typeof p?.id=="string"?p.id:""}).filter(Boolean),skuSlug:c}}).filter(a=>a.id)}},async createClientContractsByTemplate(e){if(e.templateIds.length===0)return;const r=await K(pr,{variables:{input:{recipientWorkspaceId:e.recipientWorkspaceId,responsibleWorkspaceId:e.responsibleWorkspaceId,templateIds:e.templateIds}},timeoutMs:he}),t=u(r.createHailaClientContractsByTemplate);if(!t)throw new Error("Resposta invalida ao criar funcionalidades");if(t.success!==!0){const n=Array.isArray(t.errorMessages)?t.errorMessages.map(a=>String(a)).filter(Boolean):[];throw new Error(n[0]??"Falha ao criar funcionalidades")}},async disableContract(e){const r=await m(ur,{contractId:e});$(u(r.disableContract),"Falha ao desativar contrato")},buildTemplateContractIndex(e){const r=new Map,t=new Set;for(const n of e){const a=n.status.toUpperCase();if(!(a==="ACTIVE"||a==="ACCEPTED"||a==="PENDING")||!n.templateId||t.has(n.id))continue;t.add(n.id);const o=r.get(n.templateId)??[];o.push(n.id),r.set(n.templateId,o)}return r},constants:{PRIVATE_UNIT_AREA_CATEGORY_NAME:z,PRIVATE_UNIT_PASSAGE_CATEGORY_NAME:Q,CONDO_AREA_CATEGORY_NAME:X,INTEGRATOR_AREA_TYPE_ID:_r,INTEGRATOR_OCCUPATION_FORMAT_ID:gr,INTEGRATOR_PASSAGE_TYPE_ID:D,DEFAULT_AREA_WEEK_DAYS_INPUT:mr},findTemplate:ce,hailaJavaEndpoint:b.hailaJavaGraphqlEndpoint};export{Sr as I,hr as a,Cr as b,Tr as c,Dr as d,Te as e,we as f,Ce as g,Pr as h,C as i,wr as j,Br as k,Or as l,Fr as m,$r as n,me as o,ke as p,W as q,Rr as r,Lr as s,Ur as t,br as u,Nr as v,Ie as w,vr as x,xr as y,Ae as z};
