# WENORAQ — White-label and Domain Strategy

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/WHITE_LABEL.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((WENORAQ — White-label and Domain Strategy))
   "🧭 Decision"
   "🔐 Identity layers"
   "✨ Domain strategy"
   "✨ Domain registry"
   "✨ Onboarding"
   "✨ Request resolution"
   "🔐 Language and resident identity boundaries"
   "✨ Android strategy"
```

## 🧭 Decision
WENORAQ is a multi-tenant platform with configurable tenant and property branding. The subscriber owns its customer-facing identity; WENORAQ operates the shared software platform.

## 🔐 Identity layers
- Platform: WENORAQ marketing site, platform administration, subscription management, support and legal notices.
- Tenant: business name, logo, favicon, primary/secondary colours, portal appearance, support contacts, notification templates, default language and verified domains.
- Property: display name, contact details, optional logo/colour overrides, language, policies and enabled workflows. Property settings inherit tenant defaults unless overridden.

## ✨ Domain strategy
- Platform: app.wenoraq.com
- Tenant subdomain: urban-nest.wenoraq.com
- Customer-owned domain: portal.example.com

All domains route to the same application and tenant-aware backend. A domain is not a security boundary.

## ✨ Domain registry
Conceptual fields: id, tenant_id, hostname_normalized, domain_type, verification_status, verification_token_hash, verified_at, is_primary, created_at and updated_at.

Rules: hostname unique globally after normalisation; one primary active domain per tenant under a defined policy; no activation before verification; no unverified wildcard domains; domain reassignment requires release and fresh verification; revalidate ownership when domains are detached or DNS changes.

## ✨ Onboarding
1. Subscriber enters desired subdomain or custom hostname.
2. Backend normalises and validates hostname.
3. Custom domains receive a DNS ownership challenge.
4. Subscriber adds the displayed DNS record.
5. Backend verifies ownership.
6. Configure HTTPS using the selected hosting/proxy setup.
7. Activate mapping and test tenant routing and branding.

Do not promise automatic SSL until the hosting arrangement is selected and tested.

## ✨ Request resolution
Trusted edge receives request → validate hostname against platform domains and verified registry → resolve tenant → authenticate → verify membership/property scope → load branding → render shared application.

Never trust arbitrary Host headers, URL slugs or browser-supplied tenant IDs as proof of access.

## 🔐 Language and resident identity boundaries

A tenant subdomain or customer-owned domain is a routing and branding context, not proof of resident identity or authorisation. The same global WENORAQ resident account may access multiple authorised business stays, but each business sees only its own tenant-scoped resident profile and operational records. Domain resolution must never reveal a resident's presence at another business. Apply the language hierarchy from D06: platform-supported locales, tenant-enabled locales, optional brand/property restrictions and individual user preference. See [Internationalization and Localization](modules/INTERNATIONALIZATION.md) and [Resident Management and Identity](modules/RESIDENT_MANAGEMENT_AND_IDENTITY.md).

## ✨ Android strategy
Phase 1: one shared WENORAQ Android app. Residents join through an invitation/property code/account flow; the app loads their tenant/property context and branding. Language and notification preferences remain user-specific.

Later: branded Play Store builds may be generated from the same codebase if demand justifies publishing, signing, update and support overhead.

## ✨ Branding safety
Validate image type and size; sanitise or initially disallow SVG; do not allow arbitrary tenant CSS or scripts; use constrained design tokens; validate colour contrast; escape tenant-provided content; never serve one tenant's custom-domain content under another tenant's origin.

Custom domain, number of properties, branding controls and branded app publishing may become plan entitlements. Keep entitlements separate from domain verification and permissions.