# WENORAQ — Accessibility, Connectivity and Offline Behaviour

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** | 📘 `docs/ACCESSIBILITY_OFFLINE.md`
>
> [!TIP]
> Accessibility is a product quality requirement. Offline behaviour must be explicitly designed per workflow; do not imply the entire system works offline.

### 🗺️ Visual guide
```mermaid
mindmap
  root((Inclusive and resilient UX))
    Accessible interaction
    Localisation and readability
    Network state
    Safe offline actions
    Synchronisation
    Conflict resolution
```

**Status:** Required UX and architecture direction. Supported standards, device matrix and offline scope remain to be approved.

## 1. Accessibility principles

Target WCAG 2.2 AA for web experiences as a design and testing objective, subject to formal review. Use semantic HTML, correct heading structure, visible focus, keyboard operation, accessible names, labels, instructions and actionable error messages. Do not communicate status using colour alone. Support text zoom and reflow without loss of essential content.

## 2. Mobile and touch

Use sufficiently large touch targets, clear spacing, predictable navigation, accessible dialogs and non-gesture alternatives. Test Android font scaling, screen readers, landscape where relevant, and low-end device performance. Avoid time-limited forms without warning and recovery.

## 3. Language and readability

Respect the user's selected locale and preserve original user-generated content. Ensure Telugu and Hindi fonts render correctly in web, Android, exports and PDFs. Test long translations, mixed scripts, names, dates, numbers and currency. Do not truncate critical financial or safety information without a way to inspect it.

## 4. Connectivity model

Classify each operation:
- **Online-only:** actions requiring current authoritative state or sensitive cross-tenant checks.
- **Read-cache:** previously authorised, non-sensitive reference data that may be displayed with a visible stale timestamp.
- **Offline-draft:** user input stored locally but not yet committed.
- **Offline-queue:** an operation explicitly designed for safe later submission with idempotency and conflict handling.

Never display a locally queued payment, check-in or visitor entry as server-confirmed. Show pending/synced/failed state clearly.

## 5. Candidate offline scope

Potential initial offline support: cached property reference data, task checklists, draft maintenance notes and draft housekeeping checklists. High-risk actions such as bed allocation, financial settlement, refunds, identity linking, role changes and cross-business reference disclosure should remain online-authoritative unless a carefully reviewed protocol is designed.

## 6. Local storage safeguards

Store the minimum necessary data. Define encryption and platform secure-storage requirements for sensitive offline data. Clear tenant-specific caches on logout, account switch, permission revocation and device removal. Avoid caching identity documents and sensitive financial records by default. Set expiry and revalidation rules.

## 7. Synchronisation and conflict handling

Every queued command needs a unique idempotency key, actor/session context, tenant scope derived from server-authenticated state, creation time and schema version. Server must re-authorise on sync; local permission at creation time is not sufficient. Define conflict policy per entity: reject and request refresh, merge non-overlapping fields, or require human resolution. Never last-write-wins financial or occupancy records.

## 8. Network transitions

Handle offline, slow, captive portal, intermittent connection, timeout after server commit and reconnect. After uncertain outcomes, query authoritative state using idempotency key before resubmitting. Provide retry controls and clear error explanations.

## 9. Testing

Test keyboard-only web, screen reader flows, contrast, zoom, large text, Telugu/Hindi rendering, low bandwidth, airplane mode, intermittent connectivity, app kill/restart, expired sessions, tenant switching and conflicting updates.

## 10. Open decisions

Confirm WCAG target and audit approach, supported Android versions/devices, offline workflows by role, cache TTL, local encryption strategy, queued-operation retention, conflict resolution and accessibility release gates.
