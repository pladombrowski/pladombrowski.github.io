import{ak as p,U as d,al as m,aN as y,T as k}from"./index-D1Elu9vO.js";const c={endpoint:d.hailaJavaGraphqlEndpoint,timeoutMs:3e4},f=`
  query fetchInvites(
    $recipientId: uuid!
    $likeParam: String
    $offset: Int
    $status: _varchar
    $type: String
  ) {
    __typename
    getinvitesjson(
      args: {
        inputlikeparam: $likeParam
        inputworkspaceid: $recipientId
        inputoffset: $offset
        inputstatus: $status
        inputtype: $type
        inputlimit: 50
      }
    ) {
      __typename
      json
    }
  }
`,I=`
  mutation FetchInvites(
    $inputworkspaceid: String!
    $inputoffset: Int
    $inputstatus: Any
    $inputlikeparam: String
    $inputtype: String
  ) {
    __typename
    prod_getinvitesjson(
      inputworkspaceid: $inputworkspaceid
      inputoffset: $inputoffset
      inputstatus: $inputstatus
      inputlikeparam: $inputlikeparam
      inputtype: $inputtype
      inputlimit: 50
    ) {
      __typename
      json
    }
  }
`,g=`
  mutation UpdateRequestStatusWithResponse($id: UUID!, $status: String!) {
    updateRequestStatusWithResponse(workspaceLinkId: $id, status: $status) {
      success
      errorMessages
      payload {
        id
      }
    }
  }
`,$=`
  mutation InviteSettleWorkspaceLinks($input: Any) {
    invite_settleWorkspaceLinks(input: $input)
  }
`;function l(t){if(!t||typeof t!="object")return null;const e=t;return{id:String(e.id??""),email:e.email??null,phone:e.phone??null,type:e.type??null,firstName:e.firstName??null,lastName:e.lastName??null,brandingName:e.brandingName??null}}function S(t){const e=t.workspaceLinkType,n=Array.isArray(t.permissionWorkspaces)?t.permissionWorkspaces:[],s=[];for(const a of n){if(!a||typeof a!="object")continue;const r=a.permission?.name;typeof r=="string"&&r.trim()&&s.push(r)}const o=typeof t.type=="string"?t.type.trim():"";return{id:String(t.id??""),status:String(t.status??"PENDING"),startDate:t.startDate??null,endDate:t.endDate??null,createdAt:t.createdAt??null,statusNote:t.statusNote??null,typeName:e?.name??(o||null),workspaceClientId:t.workspaceClientId??null,workspaceLinkTypeId:t.workspaceLinkTypeId??null,senderWorkspace:l(t.senderWorkspace??t.creatorWorkspace),creatorWorkspace:l(t.creatorWorkspace),permissionNames:s}}const A={async fetchInvites(t,e=null,n){const s=e?`{${e}}`:null,o=n?.backend==="java"||m(y)==="java",a=o?await p(I,{inputworkspaceid:t,inputoffset:0,inputstatus:s,inputlikeparam:null,inputtype:null},c):await k(f,{recipientId:t,likeParam:null,offset:0,status:s,type:null}),i=o?a.prod_getinvitesjson:a.getinvitesjson;if(!Array.isArray(i)||i.length===0)return[];const r=i[0]?.json;return Array.isArray(r)?r.filter(u=>!!u&&typeof u=="object").map(S):[]},async settleWorkspaceLinks(t){const n=(await p($,{input:{workspaceLinkIds:t.ids,status:t.status}},c)).invite_settleWorkspaceLinks??null;if(!n||n.success!==!0){const a=Array.isArray(n?.errorMessages)?n.errorMessages.map(i=>String(i)):[];throw new Error(a[0]??"Falha ao processar os convites")}const s=n.payload??{};return{processedIds:Array.isArray(s.processedIds)?s.processedIds.map(a=>String(a)):[]}},async updateRequestStatus(t,e){const s=(await p(g,{id:t,status:e})).updateRequestStatusWithResponse;if(!s.success)throw new Error(s.errorMessages.join(", ")||"Nao foi possivel atualizar o convite.")}};export{A as i};
