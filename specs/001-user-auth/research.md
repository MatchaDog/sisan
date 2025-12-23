# Research: Better Auth Integration with Supabase

**Feature**: User Authentication Integration (`001-user-auth`)
**Date**: Sunday, December 21, 2025

## Executive Summary
The authentication system will be built using `better-auth` as the logic layer and Supabase (Postgres) as the persistence layer. We will bypass Supabase's native Auth service (GoTrue) in favor of owning the auth tables (`user`, `session`, `account`, `verification`) directly in the Postgres database, managed via Drizzle ORM.

## Key Decisions

### 1. Database & ORM
- **Decision**: Use Supabase strictly as a hosted Postgres database. Use Drizzle ORM to define and migrate the `better-auth` schema.
- **Rationale**: `better-auth` requires specific table structures. Managing them via Drizzle fits the existing project's backend architecture (`apps/backend/src/db`).
- **Schema Requirements**: `better-auth` requires `user`, `session`, `account`, and `verification` tables.

### 2. Social Authentication
- **Decision**: Use `better-auth`'s built-in social providers for GitHub and Google.
- **Configuration**:
  - Backend: Configure `better-auth` with `GITHUB_CLIENT_ID`/`SECRET` and `GOOGLE_CLIENT_ID`/`SECRET`.
  - Frontend: Use `authClient.signIn.social({ provider: 'github' })`.

### 3. API Structure
- **Decision**: Mount `better-auth` handler at `/api/auth/*` (or similar standard route) within the backend (Express/Hono/Next.js/TrPC context).
- **Note**: Since the backend uses TrPC (`apps/backend/src/trpc`), we need to expose the `better-auth` standard REST endpoints alongside TrPC, or ensure the frontend can hit the auth endpoints directly.

## Implementation Details

### Dependencies
- `better-auth`: Core library.
- `@better-auth/cli`: For schema generation (optional, can write Drizzle manually).
- `pg`: Postgres driver.

### Environment Variables
```env
DATABASE_URL=postgres://... (Supabase connection string)
BETTER_AUTH_SECRET=...
GITHUB_CLIENT_ID=...
GITHUB_CLIENT_SECRET=...
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
```

## Unknowns Resolved
- **Supabase Integration**: Confirmed `better-auth` works with Supabase by treating it as a standard Postgres DB.
- **Social Auth**: Confirmed built-in support in `better-auth`.
- **Schema**: Identified the 4 required tables.
