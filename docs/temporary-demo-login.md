# Temporary demo login

This is a temporary, read-only demo entry point. It does not create Supabase Auth users or issue Supabase JWTs. Demo sessions can only access the static sample workspace at `/dashboard/demo`; they do not call the NestJS API or expose live tenant records.

## Vercel Production environment variables

Set these in the Vercel project before enabling demo login:

- `DEMO_LOGIN_ENABLED=true`
- `DEMO_SESSION_SECRET`: a randomly generated secret with at least 32 characters (for example, `openssl rand -base64 48`).
- `DEMO_ADMIN_EMAIL` and `DEMO_ADMIN_PASSWORD`
- `DEMO_USER_EMAIL` and `DEMO_USER_PASSWORD`

Use the temporary account values previously agreed in the conversation. Keep all values server-only; do not use a `NEXT_PUBLIC_` prefix. Redeploy after setting them.

Both roles currently receive read-only sample data; the role is displayed in the workspace. All other credentials continue through normal Supabase email/password authentication.

Demo cookies are HttpOnly, signed, expire after eight hours, and are cleared by the normal Sign out button. Disable `DEMO_LOGIN_ENABLED` to turn off demo authentication and the dashboard bypass. Remove the temporary credentials before public launch.
