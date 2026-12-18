import{ak as h,U as f,a3 as c,T as d,aP as g}from"./index-OcGPyO9h.js";import{d as S}from"./integrator-BivytCfQ.js";const p={endpoint:f.hailaJavaGraphqlEndpoint,timeoutMs:3e4},y=`
  query GetIntegratorPessoas(
    $workspaceId: String!
    $sessionWorkspaceId: String
    $search: String
    $roles: [String]
    $types: [String]
    $statuses: [String]
    $hierarchy: String
    $parentClientId: String
    $sort: String
    $sortDir: String
    $limit: Int
    $offset: Int
  ) {
    prod_get_integrator_pessoas_json(
      p_workspace_id: $workspaceId
      p_session_workspace_id: $sessionWorkspaceId
      p_search: $search
      p_roles: $roles
      p_types: $types
      p_statuses: $statuses
      p_hierarchy: $hierarchy
      p_parent_client_id: $parentClientId
      p_sort: $sort
      p_sort_dir: $sortDir
      p_limit: $limit
      p_offset: $offset
    ) {
      json
    }
  }
`,I=`
  query ExportIntegratorPessoas(
    $workspaceId: String!
    $sessionWorkspaceId: String
    $search: String
    $roles: [String]
    $types: [String]
    $statuses: [String]
    $hierarchy: String
    $parentClientId: String
    $sort: String
    $sortDir: String
  ) {
    prod_get_integrator_pessoas_export_json(
      p_workspace_id: $workspaceId
      p_session_workspace_id: $sessionWorkspaceId
      p_search: $search
      p_roles: $roles
      p_types: $types
      p_statuses: $statuses
      p_hierarchy: $hierarchy
      p_parent_client_id: $parentClientId
      p_sort: $sort
      p_sort_dir: $sortDir
    ) {
      json
    }
  }
`,$=`
  query GetIntegratorPessoasPendingCount(
    $workspaceId: String!
    $sessionWorkspaceId: String
  ) {
    prod_get_integrator_pessoas_pending_count(
      p_workspace_id: $workspaceId
      p_session_workspace_id: $sessionWorkspaceId
    ) {
      json
    }
  }
`,w=`
  query ListIntegratorPendingApprovals(
    $workspaceId: String!
    $sessionWorkspaceId: String
    $search: String
    $order: String
    $limit: Int
    $offset: Int
  ) {
    prod_get_integrator_pending_approvals_json(
      p_workspace_id: $workspaceId
      p_session_workspace_id: $sessionWorkspaceId
      p_search: $search
      p_order: $order
      p_limit: $limit
      p_offset: $offset
    ) {
      json
    }
  }
`,A=`
  mutation IntegratorSetPendingApprovalStatus(
    $input: ProdIntegratorSetPendingApprovalStatusJsonPInput!
  ) {
    prod_integrator_set_pending_approval_status_json(p_input: $input) {
      json
    }
  }
`;function n(t){return!t||typeof t!="object"||Array.isArray(t)?null:t}function u(t){if(Array.isArray(t)){if(t.length===0)return null;const e=n(t[0]);return e?e.json??null:null}const r=n(t);return r?r.json??r:null}const k=new Set(["morador","visitante","familiar","diarista","prestador","porteiro"]);function P(t){if(typeof t!="string")return null;const r=t.trim().toLowerCase();return k.has(r)?r:null}const E=new Set(["PERSON","LEGAL_PERSON"]);function L(t){if(typeof t!="string")return"PERSON";const r=t.trim().toUpperCase();return E.has(r)?r:"PERSON"}function i(t){return typeof t=="string"&&t.trim()?t.trim():null}function C(t){if(t==null)return null;const r=String(t).trim().toLowerCase();return r==="ok"||r==="fail"||r==="pending"?r:null}function j(t){const r=n(t);if(!r)return null;const e=String(r.passageId??"").trim();return e?{passageId:e,label:String(r.label??e).trim()||e,photoStatus:C(r.photoStatus)}:null}function v(t){const r=n(t);if(!r)return null;const e=String(r.id??r.groupId??"").trim(),s=String(r.name??r.groupName??e).trim()||e;return s?{id:e||s,name:s,complement:i(r.complement)}:null}function N(t){const r=n(t);if(!r)return null;const e=i(r.name??r.creatorName);return e?{id:i(r.id??r.workspaceId)??e,name:e,unitLabel:i(r.unitLabel)}:null}function m(t){const r=n(t);if(!r)return null;const e=String(r.clientId??"").trim();if(!e)return null;const s=Array.isArray(r.accesses)?r.accesses:[],a=Array.isArray(r.groups)?r.groups:[],l=Array.isArray(r.creators)?r.creators:[];return{clientId:e,type:L(r.type),name:String(r.name??"").trim()||"Cliente",email:typeof r.email=="string"&&r.email.trim()?r.email.trim():null,phone:typeof r.phone=="string"&&r.phone.trim()?r.phone.trim():null,avatarUrl:typeof r.avatarUrl=="string"&&r.avatarUrl.trim()?r.avatarUrl.trim():null,status:String(r.status??"ACEITO").trim()||"ACEITO",approvalPending:r.approvalPending===!0,role:P(r.role),permissionName:i(r.permissionName),unitLabel:typeof r.unitLabel=="string"&&r.unitLabel.trim()?r.unitLabel.trim():null,unitGroupId:typeof r.unitGroupId=="string"&&r.unitGroupId.trim()?r.unitGroupId.trim():null,parentClientId:i(r.parentClientId),parentClientLabel:i(r.parentClientLabel),contractLabel:i(r.contractLabel),groups:a.map(v).filter(o=>!!o),createdAt:i(r.createdAt),accesses:s.map(j).filter(o=>!!o),creators:l.map(N).filter(o=>!!o)}}function b(t){const r=n(t);if(!r)return{total:0,items:[]};const e=Number(r.total),s=Array.isArray(r.items)?r.items:[];return{total:Number.isFinite(e)?Math.max(0,Math.trunc(e)):0,items:s.map(m).filter(a=>!!a)}}function _(t){switch(t){case"unidade":return"unit";case"contrato":return"contract";case"usuario":return"name";default:return"name"}}const O={async listPessoas(t,r){if(!t)return{total:0,items:[]};const e=r?.search?.trim()||null,s=r?.roles&&r.roles.length>0?[...r.roles]:null,a=r?.types&&r.types.length>0?[...r.types]:null,l=r?.statuses&&r.statuses.length>0?[...r.statuses]:null;try{const o=await d(y,{workspaceId:t,...g(r?.sessionWorkspaceId),search:e,roles:s,types:a,statuses:l,hierarchy:r?.hierarchy??null,parentClientId:r?.parentClientId??null,sort:_(r?.sort),sortDir:r?.sortAscending===!1?"desc":"asc",limit:r?.limit??50,offset:r?.offset??0},p);return b(u(o.prod_get_integrator_pessoas_json))}catch(o){throw new Error(c(o,"Falha ao carregar pessoas"))}},async exportPessoas(t,r={}){if(!t)return[];try{const e=await d(I,{workspaceId:t,...g(r.sessionWorkspaceId),search:r.search?.trim()||null,roles:r.roles?.length?r.roles:null,types:r.types?.length?r.types:null,statuses:r.statuses?.length?r.statuses:null,hierarchy:r.hierarchy??null,parentClientId:r.parentClientId??null,sort:_(r.sort),sortDir:r.sortAscending===!1?"desc":"asc"},p),s=n(u(e.prod_get_integrator_pessoas_export_json));return(Array.isArray(s?.items)?s.items:[]).map(m).filter(l=>!!l)}catch(e){throw new Error(c(e,"Falha ao exportar pessoas"))}},async pendingCount(t,r){if(!t)return 0;try{const e=await d($,{workspaceId:t,...g(r)},p),s=n(u(e.prod_get_integrator_pessoas_pending_count)),a=Number(s?.count);return Number.isFinite(a)?Math.max(0,Math.trunc(a)):0}catch(e){throw new Error(c(e,"Falha ao carregar pendências"))}},async listPendingApprovals(t,r){if(!t)return{total:0,items:[]};try{const e=await d(w,{workspaceId:t,...g(r?.sessionWorkspaceId),search:r?.search?.trim()||null,order:r?.order==="alpha"?"alpha":"recent",limit:r?.limit??50,offset:r?.offset??0},p),s=n(u(e.prod_get_integrator_pending_approvals_json));return s?S(s):{total:0,items:[]}}catch(e){throw new Error(c(e,"Falha ao carregar aprovações pendentes"))}},async setPendingApprovalStatus(t){if(!t.workspaceId||!t.workspaceLinkId)throw new Error("workspaceId e workspaceLinkId são obrigatórios");try{const r=await h(A,{input:{workspaceId:t.workspaceId,sessionWorkspaceId:t.sessionWorkspaceId??null,workspaceLinkId:t.workspaceLinkId,status:t.status}},p),e=n(u(r.prod_integrator_set_pending_approval_status_json));if(!e||e.success!==!0){const s=Array.isArray(e?.errorMessages)?e.errorMessages.map(a=>String(a)):[];throw new Error(s[0]??"Falha ao atualizar o cadastro pendente")}}catch(r){throw new Error(c(r,"Falha ao atualizar o cadastro pendente"))}}};export{O as i};
