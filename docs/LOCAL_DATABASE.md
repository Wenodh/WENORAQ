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
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/wenoraq?schema=public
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
- The initial migration only covers the current platform foundation. Do not treat it as the complete WENORAQ domain schema.
