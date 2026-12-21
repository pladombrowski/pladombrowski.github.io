import{ao as g,R as U,dy as ne,dx as O,ak as C,T as _,al as h,dz as A,U as re,df as se}from"./index-1L_JsNt1.js";import{d as ae,p as ce}from"./contract-D3fLnILt.js";const f=1e-6;function T(e){return e.some(t=>!!t.transactionType)}function oe(e){return(e.transactionType??"DEBIT").toUpperCase()==="CREDIT"?e.value:-e.value}function P(e){const t=new Map;for(const n of e){const r=n.currencyUnit.id;if(!r)continue;const a=oe(n),s=t.get(r);s?s.net+=a:t.set(r,{net:a,unit:n.currencyUnit})}return t}function G(e){if(e.length===0)return!1;const t=P(e);return t.size===0?!1:[...t.values()].every(n=>Math.abs(n.net)<f)}function J(e,t){const n=new Map;for(const r of e){if(!t(r))continue;const a=r.currencyUnit.id;if(!a)continue;const s=n.get(a);s?s.net+=r.value:n.set(a,{net:r.value,unit:r.currencyUnit})}return n}function ie(e){return J(e,t=>(t.transactionType??"DEBIT").toUpperCase()==="DEBIT")}function H(e){const t=new Map;for(const n of e){const r=n.currencyUnit.id;if(!r)continue;const a=n.reversedPayment?-n.value:n.value,s=t.get(r);s?s.net+=a:t.set(r,{net:a,unit:n.currencyUnit})}return t}function x(e){if(e.length===0)return!1;const t=H(e);return t.size===0?!1:[...t.values()].every(n=>Math.abs(n.net)<f)}function le(e){return J(e,t=>!t.reversedPayment)}function de(e,t){const n=[];for(const r of e){if(r.currencyUnit.id!==t)continue;const a=Math.abs(r.value);a<f||n.some(s=>Math.abs(s-a)<f)||n.push(a)}return n}function F(e){const n=T(e)?ie(e):le(e),r=new Map;for(const s of e){const c=s.currencyUnit.id;c&&r.set(c,s.currencyUnit)}const a=new Map;for(const[s,c]of r){const i=de(e,s);if(i.length!==0)if(i.length===1)a.set(s,{net:i[0],unit:c});else{const d=n.get(s);d&&Math.abs(d.net)>=f&&a.set(s,d)}}return a}function ue(e){const t=[];for(const n of P(e).values())Math.abs(n.net)<f||t.push({signedNet:n.net,unit:n.unit});return t}function tt(e){const t=new Map;for(const n of e)for(const r of n.values){const a=r.currencyUnit.id;a&&t.set(a,r.currencyUnit)}return[...t.values()].sort((n,r)=>n.type!==r.type?n.type==="TIME"?-1:1:n.name.localeCompare(r.name))}var me=(e=>(e.ByStartDate="startDate",e.ByHolder="holder",e))(me||{});const nt={startDate:"Data da reserva",holder:"Titular (A–Z)"};function z(e){const t=Math.abs(Math.round(e)),n=Math.floor(t/60),r=t%60;return n>0&&r>0?`${n}h ${r}m`:n>0?`${n}h`:r>0?`${r}m`:"0m"}function K(e,t){if(t.type==="TIME"){const a=Math.round(e);if(a===0)return"0m";const s=z(a);return a<0?`-${s}`:s}const n=O(Math.abs(e),{useGrouping:!1});if(e<-f)return t.symbolBeforeValue?`-${t.symbol} ${n}`:`-${n} ${t.symbol}`;if(e>f)return t.symbolBeforeValue?`${t.symbol} ${n}`:`${n} ${t.symbol}`;const r=O(0,{useGrouping:!1});return t.symbolBeforeValue?`${t.symbol} ${r}`:`${r} ${t.symbol}`}function pe(e,t){if(t.type==="TIME")return z(e);const n=O(Math.abs(e),{useGrouping:!1});return t.symbolBeforeValue?`${t.symbol} ${n}`:`${n} ${t.symbol}`}function Q(e){return[...F(e.values).values()].map(t=>pe(t.net,t.unit))}function Z(e,t){if(G(e.values)){const r=Q(e);return r.length===0?t?"Reserva estornada":"Estornada":t?`Reserva estornada — débitos: ${r.join(" · ")}`:`Estornada · ${r.join(" · ")}`}const n=ue(e.values).map(r=>K(r.signedNet,r.unit));return n.length===0?"Estornada":n.join(" · ")}function X(e,t){if(e.values.length===0)return"—";if(x(e.values)){const r=Q(e);return r.length===0?t?"Reserva estornada":"Estornada":t?`Reserva estornada — débitos: ${r.join(" · ")}`:`Estornada · ${r.join(" · ")}`}const n=[];for(const r of H(e.values).values())Math.abs(r.net)<f||n.push(K(-r.net,r.unit));return n.length===0?t?"Reserva estornada":"Estornada":n.join(" · ")}function rt(e){return e.values.length===0?"—":T(e.values)?Z(e,!1):X(e,!1)}function st(e){return e.values.length===0?"—":T(e.values)?Z(e,!0):X(e,!0)}const ye={day:"numeric",month:"short"},V={hour:"2-digit",minute:"2-digit"};function S(e){return U(e,ye).replace(/\./g,"")}function at(e,t){const n=g(e),r=g(t);if(!n||!r)return"—";const a=n.getFullYear()===r.getFullYear()&&n.getMonth()===r.getMonth()&&n.getDate()===r.getDate(),s=U(n,V),c=U(r,V);return a?`${S(n)} ${s} → ${c}`:`${S(n)} ${s} → ${S(r)} ${c}`}function ct(e){return e.areas.map(t=>t.displayName).join(", ")}function ot(e){const t=g(e);return t?ne(t):""}function it(e){return e.type==="TIME"?`${e.name} (minutos)`:`${e.name} (${e.symbol})`}var fe=(e=>(e.All="all",e.ConfirmedOnly="confirmedOnly",e))(fe||{});function lt(e,t,n){if(T(e.values)){if(G(e.values)){const c=F(e.values).get(t);return!c||Math.abs(c.net)<f?null:n.type==="TIME"?Math.round(c.net):c.net}const s=P(e.values).get(t)?.net;return s==null||Math.abs(s)<f?null:n.type==="TIME"?Math.round(s):s}if(x(e.values)){const s=F(e.values).get(t);return!s||Math.abs(s.net)<f?null:n.type==="TIME"?Math.round(s.net):s.net}let r=0;for(const s of e.values)s.currencyUnit.id===t&&(r+=s.reversedPayment?-s.value:s.value);if(Math.abs(r)<f)return null;const a=-r;return n.type==="TIME"?Math.round(a):a}function Ce(e){return e.replace(/[^\w-]/g,"_")}function dt(e){const t=Ce(e.contractId),r=`reservas_ciclo_${e.periodSegment!=="unknown"?e.periodSegment:e.fallbackMonth&&e.fallbackYear?`${e.fallbackYear}_${String(e.fallbackMonth).padStart(2,"0")}`:"unknown"}_${t}`;return e.mode==="confirmedOnly"?`${r}_confirmadas`:r}function D(e,t){return!e&&!t?0:e?t?e.getTime()-t.getTime():-1:1}function ut(e,t){const n=[...e];return t==="startDate"?(n.sort((r,a)=>{const s=D(g(r.startDate),g(a.startDate));if(s!==0)return s;const c=r.holder.toLowerCase().localeCompare(a.holder.toLowerCase());if(c!==0)return c;const i=(r.holderEmail??"").toLowerCase().localeCompare((a.holderEmail??"").toLowerCase());return i!==0?i:D(g(r.endDate),g(a.endDate))}),n):(n.sort((r,a)=>{const s=r.holder.toLowerCase().localeCompare(a.holder.toLowerCase());if(s!==0)return s;const c=(r.holderEmail??"").toLowerCase().localeCompare((a.holderEmail??"").toLowerCase());if(c!==0)return c;const i=D(g(r.startDate),g(a.startDate));return i!==0?i:D(g(r.endDate),g(a.endDate))}),n)}function o(e){return!e||typeof e!="object"||Array.isArray(e)?null:e}function u(e){return Array.isArray(e)?e:[]}function I(e,t=0){if(typeof e=="number"&&Number.isFinite(e))return e;const n=Number(e);return Number.isFinite(n)?n:t}function l(e,t=""){return typeof e=="string"?e:t}function m(e){return typeof e=="string"?e:null}function b(e,t=!1){return typeof e=="boolean"?e:t}function B(e){return u(e).map(t=>o(t)).filter(t=>t!==null)}function N(e,t){return u(e).some(n=>o(n)?.name===t)}function ee(e,t){return typeof e=="number"&&Number.isFinite(e)?Math.trunc(e):t}function M(e){const t=o(e)??{};return{id:l(t.id),type:l(t.type),firstName:m(t.firstName),lastName:m(t.lastName),legalName:m(t.legalName),brandingName:m(t.brandingName),email:m(t.email),phone:m(t.phone),address:m(t.address),number:m(t.number),avatarUrl:m(t.avatarUrl)}}function _e(e){const t=o(e)??{},n=o(t.currencyUnit)??{};return{id:l(t.id),value:I(t.value),priority:ee(t.priority,1),currencyUnit:{id:l(n.id),name:l(n.name),type:l(n.type,"TIME"),symbol:l(n.symbol),symbolBeforeValue:b(n.symbolBeforeValue)},overLimitAllowed:t.overLimitAllowed===!0||N(t.flags,"overLimitAllowed"),limitChangeAllowed:t.limitChangeAllowed===!0||N(t.flags,"limitChangeAllowed"),customCreditAllowed:t.customCreditAllowed===!0||N(t.flags,"customCreditAllowed")}}function R(e){const t=o(e)??{},n=o(t.template)??{},r=o(t.generalPreferences),a=B(t.contractCredits).map(_e).sort((s,c)=>s.priority-c.priority);return{id:l(t.id),status:l(t.status),template:{id:l(n.id),name:l(n.name),value:I(n.value),autoRenew:b(n.autoRenew),autoRenewPeriod:m(n.autoRenewPeriod)},workspaceClient:M(t.workspaceClient),contractedWorkspace:M(t.workspace??t.contractedWorkspace),contractCredits:a,autoRenewPeriod:m(t.autoRenewPeriod),extendedContractBehaviour:m(t.extendedContractBehaviour)??m(r?.extendedContractBehaviour),startDate:m(t.startDate),endDate:m(t.endDate)}}function j(e){const t=o(e)??{};return{id:l(t.id),name:l(t.name),type:l(t.type,"TIME"),value:I(t.value),symbol:l(t.symbol),symbolBeforeValue:b(t.symbolBeforeValue),creditId:m(t.creditId),priority:ee(t.priority,0),overLimitAllowed:t.overLimitAllowed===!0||N(t.flags,"overLimitAllowed")}}function te(e){const t=o(e);return t?{id:l(t.id),startDate:m(t.startDate),endDate:m(t.endDate),totalCredits:u(t.totalCredits).map(j),consumedCredits:u(t.consumedCredits).map(j),defaultCredits:u(t.defaultCredits).map(j),customCredits:u(t.customCredits).map(j)}:null}function ge(e){const t=o(e)??{},n=o(t.currency_unit)??{};return{id:l(t.id),value:I(t.value),transactionType:m(t.type),currencyUnit:{id:l(n.id),name:l(n.name),type:l(n.type,"TIME"),symbol:l(n.symbol),symbolBeforeValue:b(n.symbolBeforeValue)},reversedPayment:b(t.reversedPayment)}}function we(e){const t=o(e)??{},n=B(t.areaHierarchy).map(s=>({id:l(s.id),name:l(s.name)})),r=l(t.name),a=n.map(s=>s.name).filter(Boolean);return{id:l(t.id),name:r,areaHierarchy:n,displayName:[...a,r].filter(Boolean).join(" > ")}}function Ie(e){const t=o(e)??{},n=B(t.values).map(ge),r=T(n)?G(n):x(n);return{id:l(t.id),holder:l(t.holder),holderEmail:m(t.holderEmail),startDate:m(t.startDate),endDate:m(t.endDate),areas:B(t.areas).map(we),values:n,reversedPayment:r}}const $e=`
  query getdashboardcontracts($selecteduserid: uuid!, $selectedworkspaceid: uuid!) {
    __typename
    getdashboardcontracts(
      args: { selecteduserid: $selecteduserid, selectedworkspaceid: $selectedworkspaceid }
    ) {
      __typename
      json
    }
  }
`,he=`
  query GetContracts($workspaceId: uuid!, $userId: uuid!) {
    __typename
    getassignedcontractsbyuserid(
      args: { selecteduserid: $userId, selectedworkspaceid: $workspaceId }
    ) {
      __typename
      json
    }
  }
`,ke=`
  query GetContractById($id: uuid!) {
    __typename
    getcontractjson(args: { selectedcontractid: $id }) {
      __typename
      json
    }
  }
`,Ae=`
  mutation GetContractById($id: String!) {
    __typename
    prod_getcontractjson(selectedcontractid: $id) {
      __typename
      json
    }
  }
`,w={endpoint:re.hailaJavaGraphqlEndpoint},be=`
  query FnContracts($workspaceId: String!, $filters: Any) {
    __typename
    fn_get_contracts_json(workspaceId: $workspaceId, filters: $filters) {
      __typename
      json
    }
  }
`,Ee=`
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
`,ve=`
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
`,Te=`
  query GetContracts($workspaceId: uuid!, $filters: jsonb) {
    __typename
    get_contracts_json(args: { p_workspace_id: $workspaceId, p_filters: $filters }) {
      __typename
      json
    }
  }
`,De=`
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
`,je=`
  mutation UpdateContractClients($contractId: UUID!, $contractClientItem: ContractClientItemInput!) {
    __typename
    updateContractClients(contractId: $contractId, contractClientItem: $contractClientItem) {
      __typename
      success
      errorMessages
    }
  }
`,Ne=`
  mutation acceptContract($contractId: UUID!, $fullAccess: Boolean!, $accept: Boolean!) {
    __typename
    acceptContractById(contractId: $contractId, fullAccess: $fullAccess, status: $accept) {
      __typename
      success
      errorMessages
    }
  }
`,Be=`
  mutation DisableContract($contractId: UUID!) {
    __typename
    disableContract(workspaceLinkContractId: $contractId) {
      __typename
      success
      errorMessages
    }
  }
`,Me=`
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
`,Se=`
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
`,Re=`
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
`,Le=`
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
`,Ue=`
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
`,Oe=`
  query GetContractList($input: Any) {
    contracts_contractList(input: $input)
  }
`,Fe=`
  query GetEntriesByCycle($cycleId: uuid!, $workspaceId: uuid!) {
    __typename
    getcyclelinksjson(args: { selectedcycle: $cycleId, selectedworkspace: $workspaceId }) {
      __typename
      json
    }
  }
`,Pe=`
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
`,Ge=`
  mutation GetEntriesByCycle($cycleId: String!, $workspaceId: String!) {
    __typename
    prod_getcyclelinksjson(selectedcycle: $cycleId, selectedworkspace: $workspaceId) {
      __typename
      json
    }
  }
`,xe=`
  mutation UpdateCreditsFlags($args: updatecontractcreditflags_args!) {
    __typename
    updatecontractcreditflags(args: $args) {
      __typename
      json
    }
  }
`,Ve=`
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
`,We=`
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
`,Ye=`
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
`,qe=`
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
`;function Je(e){return e?e.type==="PERSON"&&(e.firstName||e.lastName)?[e.firstName,e.lastName].filter(Boolean).join(" ").trim():e.brandingName||e.legalName||e.id||"—":"—"}function He(e){const t=o(e.workspace)??{},n=o(e.workspace_link)??{},r=o(e.workspace_link_contract_template),a=o(n.workspace_client)??{},c=u(r?.workspace_link_contract_template_credits).map(d=>o(d)).filter(d=>d!==null).map((d,y)=>({id:d.id,value:d.value,priority:typeof d.priority=="number"?d.priority:y+1,currencyUnit:o(d.currency_unit)??{},overLimitAllowed:d.overLimitAllowed===!0})),i=r?{id:r.id,name:r.name,value:r.value,autoRenew:r.autoRenew}:{id:"",name:"",value:0,autoRenew:!1};return{id:e.id,status:e.status,workspace:t,contractedWorkspace:t,workspaceClient:a,template:i,contractCredits:c,autoRenewPeriod:e.autoRenewPeriod}}function ze(e,t={}){if(!Array.isArray(e)||e.length===0)return[];const n=e[0]?.json,r=t.nested?Array.isArray(n)?n:[]:n;if(!Array.isArray(r))return[];const a=[];for(const s of r){if(!s||typeof s!="object")continue;const c=s.jsonb_build_object,i=c&&typeof c=="object"?c:s;a.push(i)}return a}function W(e,t){return[e?.trim()??"",t?.trim()??""].filter(Boolean).join(" ")}function Ke(e){const t=(a,s)=>{const c=a.find(i=>i.id===s);return c?c.value:0},n=a=>e.totalCredits.find(s=>s.id===a)??e.consumedCredits.find(s=>s.id===a)??e.defaultCredits.find(s=>s.id===a)??e.customCredits.find(s=>s.id===a)??null,r=[];for(const a of[e.totalCredits,e.defaultCredits,e.customCredits,e.consumedCredits])for(const s of a)!s.id||r.includes(s.id)||r.push(s.id);return r.map(a=>{const s=n(a),c=s?.name.trim()?s.name:s?.symbol??"Crédito",i=t(e.defaultCredits,a),d=t(e.consumedCredits,a);return{id:a,name:c,type:s?.type??"TIME",symbol:s?.symbol??"",symbolBeforeValue:s?.symbolBeforeValue??!1,renovacao:i,adquiridos:t(e.customCredits,a),total:t(e.totalCredits,a),consumed:d,excedente:Math.max(d-i,0),priority:s?.priority??0,overLimitAllowed:s?.overLimitAllowed===!0}}).sort((a,s)=>a.priority-s.priority)}function Y(e){const t=o(e)??{},n=o(t.contractcycle)??{},r=o(n.contract),a=o(r?.template),s=o(r?.workspaceClient),c=te(n)??{id:"",startDate:null,endDate:null,totalCredits:[],consumedCredits:[],defaultCredits:[],customCredits:[]},i=l(t.firstName),d=l(t.lastName),y=l(t.brandingName),p=s?M(s):null,E=a?l(a.id):null,k=l(a?.name);let $=y.trim();if(!$){const v=W(p?.firstName,p?.lastName);v&&($=v)}if(!$){const v=W(i,d);v&&($=v)}return!$&&p&&($=(p.brandingName??"").trim()||(p.legalName??"").trim()||Je(p)),$||($="—"),{firstName:i,lastName:d,brandingName:y,startDate:t.startDate??null,cycle:c,contractId:r?l(r.id):null,templateId:E,templateName:k,workspaceClient:p,displayName:$,templateFilterKey:E?.trim()?E:k.trim()?`name:${k}`:"name:",currencyLines:Ke(c)}}function q(e){const t=o(e.workspace_link_contract_template)??o(e.template)??{};return{id:l(e.id),status:l(e.status),priority:typeof e.priority=="number"?e.priority:0,startDate:e.startDate??null,endDate:e.endDate??null,payDay:typeof e.payDay=="number"?e.payDay:null,workspaceClient:M(e.workspace_client),template:{id:l(t.id),name:l(t.name),value:I(t.value),autoRenew:b(t.autoRenew),autoRenewPeriod:t.autoRenewPeriod??null},creditExtension:ce(e.contractDetails)}}function L(e,t){if(!e||e.success!==!0){const n=u(e?.errorMessages).map(r=>String(r));throw new Error(n.length?n.join("; "):t)}}const Qe={async getDashboardContracts(e){const t={selecteduserid:e.userId,selectedworkspaceid:e.selectedWorkspaceId},n=h(A)==="java",r=n?await C(Ee,t,{...w,timeoutMs:45e3}):await _($e,t,{timeoutMs:45e3}),a=n?r.prod_getdashboardcontracts:r.getdashboardcontracts,s=new Map;for(const c of ze(a,{nested:!0})){const i=R(c);i.status==="ACTIVE"&&i.contractedWorkspace.id===e.selectedWorkspaceId&&s.set(i.id,i)}return[...s.values()]},async getAssignedContracts(e){const t={userId:e.userId,workspaceId:e.workspaceId},n=h(A)==="java",r=n?await C(ve,t,{...w,timeoutMs:45e3}):await _(he,t,{timeoutMs:45e3}),a=u(n?r.prod_getassignedcontractsbyuserid:r.getassignedcontractsbyuserid),c=o(a[0])?.json,i=Array.isArray(c)?c:c?[c]:[],d=new Map;for(const y of i){const p=o(y);if(!p)continue;const E=o(p.jsonb_build_object)??p;try{const k=R(He(E));if(k.status!=="ACTIVE"&&k.status!=="PENDING")continue;d.set(k.id,k)}catch{continue}}return[...d.values()]},async getContractById(e,t){if(!e)return null;const n=h(A,t)==="java",r=n?await C(Ae,{id:e},w):await _(ke,{id:e}),a=u(n?r.prod_getcontractjson:r.getcontractjson),s=o(a[0]),c=u(s?.json),i=o(c[0]),d=o(i?.jsonb_build_object);return d?R(d):null},async getContracts(e){if(!e.workspaceId)return[];const t=h(se)==="java",n=t?await _(be,{workspaceId:e.workspaceId,filters:e.filters},w):await _(Te,{workspaceId:e.workspaceId,filters:e.filters}),r=u(t?n.fn_get_contracts_json:n.get_contracts_json),a=[];for(const s of r){const c=o(s);if(!c)continue;const i=c.json;let d=null;const y=o(i);if(y)d=y;else if(Array.isArray(i)&&i.length>0){const p=o(i[0]);d=o(p?.jsonb_build_object)??p}if(d)try{a.push(q(d))}catch{continue}}return a},async getContractDetails(e){const t=await _(De,{contractId:e}),n=o(t.contractDetails);if(!n)return null;const r=n.success===!0,a=u(n.errorMessages).map(i=>String(i));if(!r&&a.length){const i=a.join("; ");if(/general preference( item)? not found/i.test(i))return{fullAccess:!1,dependentsLimit:-1,extendedContractBehaviour:"NO_FORCE",specificClients:[]};throw new Error(i)}const s=o(n.payload);if(!s)return null;const c=u(s.specificClients).map(i=>o(i)).filter(i=>i!==null).map(i=>{const d=o(i.workspaceClient)??{},y={id:l(d.id),firstName:d.firstName??null,lastName:d.lastName??null,brandingName:d.brandingName??null,legalName:d.legalName??null,type:l(d.type,"PERSON"),email:d.email??null,address:d.address??null,number:d.number??null};return{id:l(i.id),status:l(i.status,"ACTIVE"),workspaceClient:y}});return{fullAccess:b(s.fullAccess),dependentsLimit:typeof s.dependentsLimit=="number"?s.dependentsLimit:-1,extendedContractBehaviour:s.extendedContractBehaviour??"NO_FORCE",specificClients:c}},async updateContractClients(e){const t=await C(je,{contractId:e.contractId,contractClientItem:{fullAccess:e.fullAccess,specificClients:e.specificClients.map(n=>({id:n.id,status:n.status??"ACTIVE"}))}});L(o(t.updateContractClients),"Falha ao salvar dependentes do contrato")},async acceptContractById(e){const t=await C(Ne,{contractId:e.contractId,fullAccess:e.fullAccess,accept:e.accept});L(o(t.acceptContractById),"Falha ao aceitar/rejeitar contrato")},async disableContract(e){const t=await C(Be,{contractId:e});L(o(t.disableContract),"Falha ao cancelar contrato")},async extendContract(e){const t=y=>String(y).padStart(2,"0"),n=`${e.endDate.getFullYear()}-${t(e.endDate.getMonth()+1)}-${t(e.endDate.getDate())}T00:00:00.000`,r={inputContractId:e.contractId,inputEndDate:n,inputFlags:{}},a=h(A,e.mode)==="java",s=a?await C(Ve,r,w):await C(Me,r),c=u(a?s.prod_extendcontract:s.extendcontract),i=o(o(c[0])?.json),d=l(i?.response);if(d&&d!=="OK")throw new Error(d)},async getContractCycles(e){const t={contractId:e.contractId,workspaceId:e.workspaceId,selectedmonth:e.month??null,selectedyear:e.year??null},n=h(A,e.mode)==="java",r=await _(n?Pe:Se,t,n?w:{}),a=u(n?r.prod_getcyclesjson:r.getcyclesjson),s=u(o(a[0])?.json),c=[];for(const i of s){const d=te(o(i)?.contractcycle);d&&c.push(d)}return c},async getContractCycleForMonth(e){const t=await Qe.getContractCycles(e);for(const n of t){const r=g(n.startDate);if(r&&r.getMonth()+1===e.month&&r.getFullYear()===e.year)return n}return null},async getWorkspaceCycles(e){if(!e.workspaceId)return[];const t=h(A)==="java",n=await _(t?Le:Re,{selectedfilters:e.searchQuery?.trim()??"",selectedhascustomcredit:e.onlyCustomCredit?!0:null,selectedhasexceedingconsume:e.onlyExceedingConsume?!0:null,selectediscompany:e.isCompany??!0,selectedisperson:e.isPerson??!0,selectedispersonwithoutcompany:e.isPersonWithoutCompany??!0,selectedmonth:e.month,selectedyear:e.year,selectedworkspaceid:e.workspaceId},t?w:void 0),r=u(t?n.prod_getcyclesjson:n.getcyclesjson);return u(o(r[0])?.json).map(s=>o(s)).filter(s=>s!==null).map(Y)},async getContractConsumptionCycles(e){if(!e.workspaceId)return[];const t=await _(Ue,{selectedworkspaceid:e.workspaceId,sessionworkspaceid:e.sessionWorkspaceId??null,selectedmonth:e.month,selectedyear:e.year,selectedfilters:e.searchQuery?.trim()??"",selectedispersonwithoutcompany:e.isPersonWithoutCompany??!0,selectedisperson:e.isPerson??!0,selectediscompany:e.isCompany??!0,selectedhasexceedingconsume:e.onlyExceedingConsume?!0:null,selectedhascustomcredit:e.onlyCustomCredit?!0:null,selectedhasconsume:e.onlyWithConsumption?!0:null,selectedtemplateids:e.selectedTemplateIds??[],selectedcurrencyids:e.selectedCurrencyIds??[],surface:e.surface},w),n=u(t.prod_get_contract_consumption_cycles_json);return u(o(n[0])?.json).map(a=>o(a)).filter(a=>a!==null).map(Y)},async getContractList(e){if(!e.workspaceId)return[];const t=await _(Oe,{input:{workspaceId:e.workspaceId,sessionWorkspaceId:e.sessionWorkspaceId??null,surface:e.surface,filters:ae(e.filters)}},w),n=o(t.contracts_contractList);if(!n||n.success!==!0){const s=u(n?.errorMessages).map(c=>String(c)).filter(c=>c.trim().length>0);throw new Error(s.length?s.join("; "):"Falha ao carregar contratos.")}const r=u(n.payload),a=[];for(const s of r){const c=o(s);if(c)try{a.push(q(c))}catch{continue}}return a},async getEntriesByCycle(e){if(!e.cycleId||!e.workspaceId)return[];const t={cycleId:e.cycleId,workspaceId:e.workspaceId},n=h(A,e.mode)==="java",r=n?await C(Ge,t,w):await _(Fe,t),a=u(n?r.prod_getcyclelinksjson:r.getcyclelinksjson);return u(o(a[0])?.json).map(c=>o(c)).filter(c=>c!==null).map(Ie)},async updateContractCreditFlags(e){const t=h(A,e.mode)==="java",n=t?await C(We,{workspaceId:e.workspaceId,userId:e.userId,credits:e.credits},w):await C(xe,{args:{selectedworkspaceid:e.workspaceId,selecteduserid:e.userId,selectedcontractcredits:e.credits}}),r=u(t?n.prod_updatecontractcreditflags:n.updatecontractcreditflags),a=o(o(r[0])?.json),s=l(a?.response);if(s!=="OK")throw new Error(s||"Falha ao atualizar flags do crédito")},async getAreaBookingPricingByCurrencyUnit(e){const t=await _(Ye,{workspaceId:e.workspaceId,currencyUnitId:e.currencyUnitId}),n=o(t.areaBookingPricingByCurrencyUnit);if(!n)return[];const r=u(n.errorMessages).map(a=>String(a));if(n.success!==!0&&r.length)throw new Error(r.join("; "));return u(n.payload).map(a=>o(a)).filter(a=>a!==null).map(a=>{const s=o(a.currency)??{};return{id:l(a.id),name:l(a.name),priceMinute:I(a.priceMinute),priceHour:I(a.priceHour),priceDay:I(a.priceDay),priceWeek:I(a.priceWeek),priceMonth:I(a.priceMonth),priceYear:I(a.priceYear),workspaceId:l(a.workspaceId),currency:{id:l(s.id),name:l(s.name),symbol:l(s.symbol),symbolBeforeValue:b(s.symbolBeforeValue),type:l(s.type,"TIME"),workspaceId:l(s.workspaceId)}}})},async insertCreditOnCycleByContract(e){const t=await C(qe,{contractId:e.contractId,cycleDate:e.cycleDate,currencyUnitId:e.currencyUnitId,value:e.value,userId:e.userId});if(u(t.insertCreditOnCycleByContract).length===0)throw new Error("Resposta inválida ao adicionar créditos")}};export{me as C,ct as a,nt as b,Qe as c,fe as d,rt as e,at as f,ut as g,tt as h,ot as i,lt as j,dt as k,o as l,u as m,l as n,te as o,Ie as p,m as q,B as r,R as s,b as t,st as u,Je as v,it as x};
