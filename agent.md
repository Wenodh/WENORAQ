# WENORAQ — Agent and Contributor Instructions

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `agent.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((WENORAQ — Agent and Contributor Instructions))
   "✨ 1. Mandatory first steps"
   "✨ 2. Zero-cost policy — hard constraint"
   "✨ 3. Change boundaries"
   "🔐 4. Security and engineering baseline"
   "📁 5. Documentation workflow"
   "📊 6. Report honestly"
```

This file is an entry point and working-rules document. **Do not copy the full product specification here. Read the relevant documentation whenever the task requires it.**

## ✨ 1. Mandatory first steps
1. Read [README.md](README.md) for repository status and navigation.
2. Read the [Product Decision Register](docs/PRODUCT_DECISIONS.md) to identify confirmed, deferred and open decisions.
3. Read [docs/decisions/README.md](docs/decisions/README.md): it is the sole canonical index for D01–D39. Only files linked from that index are authoritative decision records. Files labelled **Legacy decision summary — non-authoritative** are compatibility notices; do not use them to determine requirements. Open the canonical Dxx record for rationale, alternatives, rules and deferred items.
4. Open the relevant module specification under [docs/modules/](docs/modules/README.md), including [Internationalization](docs/modules/INTERNATIONALIZATION.md) for language work.
5. Read relevant system documents: [Architecture](docs/ARCHITECTURE.md), [Data Model](docs/DATA_MODEL.md), [Security and Privacy](docs/SECURITY_PRIVACY.md), [File Storage](docs/FILE_STORAGE.md), [White Label](docs/WHITE_LABEL.md), [Subscriptions](docs/SUBSCRIPTIONS.md), [Facilities](docs/FACILITIES_EQUIPMENT.md), and [Roadmap](docs/ROADMAP.md). Also consult the operational standards when relevant: [Data Import](docs/DATA_IMPORT_MIGRATION.md), [Backup/Recovery](docs/BACKUP_DISASTER_RECOVERY.md), [Audit](docs/AUDIT_ACTIVITY_LOGGING.md), [Customer Lifecycle](docs/CUSTOMER_LIFECYCLE.md), [Operational Workflows](docs/OPERATIONAL_WORKFLOWS.md), [Testing](docs/TESTING_QUALITY_STRATEGY.md), [Observability](docs/OBSERVABILITY_INCIDENTS.md), [Accessibility/Offline](docs/ACCESSIBILITY_OFFLINE.md), [Release Management](docs/RELEASE_DEPLOYMENT.md) and [SaaS Operations](docs/SAAS_OPERATIONS.md).
6. Read [FREE_ONLY_POLICY.md](docs/FREE_ONLY_POLICY.md) before any dependency, API, SDK, hosted service, infrastructure, build tool or integration proposal.
7. Inspect the actual repository. Documentation does not prove code exists or works.

If a task crosses multiple domains, read all relevant documents; do not rely on this summary alone. If documents conflict, stop and flag the conflict. Resolve it in the canonical Dxx record first, then update the decision index, product decision register and dependent specifications before implementation. Never choose a decision based only on filename numbering or an archived summary.

## ✨ 2. Zero-cost policy — hard constraint
- Current owner instruction: free libraries/software and no paid or billable services/infrastructure for now. No ₹5,000/month budget or paid-service exception is approved. Revisit only after an explicit owner decision.
- No paid plans, metered usage, usage billing, hidden overages, mandatory credits, paid trials or automatic paid upgrades.
- A free SDK does not make its hosted service free.
- Verify current licence, terms, quotas, charge triggers, transitive dependencies, telemetry and self-hosting requirements.
- Never assume a free tier is permanent or safe from accidental billing.
- If production-grade zero-cost operation is not feasible, document the limitation and stop; do not silently select a paid option.
- No exception is approved unless the owner explicitly changes the policy.

## ✨ 3. Change boundaries
- Respect the requested scope. For documentation-only work, edit documentation only; do not change application code, package manifests, lockfiles, deployment settings or infrastructure.
- Do not implement every complete-scope feature in the MVP. Follow the roadmap and validate workflows.
- Preserve existing work and use focused changes.
- Do not invent approval for an open or deferred decision.
- Never commit secrets, credentials or real resident data.
- Do not claim a feature, integration, licence, domain, build or test is verified unless actually checked.

## 🔐 4. Security and engineering baseline
Before touching authorization, tenant data, files, finance, realtime, exports or personal data, read [SECURITY_PRIVACY.md](docs/SECURITY_PRIVACY.md) and the relevant detailed decision. Enforce server-side tenant/brand/property/module/permission checks. Never trust client-supplied tenant IDs, role claims, storage keys or resource ownership. Keep financial and occupancy history auditable. Use transactions and idempotency for critical workflows. Add cross-tenant negative tests.

For code changes, use strict TypeScript, validate trust boundaries, keep domain logic out of UI/controllers, and add appropriate unit/integration tests. Run relevant lint, typecheck, tests and build; report exactly what ran and its result.

## 📁 5. Documentation workflow
When a requirement or decision changes:
1. Update the relevant detailed decision or module specification.
2. Update [docs/PRODUCT_DECISIONS.md](docs/PRODUCT_DECISIONS.md) if status changed.
3. Update affected PRD, architecture, data model, security/privacy, roadmap and subscription references.
4. Update [README.md](README.md) only when project navigation/status changes.
5. Preserve **Confirmed**, **Proposed**, **Deferred**, **Open** and **Not implemented** labels.
6. Link to authoritative documents instead of duplicating full details.

## 📊 6. Report honestly
State files changed, decisions relied on, tests/builds actually run, unresolved questions and unverified assumptions. Documentation describes intended behaviour; it is not proof of implementation or compliance.
