# Data Model: User Authentication

**Feature**: `001-user-auth`
**Source**: Drizzle ORM Schema (`apps/backend/src/db/schema.ts`)

## Overview
The schema follows the standard `better-auth` requirements for Postgres.

## Entities

### 1. User (`user`)
Represents a registered identity.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | TEXT | Yes | Primary Key (UUID/CUID) |
| `name` | TEXT | Yes | Display name |
| `email` | TEXT | Yes | Unique email address |
| `email_verified` | BOOLEAN | Yes | Whether email is verified |
| `image` | TEXT | No | Avatar URL |
| `created_at` | TIMESTAMP | Yes | Creation timestamp |
| `updated_at` | TIMESTAMP | Yes | Last update timestamp |

### 2. Session (`session`)
Represents an active user session.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | TEXT | Yes | Primary Key |
| `user_id` | TEXT | Yes | Foreign Key -> `user.id` |
| `token` | TEXT | Yes | Session token (indexed) |
| `expires_at` | TIMESTAMP | Yes | Expiration time |
| `ip_address` | TEXT | No | IP address of the client |
| `user_agent` | TEXT | No | User agent string |
| `created_at` | TIMESTAMP | Yes | Creation timestamp |
| `updated_at` | TIMESTAMP | Yes | Last update timestamp |

### 3. Account (`account`)
Stores social login links (OAuth).

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | TEXT | Yes | Primary Key |
| `user_id` | TEXT | Yes | Foreign Key -> `user.id` |
| `account_id` | TEXT | Yes | Provider's internal User ID |
| `provider_id` | TEXT | Yes | Provider ID (e.g., 'github', 'google') |
| `access_token` | TEXT | No | OAuth access token |
| `refresh_token` | TEXT | No | OAuth refresh token |
| `expires_at` | TIMESTAMP | No | Token expiration |
| `password` | TEXT | No | Hashed password (if using email/pass) |
| `created_at` | TIMESTAMP | Yes | Creation timestamp |
| `updated_at` | TIMESTAMP | Yes | Last update timestamp |

### 4. Verification (`verification`)
Stores email verification tokens (even if optional for MVP).

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | TEXT | Yes | Primary Key |
| `identifier` | TEXT | Yes | Email or Phone to verify |
| `value` | TEXT | Yes | The verification token |
| `expires_at` | TIMESTAMP | Yes | Token expiration |
| `created_at` | TIMESTAMP | Yes | Creation timestamp |
| `updated_at` | TIMESTAMP | Yes | Last update timestamp |

## Relationships
- `User` has many `Session`s.
- `User` has many `Account`s.
