# WENORAQ — File Storage Architecture

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/FILE_STORAGE.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((WENORAQ — File Storage Architecture))
   "🧭 1. Decision summary"
   "✨ 2. Why this approach"
   "📁 3. File categories and sensitivity"
   "🏗️ 4. Logical architecture"
   "📁 5. StorageService contract"
   "🗄️ 6. File metadata model"
   "📁 7. Upload lifecycle"
   "👥 8. Download and access lifecycle"
```

**Status:** Proposed architecture decision. Documentation only; no storage implementation or provider has been approved by this document.

## 🧭 1. Decision summary

WENORAQ will use a **storage-provider abstraction with a gradual hybrid rollout**:

1. Define a provider-neutral `StorageService` contract in the NestJS backend.
2. Begin local development and early controlled environments with private local-filesystem storage.
3. Keep the application independent of filesystem paths and provider-specific SDKs.
4. Add a self-hosted S3-compatible/object-storage adapter only when operational scale, multi-instance deployment or availability requirements justify it.
5. Support temporary local staging for upload processing, but do not treat staging as the permanent source of truth.
6. Preserve an explicit migration path between providers.

This is a logical hybrid architecture, not a requirement to run multiple storage systems from day one. Do not deploy MinIO, SeaweedFS or another storage server until a documented need and current licence/maintenance review justify it.

**No hosted paid storage, paid bandwidth, paid CDN or metered file API is approved.** The mandatory [free-only policy](FREE_ONLY_POLICY.md) applies to development, testing and production.

## ✨ 2. Why this approach

WENORAQ will handle private and operational files belonging to independent accommodation businesses. The application needs secure access control, durable metadata, backup/restore, tenant isolation and portability.

| Approach | Strengths | Trade-offs | WENORAQ position |
|---|---|---|---|
| Local filesystem only | Minimal moving parts; easy local development; no separate storage service | Tied to host disk unless abstracted; multi-instance access and disk failure need careful handling | Initial adapter |
| Self-hosted object storage | Object API, bucket/policy model, better fit for multiple app instances and large object collections | Additional service, operations, backups, upgrades and resource needs | Add when justified |
| Provider abstraction + staged adoption | Keeps application portable and allows gradual migration | Requires a clean interface and metadata discipline | Chosen architecture |
| Database blobs | Transactional metadata/content in one system | Can inflate database, backups and restore time; not ideal for large media | Not the default |

The abstraction is the important long-term decision. The first physical implementation can remain simple.

## 📁 3. File categories and sensitivity

Expected categories include:

- Resident profile images and optional identity/supporting documents.
- Rental agreements, consent records and other stay documents.
- Invoices, receipts and payment evidence.
- Staff profile and employment documents.
- Maintenance, damage and inspection photographs.
- Food menus, supplier invoices and purchase documents.
- Property, room, facility and equipment photographs.
- Asset manuals, warranties and service reports.
- Visitor or delivery attachments only where the property has a justified purpose.
- Community images and marketplace attachments, subject to moderation and retention rules.

Classify each file at upload time. A category is not itself authorisation. Access must be decided using the owning tenant, property, related record, user membership, role, purpose and current record state.

Suggested sensitivity classes:

1. **Public tenant content:** explicitly approved public assets such as a published property logo or public marketing image.
2. **Tenant operational:** internal menus, non-sensitive facility images and operational documents.
3. **Personal/confidential:** resident/staff documents, agreements, invoices, complaints and private photos.
4. **Restricted/security:** sensitive access-control evidence or other exceptionally restricted records. Avoid collecting this category unless necessary and approved.

Default every upload to private. Public exposure must be an explicit, separately authorised publishing action.

## 🏗️ 4. Logical architecture

```text
Web / Android
     |
     | authenticated upload request
     v
NestJS API
     |
     +--> Authentication + tenant/property authorization
     |
     +--> Upload policy (purpose, type, size, quota, ownership)
     |
     +--> StorageService interface
              |
              +--> LocalFilesystemStorage (initial adapter)
              |
              +--> ObjectStorage adapter (future, self-hosted)
     |
     +--> PostgreSQL file metadata + audit/outbox records

