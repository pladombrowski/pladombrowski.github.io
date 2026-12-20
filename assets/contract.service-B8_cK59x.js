import{ao as _,R as L,dy as te,dx as O,ak as C,T as g,al as h,dz as A,U as ne,df as re}from"./index-W3fgpZ8E.js";import{p as se}from"./contract-DwGPrr_G.js";const f=1e-6;function D(e){return e.some(t=>!!t.transactionType)}function ae(e){return(e.transactionType??"DEBIT").toUpperCase()==="CREDIT"?e.value:-e.value}function P(e){const t=new Map;for(const n of e){const r=n.currencyUnit.id;if(!r)continue;const a=ae(n),s=t.get(r);s?s.net+=a:t.set(r,{net:a,unit:n.currencyUnit})}return t}function x(e){if(e.length===0)return!1;const t=P(e);return t.size===0?!1:[...t.values()].every(n=>Math.abs(n.net)<f)}function q(e,t){const n=new Map;for(const r of e){if(!t(r))continue;const a=r.currencyUnit.id;if(!a)continue;const s=n.get(a);s?s.net+=r.value:n.set(a,{net:r.value,unit:r.currencyUnit})}return n}function ce(e){return q(e,t=>(t.transactionType??"DEBIT").toUpperCase()==="DEBIT")}function J(e){const t=new Map;for(const n of e){const r=n.currencyUnit.id;if(!r)continue;const a=n.reversedPayment?-n.value:n.value,s=t.get(r);s?s.net+=a:t.set(r,{net:a,unit:n.currencyUnit})}return t}function G(e){if(e.length===0)return!1;const t=J(e);return t.size===0?!1:[...t.values()].every(n=>Math.abs(n.net)<f)}function oe(e){return q(e,t=>!t.reversedPayment)}function ie(e,t){const n=[];for(const r of e){if(r.currencyUnit.id!==t)continue;const a=Math.abs(r.value);a<f||n.some(s=>Math.abs(s-a)<f)||n.push(a)}return n}function F(e){const n=D(e)?ce(e):oe(e),r=new Map;for(const s of e){const o=s.currencyUnit.id;o&&r.set(o,s.currencyUnit)}const a=new Map;for(const[s,o]of r){const i=ie(e,s);if(i.length!==0)if(i.length===1)a.set(s,{net:i[0],unit:o});else{const d=n.get(s);d&&Math.abs(d.net)>=f&&a.set(s,d)}}return a}function le(e){const t=[];for(const n of P(e).values())Math.abs(n.net)<f||t.push({signedNet:n.net,unit:n.unit});return t}function Xe(e){const t=new Map;for(const n of e)for(const r of n.values){const a=r.currencyUnit.id;a&&t.set(a,r.currencyUnit)}return[...t.values()].sort((n,r)=>n.type!==r.type?n.type==="TIME"?-1:1:n.name.localeCompare(r.name))}var de=(e=>(e.ByStartDate="startDate",e.ByHolder="holder",e))(de||{});const et={startDate:"Data da reserva",holder:"Titular (A–Z)"};function H(e){const t=Math.abs(Math.round(e)),n=Math.floor(t/60),r=t%60;return n>0&&r>0?`${n}h ${r}m`:n>0?`${n}h`:r>0?`${r}m`:"0m"}function z(e,t){if(t.type==="TIME"){const a=Math.round(e);if(a===0)return"0m";const s=H(a);return a<0?`-${s}`:s}const n=O(Math.abs(e),{useGrouping:!1});if(e<-f)return t.symbolBeforeValue?`-${t.symbol} ${n}`:`-${n} ${t.symbol}`;if(e>f)return t.symbolBeforeValue?`${t.symbol} ${n}`:`${n} ${t.symbol}`;const r=O(0,{useGrouping:!1});return t.symbolBeforeValue?`${t.symbol} ${r}`:`${r} ${t.symbol}`}function ue(e,t){if(t.type==="TIME")return H(e);const n=O(Math.abs(e),{useGrouping:!1});return t.symbolBeforeValue?`${t.symbol} ${n}`:`${n} ${t.symbol}`}function K(e){return[...F(e.values).values()].map(t=>ue(t.net,t.unit))}function Q(e,t){if(x(e.values)){const r=K(e);return r.length===0?t?"Reserva estornada":"Estornada":t?`Reserva estornada — débitos: ${r.join(" · ")}`:`Estornada · ${r.join(" · ")}`}const n=le(e.values).map(r=>z(r.signedNet,r.unit));return n.length===0?"Estornada":n.join(" · ")}function Z(e,t){if(e.values.length===0)return"—";if(G(e.values)){const r=K(e);return r.length===0?t?"Reserva estornada":"Estornada":t?`Reserva estornada — débitos: ${r.join(" · ")}`:`Estornada · ${r.join(" · ")}`}const n=[];for(const r of J(e.values).values())Math.abs(r.net)<f||n.push(z(-r.net,r.unit));return n.length===0?t?"Reserva estornada":"Estornada":n.join(" · ")}function tt(e){return e.values.length===0?"—":D(e.values)?Q(e,!1):Z(e,!1)}function nt(e){return e.values.length===0?"—":D(e.values)?Q(e,!0):Z(e,!0)}const me={day:"numeric",month:"short"},V={hour:"2-digit",minute:"2-digit"};function S(e){return L(e,me).replace(/\./g,"")}function rt(e,t){const n=_(e),r=_(t);if(!n||!r)return"—";const a=n.getFullYear()===r.getFullYear()&&n.getMonth()===r.getMonth()&&n.getDate()===r.getDate(),s=L(n,V),o=L(r,V);return a?`${S(n)} ${s} → ${o}`:`${S(n)} ${s} → ${S(r)} ${o}`}function st(e){return e.areas.map(t=>t.displayName).join(", ")}function at(e){const t=_(e);return t?te(t):""}function ct(e){return e.type==="TIME"?`${e.name} (minutos)`:`${e.name} (${e.symbol})`}var pe=(e=>(e.All="all",e.ConfirmedOnly="confirmedOnly",e))(pe||{});function ot(e,t,n){if(D(e.values)){if(x(e.values)){const o=F(e.values).get(t);return!o||Math.abs(o.net)<f?null:n.type==="TIME"?Math.round(o.net):o.net}const s=P(e.values).get(t)?.net;return s==null||Math.abs(s)<f?null:n.type==="TIME"?Math.round(s):s}if(G(e.values)){const s=F(e.values).get(t);return!s||Math.abs(s.net)<f?null:n.type==="TIME"?Math.round(s.net):s.net}let r=0;for(const s of e.values)s.currencyUnit.id===t&&(r+=s.reversedPayment?-s.value:s.value);if(Math.abs(r)<f)return null;const a=-r;return n.type==="TIME"?Math.round(a):a}function ye(e){return e.replace(/[^\w-]/g,"_")}function it(e){const t=ye(e.contractId),r=`reservas_ciclo_${e.periodSegment!=="unknown"?e.periodSegment:e.fallbackMonth&&e.fallbackYear?`${e.fallbackYear}_${String(e.fallbackMonth).padStart(2,"0")}`:"unknown"}_${t}`;return e.mode==="confirmedOnly"?`${r}_confirmadas`:r}function T(e,t){return!e&&!t?0:e?t?e.getTime()-t.getTime():-1:1}function lt(e,t){const n=[...e];return t==="startDate"?(n.sort((r,a)=>{const s=T(_(r.startDate),_(a.startDate));if(s!==0)return s;const o=r.holder.toLowerCase().localeCompare(a.holder.toLowerCase());if(o!==0)return o;const i=(r.holderEmail??"").toLowerCase().localeCompare((a.holderEmail??"").toLowerCase());return i!==0?i:T(_(r.endDate),_(a.endDate))}),n):(n.sort((r,a)=>{const s=r.holder.toLowerCase().localeCompare(a.holder.toLowerCase());if(s!==0)return s;const o=(r.holderEmail??"").toLowerCase().localeCompare((a.holderEmail??"").toLowerCase());if(o!==0)return o;const i=T(_(r.startDate),_(a.startDate));return i!==0?i:T(_(r.endDate),_(a.endDate))}),n)}function c(e){return!e||typeof e!="object"||Array.isArray(e)?null:e}function u(e){return Array.isArray(e)?e:[]}function w(e,t=0){if(typeof e=="number"&&Number.isFinite(e))return e;const n=Number(e);return Number.isFinite(n)?n:t}function l(e,t=""){return typeof e=="string"?e:t}function m(e){return typeof e=="string"?e:null}function b(e,t=!1){return typeof e=="boolean"?e:t}function B(e){return u(e).map(t=>c(t)).filter(t=>t!==null)}function N(e,t){return u(e).some(n=>c(n)?.name===t)}function X(e,t){return typeof e=="number"&&Number.isFinite(e)?Math.trunc(e):t}function M(e){const t=c(e)??{};return{id:l(t.id),type:l(t.type),firstName:m(t.firstName),lastName:m(t.lastName),legalName:m(t.legalName),brandingName:m(t.brandingName),email:m(t.email),phone:m(t.phone),address:m(t.address),number:m(t.number),avatarUrl:m(t.avatarUrl)}}function fe(e){const t=c(e)??{},n=c(t.currencyUnit)??{};return{id:l(t.id),value:w(t.value),priority:X(t.priority,1),currencyUnit:{id:l(n.id),name:l(n.name),type:l(n.type,"TIME"),symbol:l(n.symbol),symbolBeforeValue:b(n.symbolBeforeValue)},overLimitAllowed:t.overLimitAllowed===!0||N(t.flags,"overLimitAllowed"),limitChangeAllowed:t.limitChangeAllowed===!0||N(t.flags,"limitChangeAllowed"),customCreditAllowed:t.customCreditAllowed===!0||N(t.flags,"customCreditAllowed")}}function R(e){const t=c(e)??{},n=c(t.template)??{},r=c(t.generalPreferences),a=B(t.contractCredits).map(fe).sort((s,o)=>s.priority-o.priority);return{id:l(t.id),status:l(t.status),template:{id:l(n.id),name:l(n.name),value:w(n.value),autoRenew:b(n.autoRenew),autoRenewPeriod:m(n.autoRenewPeriod)},workspaceClient:M(t.workspaceClient),contractedWorkspace:M(t.workspace??t.contractedWorkspace),contractCredits:a,autoRenewPeriod:m(t.autoRenewPeriod),extendedContractBehaviour:m(t.extendedContractBehaviour)??m(r?.extendedContractBehaviour),startDate:m(t.startDate),endDate:m(t.endDate)}}function j(e){const t=c(e)??{};return{id:l(t.id),name:l(t.name),type:l(t.type,"TIME"),value:w(t.value),symbol:l(t.symbol),symbolBeforeValue:b(t.symbolBeforeValue),creditId:m(t.creditId),priority:X(t.priority,0),overLimitAllowed:t.overLimitAllowed===!0||N(t.flags,"overLimitAllowed")}}function ee(e){const t=c(e);return t?{id:l(t.id),startDate:m(t.startDate),endDate:m(t.endDate),totalCredits:u(t.totalCredits).map(j),consumedCredits:u(t.consumedCredits).map(j),defaultCredits:u(t.defaultCredits).map(j),customCredits:u(t.customCredits).map(j)}:null}function Ce(e){const t=c(e)??{},n=c(t.currency_unit)??{};return{id:l(t.id),value:w(t.value),transactionType:m(t.type),currencyUnit:{id:l(n.id),name:l(n.name),type:l(n.type,"TIME"),symbol:l(n.symbol),symbolBeforeValue:b(n.symbolBeforeValue)},reversedPayment:b(t.reversedPayment)}}function _e(e){const t=c(e)??{},n=B(t.areaHierarchy).map(s=>({id:l(s.id),name:l(s.name)})),r=l(t.name),a=n.map(s=>s.name).filter(Boolean);return{id:l(t.id),name:r,areaHierarchy:n,displayName:[...a,r].filter(Boolean).join(" > ")}}function ge(e){const t=c(e)??{},n=B(t.values).map(Ce),r=D(n)?x(n):G(n);return{id:l(t.id),holder:l(t.holder),holderEmail:m(t.holderEmail),startDate:m(t.startDate),endDate:m(t.endDate),areas:B(t.areas).map(_e),values:n,reversedPayment:r}}const we=`
  query getdashboardcontracts($selecteduserid: uuid!, $selectedworkspaceid: uuid!) {
    __typename
    getdashboardcontracts(
      args: { selecteduserid: $selecteduserid, selectedworkspaceid: $selectedworkspaceid }
    ) {
      __typename
      json
    }
  }
`,Ie=`
  query GetContracts($workspaceId: uuid!, $userId: uuid!) {
    __typename
    getassignedcontractsbyuserid(
      args: { selecteduserid: $userId, selectedworkspaceid: $workspaceId }
    ) {
      __typename
      json
    }
  }
`,$e=`
  query GetContractById($id: uuid!) {
    __typename
    getcontractjson(args: { selectedcontractid: $id }) {
      __typename
      json
    }
  }
`,he=`
  mutation GetContractById($id: String!) {
    __typename
    prod_getcontractjson(selectedcontractid: $id) {
      __typename
      json
    }
  }
`,I={endpoint:ne.hailaJavaGraphqlEndpoint},ke=`
  query FnContracts($workspaceId: String!, $filters: Any) {
    __typename
    fn_get_contracts_json(workspaceId: $workspaceId, filters: $filters) {
      __typename
      json
    }
  }
`,Ae=`
  mutation GetDashboardContracts($selecteduserid: String!, $selectedworkspaceid: String!) {
    __typename
    prod_getdashboardcontracts(
      selecteduserid: $selecteduserid
      selectedworkspaceid: $selectedworkspaceid
    ) {
      __typename
      json
    }
  }
`,be=`
  mutation GetContracts($userId: String!, $workspaceId: String!) {
    __typename
    prod_getassignedcontractsbyuserid(
      selecteduserid: $userId
      selectedworkspaceid: $workspaceId
    ) {
      __typename
      json
    }
  }
`,Ee=`
  query GetContracts($workspaceId: uuid!, $filters: jsonb) {
    __typename
    get_contracts_json(args: { p_workspace_id: $workspaceId, p_filters: $filters }) {
      __typename
      json
    }
  }
`,ve=`
  query ContractDetails($contractId: UUID!) {
    __typename
    contractDetails(contractId: $contractId) {
      __typename
      success
      payload {
        __typename
        fullAccess
        dependentsLimit
        extendedContractBehaviour
        specificClients {
          __typename
          id
          status
          workspaceClient {
            __typename
            id
            firstName
            lastName
            brandingName
            legalName
            type
            email
            address
            number
          }
        }
      }
      errorMessages
    }
  }
`,De=`
  mutation UpdateContractClients($contractId: UUID!, $contractClientItem: ContractClientItemInput!) {
    __typename
    updateContractClients(contractId: $contractId, contractClientItem: $contractClientItem) {
      __typename
      success
      errorMessages
    }
  }
`,Te=`
  mutation acceptContract($contractId: UUID!, $fullAccess: Boolean!, $accept: Boolean!) {
    __typename
    acceptContractById(contractId: $contractId, fullAccess: $fullAccess, status: $accept) {
      __typename
      success
      errorMessages
    }
  }
`,je=`
  mutation DisableContract($contractId: UUID!) {
    __typename
    disableContract(workspaceLinkContractId: $contractId) {
      __typename
      success
      errorMessages
    }
  }
`,Ne=`
  mutation ExtendContract($inputContractId: uuid!, $inputEndDate: timestamptz!, $inputFlags: jsonb!) {
    __typename
    extendcontract(
      args: {
        inputcontractid: $inputContractId
        inputenddate: $inputEndDate
        inputflags: $inputFlags
      }
    ) {
      __typename
      json
    }
  }
`,Be=`
  query GetCycles($contractId: uuid!, $workspaceId: uuid, $selectedmonth: Int, $selectedyear: Int) {
    __typename
    getcyclesjson(
      args: {
        selectedcontractid: $contractId
        selectedworkspaceid: $workspaceId
        selectedfilters: null
        selectedhasexceedingconsume: null
        selectediscompany: null
        selectedisperson: null
        selectedispersonwithoutcompany: null
        selectedmonth: $selectedmonth
        selectedyear: $selectedyear
      }
    ) {
      __typename
      json
    }
  }
`,Me=`
  query GetCycles(
    $selectedfilters: String
    $selectedhascustomcredit: Boolean
    $selectedhasexceedingconsume: Boolean
    $selectediscompany: Boolean
    $selectedisperson: Boolean
    $selectedispersonwithoutcompany: Boolean
    $selectedmonth: Int
    $selectedyear: Int
    $selectedworkspaceid: uuid
  ) {
    __typename
    getcyclesjson(
      args: {
        selectedcontractid: null
        selectedhascustomcredit: $selectedhascustomcredit
        selectedfilters: $selectedfilters
        selectedhasexceedingconsume: $selectedhasexceedingconsume
        selectediscompany: $selectediscompany
        selectedisperson: $selectedisperson
        selectedispersonwithoutcompany: $selectedispersonwithoutcompany
        selectedmonth: $selectedmonth
        selectedyear: $selectedyear
        selectedworkspaceid: $selectedworkspaceid
      }
    ) {
      __typename
      json
    }
  }
`,Se=`
  query GetWorkspaceCycles(
    $selectedfilters: String
    $selectedhascustomcredit: Boolean
    $selectedhasexceedingconsume: Boolean
    $selectediscompany: Boolean
    $selectedisperson: Boolean
    $selectedispersonwithoutcompany: Boolean
    $selectedmonth: Int
    $selectedyear: Int
    $selectedworkspaceid: String
  ) {
    __typename
    prod_getcyclesjson(
      selectedcontractid: null
      selectedhascustomcredit: $selectedhascustomcredit
      selectedfilters: $selectedfilters
      selectedhasexceedingconsume: $selectedhasexceedingconsume
      selectediscompany: $selectediscompany
      selectedisperson: $selectedisperson
      selectedispersonwithoutcompany: $selectedispersonwithoutcompany
      selectedmonth: $selectedmonth
      selectedyear: $selectedyear
      selectedworkspaceid: $selectedworkspaceid
    ) {
      __typename
      json
    }
  }
`,Re=`
  query GetContractConsumptionCycles(
    $selectedworkspaceid: String!
    $sessionworkspaceid: String
    $selectedmonth: Int
    $selectedyear: Int
    $selectedfilters: String
    $selectedispersonwithoutcompany: Boolean
    $selectedisperson: Boolean
    $selectediscompany: Boolean
    $selectedhasexceedingconsume: Boolean
    $selectedhascustomcredit: Boolean
    $selectedhasconsume: Boolean
    $selectedtemplateids: Any
    $selectedcurrencyids: Any
    $surface: String!
  ) {
    __typename
    prod_get_contract_consumption_cycles_json(
      selectedworkspaceid: $selectedworkspaceid
      sessionworkspaceid: $sessionworkspaceid
      selectedmonth: $selectedmonth
      selectedyear: $selectedyear
      selectedfilters: $selectedfilters
      selectedispersonwithoutcompany: $selectedispersonwithoutcompany
      selectedisperson: $selectedisperson
      selectediscompany: $selectediscompany
      selectedhasexceedingconsume: $selectedhasexceedingconsume
      selectedhascustomcredit: $selectedhascustomcredit
      selectedhasconsume: $selectedhasconsume
      selectedtemplateids: $selectedtemplateids
      selectedcurrencyids: $selectedcurrencyids
      surface: $surface
    ) {
      __typename
      json
    }
  }
`,Ue=`
  query GetEntriesByCycle($cycleId: uuid!, $workspaceId: uuid!) {
    __typename
    getcyclelinksjson(args: { selectedcycle: $cycleId, selectedworkspace: $workspaceId }) {
      __typename
      json
    }
  }
`,Le=`
  query GetCycles($contractId: String!, $workspaceId: String, $selectedmonth: Int, $selectedyear: Int) {
    __typename
    prod_getcyclesjson(
      selectedcontractid: $contractId
      selectedworkspaceid: $workspaceId
      selectedfilters: null
      selectedhasexceedingconsume: null
      selectediscompany: null
      selectedisperson: null
      selectedispersonwithoutcompany: null
      selectedmonth: $selectedmonth
      selectedyear: $selectedyear
    ) {
      __typename
      json
    }
  }
`,Oe=`
  mutation GetEntriesByCycle($cycleId: String!, $workspaceId: String!) {
    __typename
    prod_getcyclelinksjson(selectedcycle: $cycleId, selectedworkspace: $workspaceId) {
      __typename
      json
    }
  }
`,Fe=`
  mutation UpdateCreditsFlags($args: updatecontractcreditflags_args!) {
    __typename
    updatecontractcreditflags(args: $args) {
      __typename
      json
    }
  }
`,Pe=`
  mutation ExtendContract($inputContractId: String!, $inputEndDate: String!, $inputFlags: Any) {
    __typename
    prod_extendcontract(
      inputcontractid: $inputContractId
      inputenddate: $inputEndDate
      inputflags: $inputFlags
    ) {
      __typename
      json
    }
  }
`,xe=`
  mutation UpdateCreditsFlags($workspaceId: String!, $userId: String!, $credits: Any!) {
    __typename
    prod_updatecontractcreditflags(
      selectedworkspaceid: $workspaceId
      selecteduserid: $userId
      selectedcontractcredits: $credits
    ) {
      __typename
      json
    }
  }
`,Ge=`
  query GetAreaBookingPricingByCurrencyUnit($workspaceId: UUID!, $currencyUnitId: UUID!) {
    __typename
    areaBookingPricingByCurrencyUnit(workspaceId: $workspaceId, currencyUnitId: $currencyUnitId) {
      __typename
      success
      payload {
        __typename
        id
        name
        priceMinute
        priceHour
        priceDay
        priceWeek
        priceMonth
        priceYear
        workspaceId
        currency: unit {
          __typename
          id
          name
          symbol
          symbolBeforeValue
          type
          workspaceId
        }
      }
      errorMessages
    }
  }
`,Ve=`
  mutation InsertCreditOnCycleByContract(
    $contractId: UUID!
    $cycleDate: String!
    $currencyUnitId: UUID!
    $value: Int!
    $userId: UUID!
  ) {
    __typename
    insertCreditOnCycleByContract(
      contractId: $contractId
      cycleDate: $cycleDate
      currencyUnitId: $currencyUnitId
      value: $value
      creatorUserId: $userId
    ) {
      __typename
      json
    }
  }
`;function Ye(e){return e?e.type==="PERSON"&&(e.firstName||e.lastName)?[e.firstName,e.lastName].filter(Boolean).join(" ").trim():e.brandingName||e.legalName||e.id||"—":"—"}function We(e){const t=c(e.workspace)??{},n=c(e.workspace_link)??{},r=c(e.workspace_link_contract_template),a=c(n.workspace_client)??{},o=u(r?.workspace_link_contract_template_credits).map(d=>c(d)).filter(d=>d!==null).map((d,y)=>({id:d.id,value:d.value,priority:typeof d.priority=="number"?d.priority:y+1,currencyUnit:c(d.currency_unit)??{},overLimitAllowed:d.overLimitAllowed===!0})),i=r?{id:r.id,name:r.name,value:r.value,autoRenew:r.autoRenew}:{id:"",name:"",value:0,autoRenew:!1};return{id:e.id,status:e.status,workspace:t,contractedWorkspace:t,workspaceClient:a,template:i,contractCredits:o,autoRenewPeriod:e.autoRenewPeriod}}function qe(e,t={}){if(!Array.isArray(e)||e.length===0)return[];const n=e[0]?.json,r=t.nested?Array.isArray(n)?n:[]:n;if(!Array.isArray(r))return[];const a=[];for(const s of r){if(!s||typeof s!="object")continue;const o=s.jsonb_build_object,i=o&&typeof o=="object"?o:s;a.push(i)}return a}function Y(e,t){return[e?.trim()??"",t?.trim()??""].filter(Boolean).join(" ")}function Je(e){const t=(a,s)=>{const o=a.find(i=>i.id===s);return o?o.value:0},n=a=>e.totalCredits.find(s=>s.id===a)??e.consumedCredits.find(s=>s.id===a)??e.defaultCredits.find(s=>s.id===a)??e.customCredits.find(s=>s.id===a)??null,r=[];for(const a of[e.totalCredits,e.defaultCredits,e.customCredits,e.consumedCredits])for(const s of a)!s.id||r.includes(s.id)||r.push(s.id);return r.map(a=>{const s=n(a),o=s?.name.trim()?s.name:s?.symbol??"Crédito",i=t(e.defaultCredits,a),d=t(e.consumedCredits,a);return{id:a,name:o,type:s?.type??"TIME",symbol:s?.symbol??"",symbolBeforeValue:s?.symbolBeforeValue??!1,renovacao:i,adquiridos:t(e.customCredits,a),total:t(e.totalCredits,a),consumed:d,excedente:Math.max(d-i,0),priority:s?.priority??0,overLimitAllowed:s?.overLimitAllowed===!0}}).sort((a,s)=>a.priority-s.priority)}function W(e){const t=c(e)??{},n=c(t.contractcycle)??{},r=c(n.contract),a=c(r?.template),s=c(r?.workspaceClient),o=ee(n)??{id:"",startDate:null,endDate:null,totalCredits:[],consumedCredits:[],defaultCredits:[],customCredits:[]},i=l(t.firstName),d=l(t.lastName),y=l(t.brandingName),p=s?M(s):null,E=a?l(a.id):null,k=l(a?.name);let $=y.trim();if(!$){const v=Y(p?.firstName,p?.lastName);v&&($=v)}if(!$){const v=Y(i,d);v&&($=v)}return!$&&p&&($=(p.brandingName??"").trim()||(p.legalName??"").trim()||Ye(p)),$||($="—"),{firstName:i,lastName:d,brandingName:y,startDate:t.startDate??null,cycle:o,contractId:r?l(r.id):null,templateId:E,templateName:k,workspaceClient:p,displayName:$,templateFilterKey:E?.trim()?E:k.trim()?`name:${k}`:"name:",currencyLines:Je(o)}}function He(e){const t=c(e.workspace_link_contract_template)??c(e.template)??{};return{id:l(e.id),status:l(e.status),priority:typeof e.priority=="number"?e.priority:0,startDate:e.startDate??null,endDate:e.endDate??null,payDay:typeof e.payDay=="number"?e.payDay:null,workspaceClient:M(e.workspace_client),template:{id:l(t.id),name:l(t.name),value:w(t.value),autoRenew:b(t.autoRenew),autoRenewPeriod:t.autoRenewPeriod??null},creditExtension:se(e.contractDetails)}}function U(e,t){if(!e||e.success!==!0){const n=u(e?.errorMessages).map(r=>String(r));throw new Error(n.length?n.join("; "):t)}}const ze={async getDashboardContracts(e){const t={selecteduserid:e.userId,selectedworkspaceid:e.selectedWorkspaceId},n=h(A)==="java",r=n?await C(Ae,t,{...I,timeoutMs:45e3}):await g(we,t,{timeoutMs:45e3}),a=n?r.prod_getdashboardcontracts:r.getdashboardcontracts,s=new Map;for(const o of qe(a,{nested:!0})){const i=R(o);i.status==="ACTIVE"&&i.contractedWorkspace.id===e.selectedWorkspaceId&&s.set(i.id,i)}return[...s.values()]},async getAssignedContracts(e){const t={userId:e.userId,workspaceId:e.workspaceId},n=h(A)==="java",r=n?await C(be,t,{...I,timeoutMs:45e3}):await g(Ie,t,{timeoutMs:45e3}),a=u(n?r.prod_getassignedcontractsbyuserid:r.getassignedcontractsbyuserid),o=c(a[0])?.json,i=Array.isArray(o)?o:o?[o]:[],d=new Map;for(const y of i){const p=c(y);if(!p)continue;const E=c(p.jsonb_build_object)??p;try{const k=R(We(E));if(k.status!=="ACTIVE"&&k.status!=="PENDING")continue;d.set(k.id,k)}catch{continue}}return[...d.values()]},async getContractById(e,t){if(!e)return null;const n=h(A,t)==="java",r=n?await C(he,{id:e},I):await g($e,{id:e}),a=u(n?r.prod_getcontractjson:r.getcontractjson),s=c(a[0]),o=u(s?.json),i=c(o[0]),d=c(i?.jsonb_build_object);return d?R(d):null},async getContracts(e){if(!e.workspaceId)return[];const t=h(re)==="java",n=t?await g(ke,{workspaceId:e.workspaceId,filters:e.filters},I):await g(Ee,{workspaceId:e.workspaceId,filters:e.filters}),r=u(t?n.fn_get_contracts_json:n.get_contracts_json),a=[];for(const s of r){const o=c(s);if(!o)continue;const i=o.json;let d=null;const y=c(i);if(y)d=y;else if(Array.isArray(i)&&i.length>0){const p=c(i[0]);d=c(p?.jsonb_build_object)??p}if(d)try{a.push(He(d))}catch{continue}}return a},async getContractDetails(e){const t=await g(ve,{contractId:e}),n=c(t.contractDetails);if(!n)return null;const r=n.success===!0,a=u(n.errorMessages).map(i=>String(i));if(!r&&a.length){const i=a.join("; ");if(/general preference( item)? not found/i.test(i))return{fullAccess:!1,dependentsLimit:-1,extendedContractBehaviour:"NO_FORCE",specificClients:[]};throw new Error(i)}const s=c(n.payload);if(!s)return null;const o=u(s.specificClients).map(i=>c(i)).filter(i=>i!==null).map(i=>{const d=c(i.workspaceClient)??{},y={id:l(d.id),firstName:d.firstName??null,lastName:d.lastName??null,brandingName:d.brandingName??null,legalName:d.legalName??null,type:l(d.type,"PERSON"),email:d.email??null,address:d.address??null,number:d.number??null};return{id:l(i.id),status:l(i.status,"ACTIVE"),workspaceClient:y}});return{fullAccess:b(s.fullAccess),dependentsLimit:typeof s.dependentsLimit=="number"?s.dependentsLimit:-1,extendedContractBehaviour:s.extendedContractBehaviour??"NO_FORCE",specificClients:o}},async updateContractClients(e){const t=await C(De,{contractId:e.contractId,contractClientItem:{fullAccess:e.fullAccess,specificClients:e.specificClients.map(n=>({id:n.id,status:n.status??"ACTIVE"}))}});U(c(t.updateContractClients),"Falha ao salvar dependentes do contrato")},async acceptContractById(e){const t=await C(Te,{contractId:e.contractId,fullAccess:e.fullAccess,accept:e.accept});U(c(t.acceptContractById),"Falha ao aceitar/rejeitar contrato")},async disableContract(e){const t=await C(je,{contractId:e});U(c(t.disableContract),"Falha ao cancelar contrato")},async extendContract(e){const t=y=>String(y).padStart(2,"0"),n=`${e.endDate.getFullYear()}-${t(e.endDate.getMonth()+1)}-${t(e.endDate.getDate())}T00:00:00.000`,r={inputContractId:e.contractId,inputEndDate:n,inputFlags:{}},a=h(A,e.mode)==="java",s=a?await C(Pe,r,I):await C(Ne,r),o=u(a?s.prod_extendcontract:s.extendcontract),i=c(c(o[0])?.json),d=l(i?.response);if(d&&d!=="OK")throw new Error(d)},async getContractCycles(e){const t={contractId:e.contractId,workspaceId:e.workspaceId,selectedmonth:e.month??null,selectedyear:e.year??null},n=h(A,e.mode)==="java",r=await g(n?Le:Be,t,n?I:{}),a=u(n?r.prod_getcyclesjson:r.getcyclesjson),s=u(c(a[0])?.json),o=[];for(const i of s){const d=ee(c(i)?.contractcycle);d&&o.push(d)}return o},async getContractCycleForMonth(e){const t=await ze.getContractCycles(e);for(const n of t){const r=_(n.startDate);if(r&&r.getMonth()+1===e.month&&r.getFullYear()===e.year)return n}return null},async getWorkspaceCycles(e){if(!e.workspaceId)return[];const t=h(A)==="java",n=await g(t?Se:Me,{selectedfilters:e.searchQuery?.trim()??"",selectedhascustomcredit:e.onlyCustomCredit?!0:null,selectedhasexceedingconsume:e.onlyExceedingConsume?!0:null,selectediscompany:e.isCompany??!0,selectedisperson:e.isPerson??!0,selectedispersonwithoutcompany:e.isPersonWithoutCompany??!0,selectedmonth:e.month,selectedyear:e.year,selectedworkspaceid:e.workspaceId},t?I:void 0),r=u(t?n.prod_getcyclesjson:n.getcyclesjson);return u(c(r[0])?.json).map(s=>c(s)).filter(s=>s!==null).map(W)},async getContractConsumptionCycles(e){if(!e.workspaceId)return[];const t=await g(Re,{selectedworkspaceid:e.workspaceId,sessionworkspaceid:e.sessionWorkspaceId??null,selectedmonth:e.month,selectedyear:e.year,selectedfilters:e.searchQuery?.trim()??"",selectedispersonwithoutcompany:e.isPersonWithoutCompany??!0,selectedisperson:e.isPerson??!0,selectediscompany:e.isCompany??!0,selectedhasexceedingconsume:e.onlyExceedingConsume?!0:null,selectedhascustomcredit:e.onlyCustomCredit?!0:null,selectedhasconsume:e.onlyWithConsumption?!0:null,selectedtemplateids:e.selectedTemplateIds??[],selectedcurrencyids:e.selectedCurrencyIds??[],surface:e.surface},I),n=u(t.prod_get_contract_consumption_cycles_json);return u(c(n[0])?.json).map(a=>c(a)).filter(a=>a!==null).map(W)},async getEntriesByCycle(e){if(!e.cycleId||!e.workspaceId)return[];const t={cycleId:e.cycleId,workspaceId:e.workspaceId},n=h(A,e.mode)==="java",r=n?await C(Oe,t,I):await g(Ue,t),a=u(n?r.prod_getcyclelinksjson:r.getcyclelinksjson);return u(c(a[0])?.json).map(o=>c(o)).filter(o=>o!==null).map(ge)},async updateContractCreditFlags(e){const t=h(A,e.mode)==="java",n=t?await C(xe,{workspaceId:e.workspaceId,userId:e.userId,credits:e.credits},I):await C(Fe,{args:{selectedworkspaceid:e.workspaceId,selecteduserid:e.userId,selectedcontractcredits:e.credits}}),r=u(t?n.prod_updatecontractcreditflags:n.updatecontractcreditflags),a=c(c(r[0])?.json),s=l(a?.response);if(s!=="OK")throw new Error(s||"Falha ao atualizar flags do crédito")},async getAreaBookingPricingByCurrencyUnit(e){const t=await g(Ge,{workspaceId:e.workspaceId,currencyUnitId:e.currencyUnitId}),n=c(t.areaBookingPricingByCurrencyUnit);if(!n)return[];const r=u(n.errorMessages).map(a=>String(a));if(n.success!==!0&&r.length)throw new Error(r.join("; "));return u(n.payload).map(a=>c(a)).filter(a=>a!==null).map(a=>{const s=c(a.currency)??{};return{id:l(a.id),name:l(a.name),priceMinute:w(a.priceMinute),priceHour:w(a.priceHour),priceDay:w(a.priceDay),priceWeek:w(a.priceWeek),priceMonth:w(a.priceMonth),priceYear:w(a.priceYear),workspaceId:l(a.workspaceId),currency:{id:l(s.id),name:l(s.name),symbol:l(s.symbol),symbolBeforeValue:b(s.symbolBeforeValue),type:l(s.type,"TIME"),workspaceId:l(s.workspaceId)}}})},async insertCreditOnCycleByContract(e){const t=await C(Ve,{contractId:e.contractId,cycleDate:e.cycleDate,currencyUnitId:e.currencyUnitId,value:e.value,userId:e.userId});if(u(t.insertCreditOnCycleByContract).length===0)throw new Error("Resposta inválida ao adicionar créditos")}};export{de as C,st as a,et as b,ze as c,pe as d,tt as e,rt as f,lt as g,Xe as h,at as i,ot as j,it as k,c as l,u as m,l as n,ee as o,ge as p,m as q,B as r,R as s,b as t,nt as u,Ye as v,ct as x};
