# WENORAQ — Backup, Restore and Disaster Recovery

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** | 📘 `docs/BACKUP_DISASTER_RECOVERY.md`
>
> [!TIP]
> Backups are not considered successful until restoration has been tested. This document is a design requirement, not evidence that backups are currently configured.

### 🗺️ Visual guide
```mermaid
mindmap
  root((Resilience))
    Data inventory
    Backup policy
    Protected copies
    Restore testing
    Incident declaration
    Recovery and review
```

**Status:** Required production-readiness specification. Provider, schedule and numeric objectives remain open.

## 1. Objectives

Protect tenant data and platform configuration against accidental deletion, application defects, credential compromise, infrastructure failure, operator error and regional disruption. Recovery must preserve tenant isolation, financial integrity, file-to-record relationships and auditability.

## 2. Data and dependency inventory

Classify recoverable assets:
- PostgreSQL primary data, roles, extensions, schema and migration history.
- Private resident, staff, finance and operational files.
- Object/file metadata and storage keys.
- Tenant registry and shared/dedicated database routing metadata.
- Domain mappings, branding, module settings and feature flags.
- Application configuration and deployment artefacts.
- Encryption keys, secrets and recovery credentials (stored separately and securely).
- Audit logs, scheduled-job state and integration configuration.

A database backup without corresponding file bytes and key material may be incomplete.

## 3. Backup layers

Evaluate consistent database-native backups plus point-in-time recovery where supported by the chosen deployment. File storage requires its own versioned or snapshot-capable backup process. Configuration and infrastructure definitions should be version-controlled without committing secrets. Maintain at least one logically separate protected copy; protection against account compromise requires credentials and access paths separate from production.

Do not assume a free hosting tier provides durable backups, point-in-time recovery or contractual retention. Verify current terms and test the actual restore path under the free-only policy.

## 4. RPO and RTO

- **RPO (Recovery Point Objective):** maximum tolerable data loss measured in time.
- **RTO (Recovery Time Objective):** maximum tolerable service restoration time.

Set different targets by data class and customer impact. Financial ledger, resident access and operational records may need different priorities. Numeric targets are deliberately open until the deployment model and pilot service expectations are validated. Publish achievable objectives, not aspirational claims.

## 5. Backup policy definition

For each asset specify frequency, retention, encryption, storage location, owner, integrity check, restore method and deletion policy. Include:
- Full and incremental/log-based database strategy as supported.
- File backup/snapshot schedule.
- Retention tiers (short operational, longer recovery, legally required holds).
- Backup encryption and key rotation.
- Access limited to named recovery roles.
- Monitoring for missed, failed or unusually small backups.
- Immutable or offline copy where feasible without introducing a paid dependency.

## 6. Restore procedures

Maintain runbooks for:
1. Single-record logical recovery where safe and auditable.
2. Accidental tenant deletion or destructive bulk operation.
3. Database corruption or failed migration.
4. Lost or corrupted file objects.
5. Complete application/database environment loss.
6. Credential or encryption-key compromise.

Restore into an isolated environment first. Validate schema, row counts, tenant boundaries, financial totals, file checksums, domain mapping and application compatibility before cutover. Avoid overwriting a healthy production database with an unverified backup.

## 7. Recovery sequence

`Declare incident → Contain cause → Select recovery point → Restore isolated copy → Validate integrity → Approve cutover → Restore service → Reconcile later writes → Communicate → Postmortem`

Record decision maker, timestamps, recovery point, known data loss, validation evidence and customer communications.

## 8. Testing and evidence

Run scheduled restore drills and after material changes to database, storage or deployment topology. Test both database and file restoration together. Record duration, defects, data loss, manual steps and corrective actions. A green backup job alone is not sufficient evidence.

## 9. Tenant and hybrid database considerations

For shared databases, test restoration without accidentally exposing one tenant's records. For dedicated databases, maintain a tenant-to-database inventory and verify routing restoration. If restoring a shared backup to recover one tenant, use a controlled extraction process with referential integrity and audit preservation; do not restore the entire shared production database casually.

## 10. Security and privacy

Encrypt backup copies, protect keys separately, restrict download and restore permissions, audit access and avoid sending backups through ordinary email/chat. Apply retention and deletion rules to backup copies, explaining that deleted production data may remain in protected backups until expiry. Never use production personal data in test environments unless specifically authorised and protected; prefer synthetic or irreversibly masked data.

## 11. Acceptance criteria

- Backup coverage includes database, file bytes, metadata and critical configuration.
- Backup failure is observable and escalated.
- Restore is tested from a separate environment.
- Tenant isolation and financial reconciliation pass after restore.
- Recovery credentials are not dependent solely on the production account.
- Runbooks identify accountable roles and communication steps.
- Actual RPO/RTO are measured and approved before service commitments.

## 12. Open decisions

Choose backup technology and topology only after hosting selection. Define RPO/RTO, frequency, retention, protected-copy location, restore-drill cadence, recovery authority and customer notification commitments. All selections must comply with [FREE_ONLY_POLICY.md](FREE_ONLY_POLICY.md).
