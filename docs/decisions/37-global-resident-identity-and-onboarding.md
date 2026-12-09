# D37 — Global Resident Identity and Onboarding

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/37-global-resident-identity-and-onboarding.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((D37 — Global Resident Identity and Onboarding))
   "🧭 Decision"
   "✨ Confirmed requirements"
   "⏳ Alternatives considered"
   "✨ Required domain boundaries"
   "🔐 Security and privacy requirements"
   "⏳ Deferred implementation details"
   "✅ Acceptance criteria"
```

**Status:** Confirmed  
**Decision area:** Resident identity, registration, account optionality, onboarding and authentication  
**Related specification:** [Resident Management, Global Identity and Cross-Business References](../modules/RESIDENT_MANAGEMENT_AND_IDENTITY.md)

## 🧭 Decision

WENORAQ will provide one global resident identity across the platform, while keeping each accommodation business's resident profile and operational records tenant-scoped.

A resident profile and accommodation stay do not require an activated resident login. Both admin-initiated invitations and resident self-registration are supported. Possible duplicate identities must be verified before linking.

## ✨ Confirmed requirements

1. WENORAQ generates a permanent platform-level Resident ID. It is not derived from Aadhaar, mobile number, email, name or date of birth.
2. Aadhaar is not mandatory and is not the global resident identifier. Any future Aadhaar verification must undergo applicable legal/UIDAI review and provide lawful alternatives where required.
3. Mobile number is mandatory in the business registration flow, but OTP verification is not a prerequisite to complete registration or check-in.
4. Resident account activation is optional. Accommodation operations continue without a login.
5. A mobile number is a mutable contact method, not a permanent person identifier.
6. WENORAQ may detect a possible duplicate but must not reveal another business's private information or automatically merge based on contact details.
7. Linking a possible existing global identity requires proof of control through an approved verification workflow.
8. Admin invitation and resident self-registration are both supported. Self-registration alone grants no property access; property association requires a valid invitation or authorised approval.
9. Password + OTP is the selected authentication direction. Password login is the default; OTP supports activation, recovery and selected sensitive actions. Optional passwordless OTP or Google sign-in may be considered later.
10. One resident account can access the resident's own permitted records across multiple businesses. This does not grant any business cross-tenant access.

## ⏳ Alternatives considered

- Aadhaar as mandatory unique resident ID — rejected; excessive coupling and legal/privacy risk.
- Mobile number as global unique ID — rejected; numbers can be shared, recycled or changed.
- Automatically merge by mobile/email — rejected; possession/control and identity are not equivalent.
- Account mandatory before check-in — rejected; creates unnecessary operational friction and excludes residents without app access.
- Admin-only or self-registration-only onboarding — rejected in favour of both paths.
- OTP-only login — not selected; password + OTP provides a flexible staged approach.

## ✨ Required domain boundaries

Separate:
- Platform-level ResidentIdentity.
- ResidentContact and verification lifecycle.
- ResidentAccount and authentication sessions.
- Tenant-scoped ResidentBusinessProfile.
- Tenant-scoped ResidentStay and BedAssignment.
- Restricted identity-verification evidence.

Do not make the global identity record a shortcut for unscoped resident queries. Tenant data isolation and role/brand/property authorization remain mandatory.

## 🔐 Security and privacy requirements

- Never expose possible-match details to an unverified business admin.
- Do not log passwords, OTPs, activation links or full identity-document numbers.
- Use short-lived, single-use invitations and recovery tokens.
- Rate-limit OTP and account-discovery workflows.
- Audit identity linking, contact verification, account activation and support merges.
- Apply purpose limitation, data minimisation, private file access and category-specific retention.
- Obtain legal review before production Aadhaar or sensitive identity-document workflows.

## ⏳ Deferred implementation details

- Exact mandatory resident fields beyond mobile and core registration requirements.
- Whether DOB, gender, photograph, address or emergency contact is necessary.
- Identity-document catalogue and verification methods.
- OTP delivery provider/channel and zero-cost sustainability.
- Invitation expiry, OTP TTL, resend limits and rate thresholds.
- Detailed identity merge and resident correction workflow.
- Exact account recovery and session policies.

## ✅ Acceptance criteria

- Resident can be registered and checked in without account activation or OTP verification.
- A platform-generated Resident ID is stable and independent of contact details.
- Duplicate detection never discloses another tenant's resident history.
- No identity is automatically merged from a phone/email match.
- Both invitation and self-registration flows are supported.
- Account creation alone never grants property membership or record access.
- Cross-tenant negative tests prove business data remains isolated.
