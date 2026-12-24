import{T as c,ak as k,al as _,aL as C,U as A,aM as y}from"./index-DO3wm9j1.js";const E=`
  query AuthorizationsWithFilter($input: GetAuthorizationsWithFilterInput!) {
    authorizationsWithFilter(input: $input) {
      __typename
      success
      payload {
        __typename
        id
        startDate
        endDate
        createdAt
        status
        clientPhotoUrl
        workspaceLinkType {
          __typename
          name
        }
        groupsData {
          __typename
          id
          name: clientGroupName
          categoryId: clientGroupCategoryId
          categoryName: clientGroupCategoryName
          workspaceLinkParentId
        }
        areas: permissionAreas {
          __typename
          area {
            __typename
            id
            name
            passages {
              __typename
              id
              name
            }
            areaHierarchy {
              __typename
              name
            }
            areaCategoryId
          }
        }
        workspace_client_keys: workspaceClientKeys {
          __typename
          id
          startDate
          endDate
          copies
          passages {
            __typename
            id
            name
            areaId
            area {
              __typename
              id
              name
              areaHierarchy {
                __typename
                name
              }
            }
          }
          areas {
            __typename
            id
            name
            passages {
              __typename
              id
              name
              areaId
            }
          }
        }
        creatorWorkspace {
          __typename
          id
          email
          type
          firstName
          lastName
          brandingName
        }
        workspaceClient {
          __typename
          id
          email
          phone
          type
          firstName
          lastName
          brandingName
        }
        recipientWorkspace {
          __typename
          id
          email
          phone
          type
          firstName
          lastName
          brandingName
        }
        senderWorkspace {
          __typename
          id
          email
          type
          firstName
          lastName
          brandingName
        }
      }
      errorMessages
    }
  }
`,T=`
  query GetClients(
    $ownerId: uuid
    $offset: Int
    $limit: Int
    $likeParam: String!
    $status: _varchar!
    $type: String
    $hierarchyType: _varchar
    $selectAllClients: Boolean
    $selectedparentclient: uuid
  ) {
    __typename
    getclientsjson_v2(
      args: {
        selectedfilters: $likeParam
        selectedlimit: $limit
        selectedoffset: $offset
        selectedworkspaceid: $ownerId
        selectedworkspacelinkstatus: $status
        selectedworkspacetype: $type
        selectedclienthierarchy: $hierarchyType
        selectedallclients: $selectAllClients
        selectedparentclient: $selectedparentclient
      }
    ) {
      __typename
      json
    }
  }
`,g={endpoint:A.hailaJavaGraphqlEndpoint,timeoutMs:3e4},b=`
  mutation GetClients(
    $ownerId: String!
    $offset: Int
    $limit: Int
    $likeParam: String!
    $status: Any!
    $type: String
    $hierarchyType: Any
    $selectAllClients: Boolean
    $selectedparentclient: String
  ) {
    __typename
    prod_getclientsjson_v2(
      selectedfilters: $likeParam
      selectedlimit: $limit
      selectedoffset: $offset
      selectedworkspaceid: $ownerId
      selectedworkspacelinkstatus: $status
      selectedworkspacetype: $type
      selectedclienthierarchy: $hierarchyType
      selectedallclients: $selectAllClients
      selectedparentclient: $selectedparentclient
    ) {
      __typename
      json
    }
  }
`,D=`
  query ClientRecognitionForAvatar($workspaceClientId: UUID!) {
    __typename
    recognitionSettingByWorkspaceClientId(workspaceClientId: $workspaceClientId) {
      __typename
      success
      payload {
        __typename
        recognitionOption
        fileUpload {
          __typename
          id
          url
        }
        originalFileUpload {
          __typename
          id
          url
        }
      }
    }
  }
`,L=`
  query GetAreasByWorkspace(
    $workspaceId: uuid
    $likeParam: String
    $limit: Int
    $permission: _varchar
    $relatedAreaType: String
    $deviceFeatures: _varchar
  ) {
    __typename
    getareasbyworkspacejson(
      args: {
        selectedpermissions: $permission
        selectedworkspaceid: $workspaceId
        selectedlike: $likeParam
        selectedlimit: $limit
        selectedtargetlinktype: $relatedAreaType
        selectedfeatures: $deviceFeatures
      }
    ) {
      __typename
      json
    }
  }
`,w=`
  query GetAreasByWorkspace(
    $workspaceId: String!
    $likeParam: String
    $limit: Int
    $permission: Any
    $relatedAreaType: String
    $deviceFeatures: Any
  ) {
    __typename
    prod_getareasbyworkspacejson(
      selectedworkspaceid: $workspaceId
      selectedpermissions: $permission
      selectedlike: $likeParam
      selectedlimit: $limit
      selectedtargetlinktype: $relatedAreaType
      selectedfeatures: $deviceFeatures
    ) {
      __typename
      json
    }
  }
`,R=`
  mutation CreateLinkJson(
    $linksjson: [LinkInput!]!
    $selectedworkspaceid: UUID!
    $workspacelinkrecurrenceinput: WorkspaceLinkRecurrenceInput
  ) {
    __typename
    createlinkjson: createLink(
      inputArgs: {
        linksJson: $linksjson
        selectWorkspaceId: $selectedworkspaceid
        workspaceLinkRecurrenceInput: $workspacelinkrecurrenceinput
      }
    ) {
      __typename
      success
      payload {
        __typename
        id
      }
      errorMessages
    }
  }
`,v=`
  mutation CreateClient(
    $input: CreateUserLinkInput_COREInput!
    $workspaceLinkIds: [String!]!
  ) {
    __typename
    createWorkspaceClient(createUserLinkInput: $input, workspaceLinkIds: $workspaceLinkIds) {
      __typename
      success
      errorMessages
      payload {
        __typename
        id
        type
        firstName
        lastName
        brandingName
        legalName
        email
      }
    }
  }
`,G=`
  query WorkspaceLinkByUserId($userId: UUID!) {
    __typename
    workspaceLink: workspaceLinkByUserId(userId: $userId) {
      __typename
      id
      startDate
      status
      workspaceClientId
      workspaceLinkTypeId
      createdAt
      updatedAt
      expirationDate
      endDate
      statusNote
      workspaceLinkType {
        __typename
        id
        name
      }
      senderWorkspace {
        __typename
        id
        type
        email
        phone
        lastName
        firstName
        legalName
        brandingName
        logoPath
      }
      creatorWorkspace {
        __typename
        id
        type
        email
        phone
        lastName
        firstName
        legalName
        brandingName
        logoPath
      }
      recipientWorkspace {
        __typename
        id
        type
        email
        phone
        lastName
        firstName
        legalName
        brandingName
        logoPath
      }
      permissionWorkspaces {
        __typename
        permission {
          __typename
          id
          name
        }
      }
    }
  }
`,P=`
  mutation UpdateWorkspaceLink(
    $inputid: UUID
    $inputexpirationdate: String
    $inputenddate: String
    $inputdeletedat: String
    $inputcreatorworkspaceid: UUID
    $inputpermissionroleid: UUID
    $inputrecipientworkspaceid: UUID
    $inputresponsibleworkspaceid: UUID
    $inputsenderworkspaceid: UUID
    $inputstartdate: String
    $inputstatus: String
    $inputstatusnote: String
    $inputworkspaceclientid: UUID
    $inputworkspacelinktypeid: UUID
    $inputareaids: [UUID!]
    $inputpassageids: [UUID!]
    $inputdependents: Int
    $inputCustomFields: String
  ) {
    __typename
    workspaceLinkUpdate(
      inputId: $inputid
      inputStartDate: $inputstartdate
      inputEndDate: $inputenddate
      inputStatus: $inputstatus
      inputStatusNote: $inputstatusnote
      inputExpirationDate: $inputexpirationdate
      inputWorkspaceClientid: $inputworkspaceclientid
      inputWorkspaceLinktypeid: $inputworkspacelinktypeid
      inputSenderWorkspaceId: $inputsenderworkspaceid
      inputRecipientWorkspaceId: $inputrecipientworkspaceid
      inputResponsibleWorkspaceId: $inputresponsibleworkspaceid
      inputCreatorWorkspaceId: $inputcreatorworkspaceid
      inputPermissionroleid: $inputpermissionroleid
      inputDeletedat: $inputdeletedat
      inputAreaids: $inputareaids
      inputPassageids: $inputpassageids
      inputDependents: $inputdependents
      inputCustomFields: $inputCustomFields
    ) {
      __typename
      id
    }
  }
`,j="{PENDING, ACCEPTED, DENIED, EXPIRED, CANCELLED, REVIEW, DRAFT, BLOCKED, CURRENT, UPCOMING}",ge="0c8b41d5-2cc1-4674-b9ae-ed62ccf6e5bd";function d(e){if(Array.isArray(e))return e;if(typeof e=="string"&&e.trim())try{const t=JSON.parse(e);return Array.isArray(t)?t:[]}catch{return[]}return[]}function s(e){return!e||typeof e!="object"||Array.isArray(e)?null:e}function U(e){if(Array.isArray(e)){for(const n of e){const a=s(n),i=a?s(a.json):null;if(i)return i}return null}const t=s(e);return t?s(t.json):null}function I(e){if(!Array.isArray(e))return[];const t=[];for(const n of e){const a=s(n),i=a?s(a.json):null;i&&t.push(i)}return t}function W(e){const t=String(e.id??"");if(!t)return null;const n=d(e.deviceFeatures??e.device_features).map(a=>{if(typeof a=="string")return{id:a,name:null};const i=s(a);if(!i)return null;const r=String(i.id??"");return r?{id:r,name:i.name??null}:null}).filter(a=>a!==null);return{id:t,name:String(e.name??""),deviceFeatures:n}}function h(e,t=""){const n=s(e.passageType??e.passage_type??e.type),a=d(e.devices).map(i=>s(i)).filter(i=>i!==null).map(W).filter(i=>i!==null);return{id:String(e.id??""),name:String(e.name??""),areaId:String(e.areaId??e.area_id??t),passageTypeName:n?.name??null,devices:a}}function $(e){const t=Array.isArray(e.passages)?e.passages.map(n=>s(n)).filter(n=>n!==null).map(n=>h(n,String(e.id??""))):[];return{id:String(e.id??""),name:String(e.name??""),passages:t}}function F(e){const t=s(e.area);if(!t)return null;const n=$(t),a=d(e.passageConfigs??e.passage_configs),i=[],r=[];for(const o of a){const p=s(o);if(!p)continue;const u=String(p.passageId??p.passage_id??"");if(!u)continue;i.push(u);const l=typeof p.name=="string"&&p.name.trim()?p.name:u;r.push({id:u,name:l,areaId:String(p.areaId??p.area_id??n.id),passageTypeName:null,devices:[]})}return{area:n,passageConfigIds:i,configPassages:r}}function B(e){const t=s(e.area_type??e.areaType),n=Array.isArray(e.passages)?e.passages.map(o=>s(o)).filter(o=>o!==null).map(o=>h(o,String(e.id??""))):[],a=Array.isArray(e.areas)?e.areas.map(o=>s(o)).filter(o=>o!==null).map($):[],r=d(e.relatedAreaViews??e.related_area_views).map(o=>s(o)).filter(o=>o!==null).map(F).filter(o=>o!==null);return{id:String(e.id??""),name:String(e.name??""),workspaceId:e.workspaceId??null,areaTypeName:typeof t?.name=="string"&&t.name.trim()!==""?t.name:null,passages:n,areas:a,relatedAreas:r,areaSharing:e.areaSharing??e.area_sharing??null}}function O(e){const t=s(e.workspace_client??e.workspaceClient)??e,n=String(t.id??"");if(!n)return null;const a=d(t.groups).map(l=>s(l)).filter(l=>l!==null).map(l=>({id:l.id??null,name:String(l.name??"").trim(),typeId:l.typeId??null,categoryId:l.categoryId??null,complement:l.complement??null})),i=d(t.contract).map(l=>s(l)).filter(l=>l!==null).map(l=>({id:l.id??null,status:l.status??null,templateName:l.templateName??null})),r=d(t.primaryLink).map(l=>s(l)).filter(l=>l!==null),o=r.flatMap(l=>d(l.permissions)).map(l=>String(s(l)?.id??"").trim()).filter(l=>l!==""),p=[...new Set(r.flatMap(l=>d(l.permissions)).map(l=>{const f=s(l);return String(f?.name??f?.label??f?.permissionRole??"").trim()}).filter(l=>l!==""))],u=r[0]?.status??null;return{id:n,name:t.name??null,type:t.type??"PERSON",email:t.email??null,phone:t.phone??null,status:t.status??null,firstName:t.firstName??null,lastName:t.lastName??null,legalName:t.legalName??null,brandingName:t.brandingName??null,logoPath:t.logoPath??null,clientRecognition:t.clientRecognition,facialRecognition:t.facialRecognition??null,groups:a,contract:i,primaryLinkPermissionIds:o,primaryLinkPermissionNames:p,primaryLinkStatus:u}}function m(e){if(!e||typeof e!="object")return null;const t=e;return{id:String(t.id??""),email:t.email??null,phone:t.phone??null,type:t.type??null,firstName:t.firstName??null,lastName:t.lastName??null,brandingName:t.brandingName??null}}function J(e){if(!e||typeof e!="object")return null;const t=e,n=t.area??t;if(!n.id)return null;const a=Array.isArray(n.passages)?n.passages:[],i=n.areaHierarchy&&typeof n.areaHierarchy=="object"?n.areaHierarchy:null;return{id:String(n.id),name:String(n.name??""),parentName:i?.name??null,passages:a.filter(r=>!!r&&typeof r=="object").map(r=>({id:String(r.id??""),name:String(r.name??"")}))}}function M(e){if(!e||typeof e!="object")return null;const t=e;return{id:String(t.id??""),startDate:t.startDate??null,endDate:t.endDate??null,copies:typeof t.copies=="number"?t.copies:null,areas:Array.isArray(t.areas)?t.areas.filter(n=>!!n&&typeof n=="object").map(n=>({id:String(n.id??""),name:String(n.name??"")})):[],passages:Array.isArray(t.passages)?t.passages.filter(n=>!!n&&typeof n=="object").map(n=>({id:String(n.id??""),name:String(n.name??""),areaId:n.areaId??null})):[]}}function H(e){const t=Array.isArray(e.groupsData)?e.groupsData:[],n=Array.isArray(e.areas)?e.areas:[],a=Array.isArray(e.workspace_client_keys)?e.workspace_client_keys:[],i=e.workspaceLinkType;return{id:String(e.id??""),startDate:e.startDate??null,endDate:e.endDate??null,createdAt:e.createdAt??null,status:e.status??null,clientPhotoUrl:e.clientPhotoUrl??null,workspaceLinkTypeName:i?.name??null,groupsData:t.filter(r=>!!r&&typeof r=="object").map(r=>({id:String(r.id??""),name:String(r.name??""),categoryId:r.categoryId??null,categoryName:r.categoryName??null,workspaceLinkParentId:r.workspaceLinkParentId??null})),areas:n.map(J).filter(r=>r!==null),keys:a.map(M).filter(r=>r!==null),workspaceClient:m(e.workspaceClient),recipientWorkspace:m(e.recipientWorkspace),senderWorkspace:m(e.senderWorkspace),creatorWorkspace:m(e.creatorWorkspace)}}function ke(e){return{slug:"status",conditionType:"is",value:e,valueType:"string"}}function fe(e){return{slug:"recipient_workspace",conditionType:"contains",value:e.trim(),valueType:"string"}}function q(e){const t=String(e.id??"");if(!t)return null;const n=s(e.workspaceLinkType),a=[];if(Array.isArray(e.permissionWorkspaces))for(const i of e.permissionWorkspaces){const r=s(i),p=(r?s(r.permission):null)?.name;typeof p=="string"&&p.trim()&&a.push(p)}return{id:t,startDate:e.startDate??null,endDate:e.endDate??null,expirationDate:e.expirationDate??null,createdAt:e.createdAt??null,updatedAt:e.updatedAt??null,status:e.status??null,statusNote:e.statusNote??null,workspaceClientId:String(e.workspaceClientId??""),workspaceLinkTypeId:e.workspaceLinkTypeId??null,workspaceLinkTypeName:n?.name??null,senderWorkspace:m(e.senderWorkspace),creatorWorkspace:m(e.creatorWorkspace),recipientWorkspace:m(e.recipientWorkspace),permissionNames:a}}const z=`
  query Getpermissionsbycategoryname($categoryName: String!) {
    __typename
    getpermissionsbycategoryname(args: { selectedcategoryname: $categoryName }) {
      __typename
      json
    }
  }
`,V=`
  mutation Getpermissionsbycategoryname($categoryName: String!) {
    __typename
    prod_getpermissionsbycategoryname(selectedcategoryname: $categoryName) {
      __typename
      json
    }
  }
`,Y=`
  query GetClientGroups($workspaceId: UUID!, $groupName: String!) {
    __typename
    clientGroups(input: { selectedWorkspaceId: $workspaceId, groupName: $groupName }) {
      __typename
      success
      payload {
        __typename
        id
        name
        categoryId
        categoryName
        activeDependents
        inactiveDependents
        totalDependents
        complement
        type {
          __typename
          id
          label
          slug
        }
      }
      errorMessages
    }
  }
`,x=`
  query ClientGroupsByWorkspaceJson(
    $p_workspace_id: String!
    $p_group_name: String
    $p_session_ambiente_id: String
  ) {
    prod_client_groups_by_workspace_json(
      p_workspace_id: $p_workspace_id
      p_group_name: $p_group_name
      p_session_ambiente_id: $p_session_ambiente_id
    ) {
      json
    }
  }
`,K=`
  query AvailableFilters($pageSlug: String!) {
    availableFilters: systemFilterBySlug(slug: $pageSlug) {
      __typename
      slug
      id
      filterItems {
        __typename
        slug
        conditions
        valueType
        values {
          __typename
          label
          value
        }
      }
      orderByOptions {
        __typename
        fieldName
        orderBy
      }
    }
  }
`,Z=`
  query FolderConfigs($workspaceId: UUID!, $pageSlug: String!) {
    __typename
    folderFilterConfigsByPageSlugFull(workspaceId: $workspaceId, pageSlug: $pageSlug) {
      __typename
      id
      path
      label
      pageSlug
      workspaceId
      userId
      isGlobal
      filters {
        __typename
        id
        userId
        label
        workspaceId
        isGlobal
        filterSlug
        orderBy {
          __typename
          fieldName
          orderBy
        }
        currentFilters {
          __typename
          slug
          value
          conditionType
          valueType
        }
      }
    }
  }
`,Q=`
  mutation CreateClientGroupHierarchy(
    $p_child_workspace_link_id: uuid!
    $p_parent_workspace_link_ids: _uuid!
    $p_hierarchy_type_id: uuid!
  ) {
    create_client_group_hierarchy(
      args: {
        p_child_workspace_link_id: $p_child_workspace_link_id
        p_parent_workspace_link_ids: $p_parent_workspace_link_ids
        p_hierarchy_type_id: $p_hierarchy_type_id
      }
    ) {
      __typename
      json
    }
  }
`,X=`
  mutation CreateClientGroupHierarchy(
    $p_child_workspace_link_id: String!
    $p_parent_workspace_link_ids: Any!
    $p_hierarchy_type_id: String!
  ) {
    __typename
    prod_create_client_group_hierarchy(
      p_child_workspace_link_id: $p_child_workspace_link_id
      p_parent_workspace_link_ids: $p_parent_workspace_link_ids
      p_hierarchy_type_id: $p_hierarchy_type_id
    ) {
      __typename
      json
    }
  }
`,ee=`
  query GetClientGroupChildren($p_parent_workspace_link_id: uuid!, $p_user_id: uuid!) {
    get_client_group_children_json(
      args: {
        p_parent_workspace_link_id: $p_parent_workspace_link_id
        p_user_id: $p_user_id
      }
    ) {
      __typename
      json
    }
  }
`,te=`
  mutation GetClientGroupChildren(
    $p_parent_workspace_link_id: String!
    $p_user_id: String!
  ) {
    __typename
    prod_get_client_group_children_json(
      p_parent_workspace_link_id: $p_parent_workspace_link_id
      p_user_id: $p_user_id
    ) {
      __typename
      json
    }
  }
`,ne=`
  query GetClientGroupParents($p_child_workspace_link_id: uuid!, $p_user_id: uuid!) {
    get_client_group_parents_json(
      args: {
        p_child_workspace_link_id: $p_child_workspace_link_id
        p_user_id: $p_user_id
      }
    ) {
      __typename
      json
    }
  }
`,ae=`
  query GetPassagesByArea($areaId: UUID!) {
    __typename
    areaPassages(areaId: $areaId) {
      __typename
      id
      name
    }
  }
`,re="0d0c48e9-42c8-4ce2-b72e-c7b056d907aa";function ie(e){return`{${e.join(",")}}`}function N(e){const t=String(e.fieldName??"").trim(),n=String(e.orderBy??"").trim().toUpperCase();return t?{fieldName:t,orderBy:n==="DESC"?"DESC":"ASC"}:null}function se(e){return Array.isArray(e)?e.map(t=>s(t)).filter(t=>t!==null).map(N).filter(t=>t!==null):[]}function le(e){return{label:String(e.label??"").trim(),value:String(e.value??"")}}function oe(e){const t=String(e.slug??"").trim();return t?{slug:t,conditions:Array.isArray(e.conditions)?e.conditions.map(n=>String(n)).filter(Boolean):[],valueType:String(e.valueType??"string"),values:Array.isArray(e.values)?e.values.map(n=>s(n)).filter(n=>n!==null).map(le):[]}:null}function pe(e){return{slug:String(e.slug??""),id:String(e.id??""),filterItems:Array.isArray(e.filterItems)?e.filterItems.map(t=>s(t)).filter(t=>t!==null).map(oe).filter(t=>t!==null):[],orderByOptions:se(e.orderByOptions)}}function ce(e){return{slug:String(e.slug??""),conditionType:String(e.conditionType??"is"),valueType:String(e.valueType??"string"),value:e.value==null?null:String(e.value)}}function ue(e){const t=String(e.id??"");if(!t)return null;const n=s(e.orderBy);return{id:t,userId:String(e.userId??""),label:String(e.label??""),workspaceId:String(e.workspaceId??""),isGlobal:!!e.isGlobal,filterSlug:String(e.filterSlug??""),orderBy:n?N(n):null,currentFilters:Array.isArray(e.currentFilters)?e.currentFilters.map(a=>s(a)).filter(a=>a!==null).map(ce).filter(a=>a.slug!==""):[]}}function de(e){const t=String(e.id??"");return t?{id:t,path:String(e.path??""),label:String(e.label??""),pageSlug:String(e.pageSlug??""),workspaceId:String(e.workspaceId??""),userId:String(e.userId??""),isGlobal:!!e.isGlobal,filters:Array.isArray(e.filters)?e.filters.map(n=>s(n)).filter(n=>n!==null).map(ue).filter(n=>n!==null):[]}:null}function me(e){const t=String(e.id??"");return!t||e.success===!1||e.error!=null||e.message!=null?null:{id:t,name:String(e.name??""),type:e.type??null,category:e.category??null,complement:e.complement??null}}function _e(e){const t=String(e.id??"");if(!t||e.success===!1||e.error!=null||e.message!=null)return null;const n=e.depth,a=typeof n=="number"&&Number.isFinite(n)?n:Number.parseInt(String(n??"1"),10);return{id:t,name:String(e.name??"").trim()||t,type:e.type??null,category:e.category??null,complement:e.complement??null,depth:Number.isFinite(a)&&a>0?a:1}}function S(e){const t=String(e.id??"");if(!t)return null;const n=s(e.type);return{id:t,name:String(e.name??""),categoryId:e.categoryId??null,categoryName:e.categoryName??null,complement:e.complement??null,activeDependents:typeof e.activeDependents=="number"?e.activeDependents:null,inactiveDependents:typeof e.inactiveDependents=="number"?e.inactiveDependents:null,totalDependents:typeof e.totalDependents=="number"?e.totalDependents:null,type:n?{id:String(n.id??""),label:String(n.label??""),slug:String(n.slug??"")}:null}}const Ie={async getPermissionsByCategoryName(e,t){const n=_(y,t)==="java",a=await c(n?V:z,{categoryName:e},n?g:{}),i=n?a.prod_getpermissionsbycategoryname:a.getpermissionsbycategoryname;if(!Array.isArray(i)||i.length===0)return[];const r=i[0]?.json;return Array.isArray(r)?r.map(o=>s(o)).filter(o=>o!==null).map(o=>({id:String(o.id??""),name:String(o.name??"")})).filter(o=>o.id!==""&&o.name!==""):[]},async getClientGroups(e){if(_(y,e.mode)==="java"){const r=(await c(x,{p_workspace_id:e.workspaceId,p_group_name:e.groupName??"",p_session_ambiente_id:e.sessionAmbienteId?.trim()||null},g)).prod_client_groups_by_workspace_json,o=Array.isArray(r)?r[0]:r;return d(s(o)?.json).map(p=>s(p)).filter(p=>p!==null).map(S).filter(p=>p!==null)}const a=(await c(Y,{workspaceId:e.workspaceId,groupName:e.groupName??""})).clientGroups;if(!a)return[];if(!a.success&&a.errorMessages?.length)throw new Error(a.errorMessages.join("; "));return(a.payload??[]).map(S).filter(i=>i!==null)},async createClientGroupHierarchy(e){const t=e.parentWorkspaceLinkIds.map(u=>u.trim()).filter(Boolean);if(!e.childWorkspaceLinkId.trim()||t.length===0)throw new Error("Informe os grupos pai e filho");const n=_(y,e.mode)==="java",a=await k(n?X:Q,{p_child_workspace_link_id:e.childWorkspaceLinkId,p_parent_workspace_link_ids:ie(t),p_hierarchy_type_id:e.hierarchyTypeId??re},n?g:{}),i=U(n?a.prod_create_client_group_hierarchy:a.create_client_group_hierarchy);if(!i)throw new Error("Resposta invalida ao criar hierarquia entre grupos");const r=i.response;if(typeof r=="string"&&r.trim()&&r.toUpperCase()!=="OK")throw new Error(r);const o=i.error??i.message;if(o!=null&&String(o).trim())throw new Error(String(o));if(i.success===!1){const u=i.errorMessages;throw Array.isArray(u)&&u.length>0?new Error(u.map(l=>String(l)).join("; ")):new Error("Falha ao criar hierarquia de grupos")}const p=i.created;return{success:!0,created:typeof p=="number"?p:null}},async getClientGroupChildren(e){const t=_(y,e.mode)==="java",n=await c(t?te:ee,{p_parent_workspace_link_id:e.parentWorkspaceLinkId,p_user_id:e.userId},t?g:{});return I(t?n.prod_get_client_group_children_json:n.get_client_group_children_json).map(me).filter(a=>a!==null)},async getClientGroupParents(e){const t=await c(ne,{p_child_workspace_link_id:e.childWorkspaceLinkId,p_user_id:e.userId});return I(t.get_client_group_parents_json).map(_e).filter(n=>n!==null).sort((n,a)=>a.depth-n.depth||n.name.localeCompare(a.name,"pt-BR"))},async getSystemFilterBySlug(e){const n=(await c(K,{pageSlug:e})).availableFilters;return!n||typeof n!="object"?null:pe(n)},async getFolderFilterConfigs(e){const n=(await c(Z,{workspaceId:e.workspaceId,pageSlug:e.pageSlug})).folderFilterConfigsByPageSlugFull;return Array.isArray(n)?n.filter(a=>!!a&&typeof a=="object").map(de).filter(a=>a!==null):[]},async getAuthorizationsWithFilter(e){const t={workspaceId:e.workspaceId,pagination:{offset:e.offset??0,limit:e.limit??30},currentFilters:e.currentFilters??[]};e.orderBy?.fieldName&&(t.orderBy={fieldName:e.orderBy.fieldName,orderBy:e.orderBy.orderBy==="DESC"?"DESC":"ASC"});const a=(await c(E,{input:t})).authorizationsWithFilter;if(!a.success)throw new Error(a.errorMessages?.join("; ")||"Falha ao carregar autorizacoes");return(a.payload??[]).map(H)},async getClients(e){const t=_(y,e.mode)==="java",n=await c(t?b:T,{ownerId:e.ownerId,offset:e.offset??0,limit:e.limit??25,likeParam:e.likeParam??"",status:e.status??j,type:e.type??null,hierarchyType:e.hierarchyType??"{}",selectAllClients:e.selectAllClients??!0,selectedparentclient:e.selectedParentClientId?.trim()?e.selectedParentClientId:null},t?g:{}),a=t?n.prod_getclientsjson_v2:n.getclientsjson_v2;return!Array.isArray(a)||a.length===0?[]:d(a[0]?.json).map(r=>s(r)).filter(r=>r!==null).map(O).filter(r=>r!==null)},async getClientRecognition(e){if(!e.trim())return null;const t=await c(D,{workspaceClientId:e}),n=s(t.recognitionSettingByWorkspaceClientId);return!n||n.success===!1?null:n.payload??null},async getAreasByWorkspace(e){const t=_(C,e.mode)==="java",n=await c(t?w:L,{workspaceId:e.workspaceId,likeParam:e.likeParam??"",limit:e.limit??100,permission:e.permission??"{create}",relatedAreaType:e.relatedAreaType??"authorization",deviceFeatures:e.deviceFeatures??null},t?{endpoint:A.hailaJavaGraphqlEndpoint,timeoutMs:3e4}:{timeoutMs:3e4}),a=t?n.prod_getareasbyworkspacejson:n.getareasbyworkspacejson;return!Array.isArray(a)||a.length===0?[]:d(a[0]?.json).map(r=>s(r)).filter(r=>r!==null).map(B).filter(r=>r.id!=="")},async createAuthorization(e){const n=(await k(R,{linksjson:e.linksJson,selectedworkspaceid:e.selectedWorkspaceId,workspacelinkrecurrenceinput:e.workspaceLinkRecurrenceInput??null})).createlinkjson;if(!n)throw new Error("Resposta invalida ao criar autorizacao");return{success:n.success,ids:(n.payload??[]).map(a=>String(a.id??"")),errorMessages:n.errorMessages??[]}},async createMasterKey(e){const t={linkType:"master-key",status:"ACCEPTED",startDate:new Date().toISOString(),endDate:e.endDateIso??null,dependents:0,uses:-1,parentLinkId:null,permissionRoleId:null,statusNote:null,expirationDate:null,clients:[{id:e.recipientId}],values:null,masterArea:e.masterAreaId,areas:[],passages:e.passageIds.map(n=>({id:n,remote:!1})),childrenLinkIds:[],childrenLinkType:null,customFields:[]};return this.createAuthorization({linksJson:[t],selectedWorkspaceId:e.sessionWorkspaceId})},async createWorkspaceClient(e){const n=(await k(v,{input:e.input,workspaceLinkIds:e.workspaceLinkIds??[]})).createWorkspaceClient;if(!n)throw new Error("Resposta invalida ao criar contato");const a=n.payload;return{success:n.success,errorMessages:n.errorMessages??[],payload:a?{id:String(a.id??""),type:a.type??null,firstName:a.firstName??null,lastName:a.lastName??null,brandingName:a.brandingName??null,legalName:a.legalName??null,email:a.email??null}:null}},async cancelAuthorization(e){const n=(await k(P,{inputid:e,inputstartdate:null,inputenddate:null,inputexpirationdate:null,inputdeletedat:null,inputcreatorworkspaceid:null,inputpermissionroleid:null,inputrecipientworkspaceid:null,inputresponsibleworkspaceid:null,inputsenderworkspaceid:null,inputstatus:"CANCELLED",inputstatusnote:null,inputworkspaceclientid:null,inputworkspacelinktypeid:null,inputareaids:null,inputpassageids:null,inputdependents:null,inputCustomFields:null})).workspaceLinkUpdate;if(!n?.id)throw new Error("Nao foi possivel cancelar a autorizacao");return String(n.id)},async getWorkspaceLinksByUserId(e){const n=(await c(G,{userId:e})).workspaceLink;return Array.isArray(n)?n.filter(a=>!!a&&typeof a=="object").map(q).filter(a=>a!==null):[]},async getPassagesByArea(e){const t=e.trim();return t?((await c(ae,{areaId:t})).areaPassages??[]).map(a=>({id:String(a?.id??"").trim(),name:String(a?.name??"").trim()})).filter(a=>a.id):[]},async getAuthorizationHistory(e){const t=await this.getWorkspaceLinksByUserId(e),n=new Set;for(const a of t)(a.workspaceLinkTypeName??"").toLowerCase()==="authorization"&&a.workspaceClientId&&n.add(a.workspaceClientId);return[...n]}};export{ge as C,Ie as a,j as b,fe as r,ke as s};
