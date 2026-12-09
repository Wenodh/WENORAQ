# WENORAQ — Security and Privacy

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/SECURITY_PRIVACY.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((WENORAQ — Security and Privacy))
   "🔐 Security principles"
   "✅ Tenant isolation tests"
   "🗄️ Data minimisation"
   "🔐 India privacy considerations"
   "🔐 Global resident identity and cross-business references"
   "🌐 Localization and original content"
   "✨ Financial safety"
   "📁 File handling"
```

**Status:** Baseline requirements, not a legal compliance certification.

## 🔐 Security principles

Least privilege and deny-by-default authorisation; tenant isolation at application and database layers; secure authentication and session lifecycle; audit trails for financial and privileged actions; encryption in transit and appropriate encryption at rest; secrets outside source control; dependency updates; tested backups; no sensitive content in logs by default.

## ✅ Tenant isolation tests

Test cross-tenant reads/writes, guessed identifiers, nested relation leaks, search/export endpoints, background jobs, admin/support tooling, file access, GraphQL resolvers and realtime subscriptions. Frontend route hiding is not authorisation.

The tenant registry used for shared/dedicated database routing is privileged infrastructure. Client input must never choose a database, schema or tenant context.

## 🗄️ Data minimisation

Collect only information necessary to operate accommodation. Avoid mandatory Aadhaar collection. Do not store identity documents or highly sensitive personal information without validated legal and operational need and appropriate safeguards.

For every data category define purpose, access, retention and deletion. Potential categories include resident contact/stay information, necessary emergency contacts, billing references, service requests and visitor data under property policy.

## 🔐 India privacy considerations

Design for applicable Indian data-protection requirements, including the DPDP Act 2023 and rules/notifications in force at launch. Obtain qualified legal review before production processing.

Plan privacy notices, purpose disclosure, appropriate consent or other lawful basis, data principal request handling, correction/deletion subject to legal retention, grievance handling, processor agreements, breach response, retention schedules and children's data safeguards if serving minors. Do not claim legal compliance merely because features are planned.

## 🔐 Global resident identity and cross-business references

A platform-level resident identity must not become a global resident lookup or blacklist. Tenant users may access only their tenant-scoped resident profiles, stays and operational records. Identity matching/linking must prove account control through a secure workflow and must not rely solely on a shared/recycled mobile number, email address or name. Identity merge is a privileged, audited process; ordinary business admins cannot merge global identities.

Cross-business references are controlled disclosures, not cross-tenant record access. Require specific resident authorisation, source-business review, structured factual fields, provenance, pre-disclosure resident dispute handling, approval, recipient scoping, expiry and audit events. A refusal or unanswered request must not imply misconduct. Support correction and grievance workflows for previously disclosed inaccuracies. Do not expose private complaints, subjective remarks or source-business internal notes. See [Resident Management and Identity](modules/RESIDENT_MANAGEMENT_AND_IDENTITY.md).

## 🌐 Localization and original content

Use locale preferences only for presentation. Preserve original user-generated content and its language; do not silently translate complaints, messages, names, addresses, signed agreements or identity data. Store stable machine-readable API error codes and localise them at the client. Ensure translated notifications and generated documents use the recipient's permitted locale and appropriate font coverage. See [Internationalization and Localization](modules/INTERNATIONALIZATION.md).

## ✨ Financial safety

Store integer paise. Never store UPI PINs, card CVVs or payment credentials. Use idempotency keys and unique references. Keep immutable audit history. Separate payment capture from invoice allocation. Restrict refunds and write-offs.

## 📁 File handling

Private file storage is the default. See [FILE_STORAGE.md](FILE_STORAGE.md).

- Validate extension, file signature, detected media type, byte size and workflow-specific constraints.
- Generate opaque object keys; never use a user filename as a path.
- Store private content outside the public web root and require authorization on every read.
- Verify tenant, property and owning-record relationship for upload, download, preview, export and deletion.
- Prevent path traversal, symlink escape, overwrite attacks, MIME spoofing, archive expansion abuse and unsafe inline rendering.
- Use safe response headers; do not render untrusted HTML/SVG or active content inline.
- Keep provider credentials server-side; never expose bucket keys or filesystem paths.
- Record access/deletion events without logging document contents, secrets or private signed URLs.
- Define retention by category and purpose, including backup expiry and legal holds.
- Test backup restoration of file metadata and bytes together.

## ✨ Authentication and sessions

Use a custom NestJS authentication foundation with progressively enabled methods. Passwords require a reviewed secure password hash; sessions require rotation, expiry and revocation. Apply throttling and abuse controls to login, recovery and OTP. External OAuth/OTP providers require separate licence, terms, privacy and zero-cost review. Authentication does not grant tenant/property permission.

## 📣 Communications

Private complaints remain private. Avoid exposing billing details in shared channels. Provide notification preferences. Preserve original messages and avoid silent translation. WebSocket room membership must be authorised server-side on every connection and join.

## 📊 Reporting and exports

Reports, dashboards, scheduled reports and CSV/PDF exports must enforce the same tenant, brand, property, role and module permissions as source records. Restrict sensitive financial and personal fields. Audit high-risk exports and provide expiry/cleanup for generated export files.

## ✨ Privileged support and impersonation

Platform Super Admin support access must be least-privilege, explicit, reason-coded, time-bounded where practical and fully audited. Clearly distinguish the support actor from the impersonated user. Sensitive financial, credential and security actions should remain blocked or require separate elevated approval. Do not silently bypass RLS or tenant authorization.

## ✨ Production readiness

Threat model tenant routing, authentication, file access, realtime, GraphQL, exports and privileged support. Add security tests to CI. Review dependencies. Test backup restoration. Establish incident response ownership, audit retention and hosting/subprocessor review.
