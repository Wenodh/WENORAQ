# D29 — React Native + Expo + TypeScript Android App

**Status:** Confirmed direction

## Decision and alternatives
Use React Native with Expo and TypeScript. Alternatives considered were React Native/Expo, native Kotlin and Flutter.

## Functional and business requirements
Use the same NestJS APIs, identity and server-side authorization. Keep business rules in the backend. Use native-appropriate navigation, secure session storage, notifications and device capabilities. Offline mode requires an explicit conflict and privacy design. Build after web workflows and API contracts stabilise; one Android app shares the backend.

## Security, data and implementation implications
Treat this as product direction, not proof of implementation. Keep authorization server-side, preserve audit history, apply tenant/scope isolation and use consistent rules across web, mobile, APIs, jobs and realtime. Review every dependency, hosted service and licence against docs/FREE_ONLY_POLICY.md before adoption.

## Acceptance criteria
- Behaviour matches the selected direction and its explicit constraints.
- Relevant state changes are attributable and auditable.
- Tenant and role boundaries are tested where applicable.
- No client-side-only enforcement or unapproved paid dependency.

## Deferred / not approved
Expo workflow, native modules, offline scope, Android minimum version and release process.

## Change governance
If this decision changes, update this file first, then the decision index, docs/PRODUCT_DECISIONS.md and dependent specifications. Do not promote a recommendation or open alternative to confirmed without owner approval.
