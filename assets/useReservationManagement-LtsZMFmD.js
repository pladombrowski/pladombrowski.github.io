import{aj as E,aO as A,T as Fa,a2 as c}from"./index-CqqNKoM_.js";import{a as Ma}from"./appointment-v2.service-Do35YDJP.js";import{a as N,e as ja,p as Oa,g as Pa,h as Va,j as Ca,k as Ga,l as K,m as Ba,n as Ua,o as Ja,q as xa,r as za}from"./reservation-management.normalize-DHWw01nm.js";import{w as Ha,a as l,D as ca}from"./vue-DBagrAh5.js";const pe=["ACCEPTED","PENDING","CANCELLED","DENIED","EXPIRED"],Qa=["CANCELLED","DENIED","EXPIRED"];function me(a){const t=(a??"").trim().toUpperCase();return Qa.includes(t)}function da(){return{from:null,to:null,statuses:[],areaIds:[],clientId:null}}function Ie(a){const[t,s]=a.range??[];return{from:N(t??null),to:N(s?ja(s).to:null),statuses:[...a.statuses],areaIds:[...a.areaIds],clientId:a.clientId}}function Xa(a,t=""){const s=t.trim(),i=a.clientId?.trim()??"";return{search:s===""?null:s,statuses:a.statuses.length>0?[...a.statuses]:void 0,areaIds:a.areaIds.length>0?[...a.areaIds]:void 0,clientId:i===""?null:i,from:N(a.from),to:N(a.to)}}const h={endpoint:Fa.hailaJavaGraphqlEndpoint,timeoutMs:3e4},va=`
  mutation ReservationManagementList(
    $workspaceId: String!
    $scope: String
    $search: String
    $areaIds: [String]
    $statuses: [String]
    $clientId: String
    $from: String
    $to: String
    $limit: Int
    $offset: Int
    $sessionWorkspaceId: String
  ) {
    prod_management_reservations_json(
      p_workspace_id: $workspaceId
      p_scope: $scope
      p_search: $search
      p_area_ids: $areaIds
      p_statuses: $statuses
      p_client_id: $clientId
      p_from: $from
      p_to: $to
      p_limit: $limit
      p_offset: $offset
      p_session_workspace_id: $sessionWorkspaceId
    ) {
      json
    }
  }
`,Ya=`
  mutation ReservationManagementDetail(
    $reservationId: String
    $sessionWorkspaceId: String
  ) {
    prod_management_reservation_detail_json(
      p_reservation_id: $reservationId
      p_session_workspace_id: $sessionWorkspaceId
    ) {
      json
    }
  }
`,Za=`
  mutation ReservationManagementOptions(
    $workspaceId: String!
    $sessionWorkspaceId: String
  ) {
    prod_management_reservation_options_json(
      p_workspace_id: $workspaceId
      p_session_workspace_id: $sessionWorkspaceId
    ) {
      json
    }
  }
`,Ka=`
  mutation ReservationManagementAvailability(
    $workspaceId: String!
    $modelId: String
    $sessionWorkspaceId: String
  ) {
    prod_management_availability_json(
      p_workspace_id: $workspaceId
      p_model_id: $modelId
      p_session_workspace_id: $sessionWorkspaceId
    ) {
      json
    }
  }
`,qa=`
  mutation ReservationManagementAvailabilitySave(
    $workspaceId: String!
    $input: Any
    $sessionWorkspaceId: String
  ) {
    prod_management_availability_save_json(
      p_workspace_id: $workspaceId
      p_input: $input
      p_session_workspace_id: $sessionWorkspaceId
    ) {
      json
    }
  }
`,ae=`
  mutation ReservationManagementSave(
    $workspaceId: String!
    $reservationId: String
    $input: Any
    $sessionWorkspaceId: String
  ) {
    prod_management_reservation_save_json(
      p_workspace_id: $workspaceId
      p_reservation_id: $reservationId
      p_input: $input
      p_session_workspace_id: $sessionWorkspaceId
    ) {
      json
    }
  }
`;function fa(a){const t=(a??[]).map(s=>s.trim()).filter(s=>s!=="");return t.length>0?t:null}function k(a){const t=a?.trim();return t||null}function S(a,t){const s=K(Ba(a));if(!s)throw new Error(`Falha ao ${t}: resposta vazia do motor`);const i=s.success;if(i!=null&&!Ua(i)){const o=Ja(s.errorMessages).map(d=>xa(d)).filter(d=>d!=="");throw new Error(o[0]??`Falha ao ${t}`)}return s}function ee(a){const{payload:t}=a;return Array.isArray(t)?K(t[0])??{}:K(t)??{}}async function pa(a,t,s){try{const o=(await E(qa,{workspaceId:a,input:t,...A(s)},h)).prod_management_availability_save_json;return S(o,"salvar a disponibilidade"),za(o)}catch(i){throw new Error(c(i,"Falha ao salvar a disponibilidade"))}}const f={async list(a,t={},s){try{const o=(await E(va,{workspaceId:a,scope:t.scope??"upcoming",search:k(t.search),areaIds:fa(t.areaIds),statuses:fa(t.statuses),clientId:k(t.clientId),from:k(t.from),to:k(t.to),limit:t.limit??25,offset:t.offset??0,...A(s)},h)).prod_management_reservations_json;return S(o,"carregar as reservas"),Ga(o)}catch(i){throw new Error(c(i,"Falha ao carregar as reservas"))}},async calendar(a,t,s){if(!t||Number.isNaN(t.getTime()))throw new Error("Falha ao carregar o calendário: data inválida");const i=Ma(t);try{const d=(await E(va,{workspaceId:a,scope:"calendar",search:null,areaIds:null,statuses:null,clientId:null,from:i,to:null,limit:100,offset:0,...A(s)},h)).prod_management_reservations_json;S(d,"carregar o calendário");const v=Ca(d);return{date:v.date||i,areas:v.areas}}catch(o){throw new Error(c(o,"Falha ao carregar o calendário"))}},async detail(a,t){try{const i=(await E(Ya,{reservationId:k(a),...A(t)},h)).prod_management_reservation_detail_json;return S(i,"carregar a reserva"),Va(i)}catch(s){throw new Error(c(s,"Falha ao carregar a reserva"))}},async options(a,t){try{const i=(await E(Za,{workspaceId:a,...A(t)},h)).prod_management_reservation_options_json;return S(i,"carregar as opções da reserva"),Pa(i)}catch(s){throw new Error(c(s,"Falha ao carregar as opções da reserva"))}},async availability(a,t,s){try{const o=(await E(Ka,{workspaceId:a,modelId:k(t),...A(s)},h)).prod_management_availability_json;return S(o,"carregar a disponibilidade"),Oa(o)}catch(i){throw new Error(c(i,"Falha ao carregar a disponibilidade"))}},async saveAvailability(a,t,s){return pa(a,t,s)},async deleteAvailability(a,t,s,i){return pa(a,{kind:"delete",entity:t,id:s},i)},async saveReservation(a,t,s,i){try{const d=(await E(ae,{workspaceId:a,reservationId:k(t),input:s,...A(i)},h)).prod_management_reservation_save_json,v=S(d,"salvar a reserva");return ee(v)}catch(o){throw new Error(c(o,"Falha ao salvar a reserva"))}}};function te(a){return a.clientIds.map(t=>({linkType:"reservation",status:"ACCEPTED",startDate:a.parentStartDate,endDate:a.parentEndDate,dependents:0,uses:-1,parentLinkId:a.parentId,clients:[{id:t}],values:[],masterArea:a.masterAreaId,areas:null,passages:null,customFields:[]}))}function se(a,t){if(!a)return{ok:!1,failure:"detail"};if(t.length===0)return{ok:!1,failure:"empty"};const s=a.areas[0]?.id??"";return s?{ok:!0,patch:{action:"add_dependents",linksJson:te({parentId:a.id,parentStartDate:a.startDate,parentEndDate:a.endDate,masterAreaId:s,clientIds:t})}}:{ok:!1,failure:"area"}}function ne(a){const t=(a.secondaryAreaIds??[]).filter(s=>s.trim()!==""&&s!==a.areaId);return[{linkType:"reservation",status:"ACCEPTED",startDate:a.startDate,endDate:a.endDate,dependents:a.dependentsLimit,uses:-1,parentLinkId:null,permissionRoleId:null,statusNote:a.statusNote??null,expirationDate:null,clients:[{id:a.clientId}],values:a.values??[],masterArea:a.areaId,areas:[a.areaId,...t],passages:a.passages&&a.passages.length>0?a.passages:null,customFields:a.customFields??[]}]}function re(a,t={}){const s={action:"update",startDate:t.startDate??a.startDate,endDate:t.endDate!==void 0?t.endDate:a.endDate,areaIds:t.areaIds??a.areas.map(i=>i.id),statusNote:t.statusNote!==void 0?t.statusNote:a.statusNote,dependentsLimit:t.dependentsLimit??a.dependentsLimit??0};return t.customFields!==void 0&&(s.customFields=t.customFields),t.passages!==void 0&&(s.passages=t.passages),s}const _e=["upcoming","calendar","history","settings"],ie=25,le=300,oe={detail:"Falha ao adicionar dependentes: detalhe não carregado",empty:"",area:"A reserva não tem área definida: não é possível adicionar dependentes"};function ue(a){const t=Array.isArray(a)?a[0]:a,s=K(t)?.id;return typeof s=="string"&&s.trim()!==""?s.trim():null}function ge(a,t={}){const s=l("upcoming"),i=ca(()=>a.value.sessionWorkspaceId),o=l([]),d=l(0),v=l(!1),W=l(!1),F=l(!1),D=l(""),G=l(""),B=l(da()),_=l([]),ma=ca(()=>_.value.includes("booking.write")),U=l(new Date),J=l([]),x=l(!1),z=l(""),H=l(!1),g=l(null),M=l(!1),p=l(""),$=l(!1),q=l(null),Q=l(!1),X=l(""),j=l(null),Y=l(!1),m=l(""),Z=l("");let I=0,R=0,O=0,P=0,aa=!1,V=null,ea=null,b=null,w=null;function na(e){return{scope:s.value==="history"?"history":"upcoming",...Xa(B.value,G.value),limit:ie,offset:e}}async function y(){const e=a.value.workspaceId;if(!e)return;const n=++I;W.value=!0,D.value="";try{const r=await f.list(e,na(0),a.value.sessionWorkspaceId);if(n!==I)return;o.value=r.items,d.value=r.total,v.value=r.hasMore,_.value=r.abilities,aa=!0}catch(r){if(n!==I)return;D.value=c(r)}finally{n===I&&(W.value=!1)}}async function Ia(){const e=a.value.workspaceId;if(!e||!v.value||W.value||F.value)return;const n=I;F.value=!0;try{const r=await f.list(e,na(o.value.length),a.value.sessionWorkspaceId);if(n!==I)return;o.value=[...o.value,...r.items],d.value=r.total,v.value=r.hasMore,r.abilities.length>0&&(_.value=r.abilities),D.value=""}catch(r){if(n!==I)return;D.value=c(r)}finally{F.value=!1}}function _a(){return y()}function ga(e){G.value=e,w!==null&&clearTimeout(w),w=setTimeout(()=>{w=null,y()},le)}function wa(){w!==null&&(clearTimeout(w),w=null)}function ya(e){B.value={from:N(e.from),to:N(e.to),statuses:[...e.statuses??[]],areaIds:[...e.areaIds??[]],clientId:e.clientId??null}}function ka(e){s.value!==e&&(s.value=e,!(e!=="upcoming"&&e!=="history")&&(o.value=[],d.value=0,v.value=!1,y()))}async function Ea(e){const n=a.value.workspaceId;if(!n)return;const r=e??U.value;U.value=r;const u=++O;x.value=!0,z.value="";try{const T=t.calendarLoader,L=T?await T({workspaceId:n,sessionWorkspaceId:a.value.sessionWorkspaceId,date:r}):{calendar:await f.calendar(n,r,a.value.sessionWorkspaceId)};if(u!==O)return;J.value=L.calendar.areas,L.abilities&&L.abilities.length>0&&(_.value=L.abilities)}catch(T){if(u!==O)return;J.value=[],z.value=c(T)}finally{u===O&&(x.value=!1)}}async function ra(e){const n=++R;V=e,M.value=!0,p.value="";try{const r=await f.detail(e,a.value.sessionWorkspaceId);if(n!==R)return;g.value=r}catch(r){if(n!==R)return;p.value=c(r)}finally{n===R&&(M.value=!1)}}async function Aa(e){const n=e.trim();n&&(H.value=!0,g.value=null,$.value=!1,await ra(n))}function ia(){R+=1,H.value=!1,g.value=null,p.value="",M.value=!1,$.value=!1,V=null}async function la(){V&&await ra(V)}async function C(e={}){const n=a.value.workspaceId,r=e.action??"update",u=g.value?.reservation??null;if(!n)return!1;if(!u)return p.value="Falha ao salvar a reserva: detalhe não carregado",!1;const T=r==="update"?re(u,{startDate:e.startDate,endDate:e.endDate,statusNote:e.statusNote,areaIds:e.areaIds,dependentsLimit:e.dependentsLimit}):{action:r,...e};$.value=!0,p.value="";try{await f.saveReservation(n,u.id,T,a.value.sessionWorkspaceId)}catch(L){return p.value=c(L),!1}finally{$.value=!1}return r!=="cancel"&&await la(),await y(),!0}async function ha(){const e=await C({action:"cancel"});return e&&ia(),e}async function Sa(e){const n=se(g.value?.reservation,e);return n.ok?C(n.patch):(n.failure!=="empty"&&(p.value=oe[n.failure]),!1)}function Da(e){return C({action:"remove_dependent",dependentId:e})}function oa(e,n){return C({action:e,entry:n})}function $a(e){return oa("billing_delete",{id:e.id})}async function Ra(){const e=a.value.workspaceId;if(!(!e||ea===e)){if(b)return b;b=ba(e);try{await b}finally{b=null}}}async function ba(e){Q.value=!0,X.value="";try{const n=await f.options(e,a.value.sessionWorkspaceId);if(a.value.workspaceId!==e)return;q.value=n,ea=e}catch(n){if(a.value.workspaceId!==e)return;X.value=c(n)}finally{a.value.workspaceId===e&&(Q.value=!1)}}async function Ta(e){const n=a.value.workspaceId;if(!n)return null;const r=ne(e);Z.value="";try{const u=await f.saveReservation(n,null,{action:"create",linksJson:r},a.value.sessionWorkspaceId);return ue(u)}catch(u){return Z.value=c(u),null}}async function ta(e){const n=a.value.workspaceId;if(!n)return;const r=++P;Y.value=!0,m.value="";try{const u=await f.availability(n,e,a.value.sessionWorkspaceId);if(r!==P)return;j.value=u,_.value=u.abilities}catch(u){if(r!==P)return;m.value=c(u)}finally{r===P&&(Y.value=!1)}}async function sa(e){const n=a.value.workspaceId;if(!n)return null;m.value="";try{const r=await f.saveAvailability(n,e,a.value.sessionWorkspaceId);return await ta(e.modelId??(r.kind==="model"?r.id:null)),aa&&(e.kind==="model"||e.kind==="link")&&await y(),r}catch(r){return m.value=c(r),null}}function La(e){return sa({...e,kind:"timing"})}function Na(e){return sa({...e,kind:"pricing"})}async function Wa(e,n){const r=a.value.workspaceId;if(!r||n.trim()==="")return!1;m.value="";try{await f.deleteAvailability(r,e,n,a.value.sessionWorkspaceId);const u=j.value?.preference?.id??null;return e==="model"&&u===n&&(j.value=null),await ta(null),aa&&e==="model"&&await y(),!0}catch(u){return m.value=c(u),!1}}function ua(){I+=1,R+=1,O+=1,P+=1,wa(),o.value=[],d.value=0,v.value=!1,W.value=!1,F.value=!1,D.value="",G.value="",B.value=da(),_.value=[],U.value=new Date,J.value=[],x.value=!1,z.value="",H.value=!1,g.value=null,M.value=!1,p.value="",$.value=!1,V=null,q.value=null,Q.value=!1,X.value="",ea=null,b=null,j.value=null,Y.value=!1,m.value="",Z.value=""}return Ha([()=>a.value.workspaceId,()=>a.value.sessionWorkspaceId],()=>ua(),{immediate:!0}),{view:s,setView:ka,scope:a,sessionWorkspaceId:i,rows:o,total:d,hasMore:v,loading:W,loadingMore:F,error:D,search:G,filters:B,abilities:_,canWrite:ma,loadList:y,refresh:_a,loadMore:Ia,setSearch:ga,setFilters:ya,calendarDate:U,calendarAreas:J,calendarLoading:x,calendarError:z,loadCalendar:Ea,drawerOpen:H,detail:g,detailLoading:M,detailError:p,detailSaving:$,openReservation:Aa,closeDrawer:ia,reloadDetail:la,saveReservation:C,cancelReservation:ha,addDependents:Sa,removeDependent:Da,saveBillingEntry:oa,deleteBillingEntry:$a,options:q,optionsLoading:Q,optionsError:X,loadOptions:Ra,createReservation:Ta,createError:Z,availability:j,availabilityLoading:Y,availabilityError:m,loadAvailability:ta,saveAvailability:sa,saveTiming:La,savePricing:Na,deleteAvailability:Wa,reset:ua}}export{_e as R,pe as a,re as b,se as c,da as e,Ie as f,me as i,f as r,ge as u};
