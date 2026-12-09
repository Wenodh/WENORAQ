# WENORAQ — Free and Open-Source Technology Policy

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/FREE_ONLY_POLICY.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((WENORAQ — Free and Open-Source Technology Policy))
   "✨ 1. Non-negotiable rule"
   "✨ 2. What \"free\" means"
   "✨ 3. Dependency approval checklist"
   "✨ 4. Engineering rules"
   "🏗️ 5. Current project technology direction"
   "🗄️ 6. File storage and data durability"
   "🏗️ 7. Infrastructure and deployment"
   "🔐 8. Security and maintenance"
```

**Status:** Mandatory project constraint.

**Current owner clarification (10 December 2026):** WENORAQ remains free-only for libraries, software, APIs, hosted services and infrastructure for now. A previously discussed ₹5,000/month budget is not an approved allowance and does not authorise paid services. Revisit this only after an explicit product-owner decision and update this policy before adopting any paid option.

## ✨ 1. Non-negotiable rule

WENORAQ must use only software, libraries, frameworks, developer tools and services that can be used at zero monetary cost for the intended use.

Do not introduce:
- Paid libraries, commercial SDKs or paid software licences.
- Paid APIs, metered APIs, usage-based services or per-request charges.
- Paid hosting, databases, storage, email, SMS, push, analytics, monitoring or CI services.
- Mandatory subscriptions, premium-only features or paid plugins.
- A free trial that becomes paid, a free tier with required card/billing setup, or a service whose essential usage depends on buying credits.
- A dependency that silently sends data to a paid third-party service.
- Paid storage bandwidth, CDN delivery, backup services or file-scanning APIs.

This applies to local development, CI, test, staging, production, admin operations and mobile builds.

**No paid dependency may be added just because it is convenient or because a free quota currently appears sufficient.** Ask the project owner before any exception; until explicit approval, choose a genuinely free/open-source alternative or implement without that service.

## ✨ 2. What "free" means

Prefer free and open-source software (FOSS) with a licence that permits the intended use, modification and deployment. Review the exact licence and any attribution, source-distribution, network-use or trademark obligations.

A library being free to download does not prove that its hosted service is free, production use is free, its API is free, its licence permits the intended use or its free quota will remain available. Evaluate software and hosting/service costs separately. A free library must not be paired with a billable required service.

## ✨ 3. Dependency approval checklist

Before adding any package, tool, SDK, API or provider, document:
1. Name, purpose and where it runs.
2. Licence and compatibility with WENORAQ's intended distribution.
3. Whether the package itself is free and open source.
4. Whether any account, card, subscription, credits or paid tier is required.
5. Whether usage, users, requests, bandwidth, storage, builds or time can trigger charges.
6. Whether the feature stops working when a free quota is exhausted.
7. Whether telemetry or data is sent to an external provider.
8. Self-hosted/local alternative and migration path.
9. Last date pricing, licence and terms were checked.
10. Decision: Approved / Rejected / Needs owner approval.

Record approved dependencies in a technology register (for example, `docs/TECHNOLOGY_REGISTER.md`) and update it when versions, licences or provider terms change.

## ✨ 4. Engineering rules

- Prefer standards-based code and small dependency trees.
- Prefer self-hostable software and local development.
- Avoid vendor lock-in and provider-specific data formats.
- Pin dependency versions and commit the package-manager lockfile.
- Review transitive dependencies and licences, not only direct packages.
- Run dependency and licence checks in CI using free tools.
- Do not add a package solely for a trivial helper that can be implemented safely with platform APIs.
- No runtime telemetry, remote fonts, externally hosted scripts or tracking pixels without explicit review.
- Do not embed secret keys or provider credentials in the client.
- Provide export and backup paths for all important data.
- Re-check terms before launch and periodically thereafter.

## 🏗️ 5. Current project technology direction

These are candidate technologies, not blanket approval of every plugin or hosted offering:

| Area | Candidate | Rule |
|---|---|---|
| Web | Next.js, React, TypeScript | Use open-source packages; verify each licence/version |
| Styling | Tailwind CSS, shadcn/ui | Verify component/package licences; no paid component kits |
| Package manager | pnpm | Free tooling |
| Backend | NestJS / Node.js | Self-hostable runtime |
| Database | PostgreSQL | Open-source database; hosting must also be zero-cost |
| ORM | Prisma ORM | Verify current licence and features; do not require paid platform |
| Mobile | React Native / Expo | Use free/open-source tooling; verify EAS/cloud build cost before use |
| API | OpenAPI, GraphQL implementation | Verify licences and self-hosted deployment requirements |
| Realtime | Socket.IO / self-hosted solution | No mandatory metered realtime provider |
| State | TanStack Query, Zustand, Redux Toolkit | Verify current licences and use only where justified |
| Jobs | PostgreSQL-backed or self-hosted queue | Avoid paid managed queue |
| Maps | Optional; check licence, tile/API terms and usage costs | Never assume map tiles or geocoding are free |
| Notifications | In-app first; evaluate self-managed options | SMS and email providers often charge; do not assume free |
| File storage | Private local filesystem first; optional self-hosted object storage | Verify durable-volume, backup, bandwidth and hardware costs |
| CI | Free/open-source local checks first | Hosted CI quotas and paid overages must be disabled/avoided |

A package listed here is not automatically approved for every version, feature or deployment model. Confirm its licence and cost at the time of adoption.

## 🗄️ 6. File storage and data durability

The selected direction is provider-neutral storage abstraction with a gradual rollout:
- Start with private local filesystem storage outside the public web root.
- Use a persistent volume and restrictive filesystem permissions; a container writable layer is not durable storage.
- Keep PostgreSQL metadata separate from binary content.
- Maintain independent backups and test metadata-plus-file restoration.
- Add self-hosted object storage only when justified by measured scale or multi-instance requirements.
- Evaluate any candidate (including MinIO or SeaweedFS) for current licence, maintenance, resource requirements, security, backup, hardware and electricity costs before adoption.
- Do not use paid cloud storage, paid CDN, metered bandwidth or paid file APIs.
- If no safe, reliable, zero-cost durable deployment path exists, document the limitation and pause production launch rather than silently accepting data-loss risk.

See [FILE_STORAGE.md](FILE_STORAGE.md) for the detailed lifecycle and controls.

## 🏗️ 7. Infrastructure and deployment

The project owner requires no paid or billable infrastructure as well as no paid software. Do not commit to a production hosting/database/storage/provider combination until a viable zero-cost option is verified for the expected workload and data protection needs.

If a free service has quotas, document them and ensure billing/automatic paid upgrades are disabled; usage alerts or hard limits are configured where available; the system degrades safely when quotas are reached; data can be exported and migrated; and no resident-critical workflow silently fails because a trial expired.

If no safe, reliable, zero-cost production option exists, state that limitation and pause deployment or keep the system self-hosted on owner-controlled hardware. Do not quietly introduce a paid service.

Domains, app-store developer accounts, SMS, email delivery, payment gateway fees, internet, hardware, electricity and legal/compliance services may involve costs outside the software-library question. They are still subject to the project's no-cost constraint: do not purchase or enable them without explicit owner approval. Do not claim that any external platform is permanently free.

## 🔐 8. Security and maintenance

Free does not mean unmaintained or insecure. Prefer actively maintained projects with security advisories, release history, documented upgrade paths and community review. Pin versions, monitor advisories, patch vulnerabilities and remove abandoned dependencies.

Do not trade tenant isolation, backups, authentication security, file integrity or resident privacy for a free quota. If the only available free option cannot meet minimum safety and reliability needs, do not launch that feature until a viable solution is found.

## ✨ 9. Change control

Any proposal to add a paid, proprietary, metered or uncertain-cost dependency must include:
- Why it is needed.
- Zero-cost alternatives evaluated.
- Total cost and charge triggers.
- Data processed and privacy impact.
- Exit/migration plan.

It remains rejected unless the project owner explicitly changes the policy. A developer, AI assistant, contributor or automated tool cannot grant itself approval.
