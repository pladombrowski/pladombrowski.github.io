import{aj as P,S as d,T as C}from"./index-CEGey3cY.js";function c(e){return!e||typeof e!="object"||Array.isArray(e)?null:e}function k(e){const t=c(e);if(t)return t;if(typeof e=="string"&&e.trim())try{return c(JSON.parse(e))}catch{return null}return null}function s(e){return typeof e=="number"&&Number.isFinite(e)?e:typeof e=="string"&&e.trim()&&Number.isFinite(Number(e))?Number(e):null}function n(e){return typeof e=="string"?e.trim():e==null?"":String(e).trim()}function u(e){return s(e)??0}function o(e){return Array.isArray(e)?e.map(c).filter(t=>!!t):[]}function _(e,t){const r=e[t];return Array.isArray(r)?r.map(a=>k(c(a)?.json)).filter(a=>!!a):[]}function g(e,t){return _(e,t)[0]??null}function D(e,t=""){return{id:n(e.id),planItemId:n(e.planItemId)||t,agreementItemId:n(e.agreementItemId),fromQuantity:u(e.fromQuantity),toQuantity:s(e.toQuantity),unitPrice:s(e.unitPrice),flatAmount:s(e.flatAmount),minCharge:s(e.minCharge),sortOrder:u(e.sortOrder)}}function E(e){const t=n(e.planItemId)||n(e.id);return t?{id:t,planId:n(e.planId),meterId:n(e.meterId)||null,meterSlug:n(e.meterSlug)||null,meterName:n(e.meterName)||null,skuSlug:n(e.skuSlug)||null,label:n(e.label)||n(e.name),pricingMode:n(e.pricingMode).toUpperCase(),packagePrice:s(e.packagePrice),includedQuantity:s(e.includedQuantity),overageUnitPrice:s(e.overageUnitPrice),floorPreviousBand:e.floorPreviousBand!==!1,sortOrder:u(e.sortOrder),status:n(e.status)||"ACTIVE",tiers:o(e.tiers).map(r=>D(r,t)).sort((r,a)=>r.sortOrder-a.sortOrder||r.fromQuantity-a.fromQuantity)}:null}function T(e){const t=n(e.id);if(!t)return null;const r=Array.isArray(e.permittedFlags)?e.permittedFlags.map(n).filter(Boolean):[];return{id:t,workspaceId:n(e.workspaceId),sourcePlanId:n(e.sourcePlanId)||null,slug:n(e.slug).toUpperCase(),name:n(e.name),description:n(e.description),status:n(e.status)||"ACTIVE",retailFixedMonthly:s(e.retailFixedMonthly),permittedFlags:r}}function L(e){const t=T(e);return t?{...t,items:o(e.items).map(r=>({id:n(r.id),label:n(r.label),meterId:n(r.meterId)||null,skuSlug:n(r.skuSlug)||null,pricingMode:n(r.pricingMode).toUpperCase(),sortOrder:u(r.sortOrder),required:r.required===!0})).filter(r=>r.id)}:null}function G(e){const t=E(e);return t?{...t,agreementItemId:n(e.agreementItemId),planItemId:n(e.planItemId)||t.id,quantity:u(e.quantity),totalValue:s(e.totalValue)??0,hailaDueValue:s(e.hailaDueValue)??0,required:e.required===!0}:null}function f(e){const t=e??{};return{planId:n(t.planId),planName:n(t.planName),retailFixedMonthly:s(t.retailFixedMonthly),retailPricingMode:n(t.retailPricingMode)||"ITEM",items:o(t.items).map(G).filter(r=>!!r).sort((r,a)=>r.sortOrder-a.sortOrder),totalValue:s(t.totalValue)??0,retailTotalValue:s(t.retailTotalValue)??0,hailaDueTotalValue:s(t.hailaDueTotalValue)??0,integratorMarginTotalValue:s(t.integratorMarginTotalValue)??0}}function O(e){if(!e||e.hasAgreement===!1)return null;const t=n(e.id);return t?{id:t,workspaceId:n(e.workspaceId),planId:n(e.planId),planName:n(e.planName),planSlug:n(e.planSlug),planDescription:n(e.planDescription),status:n(e.status),payDay:s(e.payDay),integratorWorkspaceId:n(e.integratorWorkspaceId)||null}:null}function $(e){const t=n(e.channel).toUpperCase();return{agreementId:n(e.agreementId),workspaceId:n(e.workspaceId),customerName:n(e.customerName)||n(e.name),customerEmail:n(e.customerEmail)||n(e.email),logoPath:n(e.logoPath)||null,channel:t==="VIA_INTEGRATOR"?"VIA_INTEGRATOR":"DIRECT",integratorWorkspaceId:n(e.integratorWorkspaceId)||null,integratorName:n(e.integratorName),planSlug:n(e.planSlug),monthlyValue:s(e.monthlyValue),hailaDueValue:s(e.hailaDueValue),payDay:s(e.payDay),dueAt:n(e.dueAt)||null,status:n(e.status).toUpperCase(),cycleId:n(e.cycleId)||null}}function S(e){const t=c(e)??{};return{overdue:u(t.overdue),cancelled:u(t.cancelled),active:u(t.active),averagePerLicense:s(t.averagePerLicense)??0,mrr:s(t.mrr)??0,hailaDueMrr:s(t.hailaDueMrr)??0}}function W(e){const t=e??{},r=c(t.metrics)??{},a=c(t.totals)??{};return{workspaceId:n(t.workspaceId),month:n(t.month),scope:n(t.scope)||"ALL",metrics:{direct:S(r.direct),viaIntegrator:S(r.viaIntegrator)},totals:{...S(a),licenseCount:u(a.licenseCount),monthlyValue:s(a.monthlyValue)??0,hailaDueValue:s(a.hailaDueValue)??0},licenses:o(t.licenses).map($).filter(i=>i.agreementId)}}function j(e){return{id:n(e.id),documentType:n(e.documentType),title:n(e.title),fileUploadId:n(e.fileUploadId),url:n(e.url)}}function R(e){return{...j(e),sortOrder:u(e.sortOrder),createdAt:n(e.createdAt)||null}}function V(e){return{cycleId:n(e.cycleId),invoice:n(e.invoice),startDate:n(e.startDate)||null,endDate:n(e.endDate)||null,dueAt:n(e.dueAt)||null,value:s(e.value),hailaDueValue:s(e.hailaDueValue),status:n(e.status).toUpperCase(),documents:o(e.documents).map(j)}}function q(e){return{id:n(e.id),text:n(e.text),authorUserId:n(e.authorUserId)||null,authorEmail:n(e.authorEmail),createdAt:n(e.createdAt)||null,updatedAt:n(e.updatedAt)||null}}function U(e){if(!e)return null;const t=n(e.agreementId);if(!t)return null;const r=c(e.customer)??{},a=c(e.plan)??{},i=c(e.integrator),p=c(e.activation)??{},m=c(e.contract)??{},I=n(e.channel).toUpperCase();return{agreementId:t,workspaceId:n(e.workspaceId),customer:{name:n(r.name),email:n(r.email),logoPath:n(r.logoPath)||null},status:n(e.status).toUpperCase(),plan:{id:n(a.id),slug:n(a.slug).toUpperCase(),name:n(a.name),description:n(a.description),workspaceId:n(a.workspaceId)},channel:I==="VIA_INTEGRATOR"?"VIA_INTEGRATOR":"DIRECT",integrator:i?{workspaceId:n(i.workspaceId),name:n(i.name),email:n(i.email)}:null,activation:{activatedAt:n(p.activatedAt)||null,activatedByUserId:n(p.activatedByUserId)||null,activatedByEmail:n(p.activatedByEmail)},payDay:s(e.payDay),observations:n(e.observations),summary:f(c(e.summary)),history:o(e.history).map(V),contract:{documents:o(m.documents).map(R),notes:o(m.notes).map(q)}}}function v(e){const t=e??{},r=c(t.metrics)??{};return{month:n(t.month),metrics:{overdue:u(r.overdue),cancelled:u(r.cancelled),active:u(r.active),averagePerLicense:s(r.averagePerLicense)??0,mrr:s(r.mrr)??0,retailMrr:s(r.retailMrr)??0},integrators:o(t.integrators).map(a=>({integratorWorkspaceId:n(a.integratorWorkspaceId),name:n(a.name),email:n(a.email),logoPath:n(a.logoPath)||null,overdueLicenses:u(a.overdueLicenses),cancelledLicenses:u(a.cancelledLicenses),activeLicenses:u(a.activeLicenses),monthlyValue:s(a.monthlyValue)??0,retailMonthlyValue:s(a.retailMonthlyValue)??0,dueAt:n(a.dueAt)||null,status:n(a.status).toUpperCase()})).filter(a=>a.integratorWorkspaceId)}}const F=["OK","NO_CONTRACTS","NO_INTEGRATOR_PLANS","UNMAPPED_ENTITLEMENTS","NO_COMPATIBLE_PLANS"],J=["WORKSPACE_TYPE","MISSING_METERS"];function y(e){return Array.isArray(e)?e.map(n).filter(Boolean):[]}function Q(e,t){const r=n(e);return F.includes(r)?r:t.length>0?"NO_COMPATIBLE_PLANS":"NO_CONTRACTS"}function x(e){const t=n(e);return J.includes(t)?t:null}function h(e){return{id:n(e.id),slug:n(e.slug),name:n(e.name)||n(e.slug),description:n(e.description),categories:y(e.categories),templates:y(e.templates),skuSlugs:y(e.skuSlugs)}}function K(e){return{contractId:n(e.contractId),templateName:n(e.templateName),skuSlug:n(e.skuSlug)||null,categoryName:n(e.categoryName)||null,meterSlug:n(e.meterSlug)||null,meterName:n(e.meterName)||null}}function H(e){return{skuSlug:n(e.skuSlug)||null,categories:y(e.categories),templates:y(e.templates)}}function Y(e){const t=L(e);return t?{...t,permitted:e.permitted!==!1,compatible:e.compatible===!0,incompatibleReason:x(e.incompatibleReason),missingMeters:o(e.missingMeters).map(h)}:null}function b(e){const t=e??{},r=o(t.plans).map(Y).filter(i=>!!i),a=y(t.compatiblePlanIds);return{clientWorkspaceId:n(t.clientWorkspaceId),clientWorkspaceName:n(t.clientWorkspaceName),requestedIntegratorWorkspaceId:n(t.requestedIntegratorWorkspaceId)||null,integratorWorkspaceId:n(t.integratorWorkspaceId),integratorWorkspaceName:n(t.integratorWorkspaceName),integratorSource:n(t.integratorSource),workspaceTypeFlag:n(t.workspaceTypeFlag)||null,canManageCatalog:t.canManageCatalog===!0,reason:Q(t.reason,r),contracts:o(t.contracts).map(K),requiredMeters:o(t.requiredMeters).map(h),unmappedEntitlements:o(t.unmappedEntitlements).map(H),plans:r,compatiblePlanIds:a.length>0?a:r.filter(i=>i.compatible).map(i=>i.id)}}function z(e){const t=e??{};return{planId:n(t.planId),planSlug:n(t.planSlug),planName:n(t.planName),createdPlan:t.createdPlan===!0,integratorWorkspaceId:n(t.integratorWorkspaceId),integratorWorkspaceName:n(t.integratorWorkspaceName),addedMeters:o(t.addedMeters).map(h),missingBefore:o(t.missingBefore).map(h),missingAfter:o(t.missingAfter).map(h),complete:t.complete===!0}}function X(e){return e.missingMeters.map(t=>t.name||t.slug).filter(Boolean)}function Pe(e){if(!e)return"";const t=[];if(t.push(`Cliente: ${e.clientWorkspaceName||e.clientWorkspaceId}`),t.push(`Ambiente: ${e.integratorWorkspaceName||e.integratorWorkspaceId}`),t.push(`Motivo: ${e.reason}`),e.requiredMeters.length>0){t.push("Métricas obrigatórias:");for(const r of e.requiredMeters){const a=r.categories.length>0?` (${r.categories.join(", ")})`:"";t.push(`- ${r.slug} — ${r.name}${a}`)}}if(e.unmappedEntitlements.length>0){t.push("SKUs sem métrica:");for(const r of e.unmappedEntitlements)t.push(`- ${r.skuSlug??"(sem SKU)"}`)}for(const r of e.plans){const a=X(r);a.length>0&&t.push(`${r.slug}: falta ${a.join(", ")}`)}return t.join(`
`)}const Z="94af670c-4c96-4683-86a9-6cb9280c248f";function Ae(e){return(e??"").trim()===Z}function w(e){return typeof e=="string"?e.trim():e==null?"":String(e).trim()}function A(e){if(!e)throw new Error("O servidor não retornou o resultado da alteração.");if(e.success===!1){const t=e.errorMessages,r=Array.isArray(t)?t.map(a=>String(a)).filter(Boolean).join(`
`):w(t);throw new Error(r||"Não foi possível salvar a alteração de cobrança.")}return c(e.payload)??e}const l={endpoint:C.hailaJavaGraphqlEndpoint,timeoutMs:3e4},ee=`
  query GetBillingWorkspaceAgreement($input: ProdGetBillingWorkspaceAgreementJsonPInput) {
    prod_get_billing_workspace_agreement_json(p_input: $input) {
      json
    }
  }
`,te=`
  query GetBillingPlans($filters: ProdGetBillingPlansJsonPFiltersInput) {
    prod_get_billing_plans_json(p_filters: $filters) {
      json
    }
  }
`,ne=`
  query GetBillingPlanItems($filters: ProdGetBillingPlanItemsJsonPFiltersInput) {
    prod_get_billing_plan_items_json(p_filters: $filters) {
      json
    }
  }
`,re=`
  query GetBillingMeters {
    prod_get_billing_meters {
      id
      slug
      name
      description
    }
  }
`,ae=`
  query GetBillingAgreements($filters: ProdGetBillingAgreementsJsonPFiltersInput) {
    prod_get_billing_agreements_json(p_filters: $filters) {
      json
    }
  }
`,ie=`
  query GetBillingFeatureSkus {
    billing_featureSkus
  }
`,se=`
  query GetBillingEligiblePlans($input: ProdGetBillingEligiblePlansForWorkspaceJsonPInput) {
    prod_get_billing_eligible_plans_for_workspace_json(p_input: $input) {
      json
    }
  }
`,le=`
  query GetBillingPlanCompatibility($input: ProdGetBillingPlanCompatibilityJsonPInput) {
    prod_get_billing_plan_compatibility_json(p_input: $input) {
      json
    }
  }
`,oe=`
  mutation BillingAdminFixPlanCompatibility($input: ProdBillingAdminFixPlanCompatibilityJsonPInput) {
    prod_billing_admin_fix_plan_compatibility_json(p_input: $input) {
      json
    }
  }
`,ce=`
  query GetBillingPlanWorkspaceQuote($input: ProdGetBillingPlanWorkspaceQuoteJsonPInput) {
    prod_get_billing_plan_workspace_quote_json(p_input: $input) {
      json
    }
  }
`,ue=`
  query GetBillingAgreementQuote($input: ProdGetBillingAgreementQuoteJsonPInput) {
    prod_get_billing_agreement_quote_json(p_input: $input) {
      json
    }
  }
`,pe=`
  query GetBillingLicenseDetails($agreementId: String) {
    prod_get_billing_license_details_json(p_agreement_id: $agreementId) {
      json
    }
  }
`,de=`
  query GetBillingWorkspaceLicensesDashboard($input: ProdGetBillingWorkspaceLicensesDashboardJsonPInput) {
    prod_get_billing_workspace_licenses_dashboard_json(p_input: $input) {
      json
    }
  }
`,ge=`
  query GetBillingIntegratorsDashboard($filters: ProdGetBillingIntegratorsDashboardJsonPFiltersInput) {
    prod_get_billing_integrators_dashboard_json(p_filters: $filters) {
      json
    }
  }
`,me=`
  query GetBillingPlans($filters: {argType}) {
    prod_get_billing_plans_json(p_filters: $filters) {
      json
    }
  }
`,_e=`
  query GetBillingPlanItems($filters: {argType}) {
    prod_get_billing_plan_items_json(p_filters: $filters) {
      json
    }
  }
`,Ie=`
  mutation SetBillingPlan($input: {argType}) {
    prod_set_billing_plan_json(p_input: $input) {
      json
    }
  }
`,N=`
  mutation SetBillingAgreement($input: {argType}) {
    prod_set_billing_agreement_json(p_input: $input) {
      json
    }
  }
`,fe=`
  mutation SetBillingAgreementItems($input: ProdSetBillingAgreementItemsJsonPInput) {
    prod_set_billing_agreement_items_json(p_input: $input) {
      json
    }
  }
`;async function B(e,t,r){return d(e.replace("{argType}",t),r,{endpoint:C.hailaJavaGraphqlEndpoint})}function M(e){const t=/^(\d{4})-(\d{2})/.exec(e.trim());return t?`${t[1]}-${t[2]}-01`:e}const he={async getWorkspaceAgreement(e){if(!e)return null;try{const t=await d(ee,{input:{workspaceId:e}},l);return O(g(t,"prod_get_billing_workspace_agreement_json"))}catch{return null}},async getPlans(e){const t={status:["ACTIVE"],limit:1e3},r=e?.trim();r&&(t.workspaceId=r);try{const a=await d(te,{filters:t},l);return _(a,"prod_get_billing_plans_json").map(T).filter(i=>!!i)}catch{return[]}},async getPlanItems(e){const t=e?.trim()??"",r=t?{planId:t,status:["ACTIVE"],limit:1e3}:{status:["ACTIVE"],limit:1e3};try{const a=await d(ne,{filters:r},l),i=_(a,"prod_get_billing_plan_items_json").map(E).filter(p=>!!p);return t?i.filter(p=>p.planId===t):i}catch{return[]}},async getMeters(){try{const e=await d(re,{},l);return o(e.prod_get_billing_meters).map(t=>({id:n(t.id),slug:n(t.slug),name:n(t.name),description:n(t.description)})).filter(t=>t.id)}catch{return[]}},async getAgreements(e){const t={},r=e?.trim();r&&(t.workspaceId=r);try{const a=await d(ae,{filters:t},l);return _(a,"prod_get_billing_agreements_json").map(i=>{const p=n(i.id);if(!p)return null;const m=Array.isArray(i.pendingSkuSlugs)?i.pendingSkuSlugs:[];return{id:p,workspaceId:n(i.workspaceId),planSlug:n(i.planSlug),pendingSkuSlugs:m.map(I=>String(I).trim().toLowerCase()).filter(Boolean)}}).filter(i=>!!i)}catch{return[]}},async getSessionCondoPlanItems(e){const t=e.trim();if(!t)return[];const a=(await this.getPlans(t)).find(i=>i.slug.toUpperCase()==="CONDO"&&i.status.toUpperCase()==="ACTIVE");return a?this.getPlanItems(a.id):[]},async getClientPendingSkuSlugs(e){const t=e.trim();if(!t)return new Set;const r=await this.getAgreements(t);for(const a of r)if(a.planSlug.toUpperCase()==="CONDO")return new Set(a.pendingSkuSlugs);return new Set},async getFeatureSkuMappings(){try{const e=await d(ie,{},l),t=k(e.billing_featureSkus);if(!t||t.success!==!0)return{};const r=Array.isArray(t.payload)?t.payload:[],a={};for(const i of r){const p=k(i)??c(i);if(!p)continue;const m=String(p.templateId??"").trim(),I=String(p.skuSlug??"").trim();m&&I&&(a[m]=I)}return a}catch{return{}}},async getEligiblePlans(e,t){if(!e||!t)return[];const r=await d(se,{input:{clientWorkspaceId:e,integratorWorkspaceId:t}},l);return _(r,"prod_get_billing_eligible_plans_for_workspace_json").map(L).filter(a=>!!a)},async getPlanCompatibility(e,t){const r={clientWorkspaceId:e},a=(t??"").trim();if(a&&(r.integratorWorkspaceId=a),!e)return b(null);const i=await d(le,{input:r},l);return b(g(i,"prod_get_billing_plan_compatibility_json"))},async fixPlanCompatibility(e){const t={clientWorkspaceId:e.clientWorkspaceId},r=(e.integratorWorkspaceId??"").trim();r&&(t.integratorWorkspaceId=r),e.planId&&(t.planId=e.planId),e.planName&&(t.planName=e.planName),e.planSlug&&(t.planSlug=e.planSlug),e.planDescription&&(t.planDescription=e.planDescription);const a=await P(oe,{input:t},l);return z(A(g(a,"prod_billing_admin_fix_plan_compatibility_json")))},async getPlanWorkspaceQuote(e){if(!e.workspaceId||!e.planId)return f(null);const t=await d(ce,{input:{workspaceId:e.workspaceId,planId:e.planId,selectedPlanItemIds:e.selectedPlanItemIds??[]}},l);return f(g(t,"prod_get_billing_plan_workspace_quote_json"))},async getAgreementQuote(e){if(!e)return f(null);try{const t=await d(ue,{input:{agreementId:e}},l);return f(g(t,"prod_get_billing_agreement_quote_json"))}catch{return f(null)}},async getLicenseDetails(e){if(!e)return null;const t=await d(pe,{agreementId:e},l);return U(g(t,"prod_get_billing_license_details_json"))},async getLicensesDashboard(e){const t=await d(de,{input:{workspaceId:e.workspaceId,scope:e.scope,month:M(e.month),...e.search.trim()?{search:e.search.trim()}:{}}},l);return W(g(t,"prod_get_billing_workspace_licenses_dashboard_json"))},async getIntegratorsDashboard(e){const t=await d(ge,{filters:{month:M(e.month),...e.search?.trim()?{search:e.search.trim()}:{}}},l);return v(g(t,"prod_get_billing_integrators_dashboard_json"))},async cancelLicense(e){const t=await P(N.replace("{argType}","ProdSetBillingAgreementJsonPInput"),{input:{id:e,status:"CANCELLED",endDate:new Date().toISOString()}},l);A(g(t,"prod_set_billing_agreement_json"))},async createAgreementFromPlan(e){const t=await P(N.replace("{argType}","ProdSetBillingAgreementJsonPInput"),{input:{workspaceId:e.workspaceId,planId:e.planId,planWorkspaceId:e.planWorkspaceId,integratorWorkspaceId:e.integratorWorkspaceId,selectedPlanItemIds:e.selectedPlanItemIds,payDay:e.payDay,startDate:e.startDate??new Date().toISOString(),activate:!0}},l),r=A(g(t,"prod_set_billing_agreement_json"));return n(r.id)},async setAgreementItems(e){const t=await P(fe,{input:{agreementId:e.agreementId,replace:!0,items:e.items}},l);A(g(t,"prod_set_billing_agreement_items_json"))},async listPlans(e){const t=await B(me,"ProdGetBillingPlansJsonPFiltersInput",{filters:{status:["ACTIVE"],workspaceId:e,limit:1e3}});return _(t,"prod_get_billing_plans_json").map(T).filter(r=>!!r?.id)},async listPlanItems(e){const t=await B(_e,"ProdGetBillingPlanItemsJsonPFiltersInput",{filters:{planId:e,status:["ACTIVE"],limit:1e3}});return _(t,"prod_get_billing_plan_items_json").map(E).filter(r=>!!r?.id)},async createPlan(e){const t=await P(Ie.replace("{argType}","ProdSetBillingPlanJsonPInput"),{input:{workspaceId:e.workspaceId,name:e.name,slug:e.slug,description:e.description,status:"ACTIVE"}},l);A(g(t,"prod_set_billing_plan_json"))}};export{Z as H,Pe as a,he as b,X as c,Ae as i};
