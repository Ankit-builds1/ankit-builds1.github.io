# Ankit Dash · portfolio

The seven-tab site lives in pages/. Without an endpoint, questions use the built-in FAQ, inquiries open an email draft and visit sharing is disabled. The Pages build copies the existing headshot and resume from the repository's public/ folder. Review the resume separately before publishing.

## Verify and release

Run from portfolio-v2 with Node 24. No npm install is required.

```sh
node prepare.mjs
node --test tests/*.test.mjs
```

The tests mock the database, model and mail APIs. Regenerate the public profile after editing app.js. Only pages/ belongs in the Pages artifact. Keep .github/workflows/portfolio-pages.yml at repository root. Staging branch pushes build the artifact. After review, merge to main and run Portfolio Pages manually on main to publish. Merging alone does not release the site.

## Optional Supabase backend

1. Use a dedicated project with Data API enabled. From portfolio-v2, run `supabase link --project-ref YOUR_REF`, inspect `supabase db push --dry-run`, then apply the portfolio migration once with `supabase db push`.
2. In Edge Function Secrets set PORTFOLIO_ORIGIN to https://ankit-builds1.github.io without a trailing slash and RATE_SALT to a random secret. Hosted functions supply SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY. Never place keys in browser files, commits, chat or build logs.
3. Configure server secrets NVIDIA_API_KEY, NVIDIA_MODEL, GROQ_API_KEY, GROQ_MODEL, GEMINI_API_KEY and GEMINI_MODEL. Use a chat model enabled for each account. Configure RESEND_API_KEY, MAIL_FROM (authorized sender) and ALERT_EMAIL (owner inbox).
4. Deploy with `supabase functions deploy portfolio`. This public function uses origin checks, validation and database quotas. Origin checks alone cannot authenticate visitors. Only the server role can execute the three database routines. Check the migration, denied anonymous access and function responses before enabling the frontend.
5. Set window.portfolioEndpoint in pages/config.js to the public https://YOUR_REF.supabase.co/functions/v1/portfolio URL. Verify the published origin, provider transitions and delivery with controlled tests before relying on notifications. Clear the endpoint to return to local mode.

## Behavior and limits

Mail starts disabled. Keep PORTFOLIO_MAIL_ENABLED unset while delivery is unverified. The function rejects contact and visit submissions before writing to the database when mail is off. Configure an optional ALERT_EMAIL_BACKUP for explicit provider rejections (HTTP 400, 403 or 422). Requests with uncertain delivery and later bounces do not trigger a duplicate. Verify the authorized sender and recipient before setting PORTFOLIO_MAIL_ENABLED to true in Supabase and window.portfolioMailEnabled to true in pages/config.js.

Cloud chat requires opt-in. Each question tries NVIDIA, Groq, then Gemini, with a five-second timeout per provider. The browser uses the FAQ if all fail. Requests trigger monitoring. State changes trigger best-effort English email alerts. There is no daily polling or automatic key rotation. A failed notification may be missed.

Visitors explicitly start recording in memory, review the summary and decide whether to submit it. City is optional and typed manually. No GPS is requested. Database visit records have a daily cleanup after seven days. Email copies remain in the recipient's inbox until deleted. The application uses salted daily address hashes for short-window quotas. Providers may maintain separate infrastructure logs. Global limits per 24-hour window are 100 cloud questions, 60 shared visits and 10 inquiries. Adjust these to suit provider quotas.
