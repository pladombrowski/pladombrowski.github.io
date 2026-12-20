import{ak as S,U as w,a3 as u,T as g,aV as m}from"./index-DHby7CRv.js";import{s as _}from"./smart-auth-invite.service-BMHJXAmK.js";import{d as A}from"./integrator-vwjsmtb1.js";import{e as h}from"./integrator-pessoas.types-BdNUVjn_.js";const p={endpoint:w.hailaJavaGraphqlEndpoint,timeoutMs:3e4},k=`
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
`,$=`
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
`,P=`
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
`,L=`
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
`,C=`
  mutation IntegratorSetPendingApprovalStatus(
    $input: ProdIntegratorSetPendingApprovalStatusJsonPInput!
  ) {
    prod_integrator_set_pending_approval_status_json(p_input: $input) {
      json
    }
  }
`;function o(t){return!t||typeof t!="object"||Array.isArray(t)?null:t}function d(t){if(Array.isArray(t)){if(t.length===0)return null;const e=o(t[0]);return e?e.json??null:null}const r=o(t);return r?r.json??r:null}const E=new Set(["morador","visitante","familiar","diarista","prestador","porteiro"]);function v(t){if(typeof t!="string")return null;const r=t.trim().toLowerCase();return E.has(r)?r:null}const b=new Set(["PERSON","LEGAL_PERSON"]);function N(t){if(typeof t!="string")return"PERSON";const r=t.trim().toUpperCase();return b.has(r)?r:"PERSON"}function s(t){return typeof t=="string"&&t.trim()?t.trim():null}function j(t){if(t==null)return null;const r=String(t).trim().toLowerCase();return r==="ok"||r==="fail"||r==="pending"?r:null}function R(t){const r=o(t);if(!r)return null;const e=String(r.passageId??"").trim();return e?{passageId:e,label:String(r.label??e).trim()||e,photoStatus:j(r.photoStatus)}:null}function T(t){const r=o(t);if(!r)return null;const e=String(r.id??r.groupId??"").trim(),n=String(r.name??r.groupName??e).trim()||e;return n?{id:e||n,name:n,complement:s(r.complement)}:null}function O(t){const r=o(t);if(!r)return null;const e=s(r.name??r.creatorName);return e?{id:s(r.id??r.workspaceId)??e,name:e,unitLabel:s(r.unitLabel)}:null}function W(t){const r=o(t);return r?{kind:s(r.kind)?.toLowerCase()==="invite-link"?"invite-link":"workspace",name:s(r.name),email:s(r.email),clientId:s(r.clientId),unitLabel:s(r.unitLabel),inviteLinkId:s(r.inviteLinkId),inviteLinkName:s(r.inviteLinkName)}:h().registration}function D(t){const r=s(t)?.toUpperCase();return r?r==="ACEITO"||r==="ACCEPTED"?"ACEITO":r==="CANCELADO"||r==="CANCELLED"?"CANCELADO":null:null}function G(t){const r=o(t);if(!r)return null;const e=s(r.name),n=s(r.email),a=s(r.clientId),l=s(r.approvedAt),i=s(r.status),y=D(i),c=r.known;return!(typeof c=="boolean"||c==="true"||c==="false")&&!e&&!n&&!a&&!l&&!i?null:{known:typeof c=="boolean"?c:c==="true"?!0:c==="false"?!1:!!(e||n||a),name:e,email:n,clientId:a,approvedAt:l,status:y}}function x(t){if(!Array.isArray(t))return[];const r=[];for(const e of t){const n=o(e);if(!n)continue;const a=s(n.label);a&&r.push({kind:s(n.kind)?.toLowerCase()==="unit"?"unit":"group",label:a})}return r}function B(t){const r=o(t);if(!r)return null;const e=s(r.name),n=s(r.email),a=s(r.clientId);return!e&&!n&&!a?null:{name:e,email:n,clientId:a}}function M(t){const r=o(t);if(!r)return null;const e=s(r.name);if(!e)return null;const n=s(r.kind)?.toLowerCase(),a=n==="group"||n==="group-inherited"?n:"direct";return{id:s(r.id)??s(r.workspaceId)??e,kind:a,name:e,email:s(r.email),clientId:s(r.clientId),createdAt:s(r.createdAt),path:x(r.path),unitLabel:s(r.unitLabel),addedBy:B(r.addedBy)}}function U(t){const r=o(t);if(!r)return h();const e=Array.isArray(r.authorizers)?r.authorizers:[];return{createdAt:s(r.createdAt),registration:W(r.registration),approval:G(r.approval),authorizers:e.map(M).filter(n=>!!n)}}function I(t){const r=o(t);if(!r)return null;const e=String(r.clientId??"").trim();if(!e)return null;const n=Array.isArray(r.accesses)?r.accesses:[],a=Array.isArray(r.groups)?r.groups:[],l=Array.isArray(r.creators)?r.creators:[];return{clientId:e,type:N(r.type),name:String(r.name??"").trim()||"Cliente",email:typeof r.email=="string"&&r.email.trim()?r.email.trim():null,phone:typeof r.phone=="string"&&r.phone.trim()?r.phone.trim():null,avatarUrl:typeof r.avatarUrl=="string"&&r.avatarUrl.trim()?r.avatarUrl.trim():null,status:String(r.status??"ACEITO").trim()||"ACEITO",approvalPending:r.approvalPending===!0,role:v(r.role),permissionName:s(r.permissionName),unitLabel:typeof r.unitLabel=="string"&&r.unitLabel.trim()?r.unitLabel.trim():null,unitGroupId:typeof r.unitGroupId=="string"&&r.unitGroupId.trim()?r.unitGroupId.trim():null,parentClientId:s(r.parentClientId),parentClientLabel:s(r.parentClientLabel),contractLabel:s(r.contractLabel),groups:a.map(T).filter(i=>!!i),createdAt:s(r.createdAt),accesses:n.map(R).filter(i=>!!i),creators:l.map(O).filter(i=>!!i),history:U(r.history)}}function q(t){const r=o(t);if(!r)return{total:0,items:[]};const e=Number(r.total),n=Array.isArray(r.items)?r.items:[];return{total:Number.isFinite(e)?Math.max(0,Math.trunc(e)):0,items:n.map(I).filter(a=>!!a)}}function f(t){switch(t){case"unidade":return"unit";case"contrato":return"contract";case"usuario":return"name";default:return"name"}}const Q={async listPessoas(t,r){if(!t)return{total:0,items:[]};const e=r?.search?.trim()||null,n=r?.roles&&r.roles.length>0?[...r.roles]:null,a=r?.types&&r.types.length>0?[...r.types]:null,l=r?.statuses&&r.statuses.length>0?[...r.statuses]:null;try{const i=await g(k,{workspaceId:t,...m(r?.sessionWorkspaceId),search:e,roles:n,types:a,statuses:l,hierarchy:r?.hierarchy??null,parentClientId:r?.parentClientId??null,sort:f(r?.sort),sortDir:r?.sortAscending===!1?"desc":"asc",limit:r?.limit??50,offset:r?.offset??0},p);return q(d(i.prod_get_integrator_pessoas_json))}catch(i){throw new Error(u(i,"Falha ao carregar pessoas"))}},async exportPessoas(t,r={}){if(!t)return[];try{const e=await g($,{workspaceId:t,...m(r.sessionWorkspaceId),search:r.search?.trim()||null,roles:r.roles?.length?r.roles:null,types:r.types?.length?r.types:null,statuses:r.statuses?.length?r.statuses:null,hierarchy:r.hierarchy??null,parentClientId:r.parentClientId??null,sort:f(r.sort),sortDir:r.sortAscending===!1?"desc":"asc"},p),n=o(d(e.prod_get_integrator_pessoas_export_json));return(Array.isArray(n?.items)?n.items:[]).map(I).filter(l=>!!l)}catch(e){throw new Error(u(e,"Falha ao exportar pessoas"))}},async pendingCount(t,r){if(!t)return 0;try{const e=await g(P,{workspaceId:t,...m(r)},p),n=o(d(e.prod_get_integrator_pessoas_pending_count)),a=Number(n?.count);return Number.isFinite(a)?Math.max(0,Math.trunc(a)):0}catch(e){throw new Error(u(e,"Falha ao carregar pendências"))}},async listPendingApprovals(t,r){if(!t)return{total:0,items:[]};try{const e=await g(L,{workspaceId:t,...m(r?.sessionWorkspaceId),search:r?.search?.trim()||null,order:r?.order==="alpha"?"alpha":"recent",limit:r?.limit??50,offset:r?.offset??0},p),n=o(d(e.prod_get_integrator_pending_approvals_json));return n?A(n):{total:0,items:[]}}catch(e){throw new Error(u(e,"Falha ao carregar aprovações pendentes"))}},async setPendingApprovalStatus(t){if(!t.workspaceId||!t.workspaceLinkId)throw new Error("workspaceId e workspaceLinkId são obrigatórios");if(t.source==="smart-auth"){t.status==="ACCEPTED"?await _.approve(t.workspaceLinkId,t.sessionWorkspaceId):await _.reject(t.workspaceLinkId,t.sessionWorkspaceId);return}try{const r=await S(C,{input:{workspaceId:t.workspaceId,sessionWorkspaceId:t.sessionWorkspaceId??null,workspaceLinkId:t.workspaceLinkId,status:t.status}},p),e=o(d(r.prod_integrator_set_pending_approval_status_json));if(!e||e.success!==!0){const n=Array.isArray(e?.errorMessages)?e.errorMessages.map(a=>String(a)):[];throw new Error(n[0]??"Falha ao atualizar o cadastro pendente")}}catch(r){throw new Error(u(r,"Falha ao atualizar o cadastro pendente"))}}};export{Q as i};
