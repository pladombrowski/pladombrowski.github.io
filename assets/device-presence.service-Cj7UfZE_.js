import{aj as i,T as r}from"./index-B01zCJXG.js";const n={endpoint:r.hailaJavaGraphqlEndpoint,timeoutMs:3e4},c=`
  mutation SetDeviceHeartbeatTimeout(
    $deviceId: String!
    $seconds: Int!
    $sessionWorkspaceId: String
  ) {
    integrator_setDeviceHeartbeatTimeout(
      deviceId: $deviceId
      seconds: $seconds
      sessionWorkspaceId: $sessionWorkspaceId
    )
  }
`,p={async setHeartbeatTimeout(s,t,a){const o=a?.trim()||null,e=(await i(c,{deviceId:s,seconds:t,sessionWorkspaceId:o},n)).integrator_setDeviceHeartbeatTimeout;if(e?.success!==!0)throw new Error(e?.errorMessages?.[0]??"Falha ao atualizar a janela de alerta do dispositivo")}};export{p as d};
