import{ak as w,U as L,T as y,aJ as O,al as g,de as f,df as Z}from"./index-ChDlrij1.js";import{g as G}from"./general-preference.service-WakMkbQ2.js";import{f as X}from"./file-upload.service-Dcxbd_uQ.js";import{s as ee}from"./smart-auth.service-DI6Imhpq.js";import{p as te}from"./contract-DEf98VmH.js";import{f as ne,B as j,a as v,D as ae,R as se}from"./registration-BF0haBO6.js";const R={endpoint:L.hailaJavaGraphqlEndpoint,timeoutMs:3e4},ie=`
  query WorkspaceClientDocumentSettings(
    $p_workspace_id: String!
    $p_session_ambiente_id: String
  ) {
    prod_workspace_client_document_settings_json(
      p_workspace_id: $p_workspace_id
      p_session_ambiente_id: $p_session_ambiente_id
    ) {
      json
    }
  }
`,re=`
  mutation WorkspaceClientDocumentSettingsSave(
    $input: ProdWorkspaceClientDocumentSettingsSaveJsonPInput
  ) {
    prod_workspace_client_document_settings_save_json(p_input: $input) {
      json
    }
  }
`,oe=`
  mutation WorkspaceClientDocumentosUpsert(
    $input: ProdWorkspaceClientDocumentosUpsertJsonPInput
  ) {
    prod_workspace_client_documentos_upsert_json(p_input: $input) {
      json
    }
  }
`;function T(e){return!e||typeof e!="object"||Array.isArray(e)?null:e}function B(e){if(typeof e!="string")return e;const t=e.trim();if(!t)return null;try{return JSON.parse(t)}catch{return null}}function b(e){if(Array.isArray(e)){if(e.length===0)return null;const s=T(e[0]);return s?B("json"in s?s.json:s):null}const t=T(e);return t?B("json"in t?t.json:t):null}function E(e){if(typeof e!="string")return null;const t=e.trim();return t||null}function ce(e){const t=T(e);if(!t)return null;const s=String(t.templateId??"").trim();if(!s)return null;const a=typeof t.order=="number"?t.order:Number(t.order);return{templateId:s,fieldId:E(t.fieldId),label:String(t.label??"").trim()||"Documento",mask:E(t.mask),personType:E(t.personType),validationRegex:E(t.validationRegex),enabled:t.enabled===!0,mandatory:t.mandatory===!0,mandatoryFile:t.mandatoryFile===!0,order:Number.isFinite(a)?a:0}}function F(e){const t=T(e)??{},s=(Array.isArray(t.fields)?t.fields:[]).map(ce).filter(a=>a!==null).sort((a,r)=>a.order-r.order||a.label.localeCompare(r.label));return{workspaceId:String(t.workspaceId??"").trim(),fields:s}}const pe={async listFields(e,t){const s=e.trim();if(!s)return[];const a=await y(ie,{p_workspace_id:s,p_session_ambiente_id:t?.trim()||null},R),r=b(a.prod_workspace_client_document_settings_json);return F(r).fields},async saveFields(e){const t=e.workspaceId.trim();if(!t)return[];const s=await w(re,{input:{workspaceId:t,sessionWorkspaceId:e.sessionAmbienteId?.trim()||null,fields:e.fields}},R),a=b(s.prod_workspace_client_document_settings_save_json);return F(a).fields},async saveClientDocuments(e){const t=e.workspaceId.trim(),s=e.workspaceClientId.trim();if(!t||!s)return!1;const a=e.documents.map(o=>{const l={templateId:o.templateId.trim(),value:o.value};return o.sync!==void 0&&(l.sync=o.sync),o.type!==void 0&&(l.type=o.type),o.fileUploadIds!==void 0&&(l.fileUploadIds=o.fileUploadIds),l}),r=await w(oe,{input:{workspaceId:t,workspaceClientId:s,sessionWorkspaceId:e.sessionWorkspaceId?.trim()||null,documents:a}},R);return T(b(r.prod_workspace_client_documentos_upsert_json))?.ok===!0}};function i(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)?e:null}function d(e){return Array.isArray(e)?e:[]}function n(e){if(e==null)return null;const t=String(e).trim();return t===""?null:t}function k(e){if(typeof e=="number"&&Number.isFinite(e))return e;if(typeof e=="string"&&e.trim()!==""){const t=Number(e);return Number.isFinite(t)?t:null}return null}function $(e){return e===!0||e==="true"}function _(e){if(typeof e!="string")return e;const t=e.trim();if(!t)return null;if(!t.startsWith("{")&&!t.startsWith("["))return e;try{return JSON.parse(t)}catch{return e}}function N(e){const t=_(e);return(Array.isArray(t)?t:t?[t]:[]).map(a=>i(a)).filter(a=>a!==null)}function q(e,t){if(!e||e.success!==!0){const s=d(e?.errorMessages).map(a=>String(a));throw new Error(s.length?s.join("; "):t)}}function J(e,t){const s=Array.isArray(e)?e[0]:e,a=i(s),r=i(_(a?.json))??a;if(!r||r.success!==!1)return;const c=d(r.errorMessages).map(o=>String(o).trim()).filter(Boolean).join("; ");throw new Error(n(r.message)??(c||t))}function C(e){if(!e)return null;const t=n(e.id);return t?{id:t,type:n(e.type),firstName:n(e.firstName),lastName:n(e.lastName),brandingName:n(e.brandingName),legalName:n(e.legalName),email:n(e.email),phone:n(e.phone),logoPath:n(e.logoPath)}:null}function W(e){const t=i(e);if(!t)return null;const s=n(t.id);return s?{id:s,key:n(t.key),url:n(t.url),createdAt:n(t.createdAt),deletedAt:n(t.deletedAt)}:null}function Q(e){switch((e??"").trim().toLowerCase()){case"empresa":case"legal_person":return"LEGAL_PERSON";case"pessoa":case"person":return"PERSON";default:return e?.trim()||"PERSON"}}const le=`
  query GetPendingApproval($workspaceId: UUID!) {
    __typename
    pendingApprovals(workspaceId: $workspaceId) {
      __typename
      success
      errorMessages
      payload {
        __typename
        inviteLinkName
        workspaceLink {
          __typename
          id
          status
          createdAt
          workspaceClient {
            __typename
            id
            type
            firstName
            lastName
            brandingName
            legalName
            email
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
    }
    facialRecognitionPending(selectedWorkspaceId: $workspaceId) {
      __typename
      success
      payload {
        __typename
        parentWorkspaceClient {
          __typename
          id
          type
          firstName
          lastName
          brandingName
          legalName
          email
        }
        workspaceClient {
          __typename
          id
          type
          firstName
          lastName
          brandingName
          legalName
          email
        }
        fileUpload {
          __typename
          id
          url
        }
        permissions {
          __typename
          id
          name
        }
      }
      errorMessages
    }
  }
`,de=`
  query GetWorkspacePendingApprovalsJson($workspaceId: uuid!) {
    __typename
    get_workspace_pending_approvals_json(args: { p_workspace_id: $workspaceId }) {
      __typename
      json
    }
  }
`,_e=`
  mutation SetWorkspaceClientFacialRecognitionStatus($clientId: UUID!, $status: String!) {
    __typename
    setWorkspaceClientFacialRecognitionStatus(workspaceClientId: $clientId, status: $status) {
      __typename
      success
      errorMessages
    }
  }
`,ue=`
  mutation AddWorkspaceClientPermissions(
    $workspaceId: uuid!
    $workspaceClientId: uuid!
    $userId: uuid!
    $permissionIds: jsonb!
  ) {
    __typename
    add_workspace_client_permissions_json(
      args: {
        p_workspace_id: $workspaceId
        p_workspace_client_id: $workspaceClientId
        p_user_id: $userId
        p_permission_ids: $permissionIds
      }
    ) {
      __typename
      json
    }
  }
`,me=`
  mutation AddWorkspaceClientPermissions(
    $workspaceId: String!
    $workspaceClientId: String!
    $userId: String!
    $permissionIds: Any!
  ) {
    __typename
    prod_add_workspace_client_permissions_json(
      p_workspace_id: $workspaceId
      p_workspace_client_id: $workspaceClientId
      p_user_id: $userId
      p_permission_ids: $permissionIds
    ) {
      __typename
      json
    }
  }
`,ye=`
  mutation RemoveWorkspaceClientPermissions(
    $userId: uuid!
    $workspaceId: uuid!
    $workspaceClientId: uuid!
    $permissionIds: jsonb!
  ) {
    __typename
    remove_workspace_client_permissions_json(
      args: {
        p_user_id: $userId
        p_workspace_id: $workspaceId
        p_workspace_client_id: $workspaceClientId
        p_permission_ids: $permissionIds
      }
    ) {
      __typename
      json
    }
  }
`,ke=`
  query GetClientsNoPagination(
    $ownerId: uuid
    $likeParam: String!
    $status: _varchar!
    $type: String
    $hierarchyType: _varchar
    $selectAllClients: Boolean
    $selectedparentclient: uuid
  ) {
    __typename
    getclients_v3_no_paginationjson(
      args: {
        selectedfilters: $likeParam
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
`,ge=`
  mutation GetClientsNoPagination(
    $ownerId: String!
    $likeParam: String!
    $status: Any!
    $type: String
    $hierarchyType: Any
    $selectAllClients: Boolean
    $selectedparentclient: String
  ) {
    __typename
    prod_getclients_v3_no_paginationjson(
      selectedfilters: $likeParam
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
`,Ie=`
  query CheckClientByEmail($email: String!, $ownerWorkspaceId: UUID!, $type: String!) {
    __typename
    workspace_client: checkClientByEmail(
      ownerWorkspaceId: $ownerWorkspaceId
      email: $email
      type: $type
    ) {
      __typename
      id
      ownerWorkspaceId
    }
  }
`,fe=`
  query CheckClientByPhone($phone: String!, $ownerWorkspaceId: uuid!, $type: String!) {
    __typename
    check_client_by_phone(
      args: { p_phone: $phone, p_owner_workspace_id: $ownerWorkspaceId, p_type: $type }
    ) {
      __typename
      json
    }
  }
`,Se=`
  query GetClientData($clientId: uuid!, $clientIdCore: UUID!) {
    __typename
    getclientbyidjson(args: { selectedclientid: $clientId }) {
      __typename
      json
    }
    groupsByClient(clientId: $clientIdCore) {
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
        total
        type {
          __typename
          id
          label
          slug
        }
        complement
      }
      errorMessages
    }
    recognitionSettingByWorkspaceClientId(workspaceClientId: $clientIdCore) {
      __typename
      success
      payload {
        __typename
        syncOption: recognitionOption
        requestManagerApproval
        status
        fileUpload {
          __typename
          id
          key
          url
          createdAt
          deletedAt
        }
        originalFileUpload {
          __typename
          id
          key
          url
          createdAt
          deletedAt
        }
      }
      errorMessages
    }
    facialRecognitionHistory(workspaceClientId: $clientIdCore) {
      __typename
      success
      payload {
        __typename
        changeType
        fileUploadId
        fileUpload {
          __typename
          id
          key
          url
        }
        workspaceClient {
          __typename
          id
          type
          firstName
          lastName
          brandingName
          legalName
        }
        responsibleWorkspace {
          __typename
          id
          type
          firstName
          lastName
          brandingName
          legalName
        }
        createdAt
      }
      errorMessages
    }
  }
`,Ce=`
  mutation UpdateUserLink(
    $inputWorkspaceClient: UUID!
    $inputCreatorUserId: UUID!
    $inputSenderWorkspace: UUID!
    $inputEmail: String!
    $inputType: String!
    $inputFirstName: String!
    $inputLastName: String!
    $inputLogoPath: String!
    $inputLegalName: String!
    $inputBrandingName: String!
    $inputAddress: String!
    $inputNumber: String!
    $inputCity: String!
    $inputZipCode: String!
    $inputComplement: String!
    $inputPermission: UUID!
    $inputEmailSync: String!
    $inputTypeSync: String!
    $inputFirstNameSync: String!
    $inputLastNameSync: String!
    $inputLogoPathSync: String!
    $inputEmailOptSync: String!
    $inputLegalNameSync: String!
    $inputBrandingNameSync: String!
    $inputAddressSync: String!
    $inputNumberSync: String!
    $inputCitySync: String!
    $inputZipCodeSync: String!
    $inputComplementSync: String!
    $inputOwnerWorkspaceSync: String!
    $inputPhone: String!
    $inputPhoneSync: String!
    $inputParentWorkspaceClient: UUID
    $inputPermissionRole: String!
    $inputDescription: String!
    $inputDescriptionSync: String!
    $inputCustomFields: String
    $inputDocuments: [WorkspaceClientUpdateInputDocumentInput!]
    $inputGroupIds: [UUID!]
    $workspaceClientRecognitionSettings: WorkspaceClientRecognitionSettingsInput
  ) {
    __typename
    UpdateWorkspaceClient_CORE(
      input: {
        id: $inputWorkspaceClient
        creatorUserId: $inputCreatorUserId
        senderWorkspaceId: $inputSenderWorkspace
        email: $inputEmail
        type: $inputType
        firstName: $inputFirstName
        lastName: $inputLastName
        logoPath: $inputLogoPath
        legalName: $inputLegalName
        brandingName: $inputBrandingName
        address: $inputAddress
        number: $inputNumber
        city: $inputCity
        zipCode: $inputZipCode
        complement: $inputComplement
        permission: $inputPermission
        emailSync: $inputEmailSync
        typeSync: $inputTypeSync
        firstNameSync: $inputFirstNameSync
        lastNameSync: $inputLastNameSync
        logoPathSync: $inputLogoPathSync
        emailOptSync: $inputEmailOptSync
        legalNameSync: $inputLegalNameSync
        brandingNameSync: $inputBrandingNameSync
        addressSync: $inputAddressSync
        numberSync: $inputNumberSync
        citySync: $inputCitySync
        zipCodeSync: $inputZipCodeSync
        complementSync: $inputComplementSync
        ownerWorkspaceSync: $inputOwnerWorkspaceSync
        phone: $inputPhone
        phoneSync: $inputPhoneSync
        parentWorkspaceClient: $inputParentWorkspaceClient
        permissionRole: $inputPermissionRole
        description: $inputDescription
        descriptionSync: $inputDescriptionSync
        customFields: $inputCustomFields
        groupIds: $inputGroupIds
        workspaceClientRecognitionSettings: $workspaceClientRecognitionSettings
      }
      inputDocuments: $inputDocuments
    ) {
      __typename
      success
      errorMessages
    }
  }
`,we=`
  query GetClientContractsJsonb($p_workspace_client_id: uuid!, $p_selected_workspace_id: uuid!) {
    __typename
    get_client_contracts_jsonb(
      args: {
        p_workspace_client_id: $p_workspace_client_id
        p_selected_workspace_id: $p_selected_workspace_id
      }
    ) {
      __typename
      json
    }
  }
`,$e=`
  query GetContractsByClient($clientId: UUID!) {
    __typename
    workspace_link_contract: contractsByClient(workspaceClientId: $clientId) {
      __typename
      id
      status
      priority
      startDate
      endDate
      payDay
      renovationDay
      workspace_link_contract_template: template {
        __typename
        id
        name
        workspace_link_contract_cycle_type: cycleType {
          __typename
          id
          name
        }
        value
        autoRenew
      }
      workspace {
        __typename
        id
        email
        firstName
        lastName
        brandingName
        legalName
        type
        phone
      }
    }
  }
`,Ae=`
  query GetClientAuthorizedAreasPassages(
    $p_workspace_client_id: uuid!
    $p_user_id: uuid!
    $p_workspace_id: uuid!
  ) {
    __typename
    get_workspace_client_authorized_areas_passages_json(
      args: {
        p_workspace_client_id: $p_workspace_client_id
        p_user_id: $p_user_id
        p_workspace_id: $p_workspace_id
      }
    ) {
      __typename
      json
    }
  }
`,Ne=`
  query GetRecurrentAuthorizationsByWorkspaceClient(
    $p_workspace_client_id: uuid!
    $p_limit: Int!
    $p_offset: Int!
  ) {
    __typename
    get_recurrent_authorizations_by_workspace_client_json(
      args: {
        p_workspace_client_id: $p_workspace_client_id
        p_limit: $p_limit
        p_offset: $p_offset
      }
    ) {
      __typename
      json
    }
  }
`,he=`
  query GetGroupsByClient($clientId: UUID!) {
    __typename
    groupsByClient(clientId: $clientId) {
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
        total
        type {
          __typename
          id
          label
          slug
        }
        complement
      }
      errorMessages
    }
  }
`,Te=`
  query GetClientTemplateCustomFields($args: getclienttemplatecustomfieldsjson_args!) {
    __typename
    getclienttemplatecustomfieldsjson(args: $args) {
      __typename
      json
    }
  }
`,Ee=`
  query ClientCustomFieldList($workspaceId: String!, $personType: String) {
    __typename
    prod_client_custom_field_list(p_workspace_id: $workspaceId, p_person_type: $personType) {
      __typename
      json
    }
  }
`,De=`
  query GetWorkspaceDocumentClientFields($workspaceId: UUID!) {
    __typename
    workspaceDocumentClientFields(workspaceId: $workspaceId) {
      __typename
      success
      payload {
        __typename
        id
        label
        templateId: clientDocumentTemplateId
        mandatory
        mandatoryFile
        mask
        order
        personType
        validationRegex
      }
      errorMessages
    }
  }
`,je=`
  query GetWorkspaceDocumentClients($workspaceId: UUID!, $clientId: UUID!) {
    __typename
    workspaceDocumentClients(selectedWorkspaceId: $workspaceId, workspaceClientId: $clientId) {
      __typename
      success
      payload {
        __typename
        id
        isSync: workspaceClientSync
        type
        value
        workspaceClientDocumentTemplateId
        workspaceClientDocumentTemplate {
          __typename
          label
          mandatory
          personType
        }
        workspaceClientDocumentFiles {
          __typename
          id
          createdAt
          updatedAt
          fileUploadId
          workspaceDocumentFileId
          workspaceClientDocumentId
        }
      }
      errorMessages
    }
  }
`,ve=`
  query GetWorkspaceClientTags($p_workspace_client_id: uuid!, $p_workspace_id: uuid!) {
    __typename
    get_workspace_client_tags_json(
      args: { p_workspace_client_id: $p_workspace_client_id, p_workspace_id: $p_workspace_id }
    ) {
      __typename
      json
    }
  }
`,I={endpoint:L.hailaJavaGraphqlEndpoint},Re=`
  query CheckClientByPhone($phone: String!, $ownerWorkspaceId: String!, $type: String!) {
    __typename
    prod_check_client_by_phone(
      p_phone: $phone
      p_owner_workspace_id: $ownerWorkspaceId
      p_type: $type
    ) {
      __typename
      json
    }
  }
`,be=`
  query GetClientContractsJsonb($p_workspace_client_id: String!, $p_selected_workspace_id: String!) {
    __typename
    prod_get_client_contracts_jsonb(
      p_workspace_client_id: $p_workspace_client_id
      p_selected_workspace_id: $p_selected_workspace_id
    ) {
      __typename
      json
    }
  }
`,Pe=`
  query GetClientAuthorizedAreasPassages(
    $p_workspace_client_id: String!
    $p_user_id: String!
    $p_workspace_id: String!
  ) {
    __typename
    prod_get_workspace_client_authorized_areas_passages_secure_json(
      p_workspace_client_id: $p_workspace_client_id
      p_user_id: $p_user_id
      p_workspace_id: $p_workspace_id
    ) {
      __typename
      json
    }
  }
`,We=`
  query GetRecurrentAuthorizationsByWorkspaceClient(
    $p_workspace_client_id: String!
    $p_limit: Int!
    $p_offset: Int!
  ) {
    __typename
    prod_get_recurrent_authorizations_by_workspace_client_json(
      p_workspace_client_id: $p_workspace_client_id
      p_limit: $p_limit
      p_offset: $p_offset
    ) {
      __typename
      json
    }
  }
`,Le=`
  query GetWorkspaceClientTags($p_workspace_client_id: String!, $p_workspace_id: String!) {
    __typename
    prod_get_workspace_client_tags_json(
      p_workspace_client_id: $p_workspace_client_id
      p_workspace_id: $p_workspace_id
    ) {
      __typename
      json
    }
  }
`,Ue=`
  mutation SetWorkspaceClientTag(
    $p_action: String!
    $p_id: uuid
    $p_workspace_id: uuid!
    $p_code: String!
    $p_workspace_client_id: uuid!
    $p_workspace_client_vehicle_id: uuid
    $p_status: String!
    $p_type: String!
  ) {
    __typename
    set_workspace_client_tag(
      args: {
        p_action: $p_action
        p_id: $p_id
        p_workspace_id: $p_workspace_id
        p_code: $p_code
        p_workspace_client_id: $p_workspace_client_id
        p_workspace_client_vehicle_id: $p_workspace_client_vehicle_id
        p_status: $p_status
        p_type: $p_type
      }
    ) {
      __typename
      json
    }
  }
`,Oe=`
  mutation SetWorkspaceClientTag(
    $p_action: String!
    $p_id: String
    $p_workspace_id: String!
    $p_code: String!
    $p_workspace_client_id: String!
    $p_workspace_client_vehicle_id: String
    $p_status: String!
    $p_type: String!
  ) {
    __typename
    prod_set_workspace_client_tag(
      p_action: $p_action
      p_id: $p_id
      p_workspace_id: $p_workspace_id
      p_code: $p_code
      p_workspace_client_id: $p_workspace_client_id
      p_workspace_client_vehicle_id: $p_workspace_client_vehicle_id
      p_status: $p_status
      p_type: $p_type
    ) {
      __typename
      json
    }
  }
`,M=`
  query ListRegistrationsBatchAddDrafts($selectedworkspaceid: uuid!, $selectedslug: String!) {
    __typename
    getonboardingdraftsbyworkspacejson(
      args: { selectedworkspaceid: $selectedworkspaceid, selectedslug: $selectedslug }
    ) {
      __typename
      json
    }
  }
`,z=`
  query ListRegistrationsBatchAddDrafts(
    $selectedworkspaceid: String!
    $selectedslug: String!
  ) {
    __typename
    prod_getonboardingdraftsbyworkspacejson(
      selectedworkspaceid: $selectedworkspaceid
      selectedslug: $selectedslug
    ) {
      __typename
      json
    }
  }
`,H=`
  mutation SaveRegistrationsBatchAddDraft(
    $p_id: uuid
    $p_slug: String!
    $p_payload: jsonb!
    $p_recipient_workspace: uuid
    $p_name: String!
    $p_reference_of: String!
    $p_valuetype: String!
  ) {
    __typename
    set_general_preference_json_v2(
      args: {
        p_id: $p_id
        p_slug: $p_slug
        p_payload: $p_payload
        p_recipient_workspace: $p_recipient_workspace
        p_name: $p_name
        p_reference_of: $p_reference_of
        p_valuetype: $p_valuetype
      }
    ) {
      __typename
      json
    }
  }
`,Ge=`
  query EnqueueCreateClientBatch($input: enqueuecreateclientbatchjson_args!) {
    __typename
    enqueuecreateclientbatchjson(args: $input) {
      __typename
      json
    }
  }
`,Be=`
  query EnqueueUpdateClientStatusBatch($input: enqueueupdateclientstatusbatchjson_args!) {
    __typename
    enqueueupdateclientstatusbatchjson(args: $input) {
      __typename
      json
    }
  }
`,Fe=`
  query EnqueueCreateClientBatch(
    $sessionworkspaceid: String
    $companyworkspaceclientid: String
    $items: Any
  ) {
    __typename
    prod_enqueuecreateclientbatchjson(
      sessionworkspaceid: $sessionworkspaceid
      companyworkspaceclientid: $companyworkspaceclientid
      items: $items
    ) {
      __typename
      json
    }
  }
`,qe=`
  query EnqueueUpdateClientStatusBatch(
    $sessionworkspaceid: String
    $status: String
    $workspace_clients_ids: Any
  ) {
    __typename
    prod_enqueueupdateclientstatusbatchjson(
      sessionworkspaceid: $sessionworkspaceid
      status: $status
      workspace_clients_ids: $workspace_clients_ids
    ) {
      __typename
      json
    }
  }
`,Je=`
  query GetProcessingQueueActionStatus($sessionworkspaceid: String!) {
    __typename
    prod_getprocessingqueueactionstatusjson(sessionworkspaceid: $sessionworkspaceid) {
      __typename
      json
    }
  }
`,Me=`
  query GetProcessingQueueActionStatus($sessionworkspaceid: uuid!) {
    __typename
    getprocessingqueueactionstatusjson(args: { sessionworkspaceid: $sessionworkspaceid }) {
      __typename
      json
    }
  }
`;function ze(e){return e?d(e.payload).map(s=>i(s)).filter(s=>s!==null).map(s=>{const a=i(s.workspaceLink);if(!a)return null;const r=n(a.id);if(!r)return null;const c=d(a.permissionWorkspaces).map(o=>i(i(o)?.permission)).filter(o=>o!==null).map(o=>n(o.name)).filter(o=>o!==null);return{id:r,inviteLinkName:n(s.inviteLinkName),status:n(a.status),createdAt:n(a.createdAt),client:C(i(a.workspaceClient)),senderWorkspace:C(i(a.senderWorkspace)),recipientWorkspace:C(i(a.recipientWorkspace)),permissionNames:c}}).filter(s=>s!==null):[]}function He(e){return e?d(e.payload).map(t=>i(t)).filter(t=>t!==null).map(t=>{const s=i(t.workspaceClient),a=i(t.parentWorkspaceClient),r=i(t.fileUpload);return{parentWorkspaceClient:C(a),workspaceClient:C(s),fileUploadId:n(r?.id),fileUploadUrl:n(r?.url),permissionNames:d(t.permissions).map(c=>n(i(c)?.name)).filter(c=>c!==null)}}):[]}function Ve(e){if(!e)return null;const t=n(e.id);if(!t)return null;const s=["citySync","emailSync","typeSync","phoneSync","addressSync","numberSync","complementSync","zipCodeSync","emailOptSync","lastNameSync","logoPathSync","firstNameSync","legalNameSync","descriptionSync","brandingNameSync","ownerWorkspaceSync"],a={};for(const p of s)a[p]=n(e[p]);const c=d(e.primaryLink).map(p=>i(p)).find(p=>p!==null),o=d(e.workspaceLinkPermissions).map(p=>i(p)).filter(p=>p!==null).map(p=>({id:n(p.id)??"",name:n(p.name)??""})).filter(p=>p.id!==""||p.name!==""),l=d(c?.permissions).map(p=>i(p)).filter(p=>p!==null).map(p=>({id:n(p.id)??"",name:n(p.name)??""})).filter(p=>p.id!==""||p.name!==""),m=l.length>0?l:o;return{id:t,type:n(e.type)??"PERSON",firstName:n(e.firstName),lastName:n(e.lastName),legalName:n(e.legalName),brandingName:n(e.brandingName),email:n(e.email),phone:n(e.phone),description:n(e.description),logoPath:n(e.logoPath),address:n(e.address),number:n(e.number),complement:n(e.complement),city:n(e.city),zipCode:n(e.zipCode),emailOpt:n(e.emailOpt),createdAt:n(e.createdAt),updatedAt:n(e.updatedAt),parentClient:n(e.parentClient),ownerWorkspaceId:n(e.ownerWorkspaceId),sync:a,primaryLinkStatus:n(c?.status),primaryLinkId:n(c?.id),permissions:m,customFields:Array.isArray(e.clientCustomFields)?e.clientCustomFields:[],raw:e}}function V(e){const t=n(e.id);if(!t)return null;const s=i(e.type);return{id:t,name:n(e.name)??"",categoryName:n(e.categoryName),complement:n(e.complement),activeDependents:k(e.activeDependents),inactiveDependents:k(e.inactiveDependents),totalDependents:k(e.totalDependents),typeLabel:n(s?.label),typeSlug:n(s?.slug)}}function Ke(e){return e?{option:n(e.syncOption??e.recognitionOption),requestManagerApproval:$(e.requestManagerApproval),status:n(e.status),fileUpload:W(e.fileUpload),originalFileUpload:W(e.originalFileUpload)}:null}function Qe(e){return d(e).map(t=>i(t)).filter(t=>t!==null).map(t=>({changeType:n(t.changeType)??"",fileUpload:W(t.fileUpload),workspaceClient:C(i(t.workspaceClient)),responsibleWorkspace:C(i(t.responsibleWorkspace)),createdAt:n(t.createdAt)}))}function xe(e){return{clientId:n(e.clientId)??n(e.workspaceClientId)??"",clientName:n(e.clientName)??n(e.displayName)??"",email:n(e.email)??"",phone:n(e.phone)??"",parentName:n(e.parentName)??"",permissionRole:n(e.permissionRole)??"",creatorName:n(e.creatorName)??"",creatorEmail:n(e.creatorEmail)??"",clientType:Q(n(e.clientType)),logoPath:n(e.logoPath)??n(e.logo_path)}}function Ye(e){return{clientId:n(e.clientId)??n(e.workspaceClientId)??"",clientName:n(e.clientName)??n(e.email)??"Sem nome",email:n(e.email)??"",clientType:Q(n(e.clientType)??n(e.type)),linkStatus:n(e.linkStatus)??n(e.status)??"",parentName:n(e.parentName)??"",permissionRole:n(e.permissionRole)??"",memberDescription:n(e.memberDescription)??""}}function K(e){const t=n(e.id)??n(e.contract_id)??n(e.contractId);if(!t)return null;const s=i(e.workspace_link_contract_template)??i(e.template)??i(e.workspaceLinkContractTemplate),a=i(s?.workspace_link_contract_cycle_type)??i(s?.cycleType),r=i(e.workspace)??i(e.contractedWorkspace)??i(e.workspaceByContractedworkspaceid);return{id:t,status:n(e.status)??n(e.contract_status)??"ACTIVE",priority:k(e.priority),startDate:n(e.startDate)??n(e.contract_start_date),endDate:n(e.endDate)??n(e.contract_end_date),payDay:k(e.payDay),renovationDay:k(e.renovationDay),templateId:n(s?.id),templateName:n(s?.name)??n(e.contract_template_name),cycleTypeName:n(a?.name),senderName:n(r?.brandingName)??n(r?.legalName)??n(e.contract_sender_name),value:k(s?.value)??k(e.value),creditExtension:te(e.contractDetails)}}function Ze(e,t){switch((e??"").trim()){case"reservation-direct":return t?"Titular de área privativa":"Titular de reserva";case"reservation-dependent":return t?"Dependente de área privativa":"Dependente de reserva";case"authorization-direct":return"Autorização pessoal direta";case"group-authorization-member":return"Autorização por ser membro de grupo";case"group-hierarchy-authorization":return"Autorização por ser membro de grupo filho";default:return(e??"").replaceAll("-"," ").replaceAll("_"," ")||"Acesso"}}function Xe(e){const t=i(_(e));return t?d(t.accessGrants??t.authorizations).map(a=>i(a)).filter(a=>a!==null).map((a,r)=>{const c=d(a.areas).map(u=>i(u)).filter(u=>u!==null),o=c[0],l=i(o?.occupationFormat)??i(o?.occupation_format),m=(n(l?.name)??"").trim().toLowerCase()==="private",p=n(a.accessReason)??n(a.authPath),S=i(a.workspaceLink),h=i(a.authorizingLink),A=i(a.groupLink),D=p==="group-authorization-member"||p==="group-hierarchy-authorization"?h??S:S,U=d(a.passages).map(u=>i(u)).filter(u=>u!==null).map(u=>({id:n(u.id)??"",name:n(u.name)??"",description:n(u.description)??n(u.deviceTypeName)??n(u.typeName)??null})).filter(u=>u.name!=="");return{id:n(a.id)??`grant-${r}`,rank:k(a.rank)??r,label:Ze(p,m),accessReason:p,groupLinkId:n(A?.id),authorizingLinkType:n(h?.linkType)??n(S?.linkType),status:n(D?.status)??n(S?.status),hasKeys:$(a.hasKeys),startDate:n(D?.startDate)??n(S?.startDate),endDate:n(D?.endDate)??n(S?.endDate),groupName:n(a.groupName),parentGroupName:n(a.parentGroupName),childGroupName:n(a.childGroupName),areas:c.map(u=>{const x=i(u.parentArea)??i(u.areaHierarchy)??i(d(u.areaHierarchy)[0]),Y=i(u.areaCategory)??i(u.area_category);return{id:n(u.id)??"",name:n(u.name)??"",categoryName:n(Y?.name),parentName:n(x?.name)}}),passages:U.map(u=>u.name),passageItems:U,isPrivateArea:m,isRecurrent:!1}}):[]}function et(e){const t=i(_(e)),s=Array.isArray(t?.authorizations)?t.authorizations:Array.isArray(t?.items)?t.items:Array.isArray(_(e))?_(e):[];return d(s).map(a=>i(a)).filter(a=>a!==null).map((a,r)=>{const c=i(a.workspaceLink)??a;return{id:n(a.id)??n(c.id)??`recurrent-${r}`,title:n(a.title)??n(a.linkTypeName)??"Autorização recorrente",status:n(c.status),startDate:n(c.startDate),endDate:n(c.endDate),recurrenceType:n(a.recurrenceType)??n(a.type),weekDays:d(a.weekDays).map(o=>n(o)).filter(o=>o!==null),excludeHolidays:$(a.excludeHolidays),areas:d(a.areas).map(o=>n(i(o)?.name)??n(o)).filter(o=>o!==null)}})}function tt(e){return e?d(e.payload).map(t=>i(t)).filter(t=>t!==null).map(t=>({id:n(t.id)??"",label:n(t.label)??"",templateId:n(t.templateId)??"",mandatory:$(t.mandatory),mandatoryFile:$(t.mandatoryFile),mask:n(t.mask),order:k(t.order)??0,personType:n(t.personType),validationRegex:n(t.validationRegex)})).filter(t=>t.id!=="").sort((t,s)=>t.order-s.order):[]}function nt(e){return d(e).map(t=>{const s=i(t);if(!s)return null;const a=n(s.fileUploadId)??"";return a?{id:n(s.id)??a,fileUploadId:a,url:n(s.url),name:n(s.name)}:null}).filter(t=>t!==null)}function at(e){return e?d(e.payload).map(t=>i(t)).filter(t=>t!==null).map(t=>{const s=i(t.workspaceClientDocumentTemplate);return{id:n(t.id)??"",value:n(t.value)??"",templateId:n(t.workspaceClientDocumentTemplateId)??n(s?.id),label:n(s?.label),mandatory:$(s?.mandatory),personType:n(s?.personType),sync:n(t.isSync)??"REQUESTED",files:nt(t.workspaceClientDocumentFiles)}}):[]}async function st(e){const t=new Map;for(const s of e)for(const a of s.files){if(a.url)continue;const r=t.get(a.fileUploadId)??[];r.push(a),t.set(a.fileUploadId,r)}t.size!==0&&await Promise.all([...t.entries()].map(async([s,a])=>{try{const r=await X.getFileUploadUrl(s);if(!r)return;for(const c of a)c.url=r}catch{}}))}function it(e){const t=i(_(e)),s=Array.isArray(t?.tags)?t.tags:Array.isArray(_(e))?_(e):[];return d(s).map(a=>i(a)).filter(a=>a!==null).map(a=>{const r=n(a.type)??"";return{id:n(a.id)??"",code:n(a.code)??"",type:r,status:n(a.status)??"ENABLED",displayName:n(a.displayName)??n(a.name)??r,imageUrl:n(a.imageUrl)??n(a.image_url),memberDescription:n(a.memberDescription)??n(a.workspaceClientMemberDescription),vehicleId:n(a.workspaceClientVehicleId)}}).filter(a=>a.id!==""||a.code!=="")}function rt(e){const t=i(_(e.payload))??e,s=n(e.id)??n(t.id);if(!s)return null;const a=d(t.items).map(r=>i(r)).filter(r=>r!==null).map((r,c)=>({id:n(r.id)??`item-${c}`,name:n(r.name)??"",email:n(r.email)??"",phone:n(r.phone)??"",type:n(r.type)??"PERSON"}));return{id:s,name:n(e.name)??n(t.name)??"Rascunho",updatedAt:n(e.updatedAt)??n(e.createdAt),companyWorkspaceClientId:n(t.companyWorkspaceClientId),companyDisplayName:n(t.companyDisplayName),items:a}}function ot(e){const t=i(_(e.payload))??e,s=n(e.id)??n(t.id);if(!s)return null;const a=d(t.items).map(o=>i(o)).filter(o=>o!==null).map(o=>({...Ye(o),status:n(o.status)??"draft"})),r=n(t.createdByFirstName),c=n(t.createdByLastName);return{id:s,name:n(e.name)??n(t.name)??"Rascunho",updatedAt:n(e.updatedAt)??n(e.createdAt),createdAt:n(t.createdAt)??n(e.createdAt),createdByName:[r,c].filter(Boolean).join(" ")||null,isUsed:(n(e.status)??n(t.status))==="used"||$(e.isUsed),items:a}}const ct=`
  query ClientDeviceDelivery($input: ProdGetWorkspaceClientProcessedDeviceLinkStatusJsonPInput) {
    prod_get_workspace_client_processed_device_link_status_json(p_input: $input) {
      json
    }
  }
`,pt=`
  mutation TransferWorkspaceByClient(
    $userId: uuid!
    $workspaceId: uuid!
    $targetClientId: uuid!
    $newOwnerClientId: uuid!
  ) {
    transferworkspacebyclient(
      args: {
        selecteduserid: $userId
        selectedworkspaceid: $workspaceId
        selectedtargetclientid: $targetClientId
        selectednewownerclientid: $newOwnerClientId
      }
    ) {
      json
    }
  }
`,lt=`
  mutation TransferWorkspaceByClient(
    $userId: String!
    $workspaceId: String!
    $targetClientId: String!
    $newOwnerClientId: String!
  ) {
    __typename
    prod_transferworkspacebyclient(
      selecteduserid: $userId
      selectedworkspaceid: $workspaceId
      selectedtargetclientid: $targetClientId
      selectednewownerclientid: $newOwnerClientId
    ) {
      __typename
      json
    }
  }
`,dt=`
  query GetClientOwnerHistory($type: String!, $customfields: jsonb) {
    getapplogbytypeandcustomfields(
      args: { selectedtype: $type, selectedcustomfields: $customfields }
    ) {
      json
    }
  }
`,_t=`
  query FnClientAppLog($type: String, $customFields: Any) {
    __typename
    fn_getapplogbytypeandcustomfields(type: $type, customFields: $customFields) {
      __typename
      json
    }
  }
`;function ut(e){return{id:n(e.id)??"",workspaceClientId:n(e.workspace_client_id),workspaceId:n(e.workspace_id),bridgeId:n(e.bridge_id),deviceId:n(e.device_id),deviceName:n(e.device_name),externalApiKeyId:n(e.external_api_key_id),recipientName:n(e.recipient_name),faceRecognition:n(e.face_recognition),linkStatus:n(e.link_status),startDate:n(e.start_date),endDate:n(e.end_date),sentToDevice:$(e.sent_to_device),isPhotoProcessed:$(e.is_photo_processed),sendFailureCount:k(e.send_failure_count)??0,lastSendFailureAt:n(e.last_send_failure_at),syncedAt:n(e.synced_at)}}function mt(e){const s=N(_(e))[0]??{},r=i(_(s.json))??i(s.payload)??s;return{items:d(r.items).map(o=>i(o)).filter(o=>o!==null).map(ut).filter(o=>o.id!=="")}}function P(e){const t=i(e)??{};return{name:n(t.name)??"",email:n(t.email)??""}}function yt(e){const t=i(e);if(!t)return null;const s=n(t.id);if(!s)return null;const a=i(_(t.data))??i(t.data)??{};return{id:s,occurredAt:n(t.occuredAt)??n(t.occurredAt)??n(t.created_at)??"",clientId:n(a.clientId)??"",oldOwner:P(a.oldOwner),newOwner:P(a.newOwner),responsible:P(a.responsible)}}function kt(e){return N(_(e)).flatMap(a=>{const r=_(a.json);return(Array.isArray(r)?r:r?[r]:[a]).map(yt)}).filter(a=>a!==null)}const gt={create_client_batch:"Criação de cadastros","7e8f9a0b-1c2d-4e5f-8a9b-0c1d2e3f4a5b":"Criação de cadastros",update_client_status_batch:"Remoção de cadastros","5a5868d0-5fb3-4463-a917-59ab45c847ce":"Remoção de cadastros"};function It(e){return d(e).map(t=>{const s=i(t),a=_(s?.json??t);return(Array.isArray(a)?a:a?[a]:[]).map(c=>i(c)).filter(c=>c!==null)}).flat().map(t=>{const s=n(t.actionKey)??n(t.actionId);return{id:n(t.id)??n(t.queueId)??"",batchId:n(t.batchId),actionId:n(t.actionId),actionLabel:(s?gt[s]:null)??n(t.actionLabel)??"Processamento",status:n(t.status)??"PENDING",message:n(t.message),total:k(t.total),completed:k(t.completed),failed:k(t.failed),pending:k(t.pending),percentComplete:k(t.percentComplete),createdAt:n(t.createdAt)}}).filter(t=>t.id!=="").sort((t,s)=>(s.createdAt??"").localeCompare(t.createdAt??""))}const Nt={async getPendingApprovals(e){const t=await y(le,{workspaceId:e}),s=i(t.pendingApprovals),a=i(t.facialRecognitionPending);return{invites:ze(s),facial:He(a),reportedInviteLinkTotal:null}},async getWorkspacePendingApprovalsJson(e){const t=await y(de,{workspaceId:e}),s=i(t.get_workspace_pending_approvals_json),a=i(_(s?.json)),r=d(a?.pendingApprovals),c=[];for(const o of r){const l=i(o);if(!l)continue;const m=i(l.workspace_client)??i(l.workspaceClient),S=d(m?.primaryLink).map(A=>i(A)).find(A=>A!==null),h=n(S?.id)??n(m?.id);h&&c.push({id:h,inviteLinkName:n(S?.inviteLinkName),status:n(S?.status),createdAt:n(S?.createdAt),client:C(m),senderWorkspace:C(i(S?.senderWorkspace))??C(i(l.senderWorkspace)),recipientWorkspace:C(i(S?.recipientWorkspace)),permissionNames:d(l.permissions).map(A=>n(i(A)?.name)).filter(A=>A!==null)})}return{invites:c,facial:[],reportedInviteLinkTotal:k(a?.total)}},async setFacialRecognitionStatus(e){const t=await w(_e,{clientId:e.clientId,status:e.status});q(i(t.setWorkspaceClientFacialRecognitionStatus),"Falha ao atualizar reconhecimento facial")},async removeWorkspaceClients(e){const t=e.map(s=>s.trim()).filter(Boolean);t.length&&await ee.removeClient(t)},async getClientsNoPagination(e){const t=g(f)==="java",s=await y(t?ge:ke,{ownerId:e.ownerId,likeParam:e.likeParam??"",status:e.status??se,type:e.type??null,hierarchyType:e.hierarchyType??"{}",selectAllClients:e.selectAllClients??!0,selectedparentclient:e.selectedParentClientId?.trim()?e.selectedParentClientId:null},t?{...I,timeoutMs:12e4}:{timeoutMs:12e4}),a=t?s.prod_getclients_v3_no_paginationjson:s.getclients_v3_no_paginationjson,r=d(a),c=[];for(const o of r){const l=i(o);if(!l)continue;const m=i(l.json)??l,p=xe(m);c.push(p)}return c},async searchBatchRemoveClients(e){return(await this.getClientsNoPagination({...e,status:e.status??"{ACCEPTED,PENDING}",hierarchyType:e.hierarchyType??"{}"})).map(s=>({clientId:s.clientId,clientName:s.clientName||s.email||"Sem nome",email:s.email,clientType:s.clientType,linkStatus:"",parentName:s.parentName,permissionRole:s.permissionRole,memberDescription:""})).filter(s=>s.clientId!=="")},async checkClientByEmail(e){const t=await y(Ie,{email:e.email,ownerWorkspaceId:e.ownerWorkspaceId,type:e.type});return n(i(t.workspace_client)?.id)},async checkClientByPhone(e){const t={phone:e.phone,ownerWorkspaceId:e.ownerWorkspaceId,type:e.type},s=g(f)==="java",a=await y(s?Re:fe,t,s?I:{}),r=s?a.prod_check_client_by_phone:a.check_client_by_phone,c=Array.isArray(r)?i(r[0]):i(r),o=i(_(c?.json));return d(o?.clients).map(l=>C(i(l))).filter(l=>l!==null)},async getClientData(e){const t=await y(Se,{clientId:e.clientId,clientIdCore:e.clientId}),s=i(d(t.getclientbyidjson)[0]),a=Ve(i(s?.json)??s),r=i(t.groupsByClient),c=d(r?.payload).map(p=>i(p)).filter(p=>p!==null).map(V).filter(p=>p!==null),o=Ke(i(i(t.recognitionSettingByWorkspaceClientId)?.payload)),l=i(t.facialRecognitionHistory),m=Qe(l?.payload);return{client:a,groups:c,recognition:o,recognitionHistory:m}},async updateWorkspaceClient(e){const t={inputWorkspaceClient:e.clientId,inputCreatorUserId:e.creatorUserId,inputSenderWorkspace:e.senderWorkspaceId,inputEmail:e.email,inputType:e.type,inputFirstName:e.firstName,inputLastName:e.lastName,inputLogoPath:e.logoPath,inputLegalName:e.legalName,inputBrandingName:e.brandingName,inputAddress:e.address,inputNumber:e.number,inputCity:e.city,inputZipCode:e.zipCode,inputComplement:e.complement,inputPermission:e.permission||ae,inputEmailSync:e.emailSync,inputTypeSync:e.typeSync,inputFirstNameSync:e.firstNameSync,inputLastNameSync:e.lastNameSync,inputLogoPathSync:e.logoPathSync,inputEmailOptSync:e.emailOptSync,inputLegalNameSync:e.legalNameSync,inputBrandingNameSync:e.brandingNameSync,inputAddressSync:e.addressSync,inputNumberSync:e.numberSync,inputCitySync:e.citySync,inputZipCodeSync:e.zipCodeSync,inputComplementSync:e.complementSync,inputOwnerWorkspaceSync:e.ownerWorkspaceSync,inputPhone:e.phone,inputPhoneSync:e.phoneSync,inputParentWorkspaceClient:e.parentWorkspaceClient,inputPermissionRole:e.permissionRole,inputDescription:e.description,inputDescriptionSync:e.descriptionSync,inputCustomFields:e.customFields,inputGroupIds:e.groupIds,workspaceClientRecognitionSettings:e.recognitionSettings};e.documents!==void 0&&(t.inputDocuments=e.documents);const s=await w(Ce,t);q(i(s.UpdateWorkspaceClient_CORE),"Falha ao atualizar cadastro")},async transferWorkspaceByClient(e){const t=g(f)==="java",s=await w(t?lt:pt,{userId:e.userId,workspaceId:e.workspaceId,targetClientId:e.targetClientId,newOwnerClientId:e.newOwnerClientId},t?I:{}),a=t?s.prod_transferworkspacebyclient:s.transferworkspacebyclient,r=Array.isArray(a)?i(a[0]):i(a),o=N(_(t?r?.json:a))[0]??null;if(!o)throw new Error("Falha ao alterar focal");const l=n(o.error);if(l)throw new Error(l)},async getClientOwnerChangeHistory(e){const t=g(Z)==="java",s=await y(t?_t:dt,t?{type:"WORKSPACE_OWNER_CHANGE",customFields:{clientId:e}}:{type:"WORKSPACE_OWNER_CHANGE",customfields:{clientId:e}},t?I:{});return kt(t?s.fn_getapplogbytypeandcustomfields:s.getapplogbytypeandcustomfields)},async getClientDeviceDeliveryStatus(e){const t=await y(ct,{input:{workspaceId:e.workspaceId,workspaceClientId:e.workspaceClientId,limit:e.limit??500}},{endpoint:L.hailaJavaGraphqlEndpoint,timeoutMs:45e3}),s=N(_(t.prod_get_workspace_client_processed_device_link_status_json))[0];return mt(s??null)},async getContractsByClient(e){const t=new Map,s=g(f,e.mode)==="java";try{const a=await y(s?be:we,{p_workspace_client_id:e.clientId,p_selected_workspace_id:e.workspaceId},s?{...I,timeoutMs:6e4}:{timeoutMs:6e4}),r=d(s?a.prod_get_client_contracts_jsonb:a.get_client_contracts_jsonb);for(const c of r){const o=i(c);if(o)for(const l of N(o.json??o)){const m=K(l);m&&t.set(m.id,m)}}}catch(a){s&&console.warn("registration.getContractsByClient: prod_get_client_contracts_jsonb falhou",a)}try{const a=await y($e,{clientId:e.clientId});for(const r of d(a.workspace_link_contract)){const c=i(r);if(!c)continue;const o=K(c);o&&!t.has(o.id)&&t.set(o.id,o)}}catch{}return[...t.values()]},async getClientAuthorizedAreasPassages(e){const t=g(f,e.mode)==="java",s=await y(t?Pe:Ae,{p_workspace_client_id:e.clientId,p_user_id:e.userId,p_workspace_id:e.workspaceId},t?{...I,timeoutMs:45e3}:{timeoutMs:45e3}),a=t?s.prod_get_workspace_client_authorized_areas_passages_secure_json:s.get_workspace_client_authorized_areas_passages_json,r=Array.isArray(a)?i(a[0]):i(a);return Xe(r?.json)},async getRecurrentAuthorizations(e){const t=g(f)==="java",s=await y(t?We:Ne,{p_workspace_client_id:e.clientId,p_limit:e.limit??10,p_offset:e.offset??0},t?{...I,timeoutMs:45e3}:{timeoutMs:45e3}),a=t?s.prod_get_recurrent_authorizations_by_workspace_client_json:s.get_recurrent_authorizations_by_workspace_client_json,r=Array.isArray(a)?i(a[0]):i(a);return et(r?.json)},async getGroupsByClient(e){const t=await y(he,{clientId:e}),s=i(t.groupsByClient);return d(s?.payload).map(a=>i(a)).filter(a=>a!==null).map(V).filter(a=>a!==null)},async getClientTemplateCustomFields(e){const t=g(f)==="java",s=await y(t?Ee:Te,t?{workspaceId:e.workspaceId,personType:e.personType}:{args:{selectedfilters:{personType:e.personType},selectedworkspaceid:e.workspaceId}},t?I:{}),a=d(t?s.prod_client_custom_field_list:s.getclienttemplatecustomfieldsjson),r=i(a[0]);return N(r?.json).map(c=>{const o=i(c.payload);return{name:n(c.name)??"",valueType:n(c.valueType)??"text",mandatory:$(c.mandatory??o?.mandatory),personType:n(c.personType)??n(o?.personType),templateId:n(c.id)??n(o?.templateId)??""}}).filter(c=>c.templateId!=="")},async getDocumentFields(e){const t=await y(De,{workspaceId:e});return tt(i(t.workspaceDocumentClientFields))},async getDocumentValues(e){const t=await y(je,{workspaceId:e.workspaceId,clientId:e.clientId}),s=at(i(t.workspaceDocumentClients));return await st(s),s},async saveClientDocuments(e){return pe.saveClientDocuments(e)},async getClientTags(e){const t=g(f)==="java",s=await y(t?Le:ve,{p_workspace_client_id:e.clientId,p_workspace_id:e.workspaceId},t?I:{}),a=t?s.prod_get_workspace_client_tags_json:s.get_workspace_client_tags_json,r=Array.isArray(a)?i(a[0]):i(a);return it(r?.json)},async setClientTag(e){const t=g(f)==="java",s=await w(t?Oe:Ue,{p_action:e.action,p_id:e.tagId??null,p_workspace_id:e.workspaceId,p_code:e.code,p_workspace_client_id:e.clientId,p_workspace_client_vehicle_id:e.vehicleId??null,p_status:e.status??"ENABLED",p_type:e.type},t?I:{}),a=t?s.prod_set_workspace_client_tag:s.set_workspace_client_tag,r=Array.isArray(a)?i(a[0]):i(a),c=i(_(r?.json));if(c&&c.success===!1)throw new Error(d(c.errorMessages).join("; ")||"Falha ao atualizar TAG")},async listBatchAddDrafts(e){const t=g(f)==="java",s=await y(t?z:M,{selectedworkspaceid:e,selectedslug:v},t?I:{}),a=t?s.prod_getonboardingdraftsbyworkspacejson:s.getonboardingdraftsbyworkspacejson,r=Array.isArray(a)?i(a[0]):i(a);return N(r?.json).map(rt).filter(c=>c!==null).sort((c,o)=>(o.updatedAt??"").localeCompare(c.updatedAt??""))},async listBatchRemoveDrafts(e){const t=g(f)==="java",s=await y(t?z:M,{selectedworkspaceid:e,selectedslug:j},t?I:{}),a=t?s.prod_getonboardingdraftsbyworkspacejson:s.getonboardingdraftsbyworkspacejson,r=Array.isArray(a)?i(a[0]):i(a);return N(r?.json).map(ot).filter(c=>c!==null&&!c.isUsed).sort((c,o)=>(o.updatedAt??"").localeCompare(c.updatedAt??""))},async saveBatchAddDraft(e){const t={kind:"registrations-batch-add",companyWorkspaceClientId:e.companyWorkspaceClientId,companyDisplayName:e.companyDisplayName,items:e.items.map(c=>({type:c.type,email:c.email,...c.name?{name:c.name}:{},...c.phone?{phone:c.phone}:{}}))};if(O==="java")return(await G.setGeneralPreference({id:e.draftId??null,slug:v,payload:t,name:e.name,referenceOf:"workspace",idReferenceOf:e.workspaceId,valueType:"json",sessionWorkspaceId:e.sessionWorkspaceId??e.workspaceId})).id;const s=await w(H,{p_id:e.draftId??null,p_slug:v,p_payload:t,p_recipient_workspace:e.workspaceId,p_name:e.name,p_reference_of:"workspace",p_valuetype:"json"}),a=i(s.set_general_preference_json_v2),r=i(_(a?.json));return n(r?.id)},async saveBatchRemoveDraft(e){const t=e.status??"draft",s={kind:"registrations-batch-remove",status:t,createdAt:new Date().toISOString(),createdByFirstName:e.createdByFirstName??null,createdByLastName:e.createdByLastName??null,items:e.items.map(o=>({workspaceClientId:o.clientId,displayName:o.clientName,...o.email?{email:o.email}:{},type:o.clientType,status:o.status,...o.parentName?{parentName:o.parentName}:{},...o.permissionRole?{permissionRole:o.permissionRole}:{},...o.memberDescription?{memberDescription:o.memberDescription}:{}}))};if(t==="used"&&(s.usedAt=new Date().toISOString(),s.usedByFirstName=e.createdByFirstName??null,s.usedByLastName=e.createdByLastName??null),O==="java")return(await G.setGeneralPreference({id:e.draftId??null,slug:j,payload:s,name:e.name,referenceOf:"workspace",idReferenceOf:e.workspaceId,valueType:"json",sessionWorkspaceId:e.sessionWorkspaceId??e.workspaceId})).id;const a=await w(H,{p_id:e.draftId??null,p_slug:j,p_payload:s,p_recipient_workspace:e.workspaceId,p_name:e.name,p_reference_of:"workspace",p_valuetype:"json"}),r=i(a.set_general_preference_json_v2),c=i(_(r?.json));return n(c?.id)},async enqueueCreateClientBatch(e){const t=g(f)==="java",s={sessionworkspaceid:e.sessionWorkspaceId,companyworkspaceclientid:e.companyWorkspaceClientId,items:e.items.map(m=>({type:m.type,email:m.email,...m.name?{name:m.name}:{},...m.phone?{phone:m.phone}:{}}))},a=await y(t?Fe:Ge,t?s:{input:s},t?I:{}),r=t?a.prod_enqueuecreateclientbatchjson:a.enqueuecreateclientbatchjson,c=Array.isArray(r)?i(r[0]):i(r),o=i(_(c?.json));return{success:o?.success!==!1,message:n(o?.message)??n(o?.error),enqueuedCount:k(o?.enqueuedCount)??k(o?.count)}},async enqueueUpdateClientStatusBatch(e){const t=e.clientIds.map(p=>p.trim()).filter(Boolean);if(!t.length)throw new Error("Selecione ao menos um cadastro");const s=g(f)==="java",a={sessionworkspaceid:e.sessionWorkspaceId,status:e.status,workspace_clients_ids:ne(t)},r=await y(s?qe:Be,s?a:{input:a},s?I:{}),c=s?r.prod_enqueueupdateclientstatusbatchjson:r.enqueueupdateclientstatusbatchjson,o=Array.isArray(c)?i(c[0]):i(c),l=i(_(o?.json));return{success:l?.success!==!1,message:n(l?.message)??n(l?.error),enqueuedCount:k(l?.enqueuedCount)??t.length}},async getProcessingQueueActionStatus(e){const t=g(f)==="java",s=await y(t?Je:Me,{sessionworkspaceid:e},t?I:{}),a=t?s.prod_getprocessingqueueactionstatusjson:s.getprocessingqueueactionstatusjson,r=Array.isArray(a)?i(a[0]):i(a);return It(r?.json)},async listRunningProcessingQueues(e){return this.getProcessingQueueActionStatus(e)},async addWorkspaceClientPermissions(e){const t=e.permissionIds.map(r=>r.trim()).filter(Boolean);if(!e.workspaceId||!e.workspaceClientId||!e.userId||t.length===0)throw new Error("Dados insuficientes para adicionar permissão");const s=g(f)==="java",a=await w(s?me:ue,{workspaceId:e.workspaceId,workspaceClientId:e.workspaceClientId,userId:e.userId,permissionIds:t},s?I:{});J(s?a.prod_add_workspace_client_permissions_json:a.add_workspace_client_permissions_json,"Falha ao adicionar permissão")},async removeWorkspaceClientPermissions(e){const t=e.permissionIds.map(a=>a.trim()).filter(Boolean);if(!e.workspaceId||!e.workspaceClientId||!e.userId||t.length===0)throw new Error("Dados insuficientes para remover permissão");const s=await w(ye,{userId:e.userId,workspaceId:e.workspaceId,workspaceClientId:e.workspaceClientId,permissionIds:t});J(s.remove_workspace_client_permissions_json,"Falha ao remover permissão")}};export{Nt as r};
