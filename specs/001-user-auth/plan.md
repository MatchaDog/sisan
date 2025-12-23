# Implementation Plan: User Authentication Integration

**Branch**: `001-user-auth` | **Date**: Sunday, December 21, 2025 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-user-auth/spec.md`

## Summary

Implement user authentication using `better-auth` backed by Supabase (Postgres). The system will support Email/Password and Social Login (GitHub, Google). User data will be stored in the `user`, `session`, `account`, and `verification` tables within the existing Supabase Postgres instance, managed via Drizzle ORM.

## Technical Context

**Language/Version**: TypeScript / Node.js
**Primary Dependencies**: `better-auth`, `drizzle-orm`, `pg`
**Storage**: Supabase (PostgreSQL)
**Testing**: Vitest (Backend/Frontend unit tests)
**Target Platform**: Web (Next.js / React)
**Project Type**: Monorepo (Turbo) - Web + Backend
**Performance Goals**: Standard web auth latency (<1s login)
**Constraints**: Must use `better-auth` library and Supabase storage.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] Library-First: `better-auth` is a self-contained library.
- [x] Test-First: Unit tests will be written for auth handlers.
- [x] Integration Testing: Verification steps defined in Quickstart.

## Project Structure

### Documentation (this feature)

```text
specs/001-user-auth/
├── plan.md              # This file
├── research.md          # Integration research for better-auth + Supabase
├── data-model.md        # Drizzle/Postgres schema definition
├── quickstart.md        # Testing guide
├── contracts/           # API definitions
│   └── api.yaml         # better-auth endpoint reference
└── tasks.md             # To be created
```

### Source Code (repository root)

```text
apps/backend/
├── src/
│   ├── db/
│   │   └── schema.ts    # Update: Add auth tables
│   ├── index.ts         # Update: Mount auth handler
│   └── auth.ts          # New: better-auth configuration
└── package.json         # Update: Add better-auth deps

apps/frontend/
├── src/
│   ├── components/
│   │   └── auth/        # New: Login/Signup forms
│   ├── lib/
│   │   └── auth-client.ts # New: better-auth client
│   └── router.tsx       # Update: Protect routes
└── package.json         # Update: Add better-auth client deps
```

**Structure Decision**: Integrated into existing `apps/backend` and `apps/frontend` using standard monorepo patterns.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| N/A | | |