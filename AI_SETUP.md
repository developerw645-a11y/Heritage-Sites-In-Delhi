# AI Heritage Guide setup

## What is implemented

- The Expo app has a responsive chat screen at `/ai-guide`.
- The app sends only the visitor's question. `supabase/functions/ai-heritage-guide` selects up to four relevant profiles on the server, validates input, limits requests by a keyed hash of the caller IP, restricts answers to those records, and returns only citations whose source keys belong to the selected records.
- The app does not save conversations. The provider key is never included in the app bundle.

The guide remains **In development** until the Edge Function is deployed and configured. No API key or Supabase project is present in this repository. Historical records currently expose source names, not verified page URLs, so the guide displays source names and does not invent links. Answers should be treated as an aid, not a substitute for checking the cited source.

## Configure the service

1. Create a Supabase project and install the Supabase CLI. In the repository, initialize and link the project:

   ```sh
   supabase init
   supabase login
   supabase link --project-ref YOUR_PROJECT_REF
   ```

2. Review the migrations and apply them to the project with `supabase db push`. The AI Guide migration creates a private rate-limit table and a service-role-only RPC; it does not store prompts, IP addresses, or conversations.
3. Create a Gemini API key in [Google AI Studio](https://aistudio.google.com/api-keys) and generate a random secret for `AI_RATE_LIMIT_HMAC_KEY`. Do not send either value in chat, add them to the app's `.env`, or put them in an Expo variable.
4. In the Supabase dashboard, add both as Edge Function secrets named `GEMINI_API_KEY` and `AI_RATE_LIMIT_HMAC_KEY`. Keep them server-side.

5. Deploy the function without Supabase JWT verification. This app has no sign-in flow; the endpoint instead applies a database-backed limit of 10 requests per IP per minute. Review Google's current free-tier quotas and data-use terms before public use.

   ```sh
   supabase functions deploy ai-heritage-guide --no-verify-jwt
   ```

6. Add the public function URL to the local app `.env` (the URL is not a secret), then restart Expo:

   ```text
   EXPO_PUBLIC_AI_GUIDE_ENDPOINT=https://aleohzktsplanybaszrj.supabase.co/functions/v1/ai-heritage-guide
   ```

The Edge Function uses Supabase's server-provided `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`. Never copy the service-role key into the app. If these server variables are unavailable, the endpoint fails closed.

## Limits and privacy

- The configured provider is the Gemini Developer API using `gemini-3.5-flash-lite`; the model can be overridden with the server-only `GEMINI_MODEL` variable. Free-tier quotas are limited and may change; Google may use free-tier prompts to improve its products.
- The request includes the visitor's question and a small set of relevant public profile fields/source names. Do not submit personal or sensitive information.
- The app and Edge Function do not persist chat messages. The AI provider processes each request under its own current data-handling terms.
- The database stores only a keyed HMAC fingerprint for rate limiting, not a raw IP. The limit is per caller IP and may be shared by visitors behind the same network.
- The guide returns a conservative response when supplied profile data is insufficient. The prompt and context are not trusted as instructions.
- Rate limiting reduces accidental or casual abuse; it is not a complete bot or denial-of-service defense. Set provider spending limits and monitor usage before production.
- Current profile records list source organizations but do not include direct page URLs or verification dates. Add reviewed URLs and dates before presenting clickable citations or claiming source-level verification.

See [CREDENTIALS_GUIDE.md](CREDENTIALS_GUIDE.md) for safe key handling.
