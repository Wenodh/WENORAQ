# Decision 04 — Language and Localization

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/04-language-and-localization.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((Decision 04 — Language and Localization))
   "🧭 Decision"
   "🧭 Governance"
   "🌐 Initial language candidates"
   "🌐 Localization requirements"
   "✨ Preference resolution"
   "⏳ Open"
   "✨ Related specifications"
```

**Status:** Confirmed — individual user preference

## 🧭 Decision
Each user chooses their own preferred interface language. A property must not force every resident or staff member to use one language.

## 🧭 Governance
- Platform Super Admin defines officially supported platform languages.
- Business, brand and property administrators may choose which supported languages are available in their scope and set defaults.
- Each user independently selects a preferred language from the languages available to them.
- On first visit, the application may suggest the device/browser language; the user can override it.
- A default is a suggestion/fallback, not a forced preference.

## 🌐 Initial language candidates
English, Telugu and Hindi. Tamil, Kannada and Malayalam are potential later additions. Do not claim a language is supported until the interface translations and quality checks are complete.

## 🌐 Localization requirements
- Central translation resources; no hard-coded UI strings.
- Unicode end-to-end.
- Locale-aware date, time, number, currency and plural formatting.
- Explicit property timezone (India default: Asia/Kolkata); language and timezone are independent settings.
- Support language fallback when a translation is missing.
- Keep names, addresses, complaints, chat messages and other user-generated content in their original language unless a user explicitly requests translation. Do not silently translate or overwrite source content.
- Design forms and layouts for variable text length and Indian scripts.

## ✨ Preference resolution
User preference (if available and allowed) → property/brand/tenant default → platform default. Availability restrictions are enforced at the relevant scope.

## ⏳ Open
Translation ownership/review, translation contribution workflow, RTL language support, date/calendar variants and optional user-generated-content translation are not yet decided.

## ✨ Related specifications
[Product requirements](../PRD.md) · [Security and privacy](../SECURITY_PRIVACY.md)
