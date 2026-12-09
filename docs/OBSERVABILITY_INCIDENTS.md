# WENORAQ — Observability and Incident Management

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** | 📘 `docs/OBSERVABILITY_INCIDENTS.md`
>
> [!TIP]
> Observability must help diagnose failures without turning logs into an uncontrolled copy of tenant or resident data.

### 🗺️ Visual guide
```mermaid
mindmap
  root((Operations visibility))
    Structured logs
    Metrics and traces
    Alerts
    Incident command
    Customer communication
    Postmortem
```

**Status:** Required operational design. Monitoring stack, alert thresholds and on-call coverage remain open.

## 1. Signals

- **Logs:** discrete events with timestamp, severity, service, environment, request/correlation ID and safe context.
- **Metrics:** latency, throughput, error rates, queue/job health, database connections, storage usage and resource saturation.
- **Traces:** request path across API, database and background work where instrumentation is available.
- **Product health:** successful check-ins, payment recording, resident login and critical workflow completion rates, aggregated with privacy safeguards.

## 2. Security and privacy in telemetry

Never log passwords, OTPs, access/refresh tokens, cookies, full identity documents, payment credentials, private signed URLs or complete complaint/message bodies. Minimise phone/email exposure; use internal IDs or redacted values. Restrict log access and define retention. Tenant IDs may be included for diagnosis only where access is controlled and the identifier is not treated as authorisation.

## 3. Correlation

Propagate a server-generated request/correlation ID through API calls, domain events, outbox messages, background jobs and realtime events. Do not trust arbitrary client values as security identity. Include deployment version and environment to connect incidents to releases.

## 4. Service indicators

Start with availability and latency for critical APIs, error rates, database health, job completion/lag, file read/write failures, authentication failures and notification delivery. Add workflow-level indicators such as bed allocation conflicts and payment reconciliation exceptions. Avoid alerting on every benign business validation error.

## 5. Alert design

Each alert must have an owner, severity, actionable runbook, threshold rationale and deduplication policy. Prefer symptoms affecting customers over noisy low-level warnings. Test alert delivery and escalation. If no reliable free notification channel exists, document the operational limitation rather than silently adding a paid provider.

## 6. Incident severity and roles

Define severity based on customer impact, data exposure, financial integrity, availability and scope. Assign incident lead, technical owner, communications owner and decision authority. A single person may hold multiple roles in a small team, but responsibilities must be explicit.

## 7. Incident lifecycle

`Detect → Triage → Declare → Contain → Investigate → Mitigate → Recover → Validate → Communicate → Review`

Preserve evidence and audit trails. Containment may include disabling a feature, revoking sessions, pausing jobs or restricting a tenant. Do not delete evidence during cleanup.

## 8. Incident playbooks

Create runbooks for:
- Suspected cross-tenant data exposure.
- Account takeover or credential compromise.
- Database outage/corruption.
- File storage loss or unauthorised access.
- Failed deployment or destructive migration.
- Payment duplication or reconciliation mismatch.
- OTP/notification abuse or provider outage.
- Realtime outage and stale operational state.
- Backup failure and recovery invocation.

## 9. Customer communication

Communicate confirmed impact, affected functionality, workarounds, next update time and resolution. Avoid speculation or exposing another tenant's data. Security/privacy incidents require legal review of notification obligations and timelines. Keep a record of decisions and customer communications.

## 10. Postmortem

For material incidents document timeline, impact, detection gap, contributing factors, what worked, what failed and tracked corrective actions with owners/dates. Focus on system improvements rather than blame. Review whether customer-facing claims and runbooks need updates.

## 11. Open decisions

Monitoring tools, log/metric retention, alert delivery, severity matrix, support coverage, customer status page and incident-notification policy remain open. All tool choices must pass free-only review.
