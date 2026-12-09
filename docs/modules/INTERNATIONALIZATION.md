# WENORAQ — Internationalization and Localization

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/modules/INTERNATIONALIZATION.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((WENORAQ — Internationalization and Localization))
   "🌐 1. Goals and initial locales"
   "🌐 2. Confirmed language hierarchy"
   "🏗️ 3. Proposed library architecture"
   "⏳ Alternatives"
   "🌐 4. Translation resources"
   "🔐 5. Configuration and preference data"
   "✨ 6. Formatting and content rules"
   "🏗️ 7. Backend, API and notifications"
```

**Status:** Product language model confirmed by D06. Technical library selection is a proposed implementation direction, not an installed or verified dependency.

## 🌐 1. Goals and initial locales

Support the management web app, resident portal and shared Android app with shared translation resources.

Initial locales:
- English (India): `en-IN`
- Telugu (India): `te-IN`
- Hindi (India): `hi-IN`

Later candidates: Tamil (`ta-IN`), Kannada (`kn-IN`) and Malayalam (`ml-IN`). Each new locale needs human translation review, font/layout testing and release approval.

## 🌐 2. Confirmed language hierarchy

D06 confirms:
1. Platform Super Admin maintains the supported-language catalogue.
2. Business enables languages from the platform catalogue and selects a default.
3. Brand/property may narrow the available languages and select defaults, but cannot enable a language disabled by a parent.
4. Each user independently selects a preferred language from the effective allowed set.

Suggested resolution order:
1. Saved user preference, if currently permitted.
2. Browser/device locale on first visit only.
3. Property default.
4. Brand default.
5. Business default.
6. Platform default: `en-IN`.

A saved preference takes precedence over automatic detection. If a parent later disables that locale, ask the user to select another permitted locale and use the configured fallback. Keep language separate from timezone, currency, country and tenant identity. Initial property timezone remains `Asia/Kolkata`.

## 🏗️ 3. Proposed library architecture

**Recommended direction: i18next ecosystem**
- `i18next`: translation engine, fallback, interpolation, pluralisation and language resolution.
- `react-i18next`: React bindings shared by Next.js and React Native.
- Next.js: use the integration pattern supported by the selected Next.js/App Router version. Evaluate `next-i18next` only if its current compatibility and value are demonstrated; do not automatically layer overlapping integrations.
- `expo-localization`: read device locale preferences in Expo; it is not a translation engine.
- Native `Intl` APIs: date, number, relative-time and currency formatting.

This is a proposal, not approval to install packages without checks. Before adoption, verify current versions, licences, maintenance, Next.js App Router and Expo compatibility, React Native runtime support and transitive dependencies under [FREE_ONLY_POLICY.md](../FREE_ONLY_POLICY.md). No paid translation API or hosted translation service is approved.

### ⏳ Alternatives

| Library | Strength | Assessment |
|---|---|---|
| i18next + react-i18next | Shared web/mobile resources, namespaces, fallback and pluralisation | Recommended |
| Lingui | Message extraction/compilation and React tooling | Strong alternative |
| next-intl | Excellent Next.js App Router integration and locale routing | Web-focused alternative; not the shared mobile engine |
| FormatJS / react-intl | ICU messages and advanced formatting | Strong alternative |
| i18n-js | Lightweight JavaScript localisation | Simpler alternative |

Choose one translation engine. Do not install multiple engines in parallel.

## 🌐 4. Translation resources

Keep translation resources in Git initially. Use JSON namespaces organised by locale and feature. Share the same keys/resources across web and Android, ideally through a shared workspace package.

Suggested structure:

```text
src/i18n/
  config.ts
  locales/
    en-IN/
      common.json
      residents.json
      finance.json
      maintenance.json
      notifications.json
    te-IN/
      common.json
      residents.json
      finance.json
      maintenance.json
      notifications.json
    hi-IN/
      common.json
      residents.json
      finance.json
      maintenance.json
      notifications.json
