# WENORAQ — Free and Open-Source Technology Policy

**Status:** Mandatory project constraint.

## 1. Non-negotiable rule

WENORAQ must use only software, libraries, frameworks, developer tools and services that can be used at zero monetary cost for the intended use.

Do not introduce:
- Paid libraries, commercial SDKs or paid software licences.
- Paid APIs, metered APIs, usage-based services or per-request charges.
- Paid hosting, databases, storage, email, SMS, push, analytics, monitoring or CI services.
- Mandatory subscriptions, premium-only features or paid plugins.
- A free trial that becomes paid, a free tier with required card/billing setup, or a service whose essential usage depends on buying credits.
- A dependency that silently sends data to a paid third-party service.

This applies to local development, CI, test, staging, production, admin operations and mobile builds.

**No paid dependency may be added just because it is convenient or because a free quota currently appears sufficient.** Ask the project owner before any exception; until explicit approval, choose a genuinely free/open-source alternative or implement without that service.

## 2. What "free" means

Prefer free and open-source software (FOSS) with a licence that permits the intended use, modification and deployment. Review the exact licence and any attribution, source-distribution, network-use or trademark obligations.

A library being free to download does not prove that:
- Its hosted service is free.
- Production use is free.
- Its API is free.
- Its licence permits the intended use.
- Its free quota will remain available.

Evaluate software and hosting/service costs separately. This policy covers both; a free library must not be paired with a billable required service.

## 3. Dependency approval checklist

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

## 4. Engineering rules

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

## 5. Current project technology direction

These are candidate technologies, not blanket approval of every plugin or hosted offering:

| Area | Candidate | Rule |
|---|---|---|
| Web | Next.js, React, TypeScript | Use open-source packages; verify each licence/version |
| Styling | CSS / open-source utility libraries | No paid component kits |
| Package manager | pnpm | Free tooling |
| Backend | NestJS / Node.js | Self-hostable runtime |
| Database | PostgreSQL | Open-source database; hosting must also be zero-cost |
| ORM | Prisma ORM | Verify current licence and features; do not require paid platform |
| Mobile | React Native / Expo | Use free/open-source tooling; verify EAS/cloud build cost before use |
| API docs | OpenAPI / Swagger UI | Self-hostable tools |
| Realtime | WebSocket / self-hosted solution | No mandatory metered realtime provider |
| Jobs | PostgreSQL-backed or self-hosted queue | Avoid paid managed queue |
| Maps | Optional; use only after checking licence, tile/API terms and usage costs | Never assume map tiles or geocoding are free |
| Notifications | In-app first; evaluate self-managed options | SMS and email providers often charge; do not assume free |
| File storage | Local/self-hosted during development | Production storage and bandwidth must have confirmed zero-cost path |
| CI | Free/open-source local checks first | Hosted CI quotas and paid overages must be disabled/avoided |

A package listed here is not automatically approved for every version, feature or deployment model. Confirm its licence and cost at the time of adoption.

## 6. Infrastructure and deployment

The project owner requires no paid or billable infrastructure as well as no paid software. Do not commit to a production hosting/database/storage/provider combination until a viable zero-cost option is verified for the expected workload and data protection needs.

If a free service has quotas, document them and ensure:
- Billing/automatic paid upgrades are disabled.
- Usage alerts or hard limits are configured where available.
- The system degrades safely when quotas are reached.
- Data can be exported and migrated.
- No resident-critical workflow silently fails because a trial expired.

If no safe, reliable, zero-cost production option exists, state that limitation and pause deployment or keep the system self-hosted on owner-controlled hardware. Do not quietly introduce a paid service.

Domains, app-store developer accounts, SMS, email delivery, payment gateway fees, internet, hardware, electricity and legal/compliance services may involve costs outside the software-library question. They are still subject to the project's no-cost constraint: do not purchase or enable them without explicit owner approval. Do not claim that any external platform is permanently free.

## 7. Security and maintenance

Free does not mean unmaintained or insecure. Prefer actively maintained projects with security advisories, release history, documented upgrade paths and community review. Pin versions, monitor advisories, patch vulnerabilities and remove abandoned dependencies.

Do not trade tenant isolation, backups, authentication security or resident privacy for a free quota. If the only available free option cannot meet minimum safety and reliability needs, do not launch that feature until a viable solution is found.

## 8. Change control

Any proposal to add a paid, proprietary, metered or uncertain-cost dependency must include:
- Why it is needed.
- Zero-cost alternatives evaluated.
- Total cost and charge triggers.
- Data processed and privacy impact.
- Exit/migration plan.

It remains rejected unless the project owner explicitly changes the policy. A developer, AI assistant, contributor or automated tool cannot grant itself approval.
