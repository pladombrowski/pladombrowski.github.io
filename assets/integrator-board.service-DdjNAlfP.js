import{U as E,ak as h,aV as m,T as v,aI as B}from"./index-DdzHJTeS.js";import{p as y,s as P,c as D,B as p,d as _,e as O,f as I,g as w,h as $,r as A}from"./board.service-g7l0s_jD.js";const b={endpoint:E.hailaJavaGraphqlEndpoint,timeoutMs:3e4},S=`
  query IntegratorBoardList($input: Any) {
    integrator_boardList(input: $input)
  }
`,k=`
  query IntegratorBoardDetail($input: Any) {
    integrator_boardDetail(input: $input)
  }
`,N=`
  query IntegratorBoardAvailability($input: Any) {
    integrator_boardAvailability(input: $input)
  }
`,q=`
  query IntegratorBoardPostList($input: Any) {
    integrator_boardPostList(input: $input)
  }
`,G=`
  query IntegratorBoardPostDetail($input: Any) {
    integrator_boardPostDetail(input: $input)
  }
`,L=`
  query IntegratorBoardComments($input: Any) {
    integrator_boardComments(input: $input)
  }
`,W=`
  query IntegratorBoardTags($input: Any) {
    integrator_boardTags(input: $input)
  }
`,M=`
  query IntegratorBoardAudience($input: Any) {
    integrator_boardAudience(input: $input)
  }
`,C=`
  mutation IntegratorBoardSave($input: Any) {
    integrator_boardSave(input: $input)
  }
`,x=`
  mutation IntegratorBoardDelete($input: Any) {
    integrator_boardDelete(input: $input)
  }
`,V=`
  mutation IntegratorBoardPostSave($input: Any) {
    integrator_boardPostSave(input: $input)
  }
`,z=`
  mutation IntegratorBoardPostDelete($input: Any) {
    integrator_boardPostDelete(input: $input)
  }
`,Q=`
  mutation IntegratorBoardPostPin($input: Any) {
    integrator_boardPostPin(input: $input)
  }
`,j=`
  mutation IntegratorBoardTagSave($input: Any) {
    integrator_boardTagSave(input: $input)
  }
`,J=`
  mutation IntegratorBoardTagDelete($input: Any) {
    integrator_boardTagDelete(input: $input)
  }
`,U=`
  mutation IntegratorBoardCommentDelete($input: Any) {
    integrator_boardCommentDelete(input: $input)
  }
`;function r(t){return!!t&&typeof t=="object"&&!Array.isArray(t)}function l(t,a=""){return t==null?a:String(t)}function d(t){if(t==null)return null;const a=String(t).trim();return a||null}function u(t){return t===!0}function g(t){const a=r(t)?t:{};return{boardRead:u(a.boardRead),boardWrite:u(a.boardWrite)}}function H(t){return{id:l(t.id),firstName:d(t.firstName),lastName:d(t.lastName),email:d(t.email),phone:d(t.phone),name:d(t.name)}}function Y(t){return{id:l(t.id),name:l(t.name)}}function F(t){const a=r(t.payload)?t.payload:{},e=r(a.post)?a.post:a;return I(e)}function c(t){const a=r(t.payload)?t.payload:{};return l(a.id)}function f(t){if(t instanceof p)throw t;const a=[];t instanceof B?a.push(...t.graphqlErrors,t.message):t instanceof Error&&a.push(t.message);const e=a.join(" "),n=[];if(e.includes("invalid_cursor")&&n.push("invalid_cursor"),e.includes("too_many_tag_ids")&&n.push("too_many_tag_ids"),e.includes("tag_slug_conflict")&&n.push("tag_slug_conflict"),e.includes("ability not allowed")&&n.push("user_not_authorized"),n.length===0){const o=e.match(/\b(user_not_authorized|board_not_found|post_not_found|comment_not_found|tag_not_found|tag_slug_conflict|board_title_required|post_name_required|tag_name_required|invalid_input|invalid_settings|invalid_metadata|invalid_board_type|invalid_audience_target|invalid_audience_target_type|invalid_post_type|invalid_board_permission|board_view_permission_required|board_permissions_not_configured|audience_targets_required|post_type_payload_mismatch|poll_required|poll_options_required|event_required|invalid_event_end|post_type_cannot_change|poll_option_has_votes|poll_option_not_found|post_board_mismatch|invalid_cursor|too_many_tag_ids|could_not_set_\w+|could_not_delete_\w+|could_not_pin_post)\b/);o&&n.push(o[0])}throw n.length===0&&n.push("operation_failed"),new p(n)}async function s(t,a,e,n){try{const o=await v(t,{input:m(a,e)},b);return A(o,n)}catch(o){return f(o)}}async function i(t,a,e,n){try{const o=await h(t,{input:m(a,e)},b);return A(o,n)}catch(o){return f(o)}}const Z={async listBoards(t){const a=await s(S,{workspaceId:t.workspaceId},t.sessionWorkspaceId,"integrator_boardList"),e=r(a.payload)?a.payload:{},n=(Array.isArray(e.boards)?e.boards:[]).filter(r).map(_),o=(Array.isArray(e.permissions)?e.permissions:[]).filter(r).map($);return{boards:n,permissions:o,abilities:g(e.abilities),muralEnabled:u(e.muralEnabled)}},async getBoard(t){const a=await s(k,{boardId:t.boardId},t.sessionWorkspaceId,"integrator_boardDetail"),e=r(a.payload)?a.payload:{};if(!r(e.board))throw new p(["board_not_found"]);return _(e.board)},async getAvailability(t){const a=await s(N,{workspaceId:t.workspaceId},t.sessionWorkspaceId,"integrator_boardAvailability"),e=r(a.payload)?a.payload:{};return{muralEnabled:u(e.muralEnabled),abilities:g(e.abilities)}},async listPosts(t){const a=Math.min(50,Math.max(1,Math.trunc(t.first??20))),e=t.tagIds??[],n=t.after?.trim()?t.after:null,o=await s(q,{boardId:t.boardId,tagIds:e,first:a,after:n},t.sessionWorkspaceId,"integrator_boardPostList");return w(o)},async getPost(t){const a=await s(G,{postId:t.postId},t.sessionWorkspaceId,"integrator_boardPostDetail"),e=r(a.payload)?a.payload:{};if(!r(e.post))throw new p(["post_not_found"]);return I(e.post)},async listComments(t){const e=(await s(L,{postId:t.postId},t.sessionWorkspaceId,"integrator_boardComments")).payload;return Array.isArray(e)?e.filter(r).map(O):[]},async listTags(t){const e=(await s(W,{workspaceId:t.workspaceId},t.sessionWorkspaceId,"integrator_boardTags")).payload;return Array.isArray(e)?e.filter(r).map(y):[]},async listAudience(t){const a=Math.min(100,Math.max(1,Math.trunc(t.limit??25))),e=Math.max(0,Math.trunc(t.offset??0)),n=await s(M,{workspaceId:t.workspaceId,search:t.search?.trim()||null,limit:a,offset:e},t.sessionWorkspaceId,"integrator_boardAudience"),o=r(n.payload)?n.payload:{},T=(Array.isArray(o.clients)?o.clients:[]).filter(r).map(H),R=(Array.isArray(o.groups)?o.groups:[]).filter(r).map(Y);return{clients:T,groups:R,hasMore:u(o.hasMore)}},async setBoard(t){const{sessionWorkspaceId:a,...e}=t,n=await i(C,D(e),a,"integrator_boardSave"),o=r(n.payload)?n.payload:{};if(!r(o.board))throw new p(["could_not_set_board"]);return _(o.board)},async deleteBoard(t){const a=await i(x,{boardId:t.boardId},t.sessionWorkspaceId,"integrator_boardDelete");return c(a)},async setPost(t){const{sessionWorkspaceId:a,...e}=t,n=await i(V,P(e),a,"integrator_boardPostSave");return F(n)},async deletePost(t){const a=await i(z,{postId:t.postId},t.sessionWorkspaceId,"integrator_boardPostDelete");return c(a)},async setPostPinned(t){const a=await i(Q,{postId:t.postId,pinned:t.pinned},t.sessionWorkspaceId,"integrator_boardPostPin"),e=r(a.payload)?a.payload:{};return{id:l(e.id,t.postId),isPinned:typeof e.isPinned=="boolean"?e.isPinned:t.pinned,pinnedAt:d(e.pinnedAt)}},async setTag(t){const{sessionWorkspaceId:a,...e}=t,n=await i(j,{workspaceId:e.workspaceId,name:e.name,...e.id?.trim()?{id:e.id.trim()}:{}},a,"integrator_boardTagSave"),o=r(n.payload)?n.payload:{};return y(o)},async deleteTag(t){const a=await i(J,{tagId:t.tagId},t.sessionWorkspaceId,"integrator_boardTagDelete");return c(a)},async deleteComment(t){const a=await i(U,{commentId:t.commentId},t.sessionWorkspaceId,"integrator_boardCommentDelete");return c(a)}};export{Z as i};