```

Rules:
- Use stable semantic keys, not English sentences as keys.
- Avoid concatenating translated fragments.
- Use interpolation and locale-aware plural rules.
- Include UI labels, validation, accessibility labels, tooltips, empty states and notifications.
- Detect missing keys in development/CI; do not silently add missing keys in production.
- English is the fallback, not a substitute for complete Telugu/Hindi translations at release.

## 🔐 5. Configuration and preference data

Conceptual data includes the platform locale catalogue, business enabled locales/default, brand/property permitted subsets/defaults, and user preferred locale. Store BCP 47 locale codes, not translated language names. Validate the effective locale server-side. Detection metadata should be minimal; do not create unnecessary device fingerprints.

## ✨ 6. Formatting and content rules

Use native `Intl.DateTimeFormat`, `Intl.NumberFormat` and `Intl.RelativeTimeFormat`.
- Store timestamps as UTC instants; format using property timezone and user locale.
- Store INR as integer paise; format at presentation time.
- Store numeric values without locale-specific separators.
- Keep measurement units explicit.
- Keep canonical data independent of translated presentation.

Never translate or rewrite resident/staff/owner names, property/business names, addresses, phone numbers, signed agreements, identity data or user-generated complaints/messages/notes. Preserve original content and language metadata. Any future translation must be a separately labelled derivative with provenance.

## 🏗️ 7. Backend, API and notifications

Return stable machine-readable API error codes and structured parameters, not hardcoded English sentences. Clients map error codes to localised messages. Localise in-app, email, push and scheduled notification templates using the recipient's permitted preference or the property's default. Record the locale used where reproducibility/audit requires it. Do not automatically translate legal or contractual documents.

Keep enum values language-neutral (for example, `ACTIVE`, `CHECKED_OUT`, `PENDING`). Translate display labels only; never persist translated labels as business state.

## 👥 8. Typography, layout and accessibility

- Use fonts with complete Latin, Telugu and Devanagari glyph coverage. Noto Sans families are candidates; verify exact font licences before bundling.
- Test Telugu conjuncts, vowel signs, line-height, clipping, forms, tables and PDF rendering.
- Allow translated strings to wrap and grow; do not assume English text length.
- Provide accessible language names and selector labels.
- Plan for RTL capability only when an RTL locale is in scope; do not add unnecessary initial complexity.
- Test web and Android rendering separately.

## 🌐 9. Translation workflow

Initially: developers maintain English source keys; Telugu/Hindi translations are human-reviewed; CI checks resource shape, missing keys, interpolation variables, plural forms and fallback behaviour; changes are committed through Git.

When translation volume justifies it, evaluate self-hosted Weblate as an optional open-source translation-management platform. It is not required at launch. Hosting, maintenance, backups and licence must pass free-only review. No paid translation SaaS or machine-translation API is approved.

## ✅ 10. Acceptance criteria

- All supported locales load on web and Android.
- Saved preference overrides device/browser detection.
- First-visit detection is only a suggestion and respects enabled languages.
- Disabled locales cannot be selected or forced through API payloads.
- Missing keys fall back to English and are reported in development/CI.
- Pluralisation, interpolation, date, time, number and INR formatting are tested for each locale.
- No hardcoded user-facing strings remain in implemented screens or notification templates.
- Language changes do not mutate stored business data or message history.
- Original user-generated content remains unchanged and associated with its original language.
- Longer translations, font rendering, forms and responsive layouts are tested.
- API errors are language-neutral and mapped to localised client messages.
- No paid or metered translation service is required for core functionality.

## 🗺️ 11. Phased delivery

**Foundation:** locale catalogue, user preference, i18next setup, English resources, formatting utilities and missing-key checks.

**Initial multilingual release:** reviewed Telugu and Hindi resources, language selector, tenant/property language restrictions, device-locale suggestion and notification localisation.

**Expansion:** Tamil, Kannada and Malayalam after translation review and UI testing; optional self-hosted Weblate only if justified.

## 📁 12. Related documents

- [D06 — Language and Localization](../decisions/06-language-localization.md)
- [Product requirements](../PRD.md)
- [Architecture](../ARCHITECTURE.md)
- [Domain data model](../DATA_MODEL.md)
- [Free-only technology policy](../FREE_ONLY_POLICY.md)

D06 records the confirmed product language model. This document records the proposed technical implementation; it does not claim packages are installed or translations are complete.
