# WENORAQ — Testing and Quality Strategy

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** | 📘 `docs/TESTING_QUALITY_STRATEGY.md`
>
> [!TIP]
> Quality gates must validate server-side guarantees. A passing frontend test cannot prove tenant isolation or financial correctness.

### 🗺️ Visual guide
```mermaid
mindmap
  root((Quality strategy))
    Unit tests
    Integration tests
    API contract tests
    Tenant security tests
    End-to-end tests
    Mobile and accessibility
    Release gates
```

**Status:** Required engineering standard. Tool selection is subject to licence and free-only review.

## 1. Quality principles

Test business invariants, not implementation details alone. Prioritise tenant isolation, financial correctness, resident privacy, bed allocation concurrency, identity workflows, file access and recoverability. Use deterministic tests, controlled clocks and synthetic data. Do not use production personal data by default.

## 2. Test pyramid

- **Unit:** domain calculations, state transitions, validation, permission evaluation and formatting.
- **Integration:** PostgreSQL constraints, transactions, Prisma queries, RLS, repositories, file adapters and job handlers.
- **API/contract:** REST schemas, error codes, pagination, auth, GraphQL resolver permissions and API compatibility.
- **End-to-end:** operator and resident journeys across web and Android.
- **Operational:** migration rehearsal, backup restoration, load, failure injection and incident runbooks.

Avoid an excessive number of brittle UI-only tests while leaving domain logic untested.

## 3. Mandatory security test suites

Test cross-tenant reads/writes, guessed IDs, nested relation traversal, search, exports, file download/preview, GraphQL, realtime rooms, background jobs, support tooling and tenant database routing. Test role scope at business, brand and property levels. Verify that hiding a UI control does not substitute for server authorisation.

Include authentication abuse cases: brute force, OTP replay/expiry, refresh-token reuse, session revocation, account recovery and identity-linking attempts.

## 4. Domain invariants

- No overlapping active bed assignments.
- No duplicate allocation of scarce inventory under concurrent requests.
- Money stored as integer paise with explicit currency.
- Payment receipt and invoice allocation are distinct.
- Repeated commands do not duplicate payments, check-ins or notifications.
- Historical stay and financial records remain attributable.
- Resident-authorised cross-business references cannot be read before consent and approval.
- A tenant cannot enumerate global resident identities.
- File access requires owning-record and tenant authorisation.
- Subscription expiry restrictions apply consistently to API, jobs, realtime and files.

## 5. Concurrency and resilience tests

Run parallel requests for same-bed booking, payment capture/recording, refund approval and stock decrement. Simulate duplicate job delivery, timeout after database commit, client retry, out-of-order events, disconnected sockets and failed file writes. Verify idempotency and reconciliation.

## 6. Data and migration tests

Test fresh database creation, migration from previous release, rollback/forward-fix strategy, seed data, large tenant fixtures and tenant-specific restoration. Validate indexes, constraints, query plans for critical endpoints and data backfills. Never assume a destructive migration can be reversed automatically.

## 7. Web, Android and accessibility

Test supported browser sizes, keyboard-only navigation, focus order, labels, screen-reader names, contrast, zoom/font scaling and form errors. Android tests should cover low-memory lifecycle, background/resume, permission denial, network transitions, notification deep links and token/session expiry.

## 8. Performance and load

Define measurable budgets for critical journeys: login, resident search, bed availability, check-in, payment entry, dashboard and export. Test realistic tenant distributions and avoid using a single tiny dataset. Establish baseline latency, throughput, error rate and database connection use before scale claims.

## 9. CI quality gates

Recommended gates: formatting/lint, type checking, unit tests, integration tests, migration validation, dependency/licence review, secret scanning, build, critical end-to-end suite and security regression tests. Separate fast pull-request checks from scheduled heavier suites. Use free/open-source tools only after verifying current licences and terms.

## 10. Test data governance

Generate synthetic residents, contact details, documents and financial records. Mask data if a production-like copy is exceptionally required and approved. Restrict test artefacts and delete them on schedule. Do not commit secrets or real identity documents.

## 11. Release acceptance

A release is blocked by unresolved critical security defects, failed tenant-isolation tests, broken migrations, financial reconciliation failures, untested backup changes or high-severity regressions. Record test evidence, known limitations and rollback/forward-fix plan.

## 12. Open decisions

Choose exact test frameworks, browser/device matrix, coverage thresholds, performance budgets, security scanning tools and release-blocking severity policy after the application skeleton and deployment model exist.
