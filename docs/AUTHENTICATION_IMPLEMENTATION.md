# Authentication implementation status

## Part 1 — Password credential primitives

**Status:** Implemented in the current pull request; pending CI and review.

- Passwords are hashed with Argon2id using a 19 MiB memory cost, two iterations, one lane and a 32-byte output.
- Each hash receives a fresh random salt from the Argon2 implementation.
- Password input is preserved exactly; it is not trimmed or silently normalized.
- Initial policy: 12–128 Unicode code points.
- Invalid stored hashes fail closed during verification.
- The password service is exported by the NestJS authentication module for later account and login flows.

The existing `User.passwordHash` field is reused. This part does not change the database schema or create public registration/login endpoints.

## Explicitly not implemented in this part

- Access-token issuance or verification.
- Refresh sessions, rotation or revocation.
- Login endpoints, registration, email/OTP verification or password recovery.
- Login throttling and account lockout.
- Hosted identity-provider integration.

These are separate execution parts and must not be inferred from the presence of the password service.

## Dependency

`@node-rs/argon2` is an open-source local hashing library; it does not call a hosted service or transmit credentials. Review its licence and native runtime compatibility when upgrading.
