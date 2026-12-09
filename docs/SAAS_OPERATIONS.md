# WENORAQ — SaaS Operations, Limits and Governance

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** | 📘 `docs/SAAS_OPERATIONS.md`
>
> [!TIP]
> This document defines platform-operating concerns. It does not finalise pricing, subscription limits or customer service commitments.

### 🗺️ Visual guide
```mermaid
mindmap
  root((SaaS operations))
    Tenant lifecycle
    Entitlements and quotas
    Usage metering
    Support governance
    Customer health
    Abuse prevention
    Platform governance
```

**Status:** Proposed operating framework. Commercial values and service commitments remain deferred.

## 1. Tenant lifecycle boundaries

Distinguish tenant business status, subscription status, payment verification, trial status, feature entitlement and technical provisioning status. State transitions must be explicit and auditable. Never infer payment success from a tenant status or allow client-supplied tenant IDs to choose data placement.

## 2. Entitlements and limits

Design an entitlement catalogue independent of pricing. Candidate dimensions include properties, beds, staff users, resident accounts, file storage, monthly exports, API requests, message volume and enabled modules. Do not set numeric limits until cost, operator needs and free-tier constraints are measured. Limits should be visible before customers hit them.

## 3. Usage metering

Define source of truth, aggregation window, timezone, reset behaviour, grace behaviour and correction process for each metric. Keep operational counters separate from billing calculations until the commercial capacity decision is final. Metering must be idempotent and auditable; never silently charge based on an undocumented counter.

## 4. Resource protection

Apply rate limits and quotas to login, OTP, search, exports, file uploads, report generation, realtime connections and background jobs. Use fair-use controls to protect shared resources without exposing one tenant's usage data to another. Avoid hard-coded assumptions about free provider quotas; verify current terms at deployment time.

## 5. Customer support governance

Define support roles, access approval, case ownership, severity, escalation, response expectations and closure confirmation. Support access to customer data must be purpose-bound, scoped, time-limited where practical and audited. Customer support must not ask for passwords, OTPs or payment credentials.

## 6. Customer health and retention

Potential indicators: onboarding progress, active operator usage, workflow completion, support issues and renewal status. Explain each indicator and allow human review. Do not make automated adverse decisions solely from inferred churn or low usage. Customer feedback and feature requests should be tagged, prioritised and linked to roadmap decisions.

## 7. Abuse and platform integrity

Plan controls for automated signups, credential stuffing, OTP abuse, malicious uploads, spam announcements, scraping, export abuse and fraudulent support requests. Apply progressive friction, rate limiting, verification and review. Ensure moderation actions are attributable and appealable where appropriate.

## 8. Platform governance

Maintain an internal catalogue of modules, feature flags, supported locales, tenant provisioning state, maintenance windows, platform incidents and dependency versions. Changes to global defaults require review and audit. A platform administrator must not gain invisible access to tenant operational records.

## 9. Service expectations

Before publishing availability or support SLAs, measure actual deployment reliability and define exclusions, maintenance communication, incident severity and support coverage. Free hosting tiers may have suspension, quota, sleep, storage or backup limitations. Never claim enterprise-grade uptime or recovery guarantees without evidence.

## 10. Customer-facing transparency

Explain data ownership/export, service limitations, supported browsers/devices, supported locales, retention, cancellation, incident communication and third-party dependencies. Keep privacy notice, terms, data processing terms and support policy versioned and legally reviewed.

## 11. Open decisions

Define entitlement dimensions, quotas, usage aggregation, fair-use policy, support coverage, customer health rules, abuse review process, availability commitments and governance approvals. Pricing and billable capacity remain controlled by the deferred commercial decisions.