Download:
Client -> NestJS authorization -> stream file OR issue short-lived,
single-object, narrowly scoped access capability (if supported safely)
```

The client must never choose a storage path, bucket, tenant prefix or arbitrary object key. It receives an opaque file identifier and uses an authenticated application endpoint.

## 📁 5. StorageService contract

Keep application/domain modules dependent on a small provider-neutral interface. Exact TypeScript signatures will be designed during implementation, but the contract should cover:

- `putObject`: write a stream or bounded upload to a generated object key.
- `getObject`: read/stream an object.
- `headObject`: verify existence and retrieve trusted storage metadata.
- `deleteObject`: delete or mark an object for deletion according to retention policy.
- `copyObject` / `moveObject`: optional operations for safe migrations or quarantine workflows.
- `createReadCapability`: optional short-lived access only when the adapter and deployment can enforce private, narrowly scoped access.
- `healthCheck`: report adapter availability without exposing secrets.
- `listForMigration`: internal administrative capability, not exposed to tenant users.

The interface should use streams or bounded chunks for large files rather than loading arbitrary files fully into memory. Return provider-neutral results. Do not leak local absolute paths, bucket names, provider error payloads or credentials to API clients.

Use dependency injection in NestJS. Select an adapter through server-side configuration. Fail startup clearly if the configured adapter is invalid; do not silently fall back to a public or insecure location.

## 🗄️ 6. File metadata model

Store file metadata in PostgreSQL; store binary content in the configured storage adapter.

Suggested `stored_files` fields:

- `id`: opaque UUID/ULID.
- `tenant_id`: required tenant owner for tenant files.
- `property_id`: nullable only for explicitly tenant-wide/platform files.
- `storage_provider`: logical adapter identifier, not credentials.
- `storage_key`: generated opaque key; never user-supplied.
- `original_filename`: display-only, sanitised.
- `detected_media_type`: server-detected MIME type.
- `declared_media_type`: optional client declaration for comparison only.
- `byte_size`: verified size.
- `checksum_algorithm` and `checksum`: integrity verification (for example SHA-256).
- `category` and `sensitivity`: controlled enumerations.
- `owner_type` and `owner_id`: related domain record, with validated relation.
- `uploaded_by_user_id`.
- `status`: pending, quarantined, available, rejected, deletion_pending, deleted or failed.
- `created_at`, `verified_at`, `deleted_at`.
- Optional retention classification and retention expiry.

Do not store raw filesystem paths or public URLs as canonical identifiers. A storage key is an internal locator, not an authorisation token. Use composite tenant-aware constraints and validate that the referenced owner belongs to the same tenant/property.

Keep upload attempts, access audit events and retention/deletion events separate from the file's current metadata where an event history is required.

## 📁 7. Upload lifecycle

Recommended flow:

1. Client requests an upload intent for a specific purpose and related record.
2. API authenticates the user and validates tenant, property, role, record ownership and module entitlement.
3. API checks allowed extensions, expected media types, maximum size, count limits and available storage policy.
4. API creates a pending metadata row and server-generated opaque object key.
5. Client uploads through an authenticated API stream initially. A future adapter may use a short-lived upload capability only if it can be restricted to one object, one method, one expiry and the intended size/content constraints.
6. Backend verifies actual byte count, file signature/content type and checksum. Never trust filename or Content-Type alone.
7. File enters quarantine/pending review if validation or malware scanning is required and available. Do not mark it available before required checks finish.
8. API finalises metadata and emits an idempotent domain/outbox event.
9. The owning workflow links the file to its resident, invoice, maintenance ticket or other record.
10. Failed uploads are cleaned up through a retryable, idempotent reconciliation job.

Do not let a client upload to an arbitrary path or overwrite an existing object's key. Use generated keys and immutable object identity.

## 👥 8. Download and access lifecycle

- All private file reads require fresh server-side authorisation.
- Resolve the file ID, then verify tenant membership, property scope, record relationship, module access and file status.
- Use deny-by-default behaviour for missing, deleted, quarantined or mismatched records.
- Stream through NestJS for the simplest secure implementation.
- A future signed URL may be used only when it is short-lived, read-only, object-specific, non-listable and does not bypass the application's tenant checks. Do not log the URL or expose it in analytics.
- Use safe response headers, attachment disposition for sensitive documents, content-type validation and `X-Content-Type-Options: nosniff`.
- Do not render untrusted HTML/SVG or active content inline. Prefer rasterised previews for user-uploaded images where appropriate.
- Public files must be explicitly published and stored/served through a separate policy; never infer public status from a predictable URL.

## 👥 9. Tenant isolation and object-key strategy

A generated key may include a tenant partition for operations, but key naming is not a security boundary. Example conceptual structure:

```text
tenant/<opaque-tenant-id>/<category>/<opaque-file-id>
```

Rules:

- Derive tenant ID from authenticated server context, never from a client-provided storage path.
- Every metadata lookup is tenant-scoped unless an explicitly authorised platform operation is being performed.
- Enforce tenant ownership on the linked domain record.
- Do not allow object listing from tenant-facing APIs.
- Do not expose storage credentials to web or Android clients.
- Do not rely on UUID secrecy instead of authorisation.
- Cross-tenant negative tests must cover upload, overwrite, download, delete, preview, export and background processing.
- Platform support access must be explicitly privileged, time-bounded where possible and audited.

## 🏗️ 10. Local filesystem adapter requirements

The initial local adapter is suitable for development and a controlled single-host environment only after backup and availability requirements are accepted.

- Store data outside the web root and outside any statically served directory.
- Use a dedicated configured data directory with restrictive OS permissions.
- Resolve paths from generated keys and verify canonical path containment to prevent traversal and symlink escapes.
- Write to a temporary file, flush/close, verify checksum, then atomically rename into place.
- Do not use original filenames as paths.
- Do not follow user-controlled symlinks.
- Keep metadata and file writes recoverable across partial failure; implement reconciliation for orphan files and stale pending metadata.
- Do not assume a container's writable layer is durable. Mount a persistent volume and document its backup.
- Do not store uploads in a Git repository or build artifact.
- Monitor disk capacity and define safe behaviour before the volume fills.
- A single local disk is not a backup. Maintain independent backups and test restoration.

Do not describe local storage as highly available. If the host is lost, recovery depends on verified backups.

## 📁 11. Future self-hosted object storage adapter

When justified, evaluate self-hosted object storage such as MinIO or SeaweedFS as candidates, not pre-approved dependencies.

Before adoption, verify current:
- Licence and any enterprise-only functionality.
- Maintenance/security release status.
- Supported deployment topology and resource requirements.
- Bucket policy, versioning, lifecycle and object-lock capabilities if needed.
- Backup/replication and restore procedure.
- Authentication, TLS and network exposure model.
- Compatibility with the StorageService contract.
- Operating system, hardware, disk and electricity costs.
- Upgrade and migration path.
- Whether any console, gateway, feature or scale requirement introduces a paid tier.

Do not assume that software is free simply because a source repository is public. Record the review in the technology register. Use private buckets, least-privilege service accounts, TLS and separate credentials per environment. Keep the management console off the public internet unless a justified protected access path exists.

## 📁 12. Temporary upload staging

Temporary local staging may be used for streaming, checksum verification, thumbnail generation or quarantine.

- Use a separate non-public temporary directory.
- Apply strict per-file and aggregate size limits.
- Use random names and restrictive permissions.
- Enforce cleanup on success, failure, timeout and restart through a reconciliation job.
- Do not keep the only copy of an accepted file in temporary storage.
- Do not log file contents or sensitive filenames.
- Limit concurrent processing to protect memory, disk and CPU.

## ✅ 13. Validation and content safety

- Allow-list extensions and expected media types by workflow.
- Verify file signatures/magic bytes; reject mismatches.
- Enforce maximum bytes, dimensions, page count and archive expansion limits where relevant.
- Reject path traversal, malformed names, executable content and unsupported formats.
- Consider a free, self-hosted malware scanner such as ClamAV only after checking licence, maintenance, resource needs and deployment feasibility. Do not claim scanning exists until implemented.
- Strip EXIF/geolocation metadata from images where it is not required.
- Generate thumbnails/previews in an isolated, resource-limited process.
- Treat PDF, office documents, SVG and archives as potentially active/untrusted content.
- Do not execute, macro-enable or automatically render uploaded files.
- Record validation result and tool/version used where scanning is adopted.

## ✨ 14. Retention, deletion and legal holds

Retention is a domain and policy decision, not merely a storage lifecycle setting.

- Define retention by file category and purpose with legal review.
- Preserve records that must remain for financial, contractual or dispute purposes.
- Support resident/tenant requests and authorised deletion subject to applicable retention duties.
- Deleting a resident or tenant must not accidentally delete legally required financial history.
- Use soft-delete/tombstone and a controlled asynchronous physical deletion process.
- Ensure backups have a documented expiry/rotation policy; deleted data may remain in backups until those backups expire.
- Support legal hold where applicable.
- Record who requested, approved and executed deletion.
- Ensure exports are access-controlled, time-limited and auditable.

Never promise immediate erasure from every backup unless the backup design can guarantee it.

## ✨ 15. Backup, restore and disaster recovery

Back up file metadata and binary objects as a coordinated system.

- Back up PostgreSQL metadata and file content on a documented schedule.
- Preserve consistency using snapshots, checkpoints or a reconciliation manifest.
- Include checksums and object counts in backup manifests.
- Encrypt backups where feasible using owner-controlled key management.
- Keep at least one backup copy separate from the primary storage failure domain.
- Restrict backup access more tightly than ordinary application access.
- Test restoration of metadata and files together.
- Perform periodic sample integrity checks and full restore exercises.
- Document recovery point objective (RPO) and recovery time objective (RTO) only after the deployment design and test evidence support them.
- Do not claim high availability or disaster recovery based only on having a backup script.

## ✨ 16. Observability and operations

Track aggregate operational metrics without exposing personal file data:

- Upload success/failure and latency.
- Download success/failure and latency.
- Bytes stored and transferred by tenant and provider.
- Storage capacity and free disk.
- Pending/quarantined/deletion queue depth and age.
- Checksum mismatch and orphan object counts.
- Backup age and restore-test date.
- Provider health and error rate.

Do not log document contents, credentials, signed URLs or unnecessary personal filenames. Apply retention and access controls to audit events.

## 🏗️ 17. API design principles

Potential API shape (illustrative, not implemented):

- `POST /v1/files/upload-intents`
- `POST /v1/files/:fileId/complete`
- `GET /v1/files/:fileId`
- `GET /v1/files/:fileId/content`
- `DELETE /v1/files/:fileId`

The owning module should authorise purpose-specific operations. Avoid a generic endpoint that lets a caller attach arbitrary files to arbitrary entity IDs. Add idempotency for upload completion and deletion. Use pagination for file lists and never expose storage provider credentials.

## ✨ 18. Migration between adapters

A migration must not change the public file ID or domain relationship.

1. Inventory metadata and source objects by tenant and provider.
2. Freeze or version writes for the migration batch.
3. Copy object bytes to the destination using generated destination keys.
4. Verify byte count and checksum.
5. Update provider/key metadata transactionally after verification.
6. Keep source objects until a complete validation window passes.
7. Reconcile missing, duplicate and orphan objects.
8. Test downloads, tenant authorisation, previews and exports.
9. Retire source objects only after owner-approved rollback and retention windows.

Migration must be resumable and idempotent. Never delete the source before destination integrity is confirmed.

## ✅ 19. Testing requirements

- Unit tests for each adapter and provider-neutral contract.
- Integration tests for upload, checksum, download, delete, retry and partial failure.
- Path traversal, symlink and overwrite tests for local storage.
- MIME spoofing, oversized upload and malformed file tests.
- Tenant A cannot read, overwrite, list, delete or export Tenant B files.
- Property-scoped users cannot access unassigned property files.
- Quarantined/deleted files are never downloadable.
- Expired access capabilities fail.
- Interrupted upload and metadata/object inconsistency are reconciled.
- Backup restoration verifies both metadata and bytes.
- Adapter contract tests run against every supported provider.

## 🗺️ 20. Phased implementation

### 🗺️ Phase 0 — Design
Define file categories, sensitivity, ownership relationships, retention, size limits and access matrix. Review threat model and zero-cost deployment constraints.

### 🗺️ Phase 1 — Local adapter
Implement StorageService, private local filesystem, metadata model, authenticated streaming, validation, audit events, cleanup and backup/restore tests. Keep code provider-neutral.

### 🗺️ Phase 2 — Operational hardening
Add quotas, lifecycle jobs, quarantine workflow, preview processing where justified, metrics, retention automation and restore drills.

### 🗺️ Phase 3 — Self-hosted object storage
Only after measured need: select a verified FOSS/self-hostable provider, implement adapter, deploy privately, test migration and operate backups/monitoring.

### 🗺️ Phase 4 — Scale and resilience
Consider multi-node access, replication, versioning, disaster recovery and content delivery only after workload evidence and zero-cost feasibility review.

## 🧭 21. Decisions still open

- Production deployment topology and durable-volume strategy.
- Maximum upload sizes and quotas by file category/plan.
- Exact retention periods by document type, after legal review.
- Whether malware scanning is required for each upload category.
- Whether previews/thumbnails are generated and by which tools.
- Whether direct-to-object upload is justified later.
- Which self-hosted object storage project, if any, passes current licence and operations review.
- Backup schedule, encryption/key ownership, RPO and RTO.
- Whether any public media is served separately from private documents.

Do not treat any open item as silently approved.

## 📁 22. Related documents

- [System architecture](ARCHITECTURE.md)
- [Domain data model](DATA_MODEL.md)
- [Security and privacy](SECURITY_PRIVACY.md)
- [Mandatory free-only technology policy](FREE_ONLY_POLICY.md)
- [Facilities, rooms and equipment catalogue](FACILITIES_EQUIPMENT.md)
