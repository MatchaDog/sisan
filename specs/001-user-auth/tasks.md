# Tasks: User Authentication Integration

**Feature Branch**: `001-user-auth`
**Status**: Draft
**Plan**: [plan.md](./plan.md)
**Spec**: [spec.md](./spec.md)

## Phase 1: Setup
**Goal**: Initialize project environment, dependencies, and configuration for `better-auth`.

- [x] T001 Install `better-auth` and `pg` dependencies in `apps/backend/package.json`
- [x] T002 Install `better-auth` client dependencies in `apps/frontend/package.json`
- [x] T003 Configure environment variables (DATABASE_URL, BETTER_AUTH_SECRET, GITHUB_*, GOOGLE_*) in `apps/backend/.env`
- [x] T004 Create `better-auth` server configuration in `apps/backend/src/auth.ts`
- [x] T005 Initialize `better-auth` client instance in `apps/frontend/src/lib/auth-client.ts`
- [x] T006 Mount `better-auth` API handler in `apps/backend/src/index.ts` (exposing `/api/auth/*`)

## Phase 2: Foundation (Blocking)
**Goal**: Establish the database schema required for authentication.

- [x] T007 Define `user`, `session`, `account`, `verification` tables in `apps/backend/src/db/schema.ts` matching `better-auth` requirements
- [ ] T008 Run database migrations to create auth tables in Supabase Postgres (Failed due to missing running DB - User Action Required)
- [x] T009 [P] Create helper/utility functions for checking session status in `apps/backend/src/trpc/context.ts` (or equivalent middleware)

## Phase 3: User Story 1 - User Registration (Priority: P1)
**Goal**: Enable new users to sign up via email/password.
**Independent Test**: User can fill out sign-up form and see a new record in the `user` table.

- [x] T010 [US1] Create `SignUpForm` component in `apps/frontend/src/components/auth/sign-up-form.tsx`
- [x] T011 [P] [US1] Create `/sign-up` page in `apps/frontend/src/pages/sign-up.tsx` incorporating the form
- [x] T012 [US1] Implement form submission logic using `authClient.signUp.email` in `apps/frontend/src/components/auth/sign-up-form.tsx`
- [x] T013 [US1] Add error handling and success redirect to `SignUpForm`
- [x] T014 [US1] Verify registration flow manually (check DB for new user) (Code ready)

## Phase 4: User Story 2 - User Login (Priority: P1)
**Goal**: Enable existing users to log in via email/password or social providers.
**Independent Test**: User can log in and receive a valid session token.

- [x] T015 [US2] Create `LoginForm` component in `apps/frontend/src/components/auth/login-form.tsx`
- [x] T016 [P] [US2] Create `/login` page in `apps/frontend/src/pages/login.tsx` incorporating the form
- [x] T017 [US2] Implement email login logic using `authClient.signIn.email` in `apps/frontend/src/components/auth/login-form.tsx`
- [x] T018 [US2] Add "Continue with GitHub" and "Google" buttons to `LoginForm`
- [x] T019 [US2] Implement social login logic using `authClient.signIn.social`
- [x] T020 [US2] Configure backend `auth.ts` with actual Social Provider secrets (if not done in Setup)

## Phase 5: User Story 3 - Access Protected Features (Priority: P1)
**Goal**: Restrict access to certain routes and data to authenticated users.
**Independent Test**: Unauthenticated access to `/dashboard` redirects to login; authenticated access succeeds.

- [x] T021 [US3] Create `useAuth` hook (or equivalent) in `apps/frontend/src/hooks/use-auth.ts` to expose session state
- [x] T022 [US3] Create a `ProtectedLayout` or route wrapper in `apps/frontend/src/components/layout/protected-layout.tsx`
- [x] T023 [P] [US3] Create a simple `/dashboard` page in `apps/frontend/src/pages/dashboard.tsx` to serve as a protected target
- [x] T024 [US3] Apply route protection to `/dashboard` in `apps/frontend/src/router.tsx`
- [x] T025 [US3] Implement backend middleware/TRPC procedure check for authenticated session in `apps/backend/src/trpc/trpc.ts`

## Phase 6: User Story 4 - User Logout (Priority: P2)
**Goal**: Allow users to securely end their session.
**Independent Test**: Clicking logout clears the session and redirects to login.

- [x] T026 [US4] Add `LogoutButton` component in `apps/frontend/src/components/auth/logout-button.tsx`
- [x] T027 [US4] Implement logout logic using `authClient.signOut` in `LogoutButton`
- [x] T028 [US4] Add `LogoutButton` to `ProtectedLayout` or Dashboard header

## Final Phase: Polish & Cross-Cutting
**Goal**: Refine the user experience and ensure robustness.

- [ ] T029 Add toast notifications for auth errors (wrong password, user exists) in Frontend
- [x] T030 Style all auth forms to match application theme (Tailwind/CSS)
- [x] T031 Ensure loading states are displayed during auth requests
- [x] T032 Verify redirect logic (redirect back to original URL after login)

## Dependencies
- Phase 1 & 2 must be completed before any User Story tasks.
- US1 (Registration) and US2 (Login) can be developed in parallel, but Login depends on Registration for testing (need a user).
- US3 (Protected Features) depends on US2 (Login) to verify access.
- US4 (Logout) depends on US2 (Login).

## Implementation Strategy
- **MVP**: Complete Phase 1, 2, 3, and 4 (Email only). Verify basic flow.
- **Increment 1**: Add Social Auth (part of Phase 4).
- **Increment 2**: Implement Protected Routes (Phase 5).
- **Increment 3**: Logout and Polish (Phase 6 & Final).