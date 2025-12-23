# Quickstart: Testing User Authentication

## Prerequisites
1.  **Environment Variables**: Ensure `.env` in `apps/backend` (and/or `apps/frontend`) has:
    - `DATABASE_URL` (Supabase Postgres)
    - `BETTER_AUTH_SECRET` (Random string)
    - `GITHUB_CLIENT_ID` / `SECRET` (Optional for local test if mocking)
2.  **Database**: Run migrations to create auth tables.

## Steps to Verify

### 1. Run Migrations
```bash
# From apps/backend or root
pnpm db:migrate
# OR better-auth specific
npx @better-auth/cli generate
npx @better-auth/cli migrate
```

### 2. Start Services
```bash
pnpm dev
```

### 3. Test Registration (Email)
1.  Navigate to `/sign-up` (or implemented route).
2.  Enter Name: "Test User", Email: "test@example.com", Pass: "password123".
3.  Submit.
4.  **Expected**: Redirected to dashboard. Check DB `user` table for new entry.

### 4. Test Logout
1.  Click "Logout" button.
2.  **Expected**: Redirected to home/login. Session cookie cleared.

### 5. Test Social Auth (if configured)
1.  Navigate to `/sign-in`.
2.  Click "Continue with GitHub".
3.  **Expected**: Redirect to GitHub -> Authorize -> Redirect back -> Logged in.
