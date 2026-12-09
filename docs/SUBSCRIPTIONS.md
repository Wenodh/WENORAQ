# WENORAQ — Subscription Model

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/SUBSCRIPTIONS.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((WENORAQ — Subscription Model))
   "🗄️ 1. Customer model"
   "🗄️ 2. Pricing models to preserve"
   "✨ 3. Bed-capacity calculation options to preserve"
   "⏳ 4. Other commercial options and open terms"
   "✨ 5. Trial direction"
   "💳 6. Subscription payment collection"
   "✨ 7. Entitlements and configuration"
   "✨ 8. Lifecycle"
```

**Status:** Commercial model under discovery. **Pricing amounts and the final billing calculation are deliberately deferred.**

## 🗄️ 1. Customer model

The accommodation operator/business is the paying tenant. One tenant can own multiple brands and properties under one business subscription. Residents and staff use the subscribed tenant experience without separate SaaS subscriptions in the proposed model.

Monthly subscription is the current direction. Annual billing may be considered later. Do not publish or implement illustrative prices as approved prices.

## 🗄️ 2. Pricing models to preserve

These alternatives were discussed and must remain available for a later decision:

1. **Per bed:** charge based on a selected bed-capacity measure across the business.
2. **Per property:** charge for each property.
3. **Hybrid:** business base fee plus capacity/property component.
4. **Tier-based:** fixed price bands based on bed/property limits.

Per-bed pricing is the preferred direction at present, but it is not a final commercial approval. Do not remove the other options from planning.

## ✨ 3. Bed-capacity calculation options to preserve

1. **Registered capacity:** all beds registered, including occupied, vacant and temporarily unavailable beds.
2. **Active capacity:** beds marked active/available for accommodation.
3. **Occupied beds:** only currently occupied beds.
4. **Maximum monthly capacity:** highest active capacity recorded during the billing month.

The billing capacity rule is undecided. Do not assume a selected interface value or recommendation is an approved decision.

## ⏳ 4. Other commercial options and open terms

Possible entitlement dimensions include maximum beds, properties, staff accounts, custom domains, branding controls, enabled modules, reporting/export and support tier.

Keep these decisions open until validated:
- Rupee prices and plan names.
- Billing capacity calculation and treatment of temporarily unavailable beds.
- Billing frequency and invoice date.
- Proration on capacity changes.
- Upgrades/downgrades and effective dates.
- Taxes and invoice requirements.
- Trial duration, eligibility, feature limits and abuse controls.
- Grace-period length and read-only permissions.
- Cancellation effective date, data export window and retention.
- Payment gateway/provider and any transaction costs.

Avoid per-resident pricing by default if it discourages adoption; validate operator economics.

## ✨ 5. Trial direction

A time-limited free trial was selected as the product direction. Exact duration (for example, 14 or 30 days), feature access, eligibility and extension rules are not decided.

Eligibility alternatives to preserve:
- Once per business.
- Once per brand.
- Once per property.
- Platform-admin controlled.

No automatic paid conversion or surprise charge. Trial start/expiry and any admin exception must be auditable. Trial eligibility should not be implemented until the rule is explicitly selected.

## 💳 6. Subscription payment collection

Initial direction: manual UPI/bank transfer with platform-admin verification and an auditable payment record. Automated payment collection may be offered as an optional future capability only after provider, fee, terms, refund, settlement and free-only review.

No payment gateway is required for initial operations. Never store UPI PINs, card CVVs or payment credentials. A free SDK does not make a payment gateway free.

## ✨ 7. Entitlements and configuration

Keep these separate:
- Plan/subscription entitlement: what the commercial agreement permits.
- Tenant module configuration: what the business/brand/property enables.
- User permission: what an individual can access or perform.

A feature is usable only when all applicable gates allow it. Lower-level configuration cannot override a disabled higher-level setting. Preserve historical records when a module is disabled.

## ✨ 8. Lifecycle

Selected lifecycle direction:
1. Active subscription: full entitled access.
2. Expiry: configurable grace period with continued access.
3. After grace: read-only mode with historical viewing/export under owner permissions; operational writes are restricted.
4. Reactivation: restore access according to verified subscription state.
5. Cancellation/closure: follow a separately defined export and retention policy.

Do not automatically delete business data solely because a subscription expires or is not renewed. Exact grace length and cancellation rules remain open.

## ✅ 9. Commercial validation

Interview small, medium and multi-property operators. Validate current software spend, manual admin costs, high-value workflows, bed/property count distribution, willingness to pay, custom domain demand, support expectations and preferred payment method. Calculate infrastructure/support cost only after a zero-cost deployment feasibility review; do not create hidden billable dependencies.

## 📁 10. Related documents

- [Confirmed product and architecture decisions](PRODUCT_DECISIONS.md)
- [Product requirements](PRD.md)
- [Mandatory free-only technology policy](FREE_ONLY_POLICY.md)
