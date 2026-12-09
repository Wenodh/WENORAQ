# WENORAQ — Security and Privacy

**Status:** Baseline requirements, not a legal compliance certification.

## Security principles
Least privilege and deny-by-default authorisation; tenant isolation at application and database layers; secure authentication and session lifecycle; audit trails for financial and privileged actions; encryption in transit and appropriate encryption at rest; secrets outside source control; dependency updates; tested backups; no sensitive content in logs by default.

## Tenant isolation tests
Test cross-tenant reads/writes, guessed identifiers, nested relation leaks, search/export endpoints, background jobs, admin/support tooling, file access and realtime subscriptions. Frontend route hiding is not authorisation.

## Data minimisation
Collect only information necessary to operate accommodation. Avoid mandatory Aadhaar collection. Do not store identity documents or highly sensitive personal information without validated legal and operational need and appropriate safeguards.

For every data category define purpose, access, retention and deletion. Potential categories include resident contact/stay information, necessary emergency contacts, billing references, service requests and visitor data under property policy.

## India privacy considerations
Design for applicable Indian data-protection requirements, including the DPDP Act 2023 and rules/notifications in force at launch. Obtain qualified legal review before production processing.

Plan privacy notices, purpose disclosure, appropriate consent or other lawful basis, data principal request handling, correction/deletion subject to legal retention, grievance handling, processor agreements, breach response, retention schedules and children's data safeguards if serving minors. Do not claim legal compliance merely because features are planned.

## Financial safety
Store integer paise. Never store UPI PINs, card CVVs or payment credentials. Use idempotency keys and unique references. Keep immutable audit history. Separate payment capture from invoice allocation. Restrict refunds and write-offs.

## File handling
Validate type, size and content; generate non-guessable object keys; authorise every read; use short-lived access URLs where appropriate; prevent public exposure of resident documents and complaint attachments; define retention and deletion.

## Communications
Private complaints remain private. Avoid exposing billing details in shared channels. Provide notification preferences. Preserve original messages and avoid silent translation.

## Production readiness
Threat model tenant routing, auth, file access and privileged support. Add security tests to CI. Review dependencies. Test backup restoration. Establish incident response ownership, audit retention and hosting/subprocessor review.