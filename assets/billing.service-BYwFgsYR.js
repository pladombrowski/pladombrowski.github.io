import{ak as g,T as d,U as G}from"./index-BjqKiuhS.js";function p(e){return!e||typeof e!="object"||Array.isArray(e)?null:e}function h(e){const t=p(e);if(t)return t;if(typeof e=="string"&&e.trim())try{return p(JSON.parse(e))}catch{return null}return null}function i(e){return typeof e=="number"&&Number.isFinite(e)?e:typeof e=="string"&&e.trim()&&Number.isFinite(Number(e))?Number(e):null}function n(e){return typeof e=="string"?e.trim():e==null?"":String(e).trim()}function o(e){return i(e)??0}function c(e){return Array.isArray(e)?e.map(p).filter(t=>!!t):[]}function y(e,t){const a=e[t];return Array.isArray(a)?a.map(r=>h(p(r)?.json)).filter(r=>!!r):[]}function u(e,t){return y(e,t)[0]??null}function W(e,t=""){return{id:n(e.id),planItemId:n(e.planItemId)||t,agreementItemId:n(e.agreementItemId),fromQuantity:o(e.fromQuantity),toQuantity:i(e.toQuantity),unitPrice:i(e.unitPrice),flatAmount:i(e.flatAmount),minCharge:i(e.minCharge),sortOrder:o(e.sortOrder)}}function D(e){const t=n(e.planItemId)||n(e.id);return t?{id:t,planId:n(e.planId),meterId:n(e.meterId)||null,meterSlug:n(e.meterSlug)||null,meterName:n(e.meterName)||null,skuSlug:n(e.skuSlug)||null,label:n(e.label)||n(e.name),pricingMode:n(e.pricingMode).toUpperCase(),packagePrice:i(e.packagePrice),includedQuantity:i(e.includedQuantity),overageUnitPrice:i(e.overageUnitPrice),floorPreviousBand:e.floorPreviousBand!==!1,sortOrder:o(e.sortOrder),status:n(e.status)||"ACTIVE",tiers:c(e.tiers).map(a=>W(a,t)).sort((a,r)=>a.sortOrder-r.sortOrder||a.fromQuantity-r.fromQuantity)}:null}function M(e){const t=n(e.id);if(!t)return null;const a=Array.isArray(e.permittedFlags)?e.permittedFlags.map(n).filter(Boolean):[];return{id:t,workspaceId:n(e.workspaceId),sourcePlanId:n(e.sourcePlanId)||null,slug:n(e.slug).toUpperCase(),name:n(e.name),description:n(e.description),status:n(e.status)||"ACTIVE",retailFixedMonthly:i(e.retailFixedMonthly),permittedFlags:a}}function $(e){const t=M(e);return t?{...t,items:c(e.items).map(a=>({id:n(a.id),label:n(a.label),meterId:n(a.meterId)||null,skuSlug:n(a.skuSlug)||null,pricingMode:n(a.pricingMode).toUpperCase(),sortOrder:o(a.sortOrder),required:a.required===!0})).filter(a=>a.id)}:null}function q(e){const t=D(e);return t?{...t,agreementItemId:n(e.agreementItemId),planItemId:n(e.planItemId)||t.id,quantity:o(e.quantity),totalValue:i(e.totalValue)??0,hailaDueValue:i(e.hailaDueValue)??0,required:e.required===!0}:null}function A(e){const t=e??{};return{planId:n(t.planId),planName:n(t.planName),retailFixedMonthly:i(t.retailFixedMonthly),retailPricingMode:n(t.retailPricingMode)||"ITEM",items:c(t.items).map(q).filter(a=>!!a).sort((a,r)=>a.sortOrder-r.sortOrder),totalValue:i(t.totalValue)??0,retailTotalValue:i(t.retailTotalValue)??0,hailaDueTotalValue:i(t.hailaDueTotalValue)??0}}function x(e){const t=e??{},a=p(t.summary)??{};return{planId:n(t.planId),workspaceId:n(t.workspaceId),slug:n(t.slug).toUpperCase(),name:n(t.name),agreements:c(t.agreements).map(r=>({agreementId:n(r.agreementId),workspaceId:n(r.workspaceId),workspaceName:n(r.workspaceName),activeItems:o(r.activeItems),openCycles:o(r.openCycles),hasOpenCycle:r.hasOpenCycle===!0})),summary:{activeAgreements:o(a.activeAgreements),openCycles:o(a.openCycles),agreementsWithOpenCycle:o(a.agreementsWithOpenCycle)}}}function F(e){const t=e??{},a=p(t.summary)??{};return{planId:n(t.planId),workspaceId:n(t.workspaceId),slug:n(t.slug).toUpperCase(),name:n(t.name),effectiveTiming:n(t.effectiveTiming),openCyclesPreserved:o(t.openCyclesPreserved),skippedOpenCycleAgreements:o(t.skippedOpenCycleAgreements),skippedAgreementIds:Array.isArray(t.skippedAgreementIds)?t.skippedAgreementIds.map(n).filter(Boolean):[],summary:{agreementsUpdated:o(a.agreementsUpdated),activeItemsSynchronized:o(a.activeItemsSynchronized)}}}function J(e){if(!e||e.hasAgreement===!1)return null;const t=n(e.id);return t?{id:t,workspaceId:n(e.workspaceId),planId:n(e.planId),planName:n(e.planName),planSlug:n(e.planSlug),planDescription:n(e.planDescription),status:n(e.status),payDay:i(e.payDay),integratorWorkspaceId:n(e.integratorWorkspaceId)||null,payerDocument:n(e.payerDocument)||null,paymentMode:n(e.paymentMode).toUpperCase()||null}:null}function Q(e){return{id:n(e.id),role:n(e.role).toUpperCase(),workspaceId:n(e.workspaceId)||null,walletId:n(e.walletId),splitType:n(e.splitType).toUpperCase(),fixedValue:i(e.fixedValue),percentualValue:i(e.percentualValue),amountValue:i(e.amountValue),status:n(e.status).toUpperCase(),providerSplitId:n(e.providerSplitId)||null,refusalReason:n(e.refusalReason)||null}}function k(e){const t=p(e);if(!t)return null;const a=n(t.id);return a?{id:a,provider:n(t.provider)||"asaas",environment:n(t.environment).toUpperCase(),paymentMode:n(t.paymentMode).toUpperCase(),issuerWorkspaceId:n(t.issuerWorkspaceId)||null,competenceMonth:n(t.competenceMonth)||null,status:n(t.status).toUpperCase(),providerStatus:n(t.providerStatus)||null,externalPaymentId:n(t.externalPaymentId)||null,billingType:n(t.billingType).toUpperCase(),amountValue:i(t.amountValue),netValue:i(t.netValue),hailaDueValue:i(t.hailaDueValue),integratorValue:i(t.integratorValue),dueDate:n(t.dueDate)||null,invoiceUrl:n(t.invoiceUrl)||null,bankSlipUrl:n(t.bankSlipUrl)||null,pixPayload:n(t.pixPayload)||null,paidAt:n(t.paidAt)||null,lastError:n(t.lastError)||null,splits:c(t.splits).map(Q)}:null}function R(e){const t=n(e.id);return t?{id:t,workspaceId:n(e.workspaceId),provider:n(e.provider)||"asaas",environment:n(e.environment).toUpperCase(),apiKeyLast4:n(e.apiKeyLast4),externalAccountId:n(e.externalAccountId)||null,status:n(e.status).toUpperCase(),activatedAt:n(e.activatedAt)||null,updatedAt:n(e.updatedAt)||null}:null}function O(e){const t=p(e)??{},a=R(p(t.account)??{});return{configured:t.configured===!0||!!a,provider:n(t.provider)||a?.provider||"asaas",environment:n(t.environment).toUpperCase()||a?.environment||"PRODUCTION",account:a}}function H(e){const t=n(e.channel).toUpperCase();return{agreementId:n(e.agreementId),workspaceId:n(e.workspaceId),customerName:n(e.customerName)||n(e.name),customerEmail:n(e.customerEmail)||n(e.email),logoPath:n(e.logoPath)||null,channel:t==="VIA_INTEGRATOR"?"VIA_INTEGRATOR":"DIRECT",paymentMode:n(e.paymentMode).toUpperCase()||(t==="VIA_INTEGRATOR"?"INTEGRATOR_CONSOLIDATED":"HAILA_DIRECT"),integratorWorkspaceId:n(e.integratorWorkspaceId)||null,integratorName:n(e.integratorName),planSlug:n(e.planSlug),monthlyValue:i(e.monthlyValue),hailaDueValue:i(e.hailaDueValue),payDay:i(e.payDay),dueAt:n(e.dueAt)||null,status:n(e.status).toUpperCase(),cycleId:n(e.cycleId)||null,paymentId:n(e.paymentId)||null,paymentStatus:n(e.paymentStatus).toUpperCase()||null,paymentInvoiceUrl:n(e.paymentInvoiceUrl)||null}}function N(e){const t=p(e)??{};return{overdue:o(t.overdue),cancelled:o(t.cancelled),active:o(t.active),averagePerLicense:i(t.averagePerLicense)??0,mrr:i(t.mrr)??0,hailaDueMrr:i(t.hailaDueMrr)??0}}function Y(e){const t=e??{},a=p(t.metrics)??{},r=p(t.totals)??{};return{workspaceId:n(t.workspaceId),month:n(t.month),scope:n(t.scope)||"ALL",metrics:{direct:N(a.direct),viaIntegrator:N(a.viaIntegrator)},totals:{...N(r),licenseCount:o(r.licenseCount),monthlyValue:i(r.monthlyValue)??0,hailaDueValue:i(r.hailaDueValue)??0},licenses:c(t.licenses).map(H).filter(s=>s.agreementId)}}function V(e){return{id:n(e.id),documentType:n(e.documentType),title:n(e.title),fileUploadId:n(e.fileUploadId),url:n(e.url)}}function K(e){return{...V(e),sortOrder:o(e.sortOrder),createdAt:n(e.createdAt)||null}}function z(e){return{cycleId:n(e.cycleId),invoice:n(e.invoice),startDate:n(e.startDate)||null,endDate:n(e.endDate)||null,dueAt:n(e.dueAt)||null,value:i(e.value),hailaDueValue:i(e.hailaDueValue),status:n(e.status).toUpperCase(),payment:k(e.payment),documents:c(e.documents).map(V)}}function X(e){return{id:n(e.id),text:n(e.text),authorUserId:n(e.authorUserId)||null,authorEmail:n(e.authorEmail),createdAt:n(e.createdAt)||null,updatedAt:n(e.updatedAt)||null}}function Z(e){if(!e)return null;const t=n(e.agreementId);if(!t)return null;const a=p(e.customer)??{},r=p(e.plan)??{},s=p(e.integrator),m=p(e.activation)??{},I=p(e.contract)??{},P=n(e.channel).toUpperCase();return{agreementId:t,workspaceId:n(e.workspaceId),customer:{name:n(a.name),email:n(a.email),logoPath:n(a.logoPath)||null},status:n(e.status).toUpperCase(),plan:{id:n(r.id),slug:n(r.slug).toUpperCase(),name:n(r.name),description:n(r.description),workspaceId:n(r.workspaceId)},channel:P==="VIA_INTEGRATOR"?"VIA_INTEGRATOR":"DIRECT",integrator:s?{workspaceId:n(s.workspaceId),name:n(s.name),email:n(s.email)}:null,activation:{activatedAt:n(m.activatedAt)||null,activatedByUserId:n(m.activatedByUserId)||null,activatedByEmail:n(m.activatedByEmail)},payDay:i(e.payDay),payerDocument:n(e.payerDocument)||null,paymentMode:n(e.paymentMode).toUpperCase()||"INTEGRATOR_CONSOLIDATED",observations:n(e.observations),summary:A(p(e.summary)),history:c(e.history).map(z),contract:{documents:c(I.documents).map(K),notes:c(I.notes).map(X)}}}function w(e){const t=e??{},a=p(t.metrics)??{};return{month:n(t.month),metrics:{overdue:o(a.overdue),cancelled:o(a.cancelled),active:o(a.active),averagePerLicense:i(a.averagePerLicense)??0,mrr:i(a.mrr)??0,retailMrr:i(a.retailMrr)??0},integrators:c(t.integrators).map(r=>({integratorWorkspaceId:n(r.integratorWorkspaceId),name:n(r.name),email:n(r.email),logoPath:n(r.logoPath)||null,overdueLicenses:o(r.overdueLicenses),cancelledLicenses:o(r.cancelledLicenses),activeLicenses:o(r.activeLicenses),monthlyValue:i(r.monthlyValue)??0,retailMonthlyValue:i(r.retailMonthlyValue)??0,dueAt:n(r.dueAt)||null,status:n(r.status).toUpperCase()})).filter(r=>r.integratorWorkspaceId)}}function ee(e){return{cycleId:n(e.cycleId),agreementId:n(e.agreementId),workspaceId:n(e.workspaceId),customerName:n(e.customerName),planSlug:n(e.planSlug).toUpperCase(),startDate:n(e.startDate)||null,endDate:n(e.endDate)||null,payDay:n(e.payDay)||null,totalValue:i(e.totalValue),hailaDueValue:i(e.hailaDueValue),status:n(e.status).toUpperCase(),allocationPaymentId:n(e.allocationPaymentId)||null}}function v(e){const t=e??{};return{integratorWorkspaceId:n(t.integratorWorkspaceId),integratorName:n(t.integratorName),payerDocument:n(t.payerDocument)||null,payerDocumentValid:t.payerDocumentValid===!0,competenceMonth:n(t.competenceMonth),provider:n(t.provider)||"asaas",environment:n(t.environment).toUpperCase()||"PRODUCTION",cycles:c(t.cycles).map(ee).filter(a=>a.cycleId),payment:k(t.payment),previewDueDate:n(t.previewDueDate)||null,totalCyclesCount:o(t.totalCyclesCount),totalHailaDueValue:i(t.totalHailaDueValue)??0,pendingCyclesCount:o(t.pendingCyclesCount),pendingHailaDueValue:i(t.pendingHailaDueValue)??0,autoCreateEnabled:t.autoCreateEnabled===!0,viewerIsAdmin:t.viewerIsAdmin===!0}}function te(e){const t=e??{};return{integratorWorkspaceId:n(t.integratorWorkspaceId),autoCreateEnabled:t.autoCreateEnabled===!0,updatedByUserId:n(t.updatedByUserId)||null,updatedAt:n(t.updatedAt)||null}}const ne=["OK","NO_CONTRACTS","NO_INTEGRATOR_PLANS","UNMAPPED_ENTITLEMENTS","NO_COMPATIBLE_PLANS"],ae=["WORKSPACE_TYPE","MISSING_METERS"];function T(e){return Array.isArray(e)?e.map(n).filter(Boolean):[]}function re(e,t){const a=n(e);return ne.includes(a)?a:t.length>0?"NO_COMPATIBLE_PLANS":"NO_CONTRACTS"}function ie(e){const t=n(e);return ae.includes(t)?t:null}function E(e){return{id:n(e.id),slug:n(e.slug),name:n(e.name)||n(e.slug),description:n(e.description),categories:T(e.categories),templates:T(e.templates),skuSlugs:T(e.skuSlugs)}}function se(e){return{contractId:n(e.contractId),templateName:n(e.templateName),skuSlug:n(e.skuSlug)||null,categoryName:n(e.categoryName)||null,meterSlug:n(e.meterSlug)||null,meterName:n(e.meterName)||null}}function le(e){return{skuSlug:n(e.skuSlug)||null,categories:T(e.categories),templates:T(e.templates)}}function oe(e){const t=$(e);return t?{...t,permitted:e.permitted!==!1,compatible:e.compatible===!0,incompatibleReason:ie(e.incompatibleReason),missingMeters:c(e.missingMeters).map(E)}:null}function j(e){const t=e??{},a=c(t.plans).map(oe).filter(s=>!!s),r=T(t.compatiblePlanIds);return{clientWorkspaceId:n(t.clientWorkspaceId),clientWorkspaceName:n(t.clientWorkspaceName),requestedIntegratorWorkspaceId:n(t.requestedIntegratorWorkspaceId)||null,integratorWorkspaceId:n(t.integratorWorkspaceId),integratorWorkspaceName:n(t.integratorWorkspaceName),integratorSource:n(t.integratorSource),workspaceTypeFlag:n(t.workspaceTypeFlag)||null,canManageCatalog:t.canManageCatalog===!0,reason:re(t.reason,a),contracts:c(t.contracts).map(se),requiredMeters:c(t.requiredMeters).map(E),unmappedEntitlements:c(t.unmappedEntitlements).map(le),plans:a,compatiblePlanIds:r.length>0?r:a.filter(s=>s.compatible).map(s=>s.id)}}function pe(e){const t=e??{};return{planId:n(t.planId),planSlug:n(t.planSlug),planName:n(t.planName),createdPlan:t.createdPlan===!0,integratorWorkspaceId:n(t.integratorWorkspaceId),integratorWorkspaceName:n(t.integratorWorkspaceName),addedMeters:c(t.addedMeters).map(E),missingBefore:c(t.missingBefore).map(E),missingAfter:c(t.missingAfter).map(E),complete:t.complete===!0}}function ce(e){return e.missingMeters.map(t=>t.name||t.slug).filter(Boolean)}function We(e){if(!e)return"";const t=[];if(t.push(`Cliente: ${e.clientWorkspaceName||e.clientWorkspaceId}`),t.push(`Ambiente: ${e.integratorWorkspaceName||e.integratorWorkspaceId}`),t.push(`Motivo: ${e.reason}`),e.requiredMeters.length>0){t.push("Métricas obrigatórias:");for(const a of e.requiredMeters){const r=a.categories.length>0?` (${a.categories.join(", ")})`:"";t.push(`- ${a.slug} — ${a.name}${r}`)}}if(e.unmappedEntitlements.length>0){t.push("SKUs sem métrica:");for(const a of e.unmappedEntitlements)t.push(`- ${a.skuSlug??"(sem SKU)"}`)}for(const a of e.plans){const r=ce(a);r.length>0&&t.push(`${a.slug}: falta ${r.join(", ")}`)}return t.join(`
`)}class C extends Error{constructor(t,a=null){super(t),this.code=a,this.name="BillingPaymentError"}code}const ue="94af670c-4c96-4683-86a9-6cb9280c248f";function qe(e){return(e??"").trim()===ue}function B(e){return typeof e=="string"?e.trim():e==null?"":String(e).trim()}function _(e){if(!e)throw new Error("O servidor não retornou o resultado da alteração.");if(e.success===!1){const t=e.errorMessages,a=Array.isArray(t)?t.map(r=>String(r)).filter(Boolean).join(`
`):B(t);throw new Error(a||"Não foi possível salvar a alteração de cobrança.")}return p(e.payload)??e}function f(e,t="Não foi possível concluir a operação de pagamento."){const a=h(e);if(!a)throw new C(t);if(a.success!==!0){const r=a.errorMessages,s=Array.isArray(r)?r.map(m=>String(m)).filter(Boolean).join(`
`):B(r);throw new C(s||t,B(a.errorCode)||null)}return p(a.payload)??{}}const l={endpoint:G.hailaJavaGraphqlEndpoint,timeoutMs:3e4},de=`
  query GetBillingWorkspaceAgreement($input: ProdGetBillingWorkspaceAgreementJsonPInput) {
    prod_get_billing_workspace_agreement_json(p_input: $input) {
      json
    }
  }
`,me=`
  query GetBillingPlans($filters: ProdGetBillingPlansJsonPFiltersInput) {
    prod_get_billing_plans_json(p_filters: $filters) {
      json
    }
  }
`,ge=`
  query GetBillingPlanItems($filters: ProdGetBillingPlanItemsJsonPFiltersInput) {
    prod_get_billing_plan_items_json(p_filters: $filters) {
      json
    }
  }
`,_e=`
  query GetBillingMeters {
    prod_get_billing_meters {
      id
      slug
      name
      description
    }
  }
`,Ie=`
  query GetBillingAgreements($filters: ProdGetBillingAgreementsJsonPFiltersInput) {
    prod_get_billing_agreements_json(p_filters: $filters) {
      json
    }
  }
`,ye=`
  query GetBillingFeatureSkus {
    billing_featureSkus
  }
`,Pe=`
  query BillingPaymentAccount($input: Any) {
    billing_paymentAccount(input: $input)
  }
`,fe=`
  mutation BillingSetPaymentAccount($input: Any) {
    billing_setPaymentAccount(input: $input)
  }
`,Ae=`
  query BillingConsolidatedPayment($input: Any) {
    billing_consolidatedPayment(input: $input)
  }
`,Te=`
  mutation BillingCreatePayment($input: Any) {
    billing_createPayment(input: $input)
  }
`,Ee=`
  mutation BillingSetConsolidatedPaymentSetting($input: Any) {
    billing_setConsolidatedPaymentSetting(input: $input)
  }
`,Se=`
  mutation BillingRefreshPayment($input: Any) {
    billing_refreshPayment(input: $input)
  }
`,he=`
  query GetBillingEligiblePlans($input: ProdGetBillingEligiblePlansForWorkspaceJsonPInput) {
    prod_get_billing_eligible_plans_for_workspace_json(p_input: $input) {
      json
    }
  }
`,ke=`
  query GetBillingPlanCompatibility($input: ProdGetBillingPlanCompatibilityJsonPInput) {
    prod_get_billing_plan_compatibility_json(p_input: $input) {
      json
    }
  }
`,Ce=`
  mutation BillingAdminFixPlanCompatibility($input: ProdBillingAdminFixPlanCompatibilityJsonPInput) {
    prod_billing_admin_fix_plan_compatibility_json(p_input: $input) {
      json
    }
  }
`,Ne=`
  query GetBillingPlanWorkspaceQuote($input: ProdGetBillingPlanWorkspaceQuoteJsonPInput) {
    prod_get_billing_plan_workspace_quote_json(p_input: $input) {
      json
    }
  }
`,be=`
  query GetBillingAgreementQuote($input: ProdGetBillingAgreementQuoteJsonPInput) {
    prod_get_billing_agreement_quote_json(p_input: $input) {
      json
    }
  }
`,De=`
  query GetBillingLicenseDetails($agreementId: String) {
    prod_get_billing_license_details_json(p_agreement_id: $agreementId) {
      json
    }
  }
`,Me=`
  query GetBillingWorkspaceLicensesDashboard($input: ProdGetBillingWorkspaceLicensesDashboardJsonPInput) {
    prod_get_billing_workspace_licenses_dashboard_json(p_input: $input) {
      json
    }
  }
`,Be=`
  query GetBillingIntegratorsDashboard($filters: ProdGetBillingIntegratorsDashboardJsonPFiltersInput) {
    prod_get_billing_integrators_dashboard_json(p_filters: $filters) {
      json
    }
  }
`,Oe=`
  query GetBillingPlans($filters: {argType}) {
    prod_get_billing_plans_json(p_filters: $filters) {
      json
    }
  }
`,ve=`
  query GetBillingPlanItems($filters: {argType}) {
    prod_get_billing_plan_items_json(p_filters: $filters) {
      json
    }
  }
`,U=`
  mutation SetBillingPlan($input: {argType}) {
    prod_set_billing_plan_json(p_input: $input) {
      json
    }
  }
`,je=`
  mutation SetBillingPlanItem($input: ProdSetBillingPlanItemJsonPInput) {
    prod_set_billing_plan_item_json(p_input: $input) { json }
  }
`,Ue=`
  mutation SetBillingPlanRetail($input: ProdSetBillingPlanRetailJsonPInput) {
    prod_set_billing_plan_retail_json(p_input: $input) { json }
  }
`,Le=`
  query BillingPlanAgreementsPropagationPreview(
    $input: ProdGetBillingPlanAgreementsPropagationPreviewJsonPInput
  ) {
    prod_get_billing_plan_agreements_propagation_preview_json(p_input: $input) { json }
  }
`,Ge=`
  mutation BillingApplyPlanToAgreements(
    $input: ProdBillingApplyPlanToAgreementsJsonPInput
  ) {
    prod_billing_apply_plan_to_agreements_json(p_input: $input) { json }
  }
`,b=`
  mutation SetBillingAgreement($input: {argType}) {
    prod_set_billing_agreement_json(p_input: $input) {
      json
    }
  }
`,$e=`
  mutation SwitchBillingAgreementPlan($input: ProdBillingSwitchAgreementPlanJsonPInput) {
    prod_billing_switch_agreement_plan_json(p_input: $input) {
      json
    }
  }
`,Re=`
  mutation SetBillingAgreementItems($input: ProdSetBillingAgreementItemsJsonPInput) {
    prod_set_billing_agreement_items_json(p_input: $input) {
      json
    }
  }
`;async function L(e,t,a){return d(e.replace("{argType}",t),a,{endpoint:G.hailaJavaGraphqlEndpoint})}function S(e){const t=/^(\d{4})-(\d{2})/.exec(e.trim());return t?`${t[1]}-${t[2]}-01`:e}const xe={async getWorkspaceAgreement(e){if(!e)return null;try{const t=await d(de,{input:{workspaceId:e}},l);return J(u(t,"prod_get_billing_workspace_agreement_json"))}catch{return null}},async getPlans(e){const t={status:["ACTIVE"],limit:1e3},a=e?.trim();a&&(t.workspaceId=a);try{const r=await d(me,{filters:t},l);return y(r,"prod_get_billing_plans_json").map(M).filter(s=>!!s)}catch{return[]}},async getPlanItems(e){const t=e?.trim()??"",a=t?{planId:t,status:["ACTIVE"],limit:1e3}:{status:["ACTIVE"],limit:1e3};try{const r=await d(ge,{filters:a},l),s=y(r,"prod_get_billing_plan_items_json").map(D).filter(m=>!!m);return t?s.filter(m=>m.planId===t):s}catch{return[]}},async getMeters(){const e=await d(_e,{},l);return c(e.prod_get_billing_meters).map(t=>({id:n(t.id),slug:n(t.slug),name:n(t.name),description:n(t.description)})).filter(t=>t.id)},async getAgreements(e){const t={},a=e?.trim();a&&(t.workspaceId=a);try{const r=await d(Ie,{filters:t},l);return y(r,"prod_get_billing_agreements_json").map(s=>{const m=n(s.id);if(!m)return null;const I=Array.isArray(s.pendingSkuSlugs)?s.pendingSkuSlugs:[];return{id:m,workspaceId:n(s.workspaceId),planSlug:n(s.planSlug),pendingSkuSlugs:I.map(P=>String(P).trim().toLowerCase()).filter(Boolean)}}).filter(s=>!!s)}catch{return[]}},async getSessionCondoPlanItems(e){const t=e.trim();if(!t)return[];const r=(await this.getPlans(t)).find(s=>s.slug.toUpperCase()==="CONDO"&&s.status.toUpperCase()==="ACTIVE");return r?this.getPlanItems(r.id):[]},async getClientPendingSkuSlugs(e){const t=e.trim();if(!t)return new Set;const a=await this.getAgreements(t);for(const r of a)if(r.planSlug.toUpperCase()==="CONDO")return new Set(r.pendingSkuSlugs);return new Set},async getFeatureSkuMappings(){try{const e=await d(ye,{},l),t=h(e.billing_featureSkus);if(!t||t.success!==!0)return{};const a=Array.isArray(t.payload)?t.payload:[],r={};for(const s of a){const m=h(s)??p(s);if(!m)continue;const I=String(m.templateId??"").trim(),P=String(m.skuSlug??"").trim();I&&P&&(r[I]=P)}return r}catch{return{}}},async getEligiblePlans(e,t){if(!e||!t)return[];const a=await d(he,{input:{clientWorkspaceId:e,integratorWorkspaceId:t}},l);return y(a,"prod_get_billing_eligible_plans_for_workspace_json").map($).filter(r=>!!r)},async getPlanCompatibility(e,t){const a={clientWorkspaceId:e},r=(t??"").trim();if(r&&(a.integratorWorkspaceId=r),!e)return j(null);const s=await d(ke,{input:a},l);return j(u(s,"prod_get_billing_plan_compatibility_json"))},async fixPlanCompatibility(e){const t={clientWorkspaceId:e.clientWorkspaceId},a=(e.integratorWorkspaceId??"").trim();a&&(t.integratorWorkspaceId=a),e.planId&&(t.planId=e.planId),e.planName&&(t.planName=e.planName),e.planSlug&&(t.planSlug=e.planSlug),e.planDescription&&(t.planDescription=e.planDescription);const r=await g(Ce,{input:t},l);return pe(_(u(r,"prod_billing_admin_fix_plan_compatibility_json")))},async getPlanWorkspaceQuote(e){if(!e.workspaceId||!e.planId)return A(null);const t=await d(Ne,{input:{workspaceId:e.workspaceId,planId:e.planId,selectedPlanItemIds:e.selectedPlanItemIds??[]}},l);return A(u(t,"prod_get_billing_plan_workspace_quote_json"))},async getAgreementQuote(e){if(!e)return A(null);try{const t=await d(be,{input:{agreementId:e}},l);return A(u(t,"prod_get_billing_agreement_quote_json"))}catch{return A(null)}},async getLicenseDetails(e){if(!e)return null;const t=await d(De,{agreementId:e},l);return Z(u(t,"prod_get_billing_license_details_json"))},async getLicensesDashboard(e){const t=await d(Me,{input:{workspaceId:e.workspaceId,scope:e.scope,month:S(e.month),...e.search.trim()?{search:e.search.trim()}:{}}},l);return Y(u(t,"prod_get_billing_workspace_licenses_dashboard_json"))},async getIntegratorsDashboard(e){const t=await d(Be,{filters:{month:S(e.month),...e.search?.trim()?{search:e.search.trim()}:{}}},l);return w(u(t,"prod_get_billing_integrators_dashboard_json"))},async cancelLicense(e){const t=await g(b.replace("{argType}","ProdSetBillingAgreementJsonPInput"),{input:{id:e,status:"CANCELLED",endDate:new Date().toISOString()}},l);_(u(t,"prod_set_billing_agreement_json"))},async switchAgreementPlan(e){const t=await g($e,{input:{agreementId:e.agreementId,...e.workspaceId?{workspaceId:e.workspaceId}:{},planId:e.planId,selectedPlanItemIds:e.selectedPlanItemIds,payDay:e.payDay,...e.payerDocument?{payerDocument:e.payerDocument}:{},...e.paymentMode?{paymentMode:e.paymentMode}:{}}},l),a=_(u(t,"prod_billing_switch_agreement_plan_json"));return n(a.agreementId)},async createAgreementFromPlan(e){const t=await g(b.replace("{argType}","ProdSetBillingAgreementJsonPInput"),{input:{workspaceId:e.workspaceId,planId:e.planId,planWorkspaceId:e.planWorkspaceId,integratorWorkspaceId:e.integratorWorkspaceId,selectedPlanItemIds:e.selectedPlanItemIds,payDay:e.payDay,startDate:e.startDate??new Date().toISOString(),activate:!0,...e.payerDocument?{payerDocument:e.payerDocument}:{},...e.paymentMode?{paymentMode:e.paymentMode}:{}}},l),a=_(u(t,"prod_set_billing_agreement_json"));return n(a.id)},async setAgreementPayerDocument(e,t){const a=t.replace(/\D/g,""),r=await g(b.replace("{argType}","ProdSetBillingAgreementJsonPInput"),{input:{id:e,payerDocument:a}},l);_(u(r,"prod_set_billing_agreement_json"))},async getConsolidatedPayment(e){if(!e.integratorWorkspaceId?.trim())return v(null);const t=await d(Ae,{input:{integratorWorkspaceId:e.integratorWorkspaceId.trim(),competenceMonth:S(e.competenceMonth)}},l);return v(f(t.billing_consolidatedPayment))},async setConsolidatedPaymentSetting(e){const t=await g(Ee,{input:e},l);return te(f(t.billing_setConsolidatedPaymentSetting))},async getPaymentAccount(e){if(!e)return O(null);const t=await d(Pe,{input:{workspaceId:e}},l);return O(f(t.billing_paymentAccount))},async setPaymentAccount(e){const t=await g(fe,{input:e},l);return R(f(t.billing_setPaymentAccount))},async createPayment(e){const t={...e};e.competenceMonth&&(t.competenceMonth=S(e.competenceMonth));const a=await g(Te,{input:t},l),r=k(f(a.billing_createPayment));if(!r)throw new C("Pagamento sem identificador retornado.");return r},async refreshPayment(e){const t=await g(Se,{input:{paymentId:e}},l),a=k(f(t.billing_refreshPayment));if(!a)throw new C("Pagamento sem identificador retornado.");return a},async setAgreementItems(e){const t=await g(Re,{input:{agreementId:e.agreementId,replace:!0,items:e.items}},l);_(u(t,"prod_set_billing_agreement_items_json"))},async listPlans(e){const t=await L(Oe,"ProdGetBillingPlansJsonPFiltersInput",{filters:{status:["ACTIVE"],workspaceId:e,limit:1e3}});return y(t,"prod_get_billing_plans_json").map(M).filter(a=>!!a?.id)},async listPlanItems(e){const t=await L(ve,"ProdGetBillingPlanItemsJsonPFiltersInput",{filters:{planId:e,status:["ACTIVE"],limit:1e3}});return y(t,"prod_get_billing_plan_items_json").map(D).filter(a=>!!a?.id)},async createPlan(e){const t=await g(U.replace("{argType}","ProdSetBillingPlanJsonPInput"),{input:{workspaceId:e.workspaceId,name:e.name,slug:e.slug,description:e.description,status:"ACTIVE"}},l);_(u(t,"prod_set_billing_plan_json"))},async updatePlan(e){const t=await g(U.replace("{argType}","ProdSetBillingPlanJsonPInput"),{input:{id:e.id,workspaceId:e.workspaceId,slug:e.slug,name:e.name,description:e.description,status:e.status,...e.permittedFlags?{permittedFlags:e.permittedFlags}:{}}},l);_(u(t,"prod_set_billing_plan_json"))},async savePlanItem(e){const t=await g(je,{input:e},l);_(u(t,"prod_set_billing_plan_item_json"))},async setPlanRetail(e){const t=await g(Ue,{input:{workspaceId:e.workspaceId,planId:e.planId,retailFixedMonthly:e.retailFixedMonthly}},l);_(u(t,"prod_set_billing_plan_retail_json"))},async getPlanAgreementsPropagationPreview(e){const t=await d(Le,{input:{planId:e}},l);return x(_(u(t,"prod_get_billing_plan_agreements_propagation_preview_json")))},async applyPlanToAgreements(e){const t=await g(Ge,{input:{planId:e.planId,...e.agreementIds?{agreementIds:e.agreementIds}:{}}},l);return F(_(u(t,"prod_billing_apply_plan_to_agreements_json")))}};export{C as B,ue as H,We as a,xe as b,ce as c,S as d,qe as i};
