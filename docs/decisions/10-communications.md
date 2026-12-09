# D10 — Advanced Communication and Notifications

**Status:** Confirmed scope  
**Decision:** Advanced in-app communications with extensible delivery channels; paid channels are not mandatory.

## Alternatives considered
In-app only; basic notices; advanced chat/workflows/analytics.

## Selected direction and functional requirements
In-app notifications, email and Android push architecture, optional future SMS/WhatsApp, direct/group chats, targeted announcements, templates, automated workflows, scheduled messages, linked conversations and analytics.

## Business rules and constraints
Respect preferences; deduplicate retries; track delivery states; in-app channel works without external providers. Sensitive direct messages and complaints are private. Jobs are idempotent and tenant-scoped.

## Architecture, data and security implications
Persist messages/intents before delivery; use outbox/workers. Realtime transport is not source of truth. Provider adapters remain replaceable.

## Acceptance criteria
- The implemented product behaviour matches the selected direction.
- Authorization and tenant scope are enforced server-side wherever relevant.
- Historical and audit data are retained where the domain requires it.
- UI, API, background jobs and realtime behaviour remain consistent.
- Documentation and tests cover the decision before implementation is considered complete.

## Deferred / not approved
Email/OTP/push/SMS/WhatsApp providers, retention and workflow catalogue; free-only review required.

## Governance
This document records product discovery, not proof of implementation. Recommendations and deferred items must not be treated as approved requirements. Update this document first if the decision changes, then update the decision index and dependent product/architecture documents.
