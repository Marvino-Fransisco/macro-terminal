# Macro Terminal backend

A TypeScript modular monolith: Bun, Elysia, Drizzle on PostgreSQL (Supabase), Zod and Argon2. The folder layout and the code rules come from [bokman](../../../bokman) and are checked by `bun run lint`.

## Commands

| Command | Use |
| --- | --- |
| `bun run start` | HTTP API |
| `bun run worker` | Ingestion, feature and alert workers |
| `bun run macro <command>` | Seeding, validation, backfill, calendar import and coverage |
| `bun run typecheck`, `bun run test`, `bun run lint` | Checks before a commit |
| `bun run db:generate`, `bun run db:migrate` | Create and apply migrations |
| `bokman explain BKM023` | Why a rule exists and how to fix it |

Database tests run only when `TEST_DATABASE_URL` points to a migrated database; use a throwaway one.

## Layout

```text
hosts/                     entry points that wire everything together
  api/  worker/  cli/
modules/<module>/
  api/
    public/                the only way into the module from outside
    http/controllers/      one controller per resource
    workers/               background loops
  application/<aggregate>/
    commands/  queries/    one handler per use case, called through handleAsync
  application/common/      DTOs, mappers and outbound contracts of the module
  domain/<aggregates>/     root entity, repository contract, value objects, errors
  domain/shared/           types several aggregates use
  infrastructure/
    <module>.registration.ts   builds the module from its parts
    postgresql/<aggregate>/    schemas, queries, repositories
    <provider>/                external APIs
platform/                  technical building blocks that know no module
shared-kernel/             types every module may use
tests/                     mirrors the code it tests
```

Modules:

- `identity`: users, credentials and sign-in identities.
- `macro`: countries, indicators, series, observations, release events and computed features.

## Dependencies

```text
hosts -> api -> application -> domain -> shared-kernel
                     ^
          infrastructure, platform
```

- Domain knows no framework, database or other layer.
- Application depends on the domain and on contracts; infrastructure implements those contracts.
- Controllers, workers and the CLI call a module through `api/public`.
- Modules do not import each other's internals.

## A request

`GET /api/v1/macro/series/USA/CPI_HEADLINE`

1. `modules/macro/api/http/controllers/series.controller.ts` checks the input shape and calls the module.
2. `modules/macro/api/public/macro.module.ts` passes the call to one handler.
3. `modules/macro/application/series/queries/get-series.handler.ts` creates value objects, loads data and applies domain functions.
4. `modules/macro/infrastructure/postgresql/series/queries/series-history.query.ts` reads the database.
5. The controller answers with the envelope.

## Conventions

- **Replies:** `{ "data": ..., "error": null }`, or `{ "data": null, "error": { "code", "message" } }`.
- **Errors:** throw `new ErrorException(SeriesError.notFound)`. Catalogs live in `errors/<concept>.error.ts`, and the category sets the HTTP status.
- **Access:** every route declares `allowAnonymous`, `authenticated` or `hasPermission(...)`.
- **Reads and writes:** reads go through a `Query`; repositories load roots for a change and save them.
- **Time:** inject `Clock` instead of reading the system clock.
- **Async:** functions that return a promise end with `Async` and take an optional `AbortSignal`.

## Adding something

1. Domain: the entity, value objects and errors.
2. Application: request and response DTOs and one handler.
3. Infrastructure: the query or repository, then the registration.
4. `api/public`, then the controller or worker.
5. Tests, then `bun run typecheck`, `bun run test` and `bun run lint`.

`bokman add module <name> --aggregate <root>` creates a new module with these parts.
