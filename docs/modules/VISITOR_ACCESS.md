# Visitor and Access Management

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/modules/VISITOR_ACCESS.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((Visitor and Access Management))
   "✨ Capabilities"
   "✨ Front-desk workflow"
   "👥 Resident approval"
   "✨ QR passes"
   "✨ Deliveries and emergency"
   "👥 Physical access integrations"
   "🔐 Audit and privacy"
   "✨ Related modules"
```

**Scope selected:** Complete  
**Status:** Confirmed product scope; hardware integrations optional/later.

## ✨ Capabilities
Visitor registration, resident approval, configurable visiting hours, overnight guest requests, deliveries, restricted/blocked visitors where legally appropriate, emergency visitor lists, access logs and reports.

## ✨ Front-desk workflow
Manual reception entry is the initial baseline. Capture visitor name and minimum contact details, resident/host, purpose, arrival/departure time, number of visitors, approval and reception staff. Avoid collecting identity documents by default.

## 👥 Resident approval
Property policy determines whether approval is needed, allowed hours, guest limits, overnight permissions and escalation. Residents may approve/reject requests for their own stay only.

## ✨ QR passes
Optional QR passes may speed up entry but must be short-lived, scoped, revocable and validated server-side. A QR code is a bearer credential; do not encode sensitive personal data or use a static reusable code.

## ✨ Deliveries and emergency
Track delivery recipient, courier/vendor, handover and pickup status. Emergency visitor lists and evacuation reports must be accessible to authorised staff under emergency procedures.

## 👥 Physical access integrations
Smart locks, biometric devices, turnstiles and other hardware integrations are future/optional. Do not make hardware purchase or paid access-control APIs a prerequisite.

## 🔐 Audit and privacy
Record approvals, denials, overrides and access events. Apply retention limits. Do not expose a resident's visitor history to other residents.

## ✨ Related modules
[Resident lifecycle](RESIDENT_LIFECYCLE.md) · [Communications](COMMUNICATIONS.md) · [Security and privacy](../SECURITY_PRIVACY.md)
