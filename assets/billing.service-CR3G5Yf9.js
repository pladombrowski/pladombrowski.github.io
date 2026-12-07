import{aj as P,S as d,T as G}from"./index-BaC7Mx3l.js";function o(e){return!e||typeof e!="object"||Array.isArray(e)?null:e}function E(e){const t=o(e);if(t)return t;if(typeof e=="string"&&e.trim())try{return o(JSON.parse(e))}catch{return null}return null}function i(e){return typeof e=="number"&&Number.isFinite(e)?e:typeof e=="string"&&e.trim()&&Number.isFinite(Number(e))?Number(e):null}function n(e){return typeof e=="string"?e.trim():e==null?"":String(e).trim()}function u(e){return i(e)??0}function c(e){return Array.isArray(e)?e.map(o).filter(t=>!!t):[]}function _(e,t){const r=e[t];return Array.isArray(r)?r.map(s=>E(o(s)?.json)).filter(s=>!!s):[]}function g(e,t){return _(e,t)[0]??null}function C(e,t=""){return{id:n(e.id),planItemId:n(e.planItemId)||t,agreementItemId:n(e.agreementItemId),fromQuantity:u(e.fromQuantity),toQuantity:i(e.toQuantity),unitPrice:i(e.unitPrice),flatAmount:i(e.flatAmount),minCharge:i(e.minCharge),sortOrder:u(e.sortOrder)}}function S(e){const t=n(e.planItemId)||n(e.id);return t?{id:t,planId:n(e.planId),meterId:n(e.meterId)||null,meterSlug:n(e.meterSlug)||null,meterName:n(e.meterName)||null,skuSlug:n(e.skuSlug)||null,label:n(e.label)||n(e.name),pricingMode:n(e.pricingMode).toUpperCase(),packagePrice:i(e.packagePrice),includedQuantity:i(e.includedQuantity),overageUnitPrice:i(e.overageUnitPrice),floorPreviousBand:e.floorPreviousBand!==!1,sortOrder:u(e.sortOrder),status:n(e.status)||"ACTIVE",tiers:c(e.tiers).map(r=>C(r,t)).sort((r,s)=>r.sortOrder-s.sortOrder||r.fromQuantity-s.fromQuantity)}:null}function k(e){const t=n(e.id);if(!t)return null;const r=Array.isArray(e.permittedFlags)?e.permittedFlags.map(n).filter(Boolean):[];return{id:t,workspaceId:n(e.workspaceId),sourcePlanId:n(e.sourcePlanId)||null,slug:n(e.slug).toUpperCase(),name:n(e.name),description:n(e.description),status:n(e.status)||"ACTIVE",retailFixedMonthly:i(e.retailFixedMonthly),permittedFlags:r}}function L(e){const t=k(e);return t?{...t,items:c(e.items).map(r=>({id:n(r.id),label:n(r.label),meterId:n(r.meterId)||null,skuSlug:n(r.skuSlug)||null,pricingMode:n(r.pricingMode).toUpperCase(),sortOrder:u(r.sortOrder),required:r.required===!0})).filter(r=>r.id)}:null}function D(e){const t=S(e);return t?{...t,agreementItemId:n(e.agreementItemId),planItemId:n(e.planItemId)||t.id,quantity:u(e.quantity),totalValue:i(e.totalValue)??0,hailaDueValue:i(e.hailaDueValue)??0,required:e.required===!0}:null}function f(e){const t=e??{};return{planId:n(t.planId),planName:n(t.planName),retailFixedMonthly:i(t.retailFixedMonthly),retailPricingMode:n(t.retailPricingMode)||"ITEM",items:c(t.items).map(D).filter(r=>!!r).sort((r,s)=>r.sortOrder-s.sortOrder),totalValue:i(t.totalValue)??0,retailTotalValue:i(t.retailTotalValue)??0,hailaDueTotalValue:i(t.hailaDueTotalValue)??0,integratorMarginTotalValue:i(t.integratorMarginTotalValue)??0}}function O(e){if(!e||e.hasAgreement===!1)return null;const t=n(e.id);return t?{id:t,workspaceId:n(e.workspaceId),planId:n(e.planId),planName:n(e.planName),planSlug:n(e.planSlug),planDescription:n(e.planDescription),status:n(e.status),payDay:i(e.payDay),integratorWorkspaceId:n(e.integratorWorkspaceId)||null}:null}function $(e){const t=n(e.channel).toUpperCase();return{agreementId:n(e.agreementId),workspaceId:n(e.workspaceId),customerName:n(e.customerName)||n(e.name),customerEmail:n(e.customerEmail)||n(e.email),logoPath:n(e.logoPath)||null,channel:t==="VIA_INTEGRATOR"?"VIA_INTEGRATOR":"DIRECT",integratorWorkspaceId:n(e.integratorWorkspaceId)||null,integratorName:n(e.integratorName),planSlug:n(e.planSlug),monthlyValue:i(e.monthlyValue),hailaDueValue:i(e.hailaDueValue),payDay:i(e.payDay),dueAt:n(e.dueAt)||null,status:n(e.status).toUpperCase(),cycleId:n(e.cycleId)||null}}function h(e){const t=o(e)??{};return{overdue:u(t.overdue),cancelled:u(t.cancelled),active:u(t.active),averagePerLicense:i(t.averagePerLicense)??0,mrr:i(t.mrr)??0,hailaDueMrr:i(t.hailaDueMrr)??0}}function R(e){const t=e??{},r=o(t.metrics)??{},s=o(t.totals)??{};return{workspaceId:n(t.workspaceId),month:n(t.month),scope:n(t.scope)||"ALL",metrics:{direct:h(r.direct),viaIntegrator:h(r.viaIntegrator)},totals:{...h(s),licenseCount:u(s.licenseCount),monthlyValue:i(s.monthlyValue)??0,hailaDueValue:i(s.hailaDueValue)??0},licenses:c(t.licenses).map($).filter(a=>a.agreementId)}}function M(e){return{id:n(e.id),documentType:n(e.documentType),title:n(e.title),fileUploadId:n(e.fileUploadId),url:n(e.url)}}function V(e){return{...M(e),sortOrder:u(e.sortOrder),createdAt:n(e.createdAt)||null}}function W(e){return{cycleId:n(e.cycleId),invoice:n(e.invoice),startDate:n(e.startDate)||null,endDate:n(e.endDate)||null,dueAt:n(e.dueAt)||null,value:i(e.value),hailaDueValue:i(e.hailaDueValue),status:n(e.status).toUpperCase(),documents:c(e.documents).map(M)}}function q(e){return{id:n(e.id),text:n(e.text),authorUserId:n(e.authorUserId)||null,authorEmail:n(e.authorEmail),createdAt:n(e.createdAt)||null,updatedAt:n(e.updatedAt)||null}}function U(e){if(!e)return null;const t=n(e.agreementId);if(!t)return null;const r=o(e.customer)??{},s=o(e.plan)??{},a=o(e.integrator),p=o(e.activation)??{},m=o(e.contract)??{},I=n(e.channel).toUpperCase();return{agreementId:t,workspaceId:n(e.workspaceId),customer:{name:n(r.name),email:n(r.email),logoPath:n(r.logoPath)||null},status:n(e.status).toUpperCase(),plan:{id:n(s.id),slug:n(s.slug).toUpperCase(),name:n(s.name),description:n(s.description),workspaceId:n(s.workspaceId)},channel:I==="VIA_INTEGRATOR"?"VIA_INTEGRATOR":"DIRECT",integrator:a?{workspaceId:n(a.workspaceId),name:n(a.name),email:n(a.email)}:null,activation:{activatedAt:n(p.activatedAt)||null,activatedByUserId:n(p.activatedByUserId)||null,activatedByEmail:n(p.activatedByEmail)},payDay:i(e.payDay),observations:n(e.observations),summary:f(o(e.summary)),history:c(e.history).map(W),contract:{documents:c(m.documents).map(V),notes:c(m.notes).map(q)}}}function v(e){const t=e??{},r=o(t.metrics)??{};return{month:n(t.month),metrics:{overdue:u(r.overdue),cancelled:u(r.cancelled),active:u(r.active),averagePerLicense:i(r.averagePerLicense)??0,mrr:i(r.mrr)??0,retailMrr:i(r.retailMrr)??0},integrators:c(t.integrators).map(s=>({integratorWorkspaceId:n(s.integratorWorkspaceId),name:n(s.name),email:n(s.email),logoPath:n(s.logoPath)||null,overdueLicenses:u(s.overdueLicenses),cancelledLicenses:u(s.cancelledLicenses),activeLicenses:u(s.activeLicenses),monthlyValue:i(s.monthlyValue)??0,retailMonthlyValue:i(s.retailMonthlyValue)??0,dueAt:n(s.dueAt)||null,status:n(s.status).toUpperCase()})).filter(s=>s.integratorWorkspaceId)}}const F=["OK","NO_CONTRACTS","NO_INTEGRATOR_PLANS","UNMAPPED_ENTITLEMENTS","NO_COMPATIBLE_PLANS"],Q=["WORKSPACE_TYPE","MISSING_METERS"];function y(e){return Array.isArray(e)?e.map(n).filter(Boolean):[]}function J(e,t){const r=n(e);return F.includes(r)?r:t.length>0?"NO_COMPATIBLE_PLANS":"NO_CONTRACTS"}function x(e){const t=n(e);return Q.includes(t)?t:null}function j(e){return{id:n(e.id),slug:n(e.slug),name:n(e.name)||n(e.slug),description:n(e.description),categories:y(e.categories),templates:y(e.templates)}}function K(e){return{contractId:n(e.contractId),templateName:n(e.templateName),skuSlug:n(e.skuSlug)||null,categoryName:n(e.categoryName)||null,meterSlug:n(e.meterSlug)||null,meterName:n(e.meterName)||null}}function H(e){return{skuSlug:n(e.skuSlug)||null,categories:y(e.categories),templates:y(e.templates)}}function Y(e){const t=L(e);return t?{...t,permitted:e.permitted!==!1,compatible:e.compatible===!0,incompatibleReason:x(e.incompatibleReason),missingMeters:c(e.missingMeters).map(j)}:null}function T(e){const t=e??{},r=c(t.plans).map(Y).filter(a=>!!a),s=y(t.compatiblePlanIds);return{clientWorkspaceId:n(t.clientWorkspaceId),clientWorkspaceName:n(t.clientWorkspaceName),requestedIntegratorWorkspaceId:n(t.requestedIntegratorWorkspaceId)||null,integratorWorkspaceId:n(t.integratorWorkspaceId),integratorWorkspaceName:n(t.integratorWorkspaceName),integratorSource:n(t.integratorSource),workspaceTypeFlag:n(t.workspaceTypeFlag)||null,reason:J(t.reason,r),contracts:c(t.contracts).map(K),requiredMeters:c(t.requiredMeters).map(j),unmappedEntitlements:c(t.unmappedEntitlements).map(H),plans:r,compatiblePlanIds:s.length>0?s:r.filter(a=>a.compatible).map(a=>a.id)}}function z(e){return e.missingMeters.map(t=>t.name||t.slug).filter(Boolean)}function fe(e){if(!e)return"";const t=[];if(t.push(`Cliente: ${e.clientWorkspaceName||e.clientWorkspaceId}`),t.push(`Ambiente: ${e.integratorWorkspaceName||e.integratorWorkspaceId}`),t.push(`Motivo: ${e.reason}`),e.requiredMeters.length>0){t.push("Métricas obrigatórias:");for(const r of e.requiredMeters){const s=r.categories.length>0?` (${r.categories.join(", ")})`:"";t.push(`- ${r.slug} — ${r.name}${s}`)}}if(e.unmappedEntitlements.length>0){t.push("SKUs sem métrica:");for(const r of e.unmappedEntitlements)t.push(`- ${r.skuSlug??"(sem SKU)"}`)}for(const r of e.plans){const s=z(r);s.length>0&&t.push(`${r.slug}: falta ${s.join(", ")}`)}return t.join(`
`)}const X="94af670c-4c96-4683-86a9-6cb9280c248f";function ye(e){return(e??"").trim()===X}function Z(e){return typeof e=="string"?e.trim():e==null?"":String(e).trim()}function A(e){if(!e)throw new Error("O servidor não retornou o resultado da alteração.");if(e.success===!1){const t=e.errorMessages,r=Array.isArray(t)?t.map(s=>String(s)).filter(Boolean).join(`
`):Z(t);throw new Error(r||"Não foi possível salvar a alteração de cobrança.")}return o(e.payload)??e}const l={endpoint:G.hailaJavaGraphqlEndpoint,timeoutMs:3e4},w=`
  query GetBillingWorkspaceAgreement($input: ProdGetBillingWorkspaceAgreementJsonPInput) {
    prod_get_billing_workspace_agreement_json(p_input: $input) {
      json
    }
  }
`,ee=`
  query GetBillingPlans($filters: ProdGetBillingPlansJsonPFiltersInput) {
    prod_get_billing_plans_json(p_filters: $filters) {
      json
    }
  }
`,te=`
  query GetBillingPlanItems($filters: ProdGetBillingPlanItemsJsonPFiltersInput) {
    prod_get_billing_plan_items_json(p_filters: $filters) {
      json
    }
  }
`,ne=`
  query GetBillingMeters {
    prod_get_billing_meters {
      id
      slug
      name
      description
    }
  }
`,re=`
  query GetBillingAgreements($filters: ProdGetBillingAgreementsJsonPFiltersInput) {
    prod_get_billing_agreements_json(p_filters: $filters) {
      json
    }
  }
`,se=`
  query GetBillingFeatureSkus {
    billing_featureSkus
  }
`,ae=`
  query GetBillingEligiblePlans($input: ProdGetBillingEligiblePlansForWorkspaceJsonPInput) {
    prod_get_billing_eligible_plans_for_workspace_json(p_input: $input) {
      json
    }
  }
`,ie=`
  query GetBillingPlanCompatibility($input: ProdGetBillingPlanCompatibilityJsonPInput) {
    prod_get_billing_plan_compatibility_json(p_input: $input) {
      json
    }
  }
`,le=`
  query GetBillingPlanWorkspaceQuote($input: ProdGetBillingPlanWorkspaceQuoteJsonPInput) {
    prod_get_billing_plan_workspace_quote_json(p_input: $input) {
      json
    }
  }
`,oe=`
  query GetBillingAgreementQuote($input: ProdGetBillingAgreementQuoteJsonPInput) {
    prod_get_billing_agreement_quote_json(p_input: $input) {
      json
    }
  }
`,ue=`
  query GetBillingLicenseDetails($agreementId: String) {
    prod_get_billing_license_details_json(p_agreement_id: $agreementId) {
      json
    }
  }
`,ce=`
  query GetBillingWorkspaceLicensesDashboard($input: ProdGetBillingWorkspaceLicensesDashboardJsonPInput) {
    prod_get_billing_workspace_licenses_dashboard_json(p_input: $input) {
      json
    }
  }
`,pe=`
  query GetBillingIntegratorsDashboard($filters: ProdGetBillingIntegratorsDashboardJsonPFiltersInput) {
    prod_get_billing_integrators_dashboard_json(p_filters: $filters) {
      json
    }
  }
`,de=`
  query GetBillingPlans($filters: {argType}) {
    prod_get_billing_plans_json(p_filters: $filters) {
      json
    }
  }
`,ge=`
  query GetBillingPlanItems($filters: {argType}) {
    prod_get_billing_plan_items_json(p_filters: $filters) {
      json
    }
  }
`,me=`
  mutation SetBillingPlan($input: {argType}) {
    prod_set_billing_plan_json(p_input: $input) {
      json
    }
  }
`,b=`
  mutation SetBillingAgreement($input: {argType}) {
    prod_set_billing_agreement_json(p_input: $input) {
      json
    }
  }
`,_e=`
  mutation SetBillingAgreementItems($input: ProdSetBillingAgreementItemsJsonPInput) {
    prod_set_billing_agreement_items_json(p_input: $input) {
      json
    }
  }
`;async function N(e,t,r){return d(e.replace("{argType}",t),r,{endpoint:G.hailaJavaGraphqlEndpoint})}function B(e){const t=/^(\d{4})-(\d{2})/.exec(e.trim());return t?`${t[1]}-${t[2]}-01`:e}const Pe={async getWorkspaceAgreement(e){if(!e)return null;try{const t=await d(w,{input:{workspaceId:e}},l);return O(g(t,"prod_get_billing_workspace_agreement_json"))}catch{return null}},async getPlans(e){const t={status:["ACTIVE"],limit:1e3},r=e?.trim();r&&(t.workspaceId=r);try{const s=await d(ee,{filters:t},l);return _(s,"prod_get_billing_plans_json").map(k).filter(a=>!!a)}catch{return[]}},async getPlanItems(e){const t=e?.trim()??"",r=t?{planId:t,status:["ACTIVE"],limit:1e3}:{status:["ACTIVE"],limit:1e3};try{const s=await d(te,{filters:r},l),a=_(s,"prod_get_billing_plan_items_json").map(S).filter(p=>!!p);return t?a.filter(p=>p.planId===t):a}catch{return[]}},async getMeters(){try{const e=await d(ne,{},l);return c(e.prod_get_billing_meters).map(t=>({id:n(t.id),slug:n(t.slug),name:n(t.name),description:n(t.description)})).filter(t=>t.id)}catch{return[]}},async getAgreements(e){const t={},r=e?.trim();r&&(t.workspaceId=r);try{const s=await d(re,{filters:t},l);return _(s,"prod_get_billing_agreements_json").map(a=>{const p=n(a.id);if(!p)return null;const m=Array.isArray(a.pendingSkuSlugs)?a.pendingSkuSlugs:[];return{id:p,workspaceId:n(a.workspaceId),planSlug:n(a.planSlug),pendingSkuSlugs:m.map(I=>String(I).trim().toLowerCase()).filter(Boolean)}}).filter(a=>!!a)}catch{return[]}},async getSessionCondoPlanItems(e){const t=e.trim();if(!t)return[];const s=(await this.getPlans(t)).find(a=>a.slug.toUpperCase()==="CONDO"&&a.status.toUpperCase()==="ACTIVE");return s?this.getPlanItems(s.id):[]},async getClientPendingSkuSlugs(e){const t=e.trim();if(!t)return new Set;const r=await this.getAgreements(t);for(const s of r)if(s.planSlug.toUpperCase()==="CONDO")return new Set(s.pendingSkuSlugs);return new Set},async getFeatureSkuMappings(){try{const e=await d(se,{},l),t=E(e.billing_featureSkus);if(!t||t.success!==!0)return{};const r=Array.isArray(t.payload)?t.payload:[],s={};for(const a of r){const p=E(a)??o(a);if(!p)continue;const m=String(p.templateId??"").trim(),I=String(p.skuSlug??"").trim();m&&I&&(s[m]=I)}return s}catch{return{}}},async getEligiblePlans(e,t){if(!e||!t)return[];const r=await d(ae,{input:{clientWorkspaceId:e,integratorWorkspaceId:t}},l);return _(r,"prod_get_billing_eligible_plans_for_workspace_json").map(L).filter(s=>!!s)},async getPlanCompatibility(e,t){const r={clientWorkspaceId:e},s=(t??"").trim();if(s&&(r.integratorWorkspaceId=s),!e)return T(null);const a=await d(ie,{input:r},l);return T(g(a,"prod_get_billing_plan_compatibility_json"))},async getPlanWorkspaceQuote(e){if(!e.workspaceId||!e.planId)return f(null);const t=await d(le,{input:{workspaceId:e.workspaceId,planId:e.planId,selectedPlanItemIds:e.selectedPlanItemIds??[]}},l);return f(g(t,"prod_get_billing_plan_workspace_quote_json"))},async getAgreementQuote(e){if(!e)return f(null);try{const t=await d(oe,{input:{agreementId:e}},l);return f(g(t,"prod_get_billing_agreement_quote_json"))}catch{return f(null)}},async getLicenseDetails(e){if(!e)return null;const t=await d(ue,{agreementId:e},l);return U(g(t,"prod_get_billing_license_details_json"))},async getLicensesDashboard(e){const t=await d(ce,{input:{workspaceId:e.workspaceId,scope:e.scope,month:B(e.month),...e.search.trim()?{search:e.search.trim()}:{}}},l);return R(g(t,"prod_get_billing_workspace_licenses_dashboard_json"))},async getIntegratorsDashboard(e){const t=await d(pe,{filters:{month:B(e.month),...e.search?.trim()?{search:e.search.trim()}:{}}},l);return v(g(t,"prod_get_billing_integrators_dashboard_json"))},async cancelLicense(e){const t=await P(b.replace("{argType}","ProdSetBillingAgreementJsonPInput"),{input:{id:e,status:"CANCELLED",endDate:new Date().toISOString()}},l);A(g(t,"prod_set_billing_agreement_json"))},async createAgreementFromPlan(e){const t=await P(b.replace("{argType}","ProdSetBillingAgreementJsonPInput"),{input:{workspaceId:e.workspaceId,planId:e.planId,planWorkspaceId:e.planWorkspaceId,integratorWorkspaceId:e.integratorWorkspaceId,selectedPlanItemIds:e.selectedPlanItemIds,payDay:e.payDay,startDate:e.startDate??new Date().toISOString(),activate:!0}},l),r=A(g(t,"prod_set_billing_agreement_json"));return n(r.id)},async setAgreementItems(e){const t=await P(_e,{input:{agreementId:e.agreementId,replace:!0,items:e.items}},l);A(g(t,"prod_set_billing_agreement_items_json"))},async listPlans(e){const t=await N(de,"ProdGetBillingPlansJsonPFiltersInput",{filters:{status:["ACTIVE"],workspaceId:e,limit:1e3}});return _(t,"prod_get_billing_plans_json").map(k).filter(r=>!!r?.id)},async listPlanItems(e){const t=await N(ge,"ProdGetBillingPlanItemsJsonPFiltersInput",{filters:{planId:e,status:["ACTIVE"],limit:1e3}});return _(t,"prod_get_billing_plan_items_json").map(S).filter(r=>!!r?.id)},async createPlan(e){const t=await P(me.replace("{argType}","ProdSetBillingPlanJsonPInput"),{input:{workspaceId:e.workspaceId,name:e.name,slug:e.slug,description:e.description,status:"ACTIVE"}},l);A(g(t,"prod_set_billing_plan_json"))}};export{X as H,fe as a,Pe as b,z as c,ye as i};
