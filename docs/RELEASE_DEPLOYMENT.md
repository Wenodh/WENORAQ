# WENORAQ — Release, Deployment and Change Management

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** | 📘 `docs/RELEASE_DEPLOYMENT.md`
>
> [!TIP]
> A deployment is not complete when code is uploaded. It is complete when migrations, health checks, monitoring and rollback/forward-fix readiness are verified.

### 🗺️ Visual guide
```mermaid
mindmap
  root((Release lifecycle))
    Change proposal
    CI quality gates
    Build and artefacts
    Migration plan
    Deploy and verify
    Rollback or forward fix
    Release notes
```

**Status:** Required engineering standard. Hosting-specific pipeline details remain open.

## 1. Environments

Define isolated local, test/CI, staging and production environments. Production data and secrets must not be copied casually into lower environments. Each environment has separate credentials, database and storage configuration. Document environment parity gaps.

## 2. Source control and review

Use short-lived feature branches, reviewed pull requests, protected production branch where supported, conventional commit/message discipline and linked issue/decision references. Require review for security, tenant isolation, financial logic, schema and privileged access changes. Keep generated secrets and customer data out of Git.

## 3. CI and artefacts

Run formatting, lint, typecheck, unit/integration tests, migration validation, dependency/licence checks, secret scanning, build and critical end-to-end tests. Build immutable artefacts where practical and record commit SHA, dependency lockfile, build metadata and release notes. Verify all tooling licences and service limits against the free-only policy.

## 4. Database change strategy

Prefer expand-and-contract migrations:
1. Add backward-compatible schema.
2. Deploy code compatible with old and new schema.
3. Backfill in bounded, resumable batches.
4. Validate data and constraints.
5. Switch reads/writes.
6. Remove obsolete schema only in a later release.

Avoid destructive changes in the same release that first stops using the old field. Large backfills need progress, throttling and restart safety. Test against realistic data volume.

## 5. Deployment sequence

Preflight dependencies and capacity; verify backup; deploy compatible schema; deploy application; run health and smoke tests; inspect error/latency/job metrics; verify key workflows; announce completion. For tenant-specific features, use controlled feature flags and staged rollout.

## 6. Rollback and forward fix

Application rollback may be safe only when schema remains backward compatible. Database rollback is not always safe or possible after writes. Define forward-fix and compensating-data procedures. Never promise one-click rollback for destructive migrations. Preserve the failed release and incident evidence.

## 7. Feature flags

Flags require owner, purpose, scope, default, expiry/review date and removal plan. Enforce flags server-side for protected capabilities. Tenant-level rollout must not bypass subscription entitlements or authorization. Do not leave permanent undocumented flags.

## 8. Release communication

Publish version, date, changes, migrations, customer-visible impact, known issues and required customer action. Notify operators ahead of planned maintenance when practical. Provide a clear incident channel and status update cadence.

## 9. Mobile release management

Coordinate API backward compatibility with Android app adoption delays. Support minimum and current app versions through a defined policy. Handle forced upgrade only for critical security or compatibility reasons, with clear messaging. Test deep links, push tokens and session migration.

## 10. Release gates

Block releases for critical security issues, tenant-isolation regression, financial integrity failures, broken migrations, missing backup validation for risky changes, severe accessibility regressions in core flows or unresolved data-loss defects.

## 11. Open decisions

Branch protection, approval count, environment topology, deployment cadence, maintenance windows, mobile version support, feature-flag implementation and rollback authority remain to be selected. Deployment choices must comply with zero-cost requirements.
