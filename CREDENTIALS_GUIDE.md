# Getting API credentials safely

You do **not** need any API key to run the currently implemented web/Android prototype. The Explore directory, monument profiles, and section directory are local app content. The Supabase migration is only a schema file; it does not connect to a project by itself.

Do not send credential values in chat, commit them, or paste them into source files. Create only the credentials for a service you are ready to configure.

## 1. Supabase project (optional until cloud features are connected)

The database migration can be tested in a Supabase project. The app does not currently use the project URL or client key.

1. Sign in at [supabase.com/dashboard](https://supabase.com/dashboard) and create a project.
2. Save the database password in a password manager. It is not the same as the client key.
3. In the project dashboard, open **Project Settings → API Keys** (older dashboard versions may label this **API**).
4. Copy the **Project URL** and the **Publishable key**. These values identify the project and are intended for client configuration with RLS enabled.
5. Do **not** copy a `service_role` or `sb_secret_...` key into the Expo app. Those bypass or exceed normal client permissions and belong only in a trusted server secret manager.
6. To run the current migration manually, open **SQL Editor → New query**, paste the contents of `supabase/migrations/20260702000100_heritage_schema.sql`, inspect the SQL, and run it against a disposable project first. It creates storage buckets and 22 **draft names only**; it does not populate verified history, images, coordinates, or visitor information.
7. Verify RLS behavior before using real user data. The migration is a starting point and has not been applied or independently audited.

When a Supabase client is later implemented, the intended client variables are:

```text
EXPO_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

Those variables are not read by the current app. Use `.env.example` as a template, and keep the service-role key exclusively in a server environment.

## 2. Map display (implemented without a key)

The heritage map uses Leaflet and OpenStreetMap tiles; no map API key is needed. Android loads Leaflet in a WebView, and the map requires internet access for its library and tiles. Route links open Google Maps externally, where Google calculates directions. The app does not need a Google key for this URL handoff.

Before production, review [MAP_SETUP.md](MAP_SETUP.md) for tile usage, source verification, user-supplied illustrative images, and privacy considerations. If you later switch to a paid map or routing provider, create only the restricted credentials required by that provider and keep all secret keys on a trusted server.

## 3. AI provider (not implemented)

No AI provider has been chosen and no AI call is made by this app.

If you later select OpenAI:

1. Sign in at [platform.openai.com](https://platform.openai.com/) and set up billing/usage limits as appropriate.
2. Create a key at [platform.openai.com/api-keys](https://platform.openai.com/api-keys).
3. Store the key in the server or Edge Function secret manager as `OPENAI_API_KEY`.
4. Do **not** put it in `.env`, `app.json`, source code, or any `EXPO_PUBLIC_` variable. The Expo app must call your authenticated backend, never the provider directly.
5. Set server-side rate limits, privacy/retention rules, and retrieval from cited knowledge documents before enabling answers.

For another AI provider, follow its official key-creation instructions and use that provider's server-only environment variable. The app's RAG endpoint and citations must be implemented before the key is useful.

## 4. Local environment file

The root `.env.example` currently contains only commented placeholders. If you choose a service later, from PowerShell copy it with:

```powershell
Copy-Item .env.example .env
```

Edit `.env` locally. `.env` is ignored by Git. Do not paste real values into `.env.example`; that file is committed as a template. Server-only secrets should be configured in the hosting provider's secret settings, not the Expo client environment.
