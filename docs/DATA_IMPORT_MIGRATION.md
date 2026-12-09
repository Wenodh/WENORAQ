# WENORAQ — Data Import, Migration and Portability

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** | 📘 `docs/DATA_IMPORT_MIGRATION.md`
>
> [!TIP]
> This document defines safe movement of customer data into, within and out of WENORAQ. It does not approve a specific import vendor or paid service.

### 🗺️ Visual guide
```mermaid
mindmap
  root((Data movement))
    Discovery and mapping
    Validation and preview
    Controlled import
    Reconciliation
    Export and portability
    Migration and rollback
```

**Status:** Proposed operational and engineering standard. Product-specific field mappings and import templates remain to be finalised.

## 1. Goals and invariants

- Make onboarding from spreadsheets practical for small and multi-property operators.
- Never silently discard, overwrite or merge customer data.
- Preserve source provenance, original identifiers and import outcomes.
- Enforce tenant scope at every stage; an uploaded file must never select its own tenant.
- Make retries safe and imports resumable.
- Provide a usable export path so customers are not locked in.

## 2. Supported import scope

Prioritise CSV and XLSX templates for:
1. Business, brand, property and property hierarchy.
2. Buildings, floors, rooms, beds/berths and facility inventory.
3. Residents and contact details.
4. Current and historical stays, bed assignments and occupancy dates.
5. Opening balances, invoices, payment records, deposits and outstanding dues.
6. Staff, vendors, assets and selected operational catalogues.

Do not initially promise arbitrary migration from every competitor. Offer documented templates and a mapping-assisted process.

## 3. Import lifecycle

`Draft → Uploaded → Parsed → Mapped → Validated → Previewed → Approved → Processing → Reconciliation → Completed / Completed with errors / Failed / Cancelled`

Each import job records tenant, actor, source filename, file hash, template version, mapping version, timestamps, row counts, outcome counts and error report reference. The tenant is derived from the authenticated, authorised session and revalidated server-side.

## 4. Validation and preview

Validate file size and type, encoding, headers, required fields, date formats, currency precision, enum values, references, duplicates and cross-row constraints. Preview should show:
- Rows to create, update or skip.
- Warnings versus blocking errors.
- Duplicate candidates and the matching rule.
- Relationships that cannot be resolved.
- Financial totals and occupancy totals where applicable.

No writes occur during preview. User approval must identify the exact validated import version; changing the file or mapping invalidates approval.

## 5. Identity and duplicate handling

Never use Aadhaar as the WENORAQ resident key or as a default matching key. Use WENORAQ-generated IDs. Candidate matching may use verified contact information and operator-reviewed context, but names and recycled phone numbers alone are insufficient for automatic global identity merges. Keep tenant-local resident profiles distinct from platform identity.

Duplicate outcomes: create new, link to an existing tenant profile after authorised review, skip, or hold for manual resolution. Preserve source row number and source-system ID.

## 6. Financial import safeguards

Financial imports require explicit opening-balance semantics and a defined as-of date. Distinguish invoices, payments, allocations, refunds, deposits, expenses and adjustments. Store INR in integer paise. Do not fabricate historical invoices from a net balance. Record imported opening balances as clearly labelled migration entries with source provenance; do not represent them as verified payment transactions.

Reconcile per property and currency: invoice totals, payment totals, refunds, deposits held, outstanding balances and resident-level balances. Require a second approval for large or bulk financial imports where the tenant configures that control.

## 7. Processing and failure recovery

- Process in bounded batches with progress and checkpoints.
- Use idempotency keys derived from import job, row identity and operation.
- Use database transactions for each logically consistent row or batch.
- Never expose partial rows as fully imported without a visible job state.
- Retry transient failures; do not retry validation or permission failures blindly.
- Allow cancellation between batches and report already committed work.
- A rollback is a compensating operation, not an assumption that all writes can be erased. Preserve audit history and avoid reversing records that have since been used by live operations.

## 8. Export and portability

Provide tenant-authorised exports for master data, resident data, stays, finance, files/metadata and audit records subject to permissions and legal restrictions. Include schema/version manifest, timezone, currency, generated-at timestamp, filters, row counts and checksums. Export files must be private, encrypted where feasible, short-lived and access-audited. Avoid placing sensitive data in filenames.

Support both human-readable CSV/XLSX and a structured machine-readable format for full-fidelity portability. Document exclusions, redactions, retention and how attachments are packaged.

## 9. Migration between WENORAQ deployments

Use versioned migrations, preflight checks, tenant mapping, dry-run validation, backup verification, cutover window, write freeze or change capture strategy, reconciliation and rollback plan. Shared-to-dedicated database moves must preserve tenant IDs, audit references, file ownership and domain routing. Never rely on copying rows without validating foreign keys and tenant boundaries.

## 10. Security and privacy

Apply file-upload controls from [FILE_STORAGE.md](FILE_STORAGE.md). Restrict import/export permissions separately. Scan/validate content using available self-hosted or operating-system capabilities only after free-only review. Do not log row contents, identity documents, passwords, tokens or payment secrets. Define import-file and generated-export retention periods before production.

## 11. Acceptance criteria

- Invalid rows are reported with row/column and actionable reason.
- Preview performs no business-data writes.
- Re-running a completed job cannot duplicate records.
- Cross-tenant references are rejected.
- Financial reconciliation is available before approval and after completion.
- Export is permission-scoped and includes a manifest.
- Interrupted jobs resume or stop safely with an accurate outcome report.
- Import and export actions are auditable.

## 12. Open decisions

Template ownership/versioning, maximum file and row limits, import permissions, financial second-approval thresholds, retention periods, supported full-export format and migration cutover approach must be decided before production onboarding.
