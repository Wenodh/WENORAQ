# WENORAQ — Audit Trails and Activity History

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** | 📘 `docs/AUDIT_ACTIVITY_LOGGING.md`
>
> [!TIP]
> Business audit history, user-facing activity feeds and diagnostic logs serve different purposes. Do not treat them as interchangeable.

### 🗺️ Visual guide
```mermaid
mindmap
  root((Audit and activity))
    Business events
    Security events
    Actor and scope
    Immutable history
    Review and export
    Retention
```

**Status:** Required design standard. Event catalogue and retention schedule remain to be completed.

## 1. Event categories

1. **Business audit events:** resident profile edits, check-in/out, bed changes, invoices, payment allocation, refunds, expenses, role changes, module settings and subscription actions.
2. **Security events:** login success/failure, OTP challenges, password reset, session creation/revocation, permission denial, suspicious access and account recovery.
3. **Privileged platform events:** support access, impersonation, tenant configuration, feature rollout, export, data correction and administrative override.
4. **Operational activity:** maintenance status, housekeeping completion, visitor entry/exit, meal attendance and task assignment.
5. **Diagnostics:** application errors, latency and job execution. Diagnostic logs must not become a shadow database of personal data.

## 2. Event envelope

A canonical event should include:
- Unique event ID and event type/version.
- UTC timestamp; preserve relevant business timezone separately.
- Actor identity and actor type (user, resident, system, platform admin).
- Tenant, brand, property and relevant resource identifiers.
- Action and outcome.
- Correlation/request/job ID.
- Source channel (web, Android, API, background job).
- Reason or approval reference for sensitive actions.
- Changed-field summary and safe before/after values where justified.

Do not store full request bodies by default. Redact passwords, OTPs, tokens, identity-document contents, payment secrets and unnecessary personal data.

## 3. Before/after semantics

For high-impact changes, retain a field-level change record with old/new values only for fields whose audit value outweighs privacy risk. For sensitive fields, record that a change occurred without copying the secret or full value. Financial events should reference immutable ledger/transaction records rather than relying only on a JSON diff.

## 4. Integrity and immutability

Application users must not update or delete audit events through normal business APIs. Corrections are appended as new events. Restrict database-level mutation privileges, separate audit write paths where practical and monitor tampering. Hash chaining or external anchoring may be evaluated later; do not claim tamper-proof guarantees without a verifiable design.

## 5. Activity feed versus audit log

- Activity feed: readable, filtered, role-scoped summary for operational collaboration.
- Audit log: authoritative trace for accountability, disputes and investigations.
- Diagnostic log: engineering signal with short, controlled retention.

A resident should see only permitted events about their own stay/account. A property manager should not automatically see business-wide sensitive events. Cross-business resident reference disclosures require their dedicated consent and disclosure audit records.

## 6. Access and search

Audit access is a permission in its own right. Restrict by tenant and scope, support time/action/actor/resource filters, and audit access to audit logs. Exports require explicit permission, reason for sensitive categories and expiry. Platform support access must be time-bounded and attributable to the real support actor.

## 7. Financial audit requirements

Never overwrite historical payment or invoice facts to make totals appear correct. Use reversals, credit/adjustment records and allocation history. Record actor, amount, currency, source reference, reason, approval and idempotency key. Distinguish payment received from allocation to an invoice. See finance requirements in [PRD.md](PRD.md).

## 8. Retention and privacy

Define retention by event category, purpose, legal requirement and risk. Avoid indefinite retention by default. Deletion or anonymisation must preserve required financial/audit integrity while removing unnecessary personal details where legally permitted. Include backup retention and legal holds in the policy. Obtain legal review for India-specific obligations before launch.

## 9. Implementation guidance

Use domain events or explicit audit service calls within the same transaction for critical state changes. For asynchronous side effects, use a transactional outbox so a committed business operation cannot silently lose its audit/notification event. Avoid dual-write races between database state and external log sinks.

## 10. Acceptance criteria

- Sensitive operations create attributable audit events.
- Audit writes cannot be forged by client-supplied actor or tenant identifiers.
- Events are committed consistently with critical business changes.
- No secrets or unnecessary sensitive values appear in logs.
- Audit search/export obeys tenant and role permissions.
- Corrections append history instead of erasing it.
- Retention and access are testable and documented.

## 11. Open decisions

Finalise the event catalogue, field-level diff policy, retention periods, audit-log export policy, immutable storage requirements and transactional outbox implementation before production.
