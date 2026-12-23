import{ak as h,aV as A,U as We,a3 as c}from"./index-CX-70jkr.js";import{a as Me}from"./appointment-v2.service-BhZZe4i9.js";import{a as W,e as je,p as Oe,g as Pe,h as Ve,j as Ce,k as Ge,l as G,m as Je,n as Be,o as Ue,q as ze,r as xe}from"./reservation-management.normalize-DHWw01nm.js";import{w as He,a as l,D as ce}from"./vue-Dg-_00bT.js";const ma=["ACCEPTED","PENDING","CANCELLED","DENIED","EXPIRED"],Qe=["CANCELLED","DENIED","EXPIRED"];function Ia(e){const a=(e??"").trim().toUpperCase();return Qe.includes(a)}function de(){return{from:null,to:null,statuses:[],areaIds:[],clientId:null}}function _a(e){const[a,n]=e.range??[];return{from:W(a??null),to:W(n?je(n).to:null),statuses:[...e.statuses],areaIds:[...e.areaIds],clientId:e.clientId}}function Xe(e,a=""){const n=a.trim(),i=e.clientId?.trim()??"";return{search:n===""?null:n,statuses:e.statuses.length>0?[...e.statuses]:void 0,areaIds:e.areaIds.length>0?[...e.areaIds]:void 0,clientId:i===""?null:i,from:W(e.from),to:W(e.to)}}const S={endpoint:We.hailaJavaGraphqlEndpoint,timeoutMs:3e4},ve=`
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
`,Ye=`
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
`,Ze=`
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
`,Ke=`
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
`,qe=`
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
`,ea=`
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
`;function fe(e){const a=(e??[]).map(n=>n.trim()).filter(n=>n!=="");return a.length>0?a:null}function E(e){const a=e?.trim();return a||null}function D(e,a){const n=G(Je(e));if(!n)throw new Error(`Falha ao ${a}: resposta vazia do motor`);const i=n.success;if(i!=null&&!Be(i)){const o=Ue(n.errorMessages).map(d=>ze(d)).filter(d=>d!=="");throw new Error(o[0]??`Falha ao ${a}`)}return n}function aa(e){const{payload:a}=e;return Array.isArray(a)?G(a[0])??{}:G(a)??{}}function ta(e){const a={...e},n=a.withoutFinancialEntries===!0||a.billingRemoved===!0;return delete a.billingRemoved,n?a.withoutFinancialEntries=!0:delete a.withoutFinancialEntries,Array.isArray(a.linksJson)&&(a.linksJson=a.linksJson.map(i=>{const o=G(i);if(!o)return i;const{values:d,billingRemoved:v,...f}=o;return f.withoutFinancialEntries===!0||v===!0||n?f.withoutFinancialEntries=!0:delete f.withoutFinancialEntries,f})),a}async function pe(e,a,n){try{const o=(await h(qe,{workspaceId:e,input:a,...A(n)},S)).prod_management_availability_save_json;return D(o,"salvar a disponibilidade"),xe(o)}catch(i){throw new Error(c(i,"Falha ao salvar a disponibilidade"))}}const p={async list(e,a={},n){try{const o=(await h(ve,{workspaceId:e,scope:a.scope??"upcoming",search:E(a.search),areaIds:fe(a.areaIds),statuses:fe(a.statuses),clientId:E(a.clientId),from:E(a.from),to:E(a.to),limit:a.limit??25,offset:a.offset??0,...A(n)},S)).prod_management_reservations_json;return D(o,"carregar as reservas"),Ge(o)}catch(i){throw new Error(c(i,"Falha ao carregar as reservas"))}},async calendar(e,a,n){if(!a||Number.isNaN(a.getTime()))throw new Error("Falha ao carregar o calendário: data inválida");const i=Me(a);try{const d=(await h(ve,{workspaceId:e,scope:"calendar",search:null,areaIds:null,statuses:null,clientId:null,from:i,to:null,limit:100,offset:0,...A(n)},S)).prod_management_reservations_json;D(d,"carregar o calendário");const v=Ce(d);return{date:v.date||i,areas:v.areas}}catch(o){throw new Error(c(o,"Falha ao carregar o calendário"))}},async detail(e,a){try{const i=(await h(Ye,{reservationId:E(e),...A(a)},S)).prod_management_reservation_detail_json;return D(i,"carregar a reserva"),Ve(i)}catch(n){throw new Error(c(n,"Falha ao carregar a reserva"))}},async options(e,a){try{const i=(await h(Ze,{workspaceId:e,...A(a)},S)).prod_management_reservation_options_json;return D(i,"carregar as opções da reserva"),Pe(i)}catch(n){throw new Error(c(n,"Falha ao carregar as opções da reserva"))}},async availability(e,a,n){try{const o=(await h(Ke,{workspaceId:e,modelId:E(a),...A(n)},S)).prod_management_availability_json;return D(o,"carregar a disponibilidade"),Oe(o)}catch(i){throw new Error(c(i,"Falha ao carregar a disponibilidade"))}},async saveAvailability(e,a,n){return pe(e,a,n)},async deleteAvailability(e,a,n,i){return pe(e,{kind:"delete",entity:a,id:n},i)},async saveReservation(e,a,n,i){try{const o=n.action==="create"?ta(n):n,v=(await h(ea,{workspaceId:e,reservationId:E(a),input:o,...A(i)},S)).prod_management_reservation_save_json,f=D(v,"salvar a reserva");return aa(f)}catch(o){throw new Error(c(o,"Falha ao salvar a reserva"))}}};function na(e){return e.clientIds.map(a=>({linkType:"reservation",status:"ACCEPTED",startDate:e.parentStartDate,endDate:e.parentEndDate,dependents:0,uses:-1,parentLinkId:e.parentId,clients:[{id:a}],masterArea:e.masterAreaId,areas:null,passages:null,customFields:[]}))}function sa(e,a){if(!e)return{ok:!1,failure:"detail"};if(a.length===0)return{ok:!1,failure:"empty"};const n=e.areas[0]?.id??"";return n?{ok:!0,patch:{action:"add_dependents",linksJson:na({parentId:e.id,parentStartDate:e.startDate,parentEndDate:e.endDate,masterAreaId:n,clientIds:a})}}:{ok:!1,failure:"area"}}function ra(e){const a=(e.secondaryAreaIds??[]).filter(i=>i.trim()!==""&&i!==e.areaId),n={linkType:"reservation",status:"ACCEPTED",startDate:e.startDate,endDate:e.endDate,dependents:e.dependentsLimit,uses:-1,parentLinkId:null,permissionRoleId:null,statusNote:e.statusNote??null,expirationDate:null,clients:[{id:e.clientId}],masterArea:e.areaId,areas:[e.areaId,...a],passages:e.passages&&e.passages.length>0?e.passages:null,customFields:e.customFields??[]};return e.withoutFinancialEntries===!0&&(n.withoutFinancialEntries=!0),[n]}function ia(e,a={}){const n={action:"update",startDate:a.startDate??e.startDate,endDate:a.endDate!==void 0?a.endDate:e.endDate,areaIds:a.areaIds??e.areas.map(i=>i.id),statusNote:a.statusNote!==void 0?a.statusNote:e.statusNote,dependentsLimit:a.dependentsLimit??e.dependentsLimit??0};return a.customFields!==void 0&&(n.customFields=a.customFields),a.passages!==void 0&&(n.passages=a.passages),n}const wa=["upcoming","calendar","history","settings"],oa=25,la=300,ua={detail:"Falha ao adicionar dependentes: detalhe não carregado",empty:"",area:"A reserva não tem área definida: não é possível adicionar dependentes"};function ca(e){const a=Array.isArray(e)?e[0]:e,n=G(a)?.id;return typeof n=="string"&&n.trim()!==""?n.trim():null}function ga(e,a={}){const n=l("upcoming"),i=ce(()=>e.value.sessionWorkspaceId),o=l([]),d=l(0),v=l(!1),f=l(!1),$=l(!1),R=l(""),J=l(""),B=l(de()),w=l([]),me=ce(()=>w.value.includes("booking.write")),U=l(new Date),z=l([]),x=l(!1),H=l(""),Q=l(!1),g=l(null),M=l(!1),m=l(""),b=l(!1),q=l(null),X=l(!1),Y=l(""),j=l(null),Z=l(!1),I=l(""),K=l("");let _=0,L=0,O=0,P=0,ee=!1,V=null,ae=null,T=null,k=null;function se(t){return{scope:n.value==="history"?"history":"upcoming",...Xe(B.value,J.value),limit:oa,offset:t}}async function y(){const t=e.value.workspaceId;if(!t)return;const s=++_;f.value=!0,R.value="";try{const r=await p.list(t,se(0),e.value.sessionWorkspaceId);if(s!==_)return;o.value=r.items,d.value=r.total,v.value=r.hasMore,w.value=r.abilities,ee=!0}catch(r){if(s!==_)return;R.value=c(r)}finally{s===_&&(f.value=!1)}}async function Ie(){const t=e.value.workspaceId;if(!t||!v.value||f.value||$.value)return;const s=_;$.value=!0;try{const r=await p.list(t,se(o.value.length),e.value.sessionWorkspaceId);if(s!==_)return;o.value=[...o.value,...r.items],d.value=r.total,v.value=r.hasMore,r.abilities.length>0&&(w.value=r.abilities),R.value=""}catch(r){if(s!==_)return;R.value=c(r)}finally{$.value=!1}}function _e(){return y()}function we(t){J.value=t,k!==null&&clearTimeout(k),k=setTimeout(()=>{k=null,y()},la)}function ge(){k!==null&&(clearTimeout(k),k=null)}function ke(t){B.value={from:W(t.from),to:W(t.to),statuses:[...t.statuses??[]],areaIds:[...t.areaIds??[]],clientId:t.clientId??null}}function ye(t){n.value!==t&&(n.value=t,!(t!=="upcoming"&&t!=="history")&&(o.value=[],d.value=0,v.value=!1,y()))}async function Ee(t){const s=e.value.workspaceId;if(!s)return;const r=t??U.value;U.value=r;const u=++O;x.value=!0,H.value="";try{const F=a.calendarLoader,N=F?await F({workspaceId:s,sessionWorkspaceId:e.value.sessionWorkspaceId,date:r}):{calendar:await p.calendar(s,r,e.value.sessionWorkspaceId)};if(u!==O)return;z.value=N.calendar.areas,N.abilities&&N.abilities.length>0&&(w.value=N.abilities)}catch(F){if(u!==O)return;z.value=[],H.value=c(F)}finally{u===O&&(x.value=!1)}}async function re(t){const s=++L;V=t,M.value=!0,m.value="";try{const r=await p.detail(t,e.value.sessionWorkspaceId);if(s!==L)return;g.value=r}catch(r){if(s!==L)return;m.value=c(r)}finally{s===L&&(M.value=!1)}}async function he(t){const s=t.trim();s&&(Q.value=!0,g.value=null,b.value=!1,await re(s))}function ie(){L+=1,Q.value=!1,g.value=null,m.value="",M.value=!1,b.value=!1,V=null}async function oe(){V&&await re(V)}async function C(t={}){const s=e.value.workspaceId,r=t.action??"update",u=g.value?.reservation??null;if(!s)return!1;if(!u)return m.value="Falha ao salvar a reserva: detalhe não carregado",!1;const F=r==="update"?ia(u,{startDate:t.startDate,endDate:t.endDate,statusNote:t.statusNote,areaIds:t.areaIds,dependentsLimit:t.dependentsLimit}):{action:r,...t};b.value=!0,m.value="";try{await p.saveReservation(s,u.id,F,e.value.sessionWorkspaceId)}catch(N){return m.value=c(N),!1}finally{b.value=!1}return r!=="cancel"&&await oe(),await y(),!0}async function Ae(){const t=await C({action:"cancel"});return t&&ie(),t}async function Se(t){const s=sa(g.value?.reservation,t);return s.ok?C(s.patch):(s.failure!=="empty"&&(m.value=ua[s.failure]),!1)}function De(t){return C({action:"remove_dependent",dependentId:t})}function le(t,s){return C({action:t,entry:s})}function $e(t){return le("financial_entry_delete",{id:t.id})}async function Re(){const t=e.value.workspaceId;if(!(!t||ae===t)){if(T)return T;T=be(t);try{await T}finally{T=null}}}async function be(t){X.value=!0,Y.value="";try{const s=await p.options(t,e.value.sessionWorkspaceId);if(e.value.workspaceId!==t)return;q.value=s,ae=t}catch(s){if(e.value.workspaceId!==t)return;Y.value=c(s)}finally{e.value.workspaceId===t&&(X.value=!1)}}async function Le(t){const s=e.value.workspaceId;if(!s)return null;const r=ra(t);K.value="";try{const u=await p.saveReservation(s,null,{action:"create",linksJson:r},e.value.sessionWorkspaceId);return ca(u)}catch(u){return K.value=c(u),null}}async function te(t){const s=e.value.workspaceId;if(!s)return;const r=++P;Z.value=!0,I.value="";try{const u=await p.availability(s,t,e.value.sessionWorkspaceId);if(r!==P)return;j.value=u,w.value=u.abilities}catch(u){if(r!==P)return;I.value=c(u)}finally{r===P&&(Z.value=!1)}}async function ne(t){const s=e.value.workspaceId;if(!s)return null;I.value="";try{const r=await p.saveAvailability(s,t,e.value.sessionWorkspaceId);return await te(t.modelId??(r.kind==="model"?r.id:null)),ee&&(t.kind==="model"||t.kind==="link")&&await y(),r}catch(r){return I.value=c(r),null}}function Te(t){return ne({...t,kind:"timing"})}function Fe(t){return ne({...t,kind:"pricing"})}async function Ne(t,s){const r=e.value.workspaceId;if(!r||s.trim()==="")return!1;I.value="";try{await p.deleteAvailability(r,t,s,e.value.sessionWorkspaceId);const u=j.value?.preference?.id??null;return t==="model"&&u===s&&(j.value=null),await te(null),ee&&t==="model"&&await y(),!0}catch(u){return I.value=c(u),!1}}function ue(){_+=1,L+=1,O+=1,P+=1,ge(),o.value=[],d.value=0,v.value=!1,f.value=!1,$.value=!1,R.value="",J.value="",B.value=de(),w.value=[],U.value=new Date,z.value=[],x.value=!1,H.value="",Q.value=!1,g.value=null,M.value=!1,m.value="",b.value=!1,V=null,q.value=null,X.value=!1,Y.value="",ae=null,T=null,j.value=null,Z.value=!1,I.value="",K.value=""}return He([()=>e.value.workspaceId,()=>e.value.sessionWorkspaceId],()=>ue(),{immediate:!0}),{view:n,setView:ye,scope:e,sessionWorkspaceId:i,rows:o,total:d,hasMore:v,loading:f,loadingMore:$,error:R,search:J,filters:B,abilities:w,canWrite:me,loadList:y,refresh:_e,loadMore:Ie,setSearch:we,setFilters:ke,calendarDate:U,calendarAreas:z,calendarLoading:x,calendarError:H,loadCalendar:Ee,drawerOpen:Q,detail:g,detailLoading:M,detailError:m,detailSaving:b,openReservation:he,closeDrawer:ie,reloadDetail:oe,saveReservation:C,cancelReservation:Ae,addDependents:Se,removeDependent:De,saveBillingEntry:le,deleteBillingEntry:$e,options:q,optionsLoading:X,optionsError:Y,loadOptions:Re,createReservation:Le,createError:K,availability:j,availabilityLoading:Z,availabilityError:I,loadAvailability:te,saveAvailability:ne,saveTiming:Te,savePricing:Fe,deleteAvailability:Ne,reset:ue}}export{wa as R,ma as a,ia as b,sa as c,de as e,_a as f,Ia as i,p as r,ga as u};
