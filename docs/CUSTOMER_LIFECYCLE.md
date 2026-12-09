# WENORAQ — Customer Lifecycle and Customer Success

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** | 📘 `docs/CUSTOMER_LIFECYCLE.md`
>
> [!TIP]
> A tenant is a customer business boundary. Customer onboarding and subscription state must not be confused with resident onboarding or resident stay state.

### 🗺️ Visual guide
```mermaid
mindmap
  root((Customer lifecycle))
    Discovery
    Qualification
    Trial
    Setup and import
    Activation
    Adoption and support
    Renewal or cancellation
    Export and offboarding
```

**Status:** Proposed operating model. Commercial terms, trial rules and service commitments remain governed by deferred decisions.

## 1. Lifecycle stages

`Lead → Qualified → Trial / Evaluation → Setup → Activated → Active customer → At-risk / Support intervention → Renewed / Expanded / Cancelled → Offboarded`

Track lifecycle status separately from subscription payment status, technical tenant status and individual user status.

## 2. Qualification and discovery

Understand property types, number of properties/beds, resident volume, current tools, key workflows, data readiness, language needs, internet reliability, staff roles and operational pain points. Avoid promising unbuilt capabilities. Record requested features separately from confirmed roadmap commitments.

## 3. Trial and evaluation

Trial eligibility, duration, limits and extension rules are deferred. Trial must not automatically convert to a paid subscription or require a payment method. Explain which modules and limits are active, what data remains after trial expiry and how the customer can export it. Trial expiry must not silently delete customer data.

## 4. Guided setup checklist

- Verify business owner authority and contact channel.
- Create tenant, brand(s) and property records.
- Configure timezone, address, currency, locale and property policies.
- Set buildings, floors, rooms, beds and capacity.
- Invite staff with least-privilege roles.
- Configure rent cycles, deposits, add-on charges and payment methods.
- Configure food/mess, housekeeping and maintenance workflows as needed.
- Import existing data using [DATA_IMPORT_MIGRATION.md](DATA_IMPORT_MIGRATION.md).
- Validate resident communications and language settings.
- Train key operators and test a complete sample workflow.
- Confirm backup and support contact expectations.

## 5. Activation definition

Do not define activation as account creation. Candidate activation signals: first property configured, first bed inventory completed, staff invited, first resident checked in, first invoice/payment recorded and first daily operational workflow completed. Final activation metric should be validated with pilot operators.

## 6. Adoption and health

Use transparent, minimal usage metrics: active properties, configured capacity, active staff, resident stays, workflow completion and module usage. Avoid collecting unnecessary resident behavioural data. A customer health indicator should explain its inputs and must not automatically suspend or penalise a tenant.

## 7. Support model

Support channels, coverage hours and response commitments are not yet selected. Define issue severity, acknowledgement targets, escalation owner, customer communication and resolution notes before publishing SLAs. Support staff must not gain unrestricted tenant access; use audited, purpose-bound support sessions.

## 8. Renewal, expansion and cancellation

Define notice periods, renewal reminders, upgrade/downgrade effective dates, proration, payment reconciliation and cancellation confirmation. Pricing and capacity rules remain deferred. Subscription state and access restrictions follow [SUBSCRIPTIONS.md](SUBSCRIPTIONS.md). Avoid surprise charges and do not silently convert trials.

## 9. Offboarding and portability

Provide owner-authorised export, explain export scope and processing time, revoke staff sessions and integrations, disable tenant access according to approved lifecycle rules, and preserve data only for defined contractual/legal/backup periods. Confirm deletion or anonymisation when eligible. Do not use cancellation as permission to immediately erase records.

## 10. Customer communication

Maintain templates for welcome, setup tasks, trial reminders, service incidents, planned maintenance, renewal, payment verification, cancellation and export completion. Localise templates according to recipient preferences and preserve an auditable record of important notices. Do not send sensitive data in notification previews.

## 11. Metrics

Track lead-to-trial, trial-to-activation, time-to-first-value, onboarding completion, active usage, support volume, renewal, churn and expansion. Define denominators and time windows. Separate product analytics from billing/accounting facts and avoid misleading vanity metrics.

## 12. Open decisions

Trial rules, onboarding ownership, activation definition, support channels/hours, severity targets, cancellation notice, export delivery, deletion timeline and customer health thresholds need explicit approval.
