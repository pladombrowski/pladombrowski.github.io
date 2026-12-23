import{ao as ee,R as re,U as b,ak as m,ad as K,T as f,aJ as te,aV as j,f as ae,ba as ne}from"./index-CX-70jkr.js";import{g as se}from"./general-preference.service-DJVyd47T.js";import{a as R}from"./area.service-B9SXHnEQ.js";import{b as oe}from"./billing.service-BLqjMbCG.js";import{i as ie}from"./invite-link.service-BEYYYOr-.js";import{f as ce,p as le,b as de,c as pe,d as ue,e as _e,g as ge}from"./integrator-vwjsmtb1.js";const Sr="7f8cd27d-5dd4-4d1c-b648-348b5c16c513",me="b73fa253-3126-45bb-b6cd-4b726092e579",hr="ef5169ae-da3c-41b3-bb1f-70965ce4f1e0",Rr="cc917e4e-4799-48f6-a03d-f34cb2516edb",P="2313d889-801a-44f1-90dc-1257651ccf4b",fe="VERTICAL_BATCH",W="SEQUENTIAL_BATCH",ye="MULTI_BLOCK_BATCH",L=3,O="private_areas",B="DRAFT",br="Porta unidade privativa",M="onboarding-draft",Ie=new Set([me,"5d5f245a-3633-4cbc-b8cd-6db524d2a514","94e99871-11bc-4bc8-aa2b-a02e74acf931","1194664f-578b-4ae1-853d-cd67411d52c0"]);function vr(e){const r=e?.trim().toLowerCase()??"";return!!r&&Ie.has(r)}const H=new Set(["apartamento","apartamentos","apartment","apartments","apto","aptos","casa","casas","house","room","sala","salas","private unit","private-unit","private_unit","unidade privativa","unidades privativas","unidade_privativa"]);function Ae(e){return(e??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim().toLowerCase().replace(/\s+/g," ")}function Ee(e){const r=Ae(e);if(!r)return!1;const t=r.replace(/[-_]+/g," ");return H.has(r)||H.has(t)?!0:t.includes("unidade")&&t.includes("privativ")}function Nr(e){return Ee(e)}function k(e){return!e||typeof e!="object"||Array.isArray(e)?null:e}function g(e,r=""){return typeof e=="string"?e:r}function I(e){return typeof e!="string"?null:e.trim()||null}function A(e,r=0){if(typeof e=="number"&&Number.isFinite(e))return Math.trunc(e);if(typeof e=="string"&&e.trim()){const t=Number.parseInt(e,10);if(Number.isFinite(t))return t}return r}const Te=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;function S(e){return!!(e&&Te.test(e.trim()))}function v(e){const r=e.trim().match(/(\d+)\s*$/);if(!r)return null;const t=Number.parseInt(r[1],10);return Number.isFinite(t)?t:null}function U(e){if(!e)return null;const r=e.replace(/\D/g,"");if(!r)return null;const t=Number.parseInt(r,10);return Number.isFinite(t)?t:null}function N(e,r){const t=(r??"").trim();if(!t)return r;const n=e.trim();return n?`${n}${t}`:t}function w(e){return v(e.name)??U(e.complement)}function V(e){const r=w(e);return r==null?-1:Math.trunc(r/100)}function xr(e){const r=e.units.map((a,s)=>({index:s,unit:a}));if(e.mode===W){const a=[...r].sort((s,o)=>{const i=w(s.unit),c=w(o.unit);return i!=null&&c!=null&&i!==c?i-c:i==null&&c!=null?1:i!=null&&c==null?-1:s.unit.name.toLowerCase().localeCompare(o.unit.name.toLowerCase())});return a.length?[{floorKey:0,entries:a}]:[]}const t=new Map;for(const a of r){const s=V(a.unit),o=t.get(s)??[];o.push(a),t.set(s,o)}return[...t.keys()].sort((a,s)=>a===-1?1:s===-1?-1:a-s).map(a=>({floorKey:a,entries:(t.get(a)??[]).sort((s,o)=>{const i=w(s.unit),c=w(o.unit);return i!=null&&c!=null&&i!==c?i-c:s.unit.name.toLowerCase().localeCompare(o.unit.name.toLowerCase())})}))}function x(e){return[...e].sort((r,t)=>{const n=w(r.unit),a=w(t.unit);return n!=null&&a!=null&&n!==a?n-a:n==null&&a!=null?1:n!=null&&a==null?-1:r.unit.name.toLowerCase().localeCompare(t.unit.name.toLowerCase())})}function $r(e){if(e.mode===W){const l=x(e.units.map((p,_)=>({index:_,unit:p})));return l.length?[{kind:"floor",floorKey:0,entries:l}]:[]}const r=new Map;e.units.forEach((l,p)=>{const _=V(l),d=r.get(_)??[];d.push({index:p,unit:l}),r.set(_,d)});const t=Math.trunc(e.initialFloor),n=Math.trunc(e.finalFloor),a=new Set((e.excludedFloors??[]).map(l=>Math.trunc(l)).filter(l=>Number.isFinite(l))),s=[];if(Number.isFinite(t)&&Number.isFinite(n)&&t<=n)for(let l=t;l<=n;l+=1){const p=x(r.get(l)??[]);if(p.length>0){s.push({kind:"floor",floorKey:l,entries:p});continue}a.has(l)&&s.push({kind:"skipped",floorKey:l})}const o=new Set(s.map(l=>l.floorKey)),i=[...r.keys()].filter(l=>l!==-1&&!o.has(l)).sort((l,p)=>l-p);for(const l of i){const p=x(r.get(l)??[]);p.length&&s.push({kind:"floor",floorKey:l,entries:p})}const c=x(r.get(-1)??[]);return c.length&&s.push({kind:"floor",floorKey:-1,entries:c}),s}function ke(e){const r=Math.trunc(e.floor),t=String(e.suffix??"").trim(),n=`${r}${t}`;return{name:`${Z(e.prefix)}${n}`.trim(),digitComplement:n,complement:N(e.complementPrefix??"",n)}}function Fr(e){const r=ke(e);return{id:null,name:r.name,complement:r.complement,areaParentId:e.areaParentId,hasExternalLine:e.hasExternalLine,passages:[G({name:r.name,type:e.passageType,category:e.passageCategory??null,externalLine:e.hasExternalLine?r.complement:null})]}}function Dr(e,r){const t=(e.complementByFloor??[]).map(c=>String(c??"").trim()).filter(Boolean),n=Math.max(2,...t.map(c=>c.length),0),a=Math.trunc(r),s=String(a),o=new Set;for(const c of e.units){if(V(c)!==a)continue;const l=w(c);if(l==null)continue;const p=String(l);if(!p.startsWith(s)||p.length<=s.length)continue;const _=Number.parseInt(p.slice(s.length),10);Number.isFinite(_)&&o.add(_)}let i=1;for(;o.has(i);)i+=1;return String(i).padStart(n,"0")}function we(e){if(!Number.isFinite(e.initialUnit)||!Number.isFinite(e.finalUnit))return[];if(e.initialUnit>e.finalUnit)return[];const r=e.prefix.trim(),t=[];for(let n=e.initialUnit;n<=e.finalUnit;n+=1)t.push(r?`${r} ${n}`:String(n));return t}function G(e){return{id:null,name:e.name,type:e.type??P,category:e.category??null,externalLine:e.externalLine}}function Ce(e){const r=g(e.name),n=(Array.isArray(e.passages)?e.passages:[]).filter(i=>!!k(i)).map(i=>({id:I(i.id),name:g(i.name),type:I(i.type),category:I(i.category),externalLine:I(i.external_line)??I(i.externalLine)})),a=I(e.complement),s=v(r)??U(r),o=a??(s!=null?String(s):null);return{id:I(e.id),name:r,complement:o,areaParentId:I(e.areaParentId)??I(e.area_parent_id),hasExternalLine:e.has_external_line===!0||e.hasExternalLine===!0,passages:n}}function Pe(e,r=new Date().toISOString()){const t=k(e)??{},n=k(t.data)??{},a=k(n.area_forms)??{},s=k(a.generated_units)??{},o=Array.isArray(s.units)?s.units:[],i=Array.isArray(a.complement_by_floor)?a.complement_by_floor.map(d=>String(d??"")):[],l=g(a.condo_format).toLowerCase()==="multi"?"multi":"single",_=(Array.isArray(a.blocks)?a.blocks:[]).filter(d=>!!k(d)).map(d=>({areaId:g(d.areaId??d.area_id),name:g(d.name),mode:g(d.mode),prefix:g(d.prefix),complementPrefix:g(d.complementPrefix??d.complement_prefix).trim(),initialFloor:A(d.initialFloor??d.initial_floor),finalFloor:A(d.finalFloor??d.final_floor),unitsByFloor:A(d.unitsByFloor??d.units_by_floor),complementByFloor:Array.isArray(d.complementByFloor)?d.complementByFloor.map(h=>String(h??"")):Array.isArray(d.complement_by_floor)?d.complement_by_floor.map(h=>String(h??"")):[],excludedFloors:Y(d.excludedFloors??d.excluded_floors),unitCount:A(d.unitCount??d.unit_count)})).filter(d=>!!d.areaId);return{status:g(t.status),step:A(t.step),name:g(t.name),mode:g(a.mode),prefix:g(a.prefix),complementPrefix:g(a.complement_prefix).trim(),initialFloor:A(a.initial_floor),finalFloor:A(a.final_floor),areaParentId:I(a.area_parent_id),unitsByFloor:A(a.units_by_floor),passageCategory:g(a.passage_category),passageType:g(a.passage_type)||P,complementByFloor:i,excludedFloors:Y(a.excluded_floors??a.excludedFloors),units:o.filter(d=>!!k(d)).map(d=>Ce(d)),generatedAt:r,savedItemId:null,generalPreferenceId:null,preferenceName:null,condoFormat:l,masterAreaId:I(a.master_area_id)??I(a.masterAreaId),blocks:_}}function Y(e){if(!Array.isArray(e))return[];const r=[],t=new Set;for(const n of e){const a=A(n,Number.NaN);!Number.isFinite(a)||t.has(a)||(t.add(a),r.push(a))}return r.sort((n,a)=>n-a)}function Z(e){const r=e.trim();return r?r.endsWith(" ")?r:`${r} `:""}function Lr(e){const r=Math.trunc(e.initialFloor),t=Math.trunc(e.finalFloor),n=new Set((e.excludedFloors??[]).map(p=>Math.trunc(p)).filter(p=>p>=r&&p<=t)),a=e.complementByFloor.map(p=>String(p??"").trim()).filter(Boolean),s=Z(e.prefix),o=(e.complementPrefix??"").trim(),i=[];if(Number.isFinite(r)&&Number.isFinite(t)&&r<=t&&a.length>0){for(let p=r;p<=t;p+=1)if(!n.has(p))for(const _ of a){const d=`${s}${p}${_}`,h=`${p}${_}`,q=N(o,h);i.push({id:null,name:d,complement:q,areaParentId:e.areaParentId,hasExternalLine:e.insertIntercomExtension,passages:[G({name:d,category:e.passageCategory||null,externalLine:e.insertIntercomExtension?q:null})]})}}const c=[...n].sort((p,_)=>p-_),l=e.blockSnapshot?[{...e.blockSnapshot,excludedFloors:e.blockSnapshot.excludedFloors??c,unitCount:e.blockSnapshot.unitCount??i.length}]:[];return{status:B,step:L,name:O,mode:fe,prefix:e.prefix.trim(),complementPrefix:o,initialFloor:r,finalFloor:t,areaParentId:e.areaParentId,unitsByFloor:e.unitsByFloor,passageCategory:e.passageCategory,passageType:P,complementByFloor:a,excludedFloors:c,units:i,generatedAt:new Date().toISOString(),savedItemId:null,generalPreferenceId:null,preferenceName:null,condoFormat:e.condoFormat??"single",masterAreaId:e.masterAreaId??e.areaParentId,blocks:l}}function Or(e){const r=Math.trunc(e.initialUnit),t=Math.trunc(e.finalUnit),n=we({prefix:e.prefix,initialUnit:r,finalUnit:t}),a=(e.complementPrefix??"").trim(),s=n.map(i=>{const c=N(a,String(v(i)??""));return{id:null,name:i,complement:c,areaParentId:e.areaParentId,hasExternalLine:e.insertIntercomExtension,passages:[G({name:i,category:e.passageCategory||null,externalLine:e.insertIntercomExtension?c:null})]}}),o=e.blockSnapshot?[{...e.blockSnapshot,excludedFloors:e.blockSnapshot.excludedFloors??[],unitCount:e.blockSnapshot.unitCount??s.length}]:[];return{status:B,step:L,name:O,mode:W,prefix:e.prefix.trim(),complementPrefix:a,initialFloor:r,finalFloor:t,areaParentId:e.areaParentId,unitsByFloor:0,passageCategory:e.passageCategory,passageType:P,complementByFloor:[],excludedFloors:[],units:s,generatedAt:new Date().toISOString(),savedItemId:null,generalPreferenceId:null,preferenceName:null,condoFormat:e.condoFormat??"single",masterAreaId:e.masterAreaId??e.areaParentId,blocks:o}}function Br(e){const r=e.blocks.filter(a=>a.units.length>0),t=r.flatMap(a=>a.units.map(s=>({...s,areaParentId:a.snapshot.areaId}))),n=r[0];return{status:B,step:L,name:O,mode:ye,prefix:n?.snapshot.prefix??"",complementPrefix:n?.snapshot.complementPrefix??"",initialFloor:n?.snapshot.initialFloor??0,finalFloor:n?.snapshot.finalFloor??0,areaParentId:e.masterAreaId,unitsByFloor:n?.snapshot.unitsByFloor??0,passageCategory:e.passageCategory,passageType:e.passageType||P,complementByFloor:n?.snapshot.complementByFloor??[],excludedFloors:n?.snapshot.excludedFloors??[],units:t,generatedAt:new Date().toISOString(),savedItemId:null,generalPreferenceId:null,preferenceName:null,condoFormat:"multi",masterAreaId:e.masterAreaId,blocks:r.map(a=>({...a.snapshot,excludedFloors:a.snapshot.excludedFloors??[],unitCount:a.units.length}))}}function Ur(e){const r=e.name.trim(),t=e.template?.passages[0]??null,n=v(r)??U(r),a=N(e.complementPrefix,n!=null?String(n):null);return{id:null,name:r,complement:a,areaParentId:e.areaParentId??e.template?.areaParentId??null,hasExternalLine:e.hasExternalLine,passages:[{id:null,name:r,type:t?.type??P,category:t?.category??null,externalLine:e.hasExternalLine?a:null}]}}function Se(e,r,t={}){const n=t.name?.trim()||e.name,a=v(n)??U(n),s=N(r,a!=null?String(a):e.complement),o=t.hasExternalLine??e.hasExternalLine,i=e.passages.length?e.passages.map(c=>({...c,name:n,externalLine:o?s:null})):o?[G({name:n,externalLine:s})]:[];return{...e,name:n,complement:s,hasExternalLine:o,passages:i}}function Gr(e,r){return{...e,complementPrefix:r.trim(),units:e.units.map(t=>Se(t,r))}}function he(e){return{data:{area_forms:{mode:e.mode,condo_format:e.condoFormat??"single",master_area_id:e.masterAreaId,area_parent_id:e.areaParentId,prefix:e.prefix,complement_prefix:e.complementPrefix,final_floor:e.finalFloor,passage_type:e.passageType,initial_floor:e.initialFloor,units_by_floor:e.unitsByFloor,passage_category:e.passageCategory,complement_by_floor:e.complementByFloor,excluded_floors:e.excludedFloors??[],blocks:(e.blocks??[]).map(r=>({areaId:r.areaId,name:r.name,mode:r.mode,prefix:r.prefix,complement_prefix:r.complementPrefix,initial_floor:r.initialFloor,final_floor:r.finalFloor,units_by_floor:r.unitsByFloor,complement_by_floor:r.complementByFloor,excluded_floors:r.excludedFloors??[],unit_count:r.unitCount})),generated_units:{area:"",units:e.units.map(r=>({id:r.id,name:r.name,prefix:"",complement:r.complement,passages:r.passages.map(t=>({id:t.id,name:t.name,type:t.type,category:t.category,external_line:t.externalLine})),areaParentId:r.areaParentId,has_external_line:r.hasExternalLine}))}}},name:O,step:L,status:B}}function jr(e,r){const t=he(e),a=t.data.area_forms,s=S(r.passageTypeId)?r.passageTypeId:S(e.passageType)?e.passageType:P;a.passage_type=s,a.passage_category=r.passageCategoryId;const o=a.generated_units,i=Array.isArray(o.units)?o.units:[],c=S(e.areaParentId)?e.areaParentId:null;for(const l of i){const p=S(l.areaParentId)?l.areaParentId:c;p?l.areaParentId=p:delete l.areaParentId;const _=Array.isArray(l.passages)?l.passages:[];for(const d of _)d.category=S(d.category)?d.category:r.passageCategoryId,d.type=S(d.type)?d.type:s}return t}function Re(e=new Date){const r=t=>String(t).padStart(2,"0");return`Rascunho${r(e.getDate())}${r(e.getMonth()+1)}${e.getFullYear()}${r(e.getHours())}${r(e.getMinutes())}`}function Mr(e,r={}){if(!e)return"Sem data de atualização";const t=ee(e);if(!t)return"Sem data de atualização";const n=re(t,{timeZone:"America/Sao_Paulo",weekday:"short",day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"}),a=n.charAt(0).toUpperCase()+n.slice(1);return r.includeRascunhoPrefix?`Rascunho ${a}`:a}function be(e){const r=k(e.payload)??{};return{id:g(e.id),generalPreferenceId:I(e.generalPreferenceId),name:g(e.name),slug:g(e.slug),step:A(e.step),status:g(e.status),payload:r,createdAt:I(e.createdAt),updatedAt:I(e.updatedAt)}}function Wr(e){const r=e.updatedAt??e.createdAt??new Date().toISOString();return{...Pe(e.payload,r),savedItemId:e.id||null,generalPreferenceId:e.generalPreferenceId,preferenceName:e.name||null}}const ve=6e4,Ne=12e4;function u(e){return!e||typeof e!="object"||Array.isArray(e)?null:e}function y(e){if(Array.isArray(e)){if(e.length===0)return null;const t=u(e[0]);return t?t.json??null:null}const r=u(e);return r?r.json??r:null}function $(e,r){if(!e)throw new Error(r);if(e.success===!0)return;const t=Array.isArray(e.errorMessages)?e.errorMessages.map(n=>String(n)).filter(Boolean):[];throw new Error(t[0]??r)}const xe=`
  query GetActiveClientCount($input: getactiveworkspaceclientscountjson_args!) {
    getactiveworkspaceclientscountjson(args: $input) {
      json
    }
  }
`,$e=`
  query FetchWorkspaceClients($input: getworkspaceclientsinprivateunitgroupsjson_args!) {
    getworkspaceclientsinprivateunitgroupsjson(args: $input) {
      json
    }
  }
`,Fe=`
  query FetchWorkspaceClients($input: getworkspaceclientsnotinprivateunitgroupsjson_args!) {
    getworkspaceclientsnotinprivateunitgroupsjson(args: $input) {
      json
    }
  }
`,De=`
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
`,Le=`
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
`,Oe=`
  query SessionPresenceByClients($input: Any!) {
    session_presenceByClients(input: $input)
  }
`;function Be(e){if(!e||typeof e!="object"||Array.isArray(e))return null;const r=e,t=typeof r.workspaceClientId=="string"?r.workspaceClientId.trim():"";if(!t)return null;const n=typeof r.status=="string"?r.status.trim():null;return{workspaceClientId:t,clientType:typeof r.clientType=="string"?r.clientType:null,presenceMode:typeof r.presenceMode=="string"?r.presenceMode:null,userId:typeof r.userId=="string"?r.userId:null,status:n,hasEverLoggedIn:r.hasEverLoggedIn===!0,lastSeenAt:typeof r.lastSeenAt=="string"?r.lastSeenAt:null,currentRoute:typeof r.currentRoute=="string"?r.currentRoute:null,online:r.online===!0||n==="online"}}const Ue=`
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
`,F={endpoint:b.hailaJavaGraphqlEndpoint,timeoutMs:3e4},E={endpoint:b.hailaJavaGraphqlEndpoint,timeoutMs:3e4};function T(){return ne==="java"}const Ge=`
  query GetBridgesByWorkspace($workspaceId: uuid!) {
    getbridgesbyworkspacejson(args: { selectedworkspaceid: $workspaceId }) {
      json
    }
  }
`,je=`
  mutation CreateBridge($name: String!, $workspaceId: uuid!) {
    create_bridge(args: { p_name: $name, p_workspace: $workspaceId }) {
      json
    }
  }
`,Me=`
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
`,We=`
  query GetWorkspaceAreaHierarchyLabels($workspaceId: UUID!) {
    workspaceAreasWithDevices(workspaceId: $workspaceId) {
      id
      areaHierarchy {
        name
      }
    }
  }
`,Ve=`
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
`,qe=`
  query GetDeviceById($deviceId: String!) {
    fn_getdevicebyidjson(deviceId: $deviceId)
  }
`,Ke=`
  mutation SetDevice($input: DeviceInputDtoInput!) {
    setDevice(input: $input) {
      success
      errorMessages
      payload {
        id
      }
    }
  }
`,He=`
  mutation DeleteDevice($deviceId: UUID!) {
    deleteDevice(id: $deviceId) {
      success
      errorMessages
    }
  }
`,Ye=`
  mutation CreateWorkspaceLegalPersonFromWorkspace($input: WorkspaceLegalPersonCloneInput!) {
    createWorkspaceLegalPersonFromWorkspace(input: $input) {
      success
      errorMessages
      payload {
        id
      }
    }
  }
`,ze=`
  mutation DeleteWorkspace($id: UUID!) {
    deleteWorkspace(id: $id) {
      success
      errorMessages
    }
  }
`,Je=`
  query Getareasbyworkspaceidwithoutfiltersjson($workspaceId: uuid!) {
    getareasbyworkspaceidwithoutfiltersjson(args: { selectedworkspaceid: $workspaceId }) {
      json
    }
  }
`,Qe=`
  mutation GenerateBuildingUnits($p_params: jsonb!, $p_workspace_id: uuid!) {
    generate_building_units(args: { p_params: $p_params, p_workspace_id: $p_workspace_id }) {
      json
    }
  }
`,Xe=`
  mutation RemoveOnboardingPrivateUnit($input: remove_onboarding_private_unit_args!) {
    remove_onboarding_private_unit(args: $input) {
      json
    }
  }
`,Ze=`
  mutation GenerateOnboardingPrivateUnits($input: generate_onboarding_private_units_args!) {
    generate_onboarding_private_units(args: $input) {
      json
    }
  }
`,er=`
  query ListOnboardingDrafts($input: getonboardingdraftsbyworkspacejson_args!) {
    getonboardingdraftsbyworkspacejson(args: $input) {
      json
    }
  }
`,rr=`
  mutation SaveOnboardingDraft($input: set_general_preference_json_v2_args!) {
    set_general_preference_json_v2(args: $input) {
      json
    }
  }
`,tr=`
  mutation GenerateBuildingUnits($p_params: jsonb!, $p_workspace_id: uuid!) {
    generate_building_units(args: { p_params: $p_params, p_workspace_id: $p_workspace_id }) {
      json
    }
  }
`,ar=`
  query GetWorkspaceLinkByExternalApiKey($args: get_workspace_link_by_external_api_key_args!) {
    get_workspace_link_by_external_api_key(args: $args) {
      json
    }
  }
`,nr=`
  mutation UpdateWorkspaceLinksUpdatedAtTrigger($args: updateworkspacelinksupdatedattriggerjson_args!) {
    updateworkspacelinksupdatedattriggerjson(args: $args) {
      json
    }
  }
`,sr=`
  query ProdActiveClientCount($workspaceId: String!) {
    prod_getactiveworkspaceclientscountjson(selectedworkspaceid: $workspaceId) {
      json
    }
  }
`,or=`
  query ProdClientsInPrivateUnitGroups($workspaceId: String!) {
    prod_getworkspaceclientsinprivateunitgroupsjson(selectedworkspaceid: $workspaceId) {
      json
    }
  }
`,ir=`
  query ProdClientsNotInPrivateUnitGroups($workspaceId: String!) {
    prod_getworkspaceclientsnotinprivateunitgroupsjson(selectedworkspaceid: $workspaceId) {
      json
    }
  }
`,cr=`
  query ProdBridgesByWorkspace($workspaceId: String!) {
    prod_getbridgesbyworkspacejson(selectedworkspaceid: $workspaceId) {
      json
    }
  }
`,lr=`
  mutation ProdCreateBridge($name: String!, $workspaceId: String!) {
    prod_create_bridge(p_workspace: $workspaceId, p_name: $name) {
      json
    }
  }
`,z=`
  mutation ProdGenerateBuildingUnits($p_params: Any!, $p_workspace_id: String!) {
    prod_generate_building_units(p_params: $p_params, p_workspace_id: $p_workspace_id) {
      json
    }
  }
`,dr=`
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
`,pr=`
  mutation ProdWorkspaceLinkByExternalApiKey($key: String!) {
    prod_get_workspace_link_by_external_api_key(p_external_api_key: $key) {
      json
    }
  }
`,ur=`
  mutation ProdUpdateWorkspaceLinksTrigger($ids: Any!) {
    prod_updateworkspacelinksupdatedattriggerjson(workspacelinkids: $ids) {
      json
    }
  }
`,_r=`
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
`,gr=`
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
`,mr=`
  mutation createHailaClientContractsByTemplate($input: CreateHailaClientContractsInput!) {
    createHailaClientContractsByTemplate(input: $input) {
      success
      errorMessages
    }
  }
`,fr=`
  mutation DisableContract($contractId: UUID!) {
    disableContract(workspaceLinkContractId: $contractId) {
      success
      errorMessages
    }
  }
`,J="Unidades privativas",Q="Porta unidade privativa",X="Condomínio",yr="7f8cd27d-5dd4-4d1c-b648-348b5c16c513",Ir="ef5169ae-da3c-41b3-bb1f-70965ce4f1e0",D="2313d889-801a-44f1-90dc-1257651ccf4b",Ar=Array.from({length:7},(e,r)=>({areaId:null,dayWeek:String(r+1),startHour:"00:00",endHour:"23:59"})),C={filterIntegratorClients(e,r){return e.filter(t=>t.type==="LEGAL_PERSON").filter(t=>t.id!==r).map(t=>t.id)},async getActiveClientCount(e){if(!e)return 0;const r=T(),t=r?await f(sr,{workspaceId:e},E):await f(xe,{input:{selectedworkspaceid:e}}),n=y(r?t.prod_getactiveworkspaceclientscountjson:t.getactiveworkspaceclientscountjson);if(u(n)){const a=n.count;if(typeof a=="number")return a;if(typeof a=="string"&&a.trim())return Number(a)||0}return 0},async getWorkspaceClientsInPrivateUnitGroups(e){return C.fetchWorkspaceClients(e,$e,"getworkspaceclientsinprivateunitgroupsjson",{document:or,key:"prod_getworkspaceclientsinprivateunitgroupsjson"})},async getWorkspaceClientsNotInPrivateUnitGroups(e){return C.fetchWorkspaceClients(e,Fe,"getworkspaceclientsnotinprivateunitgroupsjson",{document:ir,key:"prod_getworkspaceclientsnotinprivateunitgroupsjson"})},async fetchWorkspaceClients(e,r,t,n){if(!e)return[];const a=T()&&!!n,s=a?await f(n.document,{workspaceId:e},E):await f(r,{input:{selectedworkspaceid:e}}),o=y(a?s[n.key]:s[t]);return Array.isArray(o)?o.filter(i=>!!u(i)).map(i=>ge(i)).filter(i=>i.id).sort((i,c)=>i.firstName.toLowerCase().localeCompare(c.firstName.toLowerCase())):[]},async getGroupSelectInviteLinks(e,r){if(!e)return[];const t=await f(De,{workspaceId:e,...j(r)},F),n=y(t.prod_get_autoadesao_invite_links_summary_json);return Array.isArray(n)?n.filter(a=>!!u(a)).map(a=>_e(a,ae.officialInviteWebUrl)).filter(a=>a.id):[]},async getAutoadesaoInviteLinkRegistrants(e,r){if(!e)return{total:0,items:[]};const t=r?.limit??50,n=r?.offset??0,s=(r?.likeParam?.trim()??"")||null,o=r?.order==="alpha"?"alpha":"recent",i=r?.onlyManagerPending===!0,c=await f(Le,{inviteLinkId:e,...j(r?.sessionWorkspaceId),limit:t,offset:n,likeParam:s,order:o,onlyManagerPending:i},F),l=y(c.prod_get_autoadesao_invite_link_registrants_json),p=u(l);return p?ue(p):{total:0,items:[]}},async getWorkspaceClientFacePhotos(e,r,t){if(!e||r.length===0)return{};const n=[...new Set(r.filter(Boolean))].slice(0,100);if(n.length===0)return{};const a=await f(Ue,{workspaceId:e,clientIds:n,...j(t)},F),s=y(a.prod_get_workspace_client_face_photos_json);if(!Array.isArray(s))return{};const o={};for(const i of s){const c=u(i);if(!c)continue;const l=String(c.workspaceClientId??"").trim(),p=String(c.photoUrl??"").trim();l&&p&&(o[l]=p)}return o},async getPresenceByClients(e){const r=[...new Set(e.filter(Boolean))].slice(0,500);if(r.length===0)return{};const t=await f(Oe,{input:{workspaceClientIds:r}},F),n=u(t.session_presenceByClients);if(!n||n.success!==!0)return{};const a=Array.isArray(n.items)?n.items:[],s={};for(const o of a){const i=Be(o);i&&(s[i.workspaceClientId]=i)}return s},async setSelfEnrollmentInviteLink(e){const r=e.workspaceId;return ie.setWorkspaceInviteLink({workspaceLinkId:null,linkStatus:"ACCEPTED",responsibleWorkspaceId:r,senderWorkspaceId:r,permissionId:"0c8b41d5-2cc1-4674-b9ae-ed62ccf6e5bd",startDate:e.startDate,endDate:e.endDate,name:e.name,description:e.description,allowedWorkspaceTypes:["PERSON"],requireManagerApproval:!0,dependents:-1,allowedDomains:[],newContracts:[],groups:[],showOptionalCustomFields:!1,requireGroupSelectByUser:!0,addOnGroupAsAdmin:!0,reservations:[],cloneDetails:[],contractDependents:[]})},async getBridgesByWorkspace(e){if(!e)return[];const r=T(),t=r?await f(cr,{workspaceId:e},E):await f(Ge,{workspaceId:e}),n=y(r?t.prod_getbridgesbyworkspacejson:t.getbridgesbyworkspacejson);return Array.isArray(n)?n.filter(a=>!!u(a)).map(a=>pe(a)).filter(a=>a.id):[]},async createBridge(e,r){const t=r.trim();if(!e||!t)throw new Error("Nome e workspace sao obrigatorios");const n=T(),a=n?await m(lr,{name:t,workspaceId:e},E):await m(je,{name:t,workspaceId:e}),s=y(n?a.prod_create_bridge:a.create_bridge),o=u(s);if(o&&o.success===!1){const i=Array.isArray(o.errorMessages)?o.errorMessages.map(c=>String(c)).filter(Boolean):[];throw new Error(i[0]??"")}if(!o||typeof o.id!="string"){const i=Array.isArray(s)?u(s[0])?.error:o?.error;throw new Error(typeof i=="string"&&i.trim()?i:"")}},async getWorkspaceAreasWithDevices(e){if(!e)return[];const r=50,t=[];let n=0,a=!0;for(;a;){const o=await f(Me,{p_workspace_id:e,p_offset:n,p_limit:r},{endpoint:b.hailaJavaGraphqlEndpoint,timeoutMs:45e3}),i=y(o.prod_get_workspace_areas_with_devices_json),c=typeof i=="string"?JSON.parse(i):i,l=u(c);if(!l)throw new Error("Resposta invalida ao carregar dispositivos");const p=Array.isArray(l.areas)?l.areas:[];t.push(...p.filter(d=>!!u(d)).map(d=>de(d)));const _=u(l.pagination);a=_?.hasMore===!0,n=typeof _?.nextOffset=="number"?_.nextOffset:n+r}const s=await C.getAreaHierarchyLabels(e);return Object.keys(s).length===0?t:t.map(o=>{const i=s[o.id];return i?{...o,hierarchyName:i}:o})},async getAreaHierarchyLabels(e){try{const r=await f(We,{workspaceId:e}),t=Array.isArray(r.workspaceAreasWithDevices)?r.workspaceAreasWithDevices:[],n={};for(const a of t){const s=u(a),o=typeof s?.id=="string"?s.id:"";if(!o)continue;const i=u(s?.areaHierarchy),c=typeof i?.name=="string"?i.name.trim():"";c&&(n[o]=c)}return n}catch{return{}}},async getManufacturers(){const e=await f(Ve,{});return(Array.isArray(e.manufacturers)?e.manufacturers:[]).filter(t=>!!u(t)).map(t=>le(t))},async getDevice(e,r){const n=(await f(qe,{deviceId:e},{endpoint:b.hailaJavaGraphqlEndpoint,timeoutMs:3e4})).fn_getdevicebyidjson,a=y(n),s=u(a);if(!s||s.found===!1||!s.id)throw new Error("Dispositivo nao encontrado");return s},async setDevice(e){const r=!e.deviceId,t=!!e.passageId,n={id:r?null:e.deviceId,name:e.name,workspaceId:e.workspaceId,deviceTemplateId:e.deviceTemplateId,passageId:t?e.passageId:null,areaId:t?null:e.areaId??null,deviceStatus:{name:"NOT_SYNC"},bridgeId:e.bridgeId??null,deviceFeatures:(e.deviceFeatureIds??[]).filter(c=>c).map(c=>({id:c})),configs:e.deviceConfigs.map(c=>({...c.id?{id:c.id}:{},deviceTemplateConfigId:c.deviceTemplateConfigId,value:c.value}))};e.externalApiKey&&(n.externalApiKey=e.externalApiKey);const a=await m(Ke,{input:n}),s=u(a.setDevice);$(s,"Falha ao salvar dispositivo");const o=u(s?.payload),i=typeof o?.id=="string"?o.id:e.deviceId??"";if(!i)throw new Error("Dispositivo salvo sem identificador");return i},async deleteDevice(e){const r=await m(He,{deviceId:e});$(u(r.deleteDevice),"Falha ao remover dispositivo")},async createClientWorkspace(e){const r=await m(Ye,{input:{workspaceId:e.workspaceId,legalName:e.legalName,brandingName:e.brandingName,email:e.email,flagType:e.flagType,address:e.address??"",complement:e.complement??"",city:e.city??"",country:e.country??"",state:e.state??"",zipCode:e.zipCode??""}}),t=u(r.createWorkspaceLegalPersonFromWorkspace);if(!t)throw new Error("Resposta invalida ao criar workspace");const n=u(t.payload);return{success:t.success===!0,errorMessages:Array.isArray(t.errorMessages)?t.errorMessages.map(a=>String(a)):[],createdWorkspaceId:typeof n?.id=="string"?n.id:null}},async deleteWorkspace(e){const r=await m(ze,{id:e});$(u(r.deleteWorkspace),"Falha ao excluir condominio")},async getAreasWithoutFilters(e){if(!e)return[];const r=await f(Je,{workspaceId:e}),t=y(r.getareasbyworkspaceidwithoutfiltersjson);return Array.isArray(t)?t.filter(n=>!!u(n)).map(n=>{const a=n,s=u(a.areaCategory);return{id:typeof a.id=="string"?a.id:"",name:typeof a.name=="string"?a.name:"",areaCategoryId:(typeof a.areaCategoryId=="string"?a.areaCategoryId:null)??(typeof s?.id=="string"?s.id:null),areaCategoryName:(typeof a.areaCategoryName=="string"?a.areaCategoryName:null)??(typeof s?.name=="string"?s.name:null)}}).filter(n=>n.id):[]},async generateSingleUnit(e){const r=e.prefix.trim()?e.prefix.trim().endsWith(" ")?e.prefix.trim():`${e.prefix.trim()} `:"",t={data:{area_forms:{mode:"VERTICAL_BATCH",area_parent_id:e.parentAreaId,prefix:r,final_floor:1,passage_type:e.passageTypeId||D,initial_floor:1,units_by_floor:1,passage_category:e.passageCategoryId,complement_by_floor:[e.complement.trim()]}},name:"private_areas",step:3,status:"DRAFT"},n=T(),a=n?await m(z,{p_params:t,p_workspace_id:e.workspaceId},E):await m(Qe,{p_params:t,p_workspace_id:e.workspaceId}),s=y(n?a.prod_generate_building_units:a.generate_building_units),o=u(s);return o||{raw:s}},async generateSinglePrivateUnit(e){const r=e.prefix.trim(),t=e.complement.trim(),n=[r,t].filter(Boolean).join(" "),a=e.passageTypeId||D,s=()=>{const o={id:null,name:n,prefix:"",complement:t,passages:[{id:null,name:n,type:a,category:e.passageCategoryId,external_line:e.insertIntercomExtension?t:null}],areaParentId:e.parentAreaId,has_external_line:e.insertIntercomExtension};return{data:{area_forms:{mode:"SEQUENTIAL_BATCH",area_parent_id:e.parentAreaId,prefix:r,complement_prefix:"",final_floor:0,passage_type:a,initial_floor:0,units_by_floor:1,passage_category:e.passageCategoryId,complement_by_floor:[t],generated_units:{area:"",units:[o]}}},name:"private_areas",step:3,status:"DRAFT"}};return C.generateOnboardingPrivateUnits({workspaceId:e.workspaceId,creatorUserId:e.creatorUserId,onboardingJson:s(),defaultAreaCategoryId:e.defaultAreaCategoryId})},async generateOnboardingPrivateUnits(e){const r=T(),t={p_workspace_id:e.workspaceId,p_onboarding_json:e.onboardingJson,p_creator_user_id:e.creatorUserId,p_default_area_type_id:e.defaultAreaTypeId||"b73fa253-3126-45bb-b6cd-4b726092e579",p_default_area_category_id:e.defaultAreaCategoryId},n=r?await m(dr,t,E):await m(Ze,{input:t}),a=y(r?n.prod_generate_onboarding_private_units:n.generate_onboarding_private_units),s=u(a)??{},o=typeof s.processed=="number"?s.processed:Array.isArray(s.processed)?s.processed.length:0,i=typeof s.message=="string"&&s.message.trim()?s.message.trim():null,c=[];if(Array.isArray(s.errors))for(const l of s.errors){const p=u(l);if(!p)continue;const _=typeof p.error=="string"?p.error.trim():"";if(!_)continue;const d=p.index;c.push(typeof d=="number"?`Unidade ${d}: ${_}`:_)}return s.success!==!0&&!i&&c.length>0?{success:!1,processed:o,message:c[0],errors:c}:{success:s.success===!0,processed:o,message:i,errors:c}},async resolveAreaCategoryIdByName(e,r){if(!e)throw new Error("Workspace invalido");const t=r.trim();if(!t)throw new Error("Categoria de area nao informada");const n=t.toLowerCase(),s=(await R.getAreaOptions(e)).categories.find(c=>c.name.trim().toLowerCase()===n);if(s?.id)return s.id;const i=(await C.getAreasWithoutFilters(e)).find(c=>c.areaCategoryName?.trim().toLowerCase()===n&&c.areaCategoryId);if(i?.areaCategoryId)return i.areaCategoryId;try{return await R.createAreaCategory({workspaceId:e,name:t,description:t})}catch(c){if((c instanceof Error?c.message.toLowerCase():"").includes("already exists")){const _=(await R.getAreaOptions(e)).categories.find(d=>d.name.trim().toLowerCase()===n);if(_?.id)return _.id}throw c}},async resolveCondoAreaCategoryId(e){return C.resolveAreaCategoryIdByName(e,X)},async resolvePrivateUnitAreaCategoryId(e){return C.resolveAreaCategoryIdByName(e,J)},async resolveOrCreatePassageCategoryId(e,r=Q){const t=r.trim();if(!t)throw new Error("Categoria de acesso nao informada");const n=await R.getPassageAccess(e),a=t.toLowerCase(),s=n.passageCategories.find(o=>o.name.trim().toLowerCase()===a);return s?.id?s.id:R.createPassageCategory({workspaceId:e,name:t,description:t})},async removeOnboardingPrivateUnit(e){const r=await m(Xe,{input:{p_workspace_id:e.workspaceId,p_client_group_link_id:e.clientGroupLinkId,p_hard_delete:e.hardDelete,p_force:e.force,p_dry_run:e.dryRun}}),t=y(r.remove_onboarding_private_unit),n=u(t)??{};return{success:n.success===!0,action:typeof n.action=="string"?n.action:null,messages:Array.isArray(n.messages)?n.messages.map(a=>String(a)):[],raw:n}},async generateBuildingUnits(e){const r=e.prefix.trim(),t=r?r.endsWith(" ")?r:`${r} `:"",n=(e.excludedFloors??[]).map(l=>Math.trunc(l)).filter(l=>Number.isFinite(l)),a=T(),s={p_params:{data:{area_forms:{mode:"VERTICAL_BATCH",area_parent_id:e.parentAreaId,prefix:t,final_floor:e.finalFloor,passage_type:e.passageTypeId||D,initial_floor:e.initialFloor,units_by_floor:e.unitsByFloor,passage_category:e.passageCategoryId,complement_by_floor:e.complementByFloor,excluded_floors:n}},name:"private_areas",step:3,status:"DRAFT"},p_workspace_id:e.workspaceId},o=a?await m(z,s,{...E,timeoutMs:12e4}):await m(tr,s,{timeoutMs:12e4}),i=y(a?o.prod_generate_building_units:o.generate_building_units),c=u(i);if(!c)throw new Error("Resposta invalida ao gerar unidades");return c},async listOnboardingDrafts(e){if(!e)return[];const r=await f(er,{input:{selectedworkspaceid:e,selectedslug:M}}),t=y(r.getonboardingdraftsbyworkspacejson);return Array.isArray(t)?t.filter(n=>!!u(n)).map(n=>be(n)).filter(n=>n.id).sort((n,a)=>{const s=n.updatedAt??n.createdAt??"",o=a.updatedAt??a.createdAt??"";return!s&&!o?0:s?o?o.localeCompare(s):-1:1}):[]},async saveOnboardingDraft(e){const r=e.savedAt??new Date,t=e.preferenceName?.trim()||Re(r);if(te==="java"){const o=await se.setGeneralPreference({id:e.existingDraftId??null,slug:M,payload:e.payload,name:t,referenceOf:"workspace",idReferenceOf:e.recipientWorkspaceId,valueType:"json",sessionWorkspaceId:e.sessionWorkspaceId??e.recipientWorkspaceId});return{id:o.id,generalPreferenceId:o.generalPreferenceId,name:t}}const n=await m(rr,{input:{p_id:e.existingDraftId??null,p_slug:M,p_payload:e.payload,p_recipient_workspace:e.recipientWorkspaceId,p_name:t,p_reference_of:"workspace",p_valuetype:"json"}}),a=y(n.set_general_preference_json_v2),s=u(a);if(!s||s.success!==!0){const o=Array.isArray(s?.errorMessages)?s?.errorMessages.map(i=>String(i)).filter(Boolean):[];throw new Error(o[0]??"Falha ao salvar rascunho")}return{id:typeof s.id=="string"?s.id:"",generalPreferenceId:typeof s.generalPreferenceId=="string"?s.generalPreferenceId:null,name:t}},async getWorkspaceLinkIdsByExternalApiKey(e){const r=e.trim();if(!r)return[];const t=T(),n=t?await m(pr,{key:r},E):await f(ar,{args:{p_external_api_key:r}}),a=y(t?n.prod_get_workspace_link_by_external_api_key:n.get_workspace_link_by_external_api_key);return(Array.isArray(a)?a:Array.isArray(a?.links)?a.links:[]).map(o=>u(o)).map(o=>typeof o?.id=="string"?o.id:"").filter(Boolean)},async resyncWorkspaceLinks(e){const r=e.map(n=>n.trim()).filter(Boolean);if(r.length===0)throw new Error("Nenhuma liberação encontrada para ressincronizar");T()?await m(ur,{ids:r},E):await m(nr,{args:{workspacelinkids:r}})},async getContractsByRecipient(e,r){if(!e)return{success:!1,payload:[]};const t=await K(_r,{variables:{workspaceId:e,currencyName:r??null},timeoutMs:ve}),n=u(t.contractsByRecipient);if(!n)return{success:!1,payload:[]};const a=Array.isArray(n.payload)?n.payload:[];return{success:n.success===!0,payload:a.filter(s=>!!u(s)).map(s=>{const o=s,i=u(o.template);return{id:typeof o.id=="string"?o.id:"",status:typeof o.status=="string"?o.status:"",templateId:typeof i?.id=="string"?i.id:"",templateName:typeof i?.name=="string"?i.name:""}}).filter(s=>s.id)}},async getSubscriptionTemplates(){const[e,r]=await Promise.all([f(gr,{}),oe.getFeatureSkuMappings()]),t=u(e.hailaSubscriptionContractTemplates);if(!t)return{success:!1,errorMessages:["Resposta invalida do servidor"],payload:[]};const n=Array.isArray(t.payload)?t.payload:[];return{success:t.success===!0,errorMessages:Array.isArray(t.errorMessages)?t.errorMessages.map(a=>String(a)):[],payload:n.filter(a=>!!u(a)).map(a=>{const s=a,o=Array.isArray(s.workspaceLinkContractTemplateCredits)?s.workspaceLinkContractTemplateCredits:[],i=typeof s.id=="string"?s.id:"",c=r[i]?.trim()||null;return{id:i,name:typeof s.name=="string"?s.name:"",description:typeof s.description=="string"?s.description:null,creditIds:o.map(l=>{const p=u(l);return typeof p?.id=="string"?p.id:""}).filter(Boolean),skuSlug:c}}).filter(a=>a.id)}},async createClientContractsByTemplate(e){if(e.templateIds.length===0)return;const r=await K(mr,{variables:{input:{recipientWorkspaceId:e.recipientWorkspaceId,responsibleWorkspaceId:e.responsibleWorkspaceId,templateIds:e.templateIds}},timeoutMs:Ne}),t=u(r.createHailaClientContractsByTemplate);if(!t)throw new Error("Resposta invalida ao criar funcionalidades");if(t.success!==!0){const n=Array.isArray(t.errorMessages)?t.errorMessages.map(a=>String(a)).filter(Boolean):[];throw new Error(n[0]??"Falha ao criar funcionalidades")}},async disableContract(e){const r=await m(fr,{contractId:e});$(u(r.disableContract),"Falha ao desativar contrato")},buildTemplateContractIndex(e){const r=new Map,t=new Set;for(const n of e){const a=n.status.toUpperCase();if(!(a==="ACTIVE"||a==="ACCEPTED"||a==="PENDING")||!n.templateId||t.has(n.id))continue;t.add(n.id);const o=r.get(n.templateId)??[];o.push(n.id),r.set(n.templateId,o)}return r},constants:{PRIVATE_UNIT_AREA_CATEGORY_NAME:J,PRIVATE_UNIT_PASSAGE_CATEGORY_NAME:Q,CONDO_AREA_CATEGORY_NAME:X,INTEGRATOR_AREA_TYPE_ID:yr,INTEGRATOR_OCCUPATION_FORMAT_ID:Ir,INTEGRATOR_PASSAGE_TYPE_ID:D,DEFAULT_AREA_WEEK_DAYS_INPUT:Ar},findTemplate:ce,hailaJavaEndpoint:b.hailaJavaGraphqlEndpoint};export{Dr as A,Lr as B,we as C,br as I,vr as a,Nr as b,Ee as c,Rr as d,hr as e,Sr as f,Ur as g,Se as h,C as i,he as j,Re as k,me as l,Br as m,Ae as n,jr as o,Gr as p,Pe as q,Or as r,fe as s,W as t,xr as u,Mr as v,Wr as w,$r as x,Fr as y,ke as z};
