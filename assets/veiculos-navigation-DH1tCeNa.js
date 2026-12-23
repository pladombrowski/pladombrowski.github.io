import{O as ue,P as de,w as M,j as m,H as pe,k as n,t as u,Q as d,f as E,s as S,a1 as j,a2 as q,F as Y,A as H,C as z,b as fe,D as L,d as g,a as J}from"./vue-Dg-_00bT.js";import{m as D,p as ve,i as _e}from"./plate-BZGYFcMS.js";import{_ as me,ak as w,aU as W,U as ge,a3 as h,aV as b,T as he}from"./index-UO3_GCcj.js";const v="—",Ie={carro:"products.integrator.veiculos-tipo-carro",motocicleta:"products.integrator.veiculos-tipo-motocicleta",caminhao:"products.integrator.veiculos-tipo-caminhao",outro:"products.integrator.veiculos-tipo-outro"};function ke(e,t){const r=typeof e=="string"?e.trim().toLowerCase():"";if(!r)return v;const i=Ie[r];return i?t(i):String(e).trim()}function Dt(e,t=" • "){const r=[e.brand,e.model,e.color].map(i=>typeof i=="string"?i.trim():"").filter(i=>i.length>0);return r.length>0?r.join(t):v}function we(e){if(!e)return v;const t=typeof e.name=="string"?e.name.trim():"",r=typeof e.complement=="string"?e.complement.trim():"";return t&&r?`${t} · ${r}`:t||r||v}function Ft(e,t=v){return(typeof e?.displayName=="string"?e.displayName.trim():"")||t}function Pt(e){const t=typeof e=="string"?e.trim():"";if(!t)return v;const r=t.replace(/[^A-Za-z0-9]/g,"");return r.length===7?D(r):t}const ye={uhf_tag:"products.integrator.veiculos-tag-tipo-uhf",rfid_tag_10:"products.integrator.veiculos-tag-tipo-rfid10",brava_tag:"products.integrator.veiculos-tag-tipo-brava"};function Rt(e,t){const r=typeof e=="string"?e.trim().toLowerCase():"";if(!r)return v;const i=ye[r];return i?t(i):String(e).trim()}function Ot(e,t){const r=typeof e=="string"?e.trim().toUpperCase():"";return r==="ENABLED"?t("products.integrator.veiculos-tag-status-ativa"):r==="DISABLED"?t("products.integrator.veiculos-tag-status-inativa"):r||v}const be={allow:"products.integrator.veiculos-decisao-permitido",deny:"products.integrator.veiculos-decisao-negado",exit:"products.integrator.veiculos-decisao-saida",ignored:"products.integrator.veiculos-decisao-ignorado"};function xt(e,t){const r=typeof e=="string"?e.trim().toLowerCase():"",i=be[r];return i?t(i):r?String(e).trim():v}const $e={in:"products.integrator.veiculos-direcao-entrada",out:"products.integrator.veiculos-direcao-saida",unknown:"products.integrator.veiculos-direcao-desconhecida"};function Gt(e,t){const r=typeof e=="string"?e.trim().toLowerCase():"",i=$e[r];return i?t(i):r?String(e).trim():v}function Bt(e,t){return[e.name,e.direction==="in"?t("products.integrator.veiculos-direcao-entrada"):e.direction==="out"?t("products.integrator.veiculos-direcao-saida"):"",t("products.integrator.veiculos-lpr")].filter(i=>typeof i=="string"&&i.trim().length>0).join(" • ")}function Mt(e,t="pt-BR"){if(typeof e!="string"||!e.trim())return v;const r=new Date(e);if(Number.isNaN(r.getTime()))return v;try{return new Intl.DateTimeFormat(t,{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(r)}catch{return r.toISOString()}}const X=["carro","motocicleta","caminhao","outro"];function V(){return{plate:"",brand:"",model:"",color:"",vehicleType:"",year:"",status:"active",unitLinkId:""}}function Ee(e){if(!e)return V();const t=e.status==="inactive"?"inactive":"active";return{plate:D(e.plate??""),brand:e.brand??"",model:e.model??"",color:e.color??"",vehicleType:(e.vehicleType??"").trim().toLowerCase(),year:(e.year??"").replace(/[^0-9]/g,"").slice(0,4),status:t,unitLinkId:""}}function T(e){return e.trim()||null}function Se(e){const t=e.vehicleType.trim().toLowerCase();return{plate:ve(e.plate),brand:T(e.brand),model:T(e.model),color:T(e.color),vehicleType:X.includes(t)?t:null,year:e.year.replace(/[^0-9]/g,"").slice(0,4)||null,status:e.status==="inactive"?"inactive":"active",unitLinkId:T(e.unitLinkId)}}function K(e,t={}){return!(!_e(e.plate)||!e.model.trim()||t.requireUnit&&!e.unitLinkId.trim())}function Le(e){return e.replace(/[^0-9]/g,"").slice(0,4)}function Te(e,t){return e.plate!==t.plate||e.brand!==t.brand||e.model!==t.model||e.color!==t.color||e.vehicleType!==t.vehicleType||e.year!==t.year||e.status!==t.status||e.unitLinkId!==t.unitLinkId}function qt(e,t){const r=new Set(t.filter(i=>(i.status??"active").toLowerCase()==="active").map(i=>i.workspaceLinkId));return e.filter(i=>!r.has(i.workspaceLinkId))}const Ve={class:"vperfil__field"},Ae={class:"vperfil__label",for:"veiculo-placa"},Ue=["value","disabled","aria-invalid","aria-describedby"],Ce={key:0,id:"veiculo-placa-erro",class:"vperfil__error"},je={class:"vperfil__field"},We={class:"vperfil__label",for:"veiculo-modelo"},Ne=["disabled","aria-invalid"],De={key:0,class:"vperfil__error"},Fe={class:"vperfil__row"},Pe={class:"vperfil__field"},Re={class:"vperfil__label",for:"veiculo-marca"},Oe=["disabled"],xe={class:"vperfil__field"},Ge={class:"vperfil__label",for:"veiculo-cor"},Be=["disabled"],Me={class:"vperfil__row"},qe={class:"vperfil__field"},Ye={class:"vperfil__label",for:"veiculo-tipo"},He=["disabled"],ze={value:""},Je=["value"],Ke={class:"vperfil__field"},Qe={class:"vperfil__label",for:"veiculo-ano"},Ze=["value","disabled"],Xe={key:0,class:"vperfil__field"},et={class:"vperfil__label",for:"veiculo-unidade"},tt=["disabled"],rt={value:""},it=["value"],at={class:"vperfil__hint"},nt=["disabled"],st={class:"vperfil__label"},ot={class:"vperfil__status-options"},ct=["aria-pressed"],lt=["aria-pressed"],ut={key:1,class:"vperfil__alert",role:"alert"},dt={key:2,class:"vperfil__hint"},pt=ue({__name:"IntegratorVeiculoPerfilTab",props:{detail:{default:null},mode:{default:"edit"},allUnits:{default:()=>[]},canEdit:{type:Boolean,default:!0},saving:{type:Boolean,default:!1},requiresUnit:{type:Boolean,default:!1},error:{default:null}},emits:["save","dirtyChange"],setup(e,{expose:t,emit:r}){const i=e,P=r,{t:p}=de(),ae=f=>p(f),o=fe(V()),R=J(V()),U=J(!1);function ne(){const f=i.mode==="create"?V():Ee(i.detail?.vehicle??null);Object.assign(o,f),R.value={...f},U.value=!1}M(()=>[i.detail?.vehicle,i.mode],ne,{immediate:!0});const se=L(()=>Te(o,R.value));M(se,f=>P("dirtyChange",f),{immediate:!0});const oe=L(()=>i.mode==="create"?i.allUnits:i.detail?.allUnits??[]),O=L(()=>K(o,{requireUnit:i.mode==="create"&&i.requiresUnit})),C=L(()=>o.plate.trim().length>0&&!K({...o,model:"ok"})),x=L(()=>U.value&&!o.model.trim());function ce(f){const c=f.target,s=D(c?.value??"");o.plate=s,c&&c.value!==s&&(c.value=s)}function le(f){const c=f.target,s=Le(c?.value??"");o.year=s,c&&c.value!==s&&(c.value=s)}function G(f){i.canEdit&&(o.status=f)}function B(){U.value=!0,!(!i.canEdit||!O.value)&&P("save",Se(o))}return t({submit:B,valid:O}),(f,c)=>(g(),m("form",{class:"vperfil",novalidate:"",onSubmit:pe(B,["prevent"])},[n("div",Ve,[n("label",Ae,u(d(p)("products.integrator.veiculos-placa-do-veiculo")),1),n("input",{id:"veiculo-placa",class:"vperfil__control vperfil__control--plate",type:"text",inputmode:"text",autocomplete:"off",maxlength:"8",value:o.plate,disabled:!e.canEdit||e.saving,"aria-invalid":C.value,"aria-describedby":C.value?"veiculo-placa-erro":void 0,onInput:ce},null,40,Ue),C.value?(g(),m("p",Ce,u(d(p)("products.integrator.veiculos-placa-invalida")),1)):E("",!0)]),n("div",je,[n("label",We,u(d(p)("products.integrator.veiculos-modelo")),1),S(n("input",{id:"veiculo-modelo","onUpdate:modelValue":c[0]||(c[0]=s=>o.model=s),class:"vperfil__control",type:"text",autocomplete:"off",disabled:!e.canEdit||e.saving,"aria-invalid":x.value},null,8,Ne),[[j,o.model]]),x.value?(g(),m("p",De,u(d(p)("products.integrator.veiculos-modelo-obrigatorio")),1)):E("",!0)]),n("div",Fe,[n("div",Pe,[n("label",Re,u(d(p)("products.integrator.veiculos-marca")),1),S(n("input",{id:"veiculo-marca","onUpdate:modelValue":c[1]||(c[1]=s=>o.brand=s),class:"vperfil__control",type:"text",autocomplete:"off",disabled:!e.canEdit||e.saving},null,8,Oe),[[j,o.brand]])]),n("div",xe,[n("label",Ge,u(d(p)("products.integrator.veiculos-cor")),1),S(n("input",{id:"veiculo-cor","onUpdate:modelValue":c[2]||(c[2]=s=>o.color=s),class:"vperfil__control",type:"text",autocomplete:"off",disabled:!e.canEdit||e.saving},null,8,Be),[[j,o.color]])])]),n("div",Me,[n("div",qe,[n("label",Ye,u(d(p)("products.integrator.veiculos-tipo")),1),S(n("select",{id:"veiculo-tipo","onUpdate:modelValue":c[3]||(c[3]=s=>o.vehicleType=s),class:"vperfil__control",disabled:!e.canEdit||e.saving},[n("option",ze,u(d(p)("products.integrator.veiculos-tipo-placeholder")),1),(g(!0),m(Y,null,H(d(X),s=>(g(),m("option",{key:s,value:s},u(d(ke)(s,ae)),9,Je))),128))],8,He),[[q,o.vehicleType]])]),n("div",Ke,[n("label",Qe,u(d(p)("products.integrator.veiculos-ano")),1),n("input",{id:"veiculo-ano",class:"vperfil__control",type:"text",inputmode:"numeric",autocomplete:"off",maxlength:"4",value:o.year,disabled:!e.canEdit||e.saving,onInput:le},null,40,Ze)])]),e.mode==="create"?(g(),m("div",Xe,[n("label",et,u(d(p)("products.integrator.veiculos-unidade-do-veiculo")),1),S(n("select",{id:"veiculo-unidade","onUpdate:modelValue":c[4]||(c[4]=s=>o.unitLinkId=s),class:"vperfil__control",disabled:!e.canEdit||e.saving},[n("option",rt,u(d(p)("products.integrator.veiculos-selecione-a-unidade")),1),(g(!0),m(Y,null,H(oe.value,s=>(g(),m("option",{key:s.workspaceLinkId,value:s.workspaceLinkId},u(d(we)(s)),9,it))),128))],8,tt),[[q,o.unitLinkId]]),n("p",at,u(d(p)("products.integrator.veiculos-aviso-responsavel-apos-cadastro")),1)])):E("",!0),n("fieldset",{class:"vperfil__field vperfil__status",disabled:!e.canEdit||e.saving},[n("legend",st,u(d(p)("products.integrator.veiculos-status")),1),n("div",ot,[n("button",{type:"button",class:z(["vperfil__status-btn",{"vperfil__status-btn--active":o.status==="active"}]),"aria-pressed":o.status==="active",onClick:c[5]||(c[5]=s=>G("active"))},u(d(p)("products.integrator.veiculos-status-ativo")),11,ct),n("button",{type:"button",class:z(["vperfil__status-btn",{"vperfil__status-btn--inactive":o.status==="inactive"}]),"aria-pressed":o.status==="inactive",onClick:c[6]||(c[6]=s=>G("inactive"))},u(d(p)("products.integrator.veiculos-status-inativo")),11,lt)])],8,nt),e.error?(g(),m("p",ut,u(e.error),1)):E("",!0),e.mode==="edit"&&!e.canEdit?(g(),m("p",dt,u(d(p)("products.integrator.veiculos-sem-permissao-editar")),1)):E("",!0)],32))}}),Yt=me(pt,[["__scopeId","data-v-54ccca4c"]]),I={endpoint:ge.hailaJavaGraphqlEndpoint,timeoutMs:3e4},ft=`
  query GetIntegratorVehicles(
    $workspaceId: String!
    $sessionWorkspaceId: String
    $search: String
    $limit: Int
    $offset: Int
    $surface: String
  ) {
    prod_get_integrator_vehicle_list_json(
      p_workspace_id: $workspaceId
      p_session_workspace_id: $sessionWorkspaceId
      p_search: $search
      p_limit: $limit
      p_offset: $offset
      p_surface: $surface
    ) {
      json
    }
  }
`,Q=`
  mutation GetIntegratorVehicleDetail(
    $workspaceId: String!
    $vehicleId: String
    $sessionWorkspaceId: String
    $surface: String
  ) {
    prod_get_integrator_vehicle_detail_json(
      p_workspace_id: $workspaceId
      p_vehicle_id: $vehicleId
      p_session_workspace_id: $sessionWorkspaceId
      p_surface: $surface
    ) {
      json
    }
  }
`,vt=`
  mutation GetIntegratorVehicleReleases(
    $workspaceId: String!
    $vehicleId: String!
    $sessionWorkspaceId: String
    $surface: String
  ) {
    prod_get_integrator_vehicle_releases_json(
      p_workspace_id: $workspaceId
      p_vehicle_id: $vehicleId
      p_session_workspace_id: $sessionWorkspaceId
      p_surface: $surface
    ) {
      json
    }
  }
`,_t=`
  mutation GetIntegratorVehicleTags(
    $workspaceId: String!
    $vehicleId: String!
    $sessionWorkspaceId: String
    $surface: String
  ) {
    prod_get_integrator_vehicle_tags_json(
      p_workspace_id: $workspaceId
      p_vehicle_id: $vehicleId
      p_session_workspace_id: $sessionWorkspaceId
      p_surface: $surface
    ) {
      json
    }
  }
`,mt=`
  mutation GetIntegratorVehicleEvents(
    $workspaceId: String!
    $vehicleId: String!
    $sessionWorkspaceId: String
    $decision: String
    $direction: String
    $from: String
    $until: String
    $limit: Int
    $offset: Int
    $surface: String
  ) {
    prod_get_integrator_vehicle_events_json(
      p_workspace_id: $workspaceId
      p_vehicle_id: $vehicleId
      p_session_workspace_id: $sessionWorkspaceId
      p_decision: $decision
      p_direction: $direction
      p_from: $from
      p_until: $until
      p_limit: $limit
      p_offset: $offset
      p_surface: $surface
    ) {
      json
    }
  }
`,gt=`
  mutation UpdateIntegratorVehicle(
    $input: ProdUpdateIntegratorVehicleJsonPInput
    $sessionWorkspaceId: String
  ) {
    prod_update_integrator_vehicle_json(
      p_input: $input
      p_session_workspace_id: $sessionWorkspaceId
    ) {
      json
    }
  }
`,ht=`
  mutation UpdateIntegratorVehicleUnit(
    $input: ProdUpdateIntegratorVehicleUnitJsonPInput
    $sessionWorkspaceId: String
  ) {
    prod_update_integrator_vehicle_unit_json(
      p_input: $input
      p_session_workspace_id: $sessionWorkspaceId
    ) {
      json
    }
  }
`,It=`
  mutation UpdateIntegratorVehicleTag(
    $input: ProdUpdateIntegratorVehicleTagJsonPInput
    $sessionWorkspaceId: String
  ) {
    prod_update_integrator_vehicle_tag_json(
      p_input: $input
      p_session_workspace_id: $sessionWorkspaceId
    ) {
      json
    }
  }
`;function l(e){return e&&typeof e=="object"&&!Array.isArray(e)?e:null}function _(e){return Array.isArray(e)?e:[]}function a(e){return typeof e=="string"?e.trim()||null:typeof e=="number"&&Number.isFinite(e)?String(e):null}function y(e){return e===!0}function $(e,t=0){const r=typeof e=="number"?e:typeof e=="string"?Number(e):NaN;return Number.isFinite(r)?Math.max(0,Math.trunc(r)):t}function k(e){if(Array.isArray(e)){if(e.length===0)return null;const r=l(e[0]);return r?r.json??null:null}const t=l(e);return t?t.json??t:null}function kt(e){const t=l(e);if(!t)return null;const r=a(t.id);return r?{id:r,plate:a(t.plate),brand:a(t.brand),model:a(t.model),color:a(t.color),vehicleType:a(t.vehicleType),year:a(t.year),status:a(t.status)??"active"}:null}function F(e){const t=l(e);if(!t)return null;const r=a(t.workspaceClientId);return r?{workspaceClientId:r,displayName:a(t.displayName)??r,email:a(t.email),phone:a(t.phone),avatarUrl:a(t.avatarUrl),isGroupAdmin:y(t.isGroupAdmin)}:null}function ee(e){const t=l(e);if(!t)return null;const r=a(t.workspaceLinkId);return r?{grantId:a(t.grantId)??r,workspaceLinkId:r,name:a(t.name),complement:a(t.complement),status:a(t.status)??"active"}:null}function te(e){const t=l(e);if(!t)return null;const r=a(t.workspaceLinkId);return r?{workspaceLinkId:r,name:a(t.name),complement:a(t.complement)}:null}function A(e){const t=l(e)??{};return{vehicleRead:y(t.vehicleRead),vehicleCreate:y(t.vehicleCreate),vehicleUpdate:y(t.vehicleUpdate),vehicleDelete:y(t.vehicleDelete)}}function re(e){const t=l(e);if(!t)return null;const r=kt(t.vehicle);return r?{vehicle:r,owner:F(t.owner),units:_(t.units).map(ee).filter(i=>i!==null)}:null}function Z(e){const t=l(e)??{},r=_(t.items).map(re).filter(i=>i!==null);return{total:$(t.total,r.length),offset:$(t.offset),limit:$(t.limit,50),abilities:A(t.abilities),items:r}}function wt(e){const t=re(e);if(!t)return null;const r=l(e)??{};return{...t,allUnits:_(r.allUnits).map(te).filter(i=>i!==null),unitMembers:_(r.unitMembers).map(F).filter(i=>i!==null),abilities:A(r.abilities)}}function yt(e){const t=l(e)??{};return{allUnits:_(t.allUnits).map(te).filter(r=>r!==null),abilities:A(t.abilities)}}function bt(e){const t=l(e);if(!t)return null;const r=a(t.id);return r?{id:r,name:a(t.name)??r,direction:a(t.direction)}:null}function $t(e){const t=l(e);if(!t)return null;const r=a(t.id);return r?{id:r,name:a(t.name)??r,granted:y(t.granted),cameras:_(t.cameras).map(bt).filter(i=>i!==null)}:null}function Et(e){const t=l(e);if(!t)return null;const r=a(t.id);return r?{id:r,name:a(t.name)??r,workspaceName:a(t.workspaceName),parkingConfigId:a(t.parkingConfigId),passages:_(t.passages).map($t).filter(i=>i!==null)}:null}function St(e){const t=l(e)??{};return{areas:_(t.areas).map(Et).filter(r=>r!==null)}}function ie(e){const t=l(e);if(!t)return null;const r=a(t.id);return r?{id:r,code:a(t.code)??r,type:a(t.type)??"uhf_tag",status:a(t.status)??"DISABLED"}:null}function Lt(e){const t=l(e)??{};return{vehicleId:a(t.vehicleId),items:_(t.items).map(ie).filter(r=>r!==null)}}function Tt(e){const t=a(e);if(!t)return null;const r=new Date(t);return Number.isNaN(r.getTime())?null:r.toISOString()}function Vt(e){const t=l(e);if(!t)return null;const r=a(t.id);return r?{id:r,occurredAt:Tt(t.occurredAt),decision:a(t.decision),direction:a(t.direction),plate:a(t.plate),deviceName:a(t.deviceName)}:null}function At(e){const t=l(e)??{},r=_(t.items).map(Vt).filter(i=>i!==null);return{total:$(t.total,r.length),offset:$(t.offset),limit:$(t.limit,20),items:r}}function N(e){const t=l(e)??{},r=_(t.errorMessages).map(i=>typeof i=="string"?i.trim():"").filter(i=>i.length>0);return{ok:y(t.ok)||y(t.success),vehicleId:a(t.vehicleId),units:Array.isArray(t.units)?t.units.map(ee).filter(i=>i!==null):void 0,owner:t.owner===void 0?void 0:F(t.owner),tag:ie(t.tag),errorCode:a(t.errorCode),errorMessages:r}}const Ht={async list(e){const t=e.workspaceId.trim();if(!t)return Z(null);try{const r=await he(ft,{workspaceId:t,...b(e.sessionWorkspaceId),search:e.search?.trim()||null,limit:e.limit??50,offset:e.offset??0,surface:e.surface??"integrator"},I);return Z(k(r.prod_get_integrator_vehicle_list_json))}catch(r){throw new Error(h(r,"Falha ao carregar veículos"))}},async detail(e){const t=e.workspaceId.trim(),r=e.vehicleId.trim();if(!t||!r)return null;try{const i=await w(Q,{workspaceId:t,vehicleId:r,...b(e.sessionWorkspaceId),surface:e.surface??"integrator"},I);return wt(k(i.prod_get_integrator_vehicle_detail_json))}catch(i){throw new Error(h(i,"Falha ao carregar o veículo"))}},async unitOptions(e){const t=e.workspaceId.trim();if(!t)return{allUnits:[],abilities:A(null)};try{const r=await w(Q,{workspaceId:t,vehicleId:null,...b(e.sessionWorkspaceId),surface:e.surface??"integrator"},I);return yt(k(r.prod_get_integrator_vehicle_detail_json))}catch(r){throw new Error(h(r,"Falha ao carregar as unidades"))}},async releases(e){try{const t=await w(vt,{workspaceId:e.workspaceId,vehicleId:e.vehicleId,...b(e.sessionWorkspaceId),surface:e.surface??"integrator"},I);return St(k(t.prod_get_integrator_vehicle_releases_json))}catch(t){throw new Error(h(t,"Falha ao carregar a liberação"))}},async tags(e){try{const t=await w(_t,{workspaceId:e.workspaceId,vehicleId:e.vehicleId,...b(e.sessionWorkspaceId),surface:e.surface??"integrator"},I);return Lt(k(t.prod_get_integrator_vehicle_tags_json))}catch(t){throw new Error(h(t,"Falha ao carregar as TAGs"))}},async events(e){try{const t=await w(mt,{workspaceId:e.workspaceId,vehicleId:e.vehicleId,...b(e.sessionWorkspaceId),decision:e.decision??null,direction:e.direction??null,from:e.from??null,until:e.until??null,limit:e.limit??20,offset:e.offset??0,surface:e.surface??"integrator"},I);return At(k(t.prod_get_integrator_vehicle_events_json))}catch(t){throw new Error(h(t,"Falha ao carregar o histórico"))}},async save(e){try{const t=e.sessionWorkspaceId,r=await w(gt,{input:W({...e,surface:e.surface??"integrator"},t),sessionWorkspaceId:t?.trim()||null},I);return N(k(r.prod_update_integrator_vehicle_json))}catch(t){throw new Error(h(t,"Falha ao salvar o veículo"))}},async saveUnit(e){try{const t=e.sessionWorkspaceId,r=await w(ht,{input:W({...e,surface:e.surface??"integrator"},t),sessionWorkspaceId:t?.trim()||null},I);return N(k(r.prod_update_integrator_vehicle_unit_json))}catch(t){throw new Error(h(t,"Falha ao atualizar responsável/unidade"))}},async saveTag(e){try{const t=e.sessionWorkspaceId,r=await w(It,{input:W({...e,surface:e.surface??"integrator"},t),sessionWorkspaceId:t?.trim()||null},I);return N(k(r.prod_update_integrator_vehicle_tag_json))}catch(t){throw new Error(h(t,"Falha ao salvar a TAG"))}}},Ut="integrator-cliente-veiculo",Ct="integrator-cliente-veiculo-novo";function zt(e,t){return{name:Ut,params:{workspaceId:e,vehicleId:t}}}function Jt(e){return{name:Ct,params:{workspaceId:e}}}function Kt(e){return{name:"integrator-client-section",params:{workspaceId:e,section:"veiculos"}}}export{Yt as I,ke as a,Dt as b,we as c,Jt as d,zt as e,Ft as f,qt as g,Bt as h,Ht as i,Rt as j,Ot as k,Mt as l,xt as m,Gt as n,Kt as o,Pt as v};
