# Supabase database setup

## Current status

The app does not connect to Supabase yet. A proposed initial schema is available at `supabase/migrations/20260702000100_heritage_schema.sql`. It includes the requested content, account, route, learning, offline, community, and AI tables; RLS policies; indexes; a public catalogue view; private community-photo storage; and 22 curated site names inserted as **drafts**.

The seed deliberately contains no historical claims, coordinates, images, hours, ticket prices, or visitor advice. The migration has not yet been applied or security-tested against a live Supabase project. Treat it as a reviewable starting point, not production-ready infrastructure.

## Create a project and get its client values

1. Create a project at [supabase.com/dashboard](https://supabase.com/dashboard).
2. Save the database password outside the repository.
3. Open **Project Settings → API Keys** (the dashboard may label this **API**).
4. Copy the Project URL and the Publishable key for eventual Expo client use.
5. Never place the `service_role` or `sb_secret_...` key in the mobile/web app. Those keys are server-only.

No Supabase client variables are needed to run the current app. Detailed credential steps are in [CREDENTIALS_GUIDE.md](CREDENTIALS_GUIDE.md).

## Apply the initial migration for review

Use a disposable Supabase project first:

1. In the Supabase dashboard, open **SQL Editor → New query**.
2. Open `supabase/migrations/20260702000100_heritage_schema.sql` in the repository and copy its contents into the SQL Editor.
3. Inspect the migration, then run it.
4. Confirm tables, indexes, policies, storage buckets, and the 22 draft site rows in the dashboard.
5. Test anonymous, authenticated-owner, moderator, editor, and admin access separately before entering real user or heritage data.

The migration expects Supabase's `auth`, `storage`, and `extensions` schemas and the `vector` extension to be available. It creates private `community-photos` storage. Test these policies and file restrictions before uploading content.

For ongoing work, install the [Supabase CLI](https://supabase.com/docs/guides/local-development/cli/getting-started), initialize/link a Supabase project, and apply versioned files under `supabase/migrations/` through the CLI. This repository does not yet include a CLI config or migration-test harness.

## Security model in the migration

- Public heritage records are only readable when `content_status = 'published'`.
- User-specific profile, saved, visited, journal, notes, route, offline, and AI-conversation data is owner-scoped with `auth.uid()`.
- Community posts and comments default to `pending`; public readers only see published content. Authors can edit their own pending submissions; moderators/admins can review and change moderation state.
- Quiz answer keys are separate from public quiz question rows. The client cannot read answer keys or submit scores directly; a trusted backend still needs to validate and write quiz attempts.
- Knowledge documents are not publicly readable. A trusted retrieval endpoint is required to serve cited AI responses.
- Administrative role assignments require privileged setup. Do not allow arbitrary client self-assignment of roles.
- The Supabase service-role key bypasses RLS and must stay on a trusted server/administrative environment.

## Future client configuration

After adding a Supabase SDK and authentication implementation, the Expo client may use:

```text
EXPO_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

These are not currently read by the application. Do not add a service-role key to `.env.example` or an `EXPO_PUBLIC_` variable. See [CREDENTIALS_GUIDE.md](CREDENTIALS_GUIDE.md) for safe key handling.
