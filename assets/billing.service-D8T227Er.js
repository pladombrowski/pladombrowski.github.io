import{aj as g,S as d,T as O}from"./index-BtuMXCGc.js";function o(e){return!e||typeof e!="object"||Array.isArray(e)?null:e}function E(e){const t=o(e);if(t)return t;if(typeof e=="string"&&e.trim())try{return o(JSON.parse(e))}catch{return null}return null}function i(e){return typeof e=="number"&&Number.isFinite(e)?e:typeof e=="string"&&e.trim()&&Number.isFinite(Number(e))?Number(e):null}function n(e){return typeof e=="string"?e.trim():e==null?"":String(e).trim()}function p(e){return i(e)??0}function u(e){return Array.isArray(e)?e.map(o).filter(t=>!!t):[]}function I(e,t){const a=e[t];return Array.isArray(a)?a.map(r=>E(o(r)?.json)).filter(r=>!!r):[]}function m(e,t){return I(e,t)[0]??null}function V(e,t=""){return{id:n(e.id),planItemId:n(e.planItemId)||t,agreementItemId:n(e.agreementItemId),fromQuantity:p(e.fromQuantity),toQuantity:i(e.toQuantity),unitPrice:i(e.unitPrice),flatAmount:i(e.flatAmount),minCharge:i(e.minCharge),sortOrder:p(e.sortOrder)}}function N(e){const t=n(e.planItemId)||n(e.id);return t?{id:t,planId:n(e.planId),meterId:n(e.meterId)||null,meterSlug:n(e.meterSlug)||null,meterName:n(e.meterName)||null,skuSlug:n(e.skuSlug)||null,label:n(e.label)||n(e.name),pricingMode:n(e.pricingMode).toUpperCase(),packagePrice:i(e.packagePrice),includedQuantity:i(e.includedQuantity),overageUnitPrice:i(e.overageUnitPrice),floorPreviousBand:e.floorPreviousBand!==!1,sortOrder:p(e.sortOrder),status:n(e.status)||"ACTIVE",tiers:u(e.tiers).map(a=>V(a,t)).sort((a,r)=>a.sortOrder-r.sortOrder||a.fromQuantity-r.fromQuantity)}:null}function C(e){const t=n(e.id);if(!t)return null;const a=Array.isArray(e.permittedFlags)?e.permittedFlags.map(n).filter(Boolean):[];return{id:t,workspaceId:n(e.workspaceId),sourcePlanId:n(e.sourcePlanId)||null,slug:n(e.slug).toUpperCase(),name:n(e.name),description:n(e.description),status:n(e.status)||"ACTIVE",retailFixedMonthly:i(e.retailFixedMonthly),permittedFlags:a}}function U(e){const t=C(e);return t?{...t,items:u(e.items).map(a=>({id:n(a.id),label:n(a.label),meterId:n(a.meterId)||null,skuSlug:n(a.skuSlug)||null,pricingMode:n(a.pricingMode).toUpperCase(),sortOrder:p(a.sortOrder),required:a.required===!0})).filter(a=>a.id)}:null}function R(e){const t=N(e);return t?{...t,agreementItemId:n(e.agreementItemId),planItemId:n(e.planItemId)||t.id,quantity:p(e.quantity),totalValue:i(e.totalValue)??0,hailaDueValue:i(e.hailaDueValue)??0,required:e.required===!0}:null}function P(e){const t=e??{};return{planId:n(t.planId),planName:n(t.planName),retailFixedMonthly:i(t.retailFixedMonthly),retailPricingMode:n(t.retailPricingMode)||"ITEM",items:u(t.items).map(R).filter(a=>!!a).sort((a,r)=>a.sortOrder-r.sortOrder),totalValue:i(t.totalValue)??0,retailTotalValue:i(t.retailTotalValue)??0,hailaDueTotalValue:i(t.hailaDueTotalValue)??0,integratorMarginTotalValue:i(t.integratorMarginTotalValue)??0}}function W(e){if(!e||e.hasAgreement===!1)return null;const t=n(e.id);return t?{id:t,workspaceId:n(e.workspaceId),planId:n(e.planId),planName:n(e.planName),planSlug:n(e.planSlug),planDescription:n(e.planDescription),status:n(e.status),payDay:i(e.payDay),integratorWorkspaceId:n(e.integratorWorkspaceId)||null,payerDocument:n(e.payerDocument)||null,paymentMode:n(e.paymentMode).toUpperCase()||null}:null}function q(e){return{id:n(e.id),role:n(e.role).toUpperCase(),workspaceId:n(e.workspaceId)||null,walletId:n(e.walletId),splitType:n(e.splitType).toUpperCase(),fixedValue:i(e.fixedValue),percentualValue:i(e.percentualValue),amountValue:i(e.amountValue),status:n(e.status).toUpperCase(),providerSplitId:n(e.providerSplitId)||null,refusalReason:n(e.refusalReason)||null}}function M(e){const t=o(e);if(!t)return null;const a=n(t.id);return a?{id:a,provider:n(t.provider)||"asaas",environment:n(t.environment).toUpperCase(),paymentMode:n(t.paymentMode).toUpperCase(),issuerWorkspaceId:n(t.issuerWorkspaceId)||null,competenceMonth:n(t.competenceMonth)||null,status:n(t.status).toUpperCase(),providerStatus:n(t.providerStatus)||null,externalPaymentId:n(t.externalPaymentId)||null,billingType:n(t.billingType).toUpperCase(),amountValue:i(t.amountValue),netValue:i(t.netValue),hailaDueValue:i(t.hailaDueValue),integratorValue:i(t.integratorValue),dueDate:n(t.dueDate)||null,invoiceUrl:n(t.invoiceUrl)||null,bankSlipUrl:n(t.bankSlipUrl)||null,pixPayload:n(t.pixPayload)||null,paidAt:n(t.paidAt)||null,lastError:n(t.lastError)||null,splits:u(t.splits).map(q)}:null}function v(e){const t=n(e.id);return t?{id:t,workspaceId:n(e.workspaceId),provider:n(e.provider)||"asaas",environment:n(e.environment).toUpperCase(),apiKeyLast4:n(e.apiKeyLast4),externalAccountId:n(e.externalAccountId)||null,status:n(e.status).toUpperCase(),activatedAt:n(e.activatedAt)||null,updatedAt:n(e.updatedAt)||null}:null}function D(e){const t=o(e)??{},a=v(o(t.account)??{});return{configured:t.configured===!0||!!a,provider:n(t.provider)||a?.provider||"asaas",environment:n(t.environment).toUpperCase()||a?.environment||"PRODUCTION",account:a}}function x(e){const t=n(e.channel).toUpperCase();return{agreementId:n(e.agreementId),workspaceId:n(e.workspaceId),customerName:n(e.customerName)||n(e.name),customerEmail:n(e.customerEmail)||n(e.email),logoPath:n(e.logoPath)||null,channel:t==="VIA_INTEGRATOR"?"VIA_INTEGRATOR":"DIRECT",integratorWorkspaceId:n(e.integratorWorkspaceId)||null,integratorName:n(e.integratorName),planSlug:n(e.planSlug),monthlyValue:i(e.monthlyValue),hailaDueValue:i(e.hailaDueValue),payDay:i(e.payDay),dueAt:n(e.dueAt)||null,status:n(e.status).toUpperCase(),cycleId:n(e.cycleId)||null,paymentId:n(e.paymentId)||null,paymentStatus:n(e.paymentStatus).toUpperCase()||null,paymentInvoiceUrl:n(e.paymentInvoiceUrl)||null}}function k(e){const t=o(e)??{};return{overdue:p(t.overdue),cancelled:p(t.cancelled),active:p(t.active),averagePerLicense:i(t.averagePerLicense)??0,mrr:i(t.mrr)??0,hailaDueMrr:i(t.hailaDueMrr)??0}}function F(e){const t=e??{},a=o(t.metrics)??{},r=o(t.totals)??{};return{workspaceId:n(t.workspaceId),month:n(t.month),scope:n(t.scope)||"ALL",metrics:{direct:k(a.direct),viaIntegrator:k(a.viaIntegrator)},totals:{...k(r),licenseCount:p(r.licenseCount),monthlyValue:i(r.monthlyValue)??0,hailaDueValue:i(r.hailaDueValue)??0},licenses:u(t.licenses).map(x).filter(s=>s.agreementId)}}function $(e){return{id:n(e.id),documentType:n(e.documentType),title:n(e.title),fileUploadId:n(e.fileUploadId),url:n(e.url)}}function J(e){return{...$(e),sortOrder:p(e.sortOrder),createdAt:n(e.createdAt)||null}}function Q(e){return{cycleId:n(e.cycleId),invoice:n(e.invoice),startDate:n(e.startDate)||null,endDate:n(e.endDate)||null,dueAt:n(e.dueAt)||null,value:i(e.value),hailaDueValue:i(e.hailaDueValue),status:n(e.status).toUpperCase(),payment:M(e.payment),documents:u(e.documents).map($)}}function K(e){return{id:n(e.id),text:n(e.text),authorUserId:n(e.authorUserId)||null,authorEmail:n(e.authorEmail),createdAt:n(e.createdAt)||null,updatedAt:n(e.updatedAt)||null}}function Y(e){if(!e)return null;const t=n(e.agreementId);if(!t)return null;const a=o(e.customer)??{},r=o(e.plan)??{},s=o(e.integrator),c=o(e.activation)??{},_=o(e.contract)??{},y=n(e.channel).toUpperCase();return{agreementId:t,workspaceId:n(e.workspaceId),customer:{name:n(a.name),email:n(a.email),logoPath:n(a.logoPath)||null},status:n(e.status).toUpperCase(),plan:{id:n(r.id),slug:n(r.slug).toUpperCase(),name:n(r.name),description:n(r.description),workspaceId:n(r.workspaceId)},channel:y==="VIA_INTEGRATOR"?"VIA_INTEGRATOR":"DIRECT",integrator:s?{workspaceId:n(s.workspaceId),name:n(s.name),email:n(s.email)}:null,activation:{activatedAt:n(c.activatedAt)||null,activatedByUserId:n(c.activatedByUserId)||null,activatedByEmail:n(c.activatedByEmail)},payDay:i(e.payDay),payerDocument:n(e.payerDocument)||null,paymentMode:n(e.paymentMode).toUpperCase()||"INTEGRATOR_CONSOLIDATED",observations:n(e.observations),summary:P(o(e.summary)),history:u(e.history).map(Q),contract:{documents:u(_.documents).map(J),notes:u(_.notes).map(K)}}}function H(e){const t=e??{},a=o(t.metrics)??{};return{month:n(t.month),metrics:{overdue:p(a.overdue),cancelled:p(a.cancelled),active:p(a.active),averagePerLicense:i(a.averagePerLicense)??0,mrr:i(a.mrr)??0,retailMrr:i(a.retailMrr)??0},integrators:u(t.integrators).map(r=>({integratorWorkspaceId:n(r.integratorWorkspaceId),name:n(r.name),email:n(r.email),logoPath:n(r.logoPath)||null,overdueLicenses:p(r.overdueLicenses),cancelledLicenses:p(r.cancelledLicenses),activeLicenses:p(r.activeLicenses),monthlyValue:i(r.monthlyValue)??0,retailMonthlyValue:i(r.retailMonthlyValue)??0,dueAt:n(r.dueAt)||null,status:n(r.status).toUpperCase()})).filter(r=>r.integratorWorkspaceId)}}const z=["OK","NO_CONTRACTS","NO_INTEGRATOR_PLANS","UNMAPPED_ENTITLEMENTS","NO_COMPATIBLE_PLANS"],X=["WORKSPACE_TYPE","MISSING_METERS"];function A(e){return Array.isArray(e)?e.map(n).filter(Boolean):[]}function Z(e,t){const a=n(e);return z.includes(a)?a:t.length>0?"NO_COMPATIBLE_PLANS":"NO_CONTRACTS"}function w(e){const t=n(e);return X.includes(t)?t:null}function S(e){return{id:n(e.id),slug:n(e.slug),name:n(e.name)||n(e.slug),description:n(e.description),categories:A(e.categories),templates:A(e.templates),skuSlugs:A(e.skuSlugs)}}function ee(e){return{contractId:n(e.contractId),templateName:n(e.templateName),skuSlug:n(e.skuSlug)||null,categoryName:n(e.categoryName)||null,meterSlug:n(e.meterSlug)||null,meterName:n(e.meterName)||null}}function te(e){return{skuSlug:n(e.skuSlug)||null,categories:A(e.categories),templates:A(e.templates)}}function ne(e){const t=U(e);return t?{...t,permitted:e.permitted!==!1,compatible:e.compatible===!0,incompatibleReason:w(e.incompatibleReason),missingMeters:u(e.missingMeters).map(S)}:null}function L(e){const t=e??{},a=u(t.plans).map(ne).filter(s=>!!s),r=A(t.compatiblePlanIds);return{clientWorkspaceId:n(t.clientWorkspaceId),clientWorkspaceName:n(t.clientWorkspaceName),requestedIntegratorWorkspaceId:n(t.requestedIntegratorWorkspaceId)||null,integratorWorkspaceId:n(t.integratorWorkspaceId),integratorWorkspaceName:n(t.integratorWorkspaceName),integratorSource:n(t.integratorSource),workspaceTypeFlag:n(t.workspaceTypeFlag)||null,canManageCatalog:t.canManageCatalog===!0,reason:Z(t.reason,a),contracts:u(t.contracts).map(ee),requiredMeters:u(t.requiredMeters).map(S),unmappedEntitlements:u(t.unmappedEntitlements).map(te),plans:a,compatiblePlanIds:r.length>0?r:a.filter(s=>s.compatible).map(s=>s.id)}}function ae(e){const t=e??{};return{planId:n(t.planId),planSlug:n(t.planSlug),planName:n(t.planName),createdPlan:t.createdPlan===!0,integratorWorkspaceId:n(t.integratorWorkspaceId),integratorWorkspaceName:n(t.integratorWorkspaceName),addedMeters:u(t.addedMeters).map(S),missingBefore:u(t.missingBefore).map(S),missingAfter:u(t.missingAfter).map(S),complete:t.complete===!0}}function re(e){return e.missingMeters.map(t=>t.name||t.slug).filter(Boolean)}function Me(e){if(!e)return"";const t=[];if(t.push(`Cliente: ${e.clientWorkspaceName||e.clientWorkspaceId}`),t.push(`Ambiente: ${e.integratorWorkspaceName||e.integratorWorkspaceId}`),t.push(`Motivo: ${e.reason}`),e.requiredMeters.length>0){t.push("Métricas obrigatórias:");for(const a of e.requiredMeters){const r=a.categories.length>0?` (${a.categories.join(", ")})`:"";t.push(`- ${a.slug} — ${a.name}${r}`)}}if(e.unmappedEntitlements.length>0){t.push("SKUs sem métrica:");for(const a of e.unmappedEntitlements)t.push(`- ${a.skuSlug??"(sem SKU)"}`)}for(const a of e.plans){const r=re(a);r.length>0&&t.push(`${a.slug}: falta ${r.join(", ")}`)}return t.join(`
`)}class T extends Error{constructor(t,a=null){super(t),this.code=a,this.name="BillingPaymentError"}code}const ie="94af670c-4c96-4683-86a9-6cb9280c248f";function Be(e){return(e??"").trim()===ie}function B(e){return typeof e=="string"?e.trim():e==null?"":String(e).trim()}function f(e){if(!e)throw new Error("O servidor não retornou o resultado da alteração.");if(e.success===!1){const t=e.errorMessages,a=Array.isArray(t)?t.map(r=>String(r)).filter(Boolean).join(`
`):B(t);throw new Error(a||"Não foi possível salvar a alteração de cobrança.")}return o(e.payload)??e}function h(e,t="Não foi possível concluir a operação de pagamento."){const a=E(e);if(!a)throw new T(t);if(a.success!==!0){const r=a.errorMessages,s=Array.isArray(r)?r.map(c=>String(c)).filter(Boolean).join(`
`):B(r);throw new T(s||t,B(a.errorCode)||null)}return o(a.payload)??{}}const l={endpoint:O.hailaJavaGraphqlEndpoint,timeoutMs:3e4},se=`
  query GetBillingWorkspaceAgreement($input: ProdGetBillingWorkspaceAgreementJsonPInput) {
    prod_get_billing_workspace_agreement_json(p_input: $input) {
      json
    }
  }
`,le=`
  query GetBillingPlans($filters: ProdGetBillingPlansJsonPFiltersInput) {
    prod_get_billing_plans_json(p_filters: $filters) {
      json
    }
  }
`,oe=`
  query GetBillingPlanItems($filters: ProdGetBillingPlanItemsJsonPFiltersInput) {
    prod_get_billing_plan_items_json(p_filters: $filters) {
      json
    }
  }
`,ue=`
  query GetBillingMeters {
    prod_get_billing_meters {
      id
      slug
      name
      description
    }
  }
`,ce=`
  query GetBillingAgreements($filters: ProdGetBillingAgreementsJsonPFiltersInput) {
    prod_get_billing_agreements_json(p_filters: $filters) {
      json
    }
  }
`,pe=`
  query GetBillingFeatureSkus {
    billing_featureSkus
  }
`,de=`
  query BillingPaymentAccount($input: Any) {
    billing_paymentAccount(input: $input)
  }
`,me=`
  mutation BillingSetPaymentAccount($input: Any) {
    billing_setPaymentAccount(input: $input)
  }
`,ge=`
  mutation BillingCreatePayment($input: Any) {
    billing_createPayment(input: $input)
  }
`,_e=`
  mutation BillingRefreshPayment($input: Any) {
    billing_refreshPayment(input: $input)
  }
`,Ie=`
  query GetBillingEligiblePlans($input: ProdGetBillingEligiblePlansForWorkspaceJsonPInput) {
    prod_get_billing_eligible_plans_for_workspace_json(p_input: $input) {
      json
    }
  }
`,ye=`
  query GetBillingPlanCompatibility($input: ProdGetBillingPlanCompatibilityJsonPInput) {
    prod_get_billing_plan_compatibility_json(p_input: $input) {
      json
    }
  }
`,fe=`
  mutation BillingAdminFixPlanCompatibility($input: ProdBillingAdminFixPlanCompatibilityJsonPInput) {
    prod_billing_admin_fix_plan_compatibility_json(p_input: $input) {
      json
    }
  }
`,Pe=`
  query GetBillingPlanWorkspaceQuote($input: ProdGetBillingPlanWorkspaceQuoteJsonPInput) {
    prod_get_billing_plan_workspace_quote_json(p_input: $input) {
      json
    }
  }
`,Ae=`
  query GetBillingAgreementQuote($input: ProdGetBillingAgreementQuoteJsonPInput) {
    prod_get_billing_agreement_quote_json(p_input: $input) {
      json
    }
  }
`,Se=`
  query GetBillingLicenseDetails($agreementId: String) {
    prod_get_billing_license_details_json(p_agreement_id: $agreementId) {
      json
    }
  }
`,he=`
  query GetBillingWorkspaceLicensesDashboard($input: ProdGetBillingWorkspaceLicensesDashboardJsonPInput) {
    prod_get_billing_workspace_licenses_dashboard_json(p_input: $input) {
      json
    }
  }
`,Ee=`
  query GetBillingIntegratorsDashboard($filters: ProdGetBillingIntegratorsDashboardJsonPFiltersInput) {
    prod_get_billing_integrators_dashboard_json(p_filters: $filters) {
      json
    }
  }
`,Te=`
  query GetBillingPlans($filters: {argType}) {
    prod_get_billing_plans_json(p_filters: $filters) {
      json
    }
  }
`,ke=`
  query GetBillingPlanItems($filters: {argType}) {
    prod_get_billing_plan_items_json(p_filters: $filters) {
      json
    }
  }
`,be=`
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
`,Ne=`
  mutation SetBillingAgreementItems($input: ProdSetBillingAgreementItemsJsonPInput) {
    prod_set_billing_agreement_items_json(p_input: $input) {
      json
    }
  }
`;async function j(e,t,a){return d(e.replace("{argType}",t),a,{endpoint:O.hailaJavaGraphqlEndpoint})}function G(e){const t=/^(\d{4})-(\d{2})/.exec(e.trim());return t?`${t[1]}-${t[2]}-01`:e}const De={async getWorkspaceAgreement(e){if(!e)return null;try{const t=await d(se,{input:{workspaceId:e}},l);return W(m(t,"prod_get_billing_workspace_agreement_json"))}catch{return null}},async getPlans(e){const t={status:["ACTIVE"],limit:1e3},a=e?.trim();a&&(t.workspaceId=a);try{const r=await d(le,{filters:t},l);return I(r,"prod_get_billing_plans_json").map(C).filter(s=>!!s)}catch{return[]}},async getPlanItems(e){const t=e?.trim()??"",a=t?{planId:t,status:["ACTIVE"],limit:1e3}:{status:["ACTIVE"],limit:1e3};try{const r=await d(oe,{filters:a},l),s=I(r,"prod_get_billing_plan_items_json").map(N).filter(c=>!!c);return t?s.filter(c=>c.planId===t):s}catch{return[]}},async getMeters(){try{const e=await d(ue,{},l);return u(e.prod_get_billing_meters).map(t=>({id:n(t.id),slug:n(t.slug),name:n(t.name),description:n(t.description)})).filter(t=>t.id)}catch{return[]}},async getAgreements(e){const t={},a=e?.trim();a&&(t.workspaceId=a);try{const r=await d(ce,{filters:t},l);return I(r,"prod_get_billing_agreements_json").map(s=>{const c=n(s.id);if(!c)return null;const _=Array.isArray(s.pendingSkuSlugs)?s.pendingSkuSlugs:[];return{id:c,workspaceId:n(s.workspaceId),planSlug:n(s.planSlug),pendingSkuSlugs:_.map(y=>String(y).trim().toLowerCase()).filter(Boolean)}}).filter(s=>!!s)}catch{return[]}},async getSessionCondoPlanItems(e){const t=e.trim();if(!t)return[];const r=(await this.getPlans(t)).find(s=>s.slug.toUpperCase()==="CONDO"&&s.status.toUpperCase()==="ACTIVE");return r?this.getPlanItems(r.id):[]},async getClientPendingSkuSlugs(e){const t=e.trim();if(!t)return new Set;const a=await this.getAgreements(t);for(const r of a)if(r.planSlug.toUpperCase()==="CONDO")return new Set(r.pendingSkuSlugs);return new Set},async getFeatureSkuMappings(){try{const e=await d(pe,{},l),t=E(e.billing_featureSkus);if(!t||t.success!==!0)return{};const a=Array.isArray(t.payload)?t.payload:[],r={};for(const s of a){const c=E(s)??o(s);if(!c)continue;const _=String(c.templateId??"").trim(),y=String(c.skuSlug??"").trim();_&&y&&(r[_]=y)}return r}catch{return{}}},async getEligiblePlans(e,t){if(!e||!t)return[];const a=await d(Ie,{input:{clientWorkspaceId:e,integratorWorkspaceId:t}},l);return I(a,"prod_get_billing_eligible_plans_for_workspace_json").map(U).filter(r=>!!r)},async getPlanCompatibility(e,t){const a={clientWorkspaceId:e},r=(t??"").trim();if(r&&(a.integratorWorkspaceId=r),!e)return L(null);const s=await d(ye,{input:a},l);return L(m(s,"prod_get_billing_plan_compatibility_json"))},async fixPlanCompatibility(e){const t={clientWorkspaceId:e.clientWorkspaceId},a=(e.integratorWorkspaceId??"").trim();a&&(t.integratorWorkspaceId=a),e.planId&&(t.planId=e.planId),e.planName&&(t.planName=e.planName),e.planSlug&&(t.planSlug=e.planSlug),e.planDescription&&(t.planDescription=e.planDescription);const r=await g(fe,{input:t},l);return ae(f(m(r,"prod_billing_admin_fix_plan_compatibility_json")))},async getPlanWorkspaceQuote(e){if(!e.workspaceId||!e.planId)return P(null);const t=await d(Pe,{input:{workspaceId:e.workspaceId,planId:e.planId,selectedPlanItemIds:e.selectedPlanItemIds??[]}},l);return P(m(t,"prod_get_billing_plan_workspace_quote_json"))},async getAgreementQuote(e){if(!e)return P(null);try{const t=await d(Ae,{input:{agreementId:e}},l);return P(m(t,"prod_get_billing_agreement_quote_json"))}catch{return P(null)}},async getLicenseDetails(e){if(!e)return null;const t=await d(Se,{agreementId:e},l);return Y(m(t,"prod_get_billing_license_details_json"))},async getLicensesDashboard(e){const t=await d(he,{input:{workspaceId:e.workspaceId,scope:e.scope,month:G(e.month),...e.search.trim()?{search:e.search.trim()}:{}}},l);return F(m(t,"prod_get_billing_workspace_licenses_dashboard_json"))},async getIntegratorsDashboard(e){const t=await d(Ee,{filters:{month:G(e.month),...e.search?.trim()?{search:e.search.trim()}:{}}},l);return H(m(t,"prod_get_billing_integrators_dashboard_json"))},async cancelLicense(e){const t=await g(b.replace("{argType}","ProdSetBillingAgreementJsonPInput"),{input:{id:e,status:"CANCELLED",endDate:new Date().toISOString()}},l);f(m(t,"prod_set_billing_agreement_json"))},async createAgreementFromPlan(e){const t=await g(b.replace("{argType}","ProdSetBillingAgreementJsonPInput"),{input:{workspaceId:e.workspaceId,planId:e.planId,planWorkspaceId:e.planWorkspaceId,integratorWorkspaceId:e.integratorWorkspaceId,selectedPlanItemIds:e.selectedPlanItemIds,payDay:e.payDay,startDate:e.startDate??new Date().toISOString(),activate:!0,...e.payerDocument?{payerDocument:e.payerDocument}:{},...e.paymentMode?{paymentMode:e.paymentMode}:{}}},l),a=f(m(t,"prod_set_billing_agreement_json"));return n(a.id)},async setAgreementPayerDocument(e,t){const a=t.replace(/\D/g,""),r=await g(b.replace("{argType}","ProdSetBillingAgreementJsonPInput"),{input:{id:e,payerDocument:a}},l);f(m(r,"prod_set_billing_agreement_json"))},async getPaymentAccount(e){if(!e)return D(null);const t=await d(de,{input:{workspaceId:e}},l);return D(h(t.billing_paymentAccount))},async setPaymentAccount(e){const t=await g(me,{input:e},l);return v(h(t.billing_setPaymentAccount))},async createPayment(e){const t=await g(ge,{input:e},l),a=M(h(t.billing_createPayment));if(!a)throw new T("Pagamento sem identificador retornado.");return a},async refreshPayment(e){const t=await g(_e,{input:{paymentId:e}},l),a=M(h(t.billing_refreshPayment));if(!a)throw new T("Pagamento sem identificador retornado.");return a},async setAgreementItems(e){const t=await g(Ne,{input:{agreementId:e.agreementId,replace:!0,items:e.items}},l);f(m(t,"prod_set_billing_agreement_items_json"))},async listPlans(e){const t=await j(Te,"ProdGetBillingPlansJsonPFiltersInput",{filters:{status:["ACTIVE"],workspaceId:e,limit:1e3}});return I(t,"prod_get_billing_plans_json").map(C).filter(a=>!!a?.id)},async listPlanItems(e){const t=await j(ke,"ProdGetBillingPlanItemsJsonPFiltersInput",{filters:{planId:e,status:["ACTIVE"],limit:1e3}});return I(t,"prod_get_billing_plan_items_json").map(N).filter(a=>!!a?.id)},async createPlan(e){const t=await g(be.replace("{argType}","ProdSetBillingPlanJsonPInput"),{input:{workspaceId:e.workspaceId,name:e.name,slug:e.slug,description:e.description,status:"ACTIVE"}},l);f(m(t,"prod_set_billing_plan_json"))}};export{T as B,ie as H,Me as a,De as b,re as c,Be as i};
