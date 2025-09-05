# Polling App

## Overview

This application allows users to create polls, vote on options, and  manage their accounts through authentication.

- Create polls with multiple options
- Vote on polls and see results update
- Register and sign in securely
- Manage your polls from a personal dashboard (view, edit, delete)

## Tech Stack

- Next.js (React) for the frontend and routing
- TypeScript for type safety
- Supabase (`@supabase/supabase-js`) for authentication and database
- Tailwind CSS for styling
- Jest + ts-jest for testing
- bcrypt/argon2 (server-side, recommended) for password hashing

## Setup

### 1) Clone and install

```bash
git clone <your-repo-url>
cd polling-app
npm install
```

### 2) Supabase configuration

1. Create a project at Supabase.
2. In Project Settings → API, copy the Project URL and anon/public API key.
3. In your local environment, set the following variables.

Environment variables (use `.env.local` for Next.js):

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
# Optional non-public fallbacks if you prefer
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
```

The app uses `lib/supabaseClient.ts` and will initialize a client only if both URL and key are present.

### 3) Database schema (example)

In Supabase SQL editor, create basic tables (you may adapt to your needs):

```sql
-- polls
create table if not exists polls (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id),
  title text not null,
  description text,
  options text[] not null,
  votes integer[] not null,
  expires_at timestamptz,
  created_at timestamptz default now()
);

-- votes ledger (one vote per user per poll)
create table if not exists votes (
  poll_id uuid not null references polls(id) on delete cascade,
  user_id uuid not null references auth.users(id),
  option_index integer not null,
  created_at timestamptz default now(),
  primary key (poll_id, user_id)
);
```

## Usage Examples

### Create a poll

1. Sign in or register.
2. Go to the Create Poll form and submit data like:

```json
{
  "title": "Favorite Color?",
  "options": ["Red", "Blue"]
}
```

Client-side validation requires a non-empty title and at least two options.

### Vote on a poll

1. Open a poll and select an option.
2. Click Vote. The app increments the selected option and updates results.
3. Server enforces one vote per user per poll via a unique constraint.

## Running and Testing Locally

### Run the app

```bash
npm run dev
```

Navigate to `http://localhost:3000`.

### Run tests

```bash
npm test
```

The project uses Jest with ts-jest; see `tests/` for examples.

## Notes on Security

- Always transmit credentials over HTTPS.
- Hash and salt passwords server-side with bcrypt or argon2 (never store raw passwords).
- Enforce ownership checks for editing/deleting polls on the server.
- Enforce one-vote-per-user per poll using a unique constraint and transactional writes.


