# Local PostgreSQL development

This setup is for local development only. It does not provision a hosted database or introduce a paid dependency.

## Requirements

- Docker Engine with the Compose plugin, or a locally installed PostgreSQL 17 instance.
- Node.js 22 and npm.

## Start the database

```bash
docker compose up -d postgres
docker compose ps
```

The development database listens on `localhost:5432` with database/user/password `wenoraq/postgres/postgres`. These credentials are intentionally disposable and must never be reused outside local development.

Set `DATABASE_URL` in `apps/api/.env`:

```dotenv
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/wenoraq?schema=wenoraq
```

Then install dependencies and apply committed migrations:

```bash
npm install
npm run prisma:generate --workspace @wenoraq/api
npm run prisma:migrate:deploy --workspace @wenoraq/api
```

For a fresh local database, `migrate:deploy` creates the schema from the versioned migration history. Use `prisma:migrate:dev` only when intentionally authoring a new migration; commit the generated migration directory with the schema change.

## Reset local data

```bash
docker compose down -v
docker compose up -d postgres
npm run prisma:migrate:deploy --workspace @wenoraq/api
```

The `-v` flag permanently deletes the local database volume. Do not run it against any environment containing data you need.

## Notes

- Prisma Client generates CUID identifiers in the application; the database intentionally has no server-side ID default.
- Store timestamps as UTC-aware `timestamptz`; convert to the property's configured IANA timezone only for presentation and business rules.
- Tenant-aware composite foreign keys prevent cross-tenant parent/child relationships, but they do not replace authorization or tenant-scoped queries.
- Prisma's `schema` connection parameter must be `wenoraq`; the datasource is configured for this schema and Prisma keeps its migration history there. Do not point this WENORAQ connection at `public`.
- The initial migration only covers the current platform foundation. Do not treat it as the complete WENORAQ domain schema.

## Hosted Supabase PostgreSQL (WENORAQ)

WENORAQ uses the existing `Wenodh-Academy` Supabase PostgreSQL project only as a database host. Its application tables live in the dedicated `wenoraq` schema. Do not place WENORAQ tables in `public`, and do not modify Academy's existing `public` tables, functions, policies, or migration history.

The initial WENORAQ schema has been provisioned separately through a versioned Supabase migration. The migration creates the `wenoraq` schema, enums, and platform foundation tables. Supabase's migration history and Prisma's `_prisma_migrations` history are separate systems. Set the hosted `DATABASE_URL` query parameter to `schema=wenoraq` so Prisma creates and reads `_prisma_migrations` in the same schema as the WENORAQ models.

Before running `prisma migrate deploy` against this already-provisioned hosted database for the first time, baseline the initial migration so Prisma does not try to recreate existing objects:

```bash
cd apps/api
npx prisma migrate resolve --applied 20261213000000_initial_platform_foundation
npx prisma migrate status
```

Only do this against the hosted WENORAQ database after confirming `DATABASE_URL` points to the correct Supabase project. Do not run `prisma migrate reset` against the hosted project.

The `wenoraq` schema currently has no grants for Supabase `anon`, `authenticated`, or `service_role` and is not intended for direct browser/Data API access. Access it only from the trusted NestJS server using a server-side database connection. Never expose the database connection string or database password in browser code or `NEXT_PUBLIC_*` variables. Add tenant-aware database policies and a least-privilege application database role before exposing any direct client access.

The hosted database is in Supabase region `ap-southeast-2` (Sydney); expect higher network latency from India than an India-region database. This is a temporary infrastructure trade-off, not a guarantee of production suitability.
