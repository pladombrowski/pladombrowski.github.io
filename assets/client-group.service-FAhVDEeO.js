import{ak as c,U as C,T as d,al as l,aS as m}from"./index-DoIYtcTT.js";import{s as N}from"./smart-auth.service-Cyzrt3T9.js";import{C as D}from"./client-group-OhgqCFvs.js";function I(e){return e&&typeof e=="object"&&!Array.isArray(e)?e:null}function G(e){return Array.isArray(e)?e:[]}function y(e){return typeof e=="string"?e:""}function $(e){const n=I(e);return n?{id:y(n.id),name:y(n.name),permissionFlag:n.permissionFlag===!0}:null}function w(e){const n=I(e);return n?{id:y(n.id),name:y(n.name),permissions:G(n.permissions).map($).filter(r=>r!==null)}:null}function A(e){const n=I(e);if(!n)return null;const r={id:y(n.id),name:y(n.name),passages:G(n.passages).map(w).filter(s=>s!==null),permissions:G(n.permissions).map($).filter(s=>s!==null)};return r.id!==""||r.name!==""||r.passages.length>0?r:null}function j(e){if(e==null)return[];if(Array.isArray(e))return e.map(A).filter(r=>r!==null);const n=I(e);if(n){if(Array.isArray(n.areas))return n.areas.map(A).filter(r=>r!==null);if(n.area){const r=A(n.area);return r?[r]:[]}}return[]}const T=`
  query GetClassificationGroupData($workspaceId: UUID!) {
    __typename
    clientGroupCategories(workspaceId: $workspaceId) {
      __typename
      success
      payload {
        __typename
        categoryId: id
        categoryName: name
      }
      errorMessages
    }
    clientGroupTypes {
      __typename
      success
      payload {
        __typename
        id
        label
        slug
      }
      errorMessages
    }
  }
`,L=`
  mutation SetClientGroupCategory($input: SetClientGroupCategoryInput!) {
    __typename
    setClientGroupCategory(input: $input) {
      __typename
      success
      errorMessages
    }
  }
`,E=`
  mutation SetClientGroup($input: SetClientGroupInput!) {
    __typename
    setClientGroup(input: $input) {
      __typename
      success
      errorMessages
      payload {
        __typename
        id
      }
    }
  }
`,P=`
  query FetchDependents(
    $parentWorkspaceLinkId: UUID!
    $hierarchyType: String!
    $limit: Int!
    $offset: Int!
    $search: String!
  ) {
    __typename
    workspaceLinkDependentsByHierarchyType(
      input: {
        parentWorkspaceLinkId: $parentWorkspaceLinkId
        hierarchyType: $hierarchyType
        limit: $limit
        offset: $offset
        search: $search
      }
    ) {
      __typename
      success
      errorMessages
      payload {
        __typename
        id
        status
        clientPhotoUrl
        workspaceClient {
          __typename
          id
          type
          firstName
          lastName
          brandingName
          email
          legalName
          phone
        }
        permissionWorkspaces {
          __typename
          permissionFlag
          permission {
            __typename
            id
            name
          }
        }
      }
    }
  }
`,O=`
  query GetClientGroupDependentsCount($p_group_id: uuid!) {
    get_client_group_dependents_count_json(args: { p_group_id: $p_group_id }) {
      json
    }
  }
`,R=`
  mutation AddClientGroupDependents($groupId: UUID!, $dependents: [UUID!]!) {
    __typename
    addClientGroupDependents(
      input: { clientGroupId: $groupId, dependentWorkspaceClientIds: $dependents }
    ) {
      __typename
      success
      errorMessages
    }
  }
`,U=`
  query FetchDependentsJava(
    $p_parent_workspace_link_id: String!
    $p_hierarchy_type: String!
    $p_limit: Int!
    $p_offset: Int!
    $p_search: String!
    $p_session_workspace_id: String
  ) {
    prod_get_workspace_link_dependents_by_hierarchy_type_json(
      p_parent_workspace_link_id: $p_parent_workspace_link_id
      p_hierarchy_type: $p_hierarchy_type
      p_limit: $p_limit
      p_offset: $p_offset
      p_search: $p_search
      p_session_workspace_id: $p_session_workspace_id
    ) {
      json
    }
  }
`,b=`
  mutation AddClientGroupDependentsJava($p_input: Any!) {
    prod_add_client_group_dependents_json(p_input: $p_input) {
      json
    }
  }
`,M=`
  mutation AddClientGroupDependentPermission(
    $clientGroupDependentLinkId: UUID!
    $groupId: UUID!
    $permissionName: String!
  ) {
    __typename
    addClientGroupDependentPermission(
      input: {
        clientGroupDependentLinkId: $clientGroupDependentLinkId
        groupId: $groupId
        permissionName: $permissionName
      }
    ) {
      __typename
      success
      errorMessages
    }
  }
`,F=`
  query GetExtensionLinesOfAGroup($p_group_id: uuid!) {
    getExtensionLinesOfAGroup(args: { p_group_id: $p_group_id }) {
      json
    }
  }
`,W=`
  query GetExtensionLinesOfAGroup($p_group_id: String!) {
    prod_getExtensionLinesOfAGroup(p_group_id: $p_group_id) {
      json
    }
  }
`,J=`
  query GetDeviceGroupsOfAGroup($p_group_id: uuid!) {
    getDeviceGroupsOfAGroup(args: { p_group_id: $p_group_id }) {
      json
    }
  }
`,x=`
  query GetDeviceGroupsOfAGroup($p_group_id: String!) {
    prod_getDeviceGroupsOfAGroup(p_group_id: $p_group_id) {
      json
    }
  }
`,q=`
  query GetWorkspaceLinkAreaPassagePermissions($p_user_id: uuid, $p_workspace_link_id: uuid!) {
    get_workspace_link_area_passage_permissions_json(
      args: { p_user_id: $p_user_id, p_workspace_link_id: $p_workspace_link_id }
    ) {
      json
    }
  }
`,H=`
  mutation GetWorkspaceLinkAreaPassagePermissions(
    $p_user_id: String
    $p_workspace_link_id: String!
  ) {
    prod_get_workspace_link_area_passage_permissions_json(
      p_user_id: $p_user_id
      p_workspace_link_id: $p_workspace_link_id
    ) {
      json
    }
  }
`,v=`
  mutation CreateAreaShare($p_area_id: uuid!, $p_workspace_link_id: uuid!, $p_user_id: uuid!) {
    create_area_share(
      args: {
        p_area_id: $p_area_id
        p_workspace_link_id: $p_workspace_link_id
        p_user_id: $p_user_id
      }
    ) {
      json
    }
  }
`,V=`
  mutation CreateAreaShare(
    $p_area_id: String!
    $p_workspace_link_id: String!
    $p_user_id: String!
  ) {
    prod_create_area_share(
      p_area_id: $p_area_id
      p_workspace_link_id: $p_workspace_link_id
      p_user_id: $p_user_id
    ) {
      json
    }
  }
`,B=`
  mutation CancelAreaSharing($userId: uuid!, $linkId: uuid!) {
    cancelareasharingjson(args: { selecteduserid: $userId, selectedworkspacelinkid: $linkId }) {
      json
    }
  }
`,K=`
  mutation CancelAreaSharing($userId: String!, $linkId: String!) {
    prod_cancelareasharingjson(selecteduserid: $userId, selectedworkspacelinkid: $linkId) {
      json
    }
  }
`,u={endpoint:C.hailaJavaGraphqlEndpoint,timeoutMs:3e4};function a(e){return!e||typeof e!="object"||Array.isArray(e)?null:e}function g(e){if(Array.isArray(e))return e;if(typeof e=="string"&&e.trim())try{const n=JSON.parse(e);return Array.isArray(n)?n:[]}catch{return[]}return[]}function Y(e){if(e&&typeof e=="object")return e;if(typeof e=="string"&&e.trim())try{return JSON.parse(e)}catch{return null}return null}function _(e){if(Array.isArray(e))return e.length===0?null:_(e[0]);const n=a(e);return n?"json"in n?Y(n.json)??n.json:n:null}function o(e){return typeof e=="string"?e:typeof e=="number"?String(e):null}function X(e){if(typeof e=="number"&&Number.isFinite(e))return e;const n=typeof e=="string"?Number(e):NaN;return Number.isFinite(n)?n:null}function z(e){const n=a(e);if(!n)return null;const r=String(n.id??"").trim();return r?{id:r,label:String(n.label??""),slug:String(n.slug??"")}:null}function h(e){const n=a(e);if(!n)return null;const r=String(n.id??"").trim();return r?{id:r,type:o(n.type),firstName:o(n.firstName),lastName:o(n.lastName),brandingName:o(n.brandingName),legalName:o(n.legalName),email:o(n.email),phone:o(n.phone)}:null}function Q(e){const n=a(e);if(!n)return null;const r=a(n.permission),t=String(r?.name??"").trim();return{flag:n.permissionFlag===!0,name:t}}function S(e){const n=String(e.id??"").trim();return n?{id:n,status:String(e.status??"PENDING"),clientPhotoUrl:o(e.clientPhotoUrl),workspaceClient:h(e.workspaceClient),recipientWorkspace:h(e.recipientWorkspace),permissions:g(e.permissionWorkspaces).map(Q).filter(r=>r!==null)}:null}function Z(e){const n=a(e);if(!n)return null;const r=String(n.id??"").trim();return r?{id:r,name:o(n.name)}:null}function ee(e){const n=String(e.id??e.extensionLineItemId??"").trim();return n?{id:n,unitType:String(e.unitType??""),name:String(e.extensionLineName??e.name??""),number:String(e.extensionLineNumber??e.number??""),status:String(e.status??""),webRTCDeviceId:o(e.webRTCDeviceId),deviceId:o(e.deviceId),domain:Z(e.domain)}:null}function ne(e){const n=String(e.deviceId??e.id??"").trim();return n?{id:n,name:String(e.name??e.deviceName??""),templateName:o(e.deviceTemplateName??e.templateName),extensionLineItemId:o(e.extensionLineItemId),extensionLineNumber:o(e.extensionLineNumber)}:null}const ie={async getClassificationGroupData(e){const n=await d(T,{workspaceId:e}),r=[];for(const s of n.clientGroupCategories?.payload??[]){const i=String(s.categoryId??s.id??"").trim();i&&r.push({id:i,name:String(s.categoryName??s.name??"")})}const t=[];for(const s of n.clientGroupTypes?.payload??[]){const i=z(s);i&&t.push(i)}return{categories:r,types:t}},async setClientGroupCategory(e){const r=(await c(L,{input:{selectedWorkspaceId:e.workspaceId,clientGroupCategoryInput:{clientGroupCategoryItems:e.items.map(t=>({...t.id?{id:t.id}:{},name:t.name}))}}})).setClientGroupCategory;if(!r)throw new Error("Resposta invalida ao salvar categoria");if(!r.success)throw new Error(r.errorMessages?.join("; ")||"Falha ao salvar categoria de grupo")},async createClientGroup(e){const n={name:e.name,typeId:e.typeId,categoryId:e.categoryId},r=e.complement?.trim();r&&(n.complement=r);const s=(await c(E,{input:{linkInput:{senderWorkspaceId:e.workspaceId},clientGroupInput:{clientGroupDetailsItem:n}}})).setClientGroup;if(!s?.success)throw new Error(s?.errorMessages?.join("; ")||"Falha ao criar grupo");const i=s.payload?.id?.trim();if(!i)throw new Error("Grupo criado sem id");return i},async updateClientGroup(e){const r=(await c(E,{input:{linkInput:{id:e.linkId,senderWorkspaceId:e.workspaceId},clientGroupInput:{clientGroupDetailsItem:{name:e.name,typeId:e.typeId,categoryId:e.categoryId,complement:e.complement?.trim()??""}}}})).setClientGroup;if(!r?.success)throw new Error(r?.errorMessages?.join("; ")||"Falha ao atualizar grupo");return r.payload?.id?.trim()||e.linkId},async getDependentsByGroup(e){if(l(m)==="java"){const t=await d(U,{p_parent_workspace_link_id:e.groupId,p_hierarchy_type:"client-group-dependent",p_limit:e.limit??500,p_offset:e.offset??0,p_search:e.search??"",p_session_workspace_id:e.sessionWorkspaceId?.trim()||null},u),s=a(_(t.prod_get_workspace_link_dependents_by_hierarchy_type_json));if(!s)return[];if(s.success!==!0){const i=g(s.errorMessages).map(f=>String(f));if(i.length)throw new Error(i.join("; "));return[]}return g(s.payload).map(i=>a(i)).filter(i=>i!==null).map(S).filter(i=>i!==null)}const r=(await d(P,{parentWorkspaceLinkId:e.groupId,hierarchyType:"client-group-dependent",limit:e.limit??500,offset:e.offset??0,search:e.search??""})).workspaceLinkDependentsByHierarchyType;if(!r)return[];if(!r.success&&r.errorMessages?.length)throw new Error(r.errorMessages.join("; "));return(r.payload??[]).map(S).filter(t=>t!==null)},async getDependentsCount(e){const n=await d(O,{p_group_id:e}),r=_(n.get_client_group_dependents_count_json),t=a(r);return X(t?.total)??0},async addClientToGroup(e){const n=e.dependentWorkspaceClientIds.map(s=>s.trim()).filter(Boolean);if(n.length===0)return;if(l(m)==="java"){const s=await c(b,{p_input:{clientGroupId:e.groupId,dependentWorkspaceClientIds:n,sessionWorkspaceId:e.sessionWorkspaceId?.trim()||null}},u),i=a(_(s.prod_add_client_group_dependents_json));if(i?.success!==!0){const f=g(i?.errorMessages).map(k=>String(k));throw new Error(f.join("; ")||"Falha ao adicionar membro ao grupo")}return}const t=(await c(R,{groupId:e.groupId,dependents:n})).addClientGroupDependents;if(!t?.success)throw new Error(t?.errorMessages?.join("; ")||"Falha ao adicionar membro ao grupo")},async addDependentPermission(e){const r=(await c(M,{clientGroupDependentLinkId:e.clientGroupDependentLinkId,groupId:e.groupId,permissionName:e.permissionName})).addClientGroupDependentPermission;if(!r?.success)throw new Error(r?.errorMessages?.join("; ")||"Falha ao tornar administrador")},async removeDependent(e){await N.cancelLink(e.workspaceLinkId)},async getGroupRamais(e){const n=l(m)==="java",[r,t]=await Promise.all([d(n?W:F,{p_group_id:e},n?u:{}),d(n?x:J,{p_group_id:e},n?u:{})]),s=a(_(n?r.prod_getExtensionLinesOfAGroup:r.getExtensionLinesOfAGroup)),i=g(s?.extensionLines).map(p=>a(p)).filter(p=>p!==null).map(ee).filter(p=>p!==null),f=a(_(n?t.prod_getDeviceGroupsOfAGroup:t.getDeviceGroupsOfAGroup)),k=g(f?.devices).map(p=>a(p)).filter(p=>p!==null).map(ne).filter(p=>p!==null);return{extensionLines:i,devices:k}},inheritanceHierarchyTypeId:D,async getAreaPassagePermissions(e){const n=l(m)==="java",r=await d(n?H:q,{p_workspace_link_id:e.workspaceLinkId,p_user_id:e.userId?.trim()?e.userId:null},n?u:{timeoutMs:3e4});return j(_(n?r.prod_get_workspace_link_area_passage_permissions_json:r.get_workspace_link_area_passage_permissions_json))},async createAreaShare(e){const n=l(m)==="java",r=await c(n?V:v,{p_area_id:e.areaId,p_workspace_link_id:e.workspaceLinkId,p_user_id:e.userId},n?u:{}),t=_(n?r.prod_create_area_share:r.create_area_share);return a(t)??{}},async cancelAreaSharing(e){const n=l(m)==="java",r=await c(n?K:B,{userId:e.userId,linkId:e.linkId},n?u:{}),t=_(n?r.prod_cancelareasharingjson:r.cancelareasharingjson),s=a(t);if(s)return s;if(Array.isArray(t)&&t.length>0){const i=a(t[0]);if(i)return i}return{}}};export{ie as c};
