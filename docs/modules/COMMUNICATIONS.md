# Communication and Notifications

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/modules/COMMUNICATIONS.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((Communication and Notifications))
   "✨ Channels"
   "🍽️ Messaging"
   "✨ Audience and targeting"
   "✨ Workflow automation"
   "✨ Reliability"
   "🔐 Privacy and moderation"
   "📊 Analytics"
   "✨ Phasing"
```

**Scope selected:** Advanced  
**Status:** Confirmed product scope; provider choices remain open.

## ✨ Channels
- In-app notification centre is the baseline channel and must work without external providers.
- Email and Android push are architectural channels subject to free-only provider and delivery review.
- SMS and WhatsApp are optional future integrations; no paid provider is approved or mandatory.

## 🍽️ Messaging
Support one-to-one and group conversations, property/business announcements, role/resident targeting, templates, scheduled messages, automated workflows and delivery history. Conversations may be linked to a resident, booking, complaint, maintenance ticket or other domain record.

## ✨ Audience and targeting
Target by tenant, brand, property, role, resident cohort or explicitly selected users. Resolve audience server-side and re-check membership when reading a message. Do not trust client-supplied audience IDs.

## ✨ Workflow automation
Potential triggers include booking status, payment due, check-in/out, maintenance assignment, visitor approval and menu publication. Each automation needs enablement, scope, template, schedule/quiet-hour rules, deduplication key, retry policy and audit trail.

## ✨ Reliability
- Persist messages and notification intents.
- Use an outbox/queue pattern for delivery.
- Deduplicate retries and track pending, sent, delivered, failed and read states where the channel supports them.
- Keep in-app delivery independent from email/SMS/push failures.
- Respect user channel preferences, consent and quiet hours.
- Provide failure visibility and safe retry without duplicate sends.

## 🔐 Privacy and moderation
Direct messages and private complaints are private to authorised participants. Group membership and announcement audiences are scoped. Retain moderation/audit evidence proportionately. Avoid exposing sensitive content in push previews by default.

## 📊 Analytics
Message volume, channel success/failure, engagement and workflow outcomes; do not use analytics to expose private message content.

## ✨ Phasing
Start with in-app announcements, notification inbox and basic direct messaging. Add groups, templates, scheduling, automation and external channels after zero-cost provider review.

## ✨ Related modules
[Resident community](RESIDENT_COMMUNITY.md) · [Resident lifecycle](RESIDENT_LIFECYCLE.md) · [Free-only policy](../FREE_ONLY_POLICY.md)
