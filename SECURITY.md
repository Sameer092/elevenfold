# Security policy

## Reporting a vulnerability

Please report security issues **privately**, not in a public issue or pull request.

Use GitHub's private vulnerability reporting: open the **Security** tab of this repository and
choose **Report a vulnerability**. Include the steps to reproduce, the affected page or file,
and what an attacker could do.

You should get a reply within 7 days. Please give a reasonable time to fix the issue before
sharing details publicly.

## Scope

In scope:

- The web app in `src/` (React, routing, game logic, local storage handling)
- The SQL schema and row-level security policies in `supabase/migrations/`
- The seed script in `scripts/` and the CI workflow in `.github/`

Out of scope: issues in third-party services themselves (GitHub, Supabase, npm packages) —
report those to their maintainers. Outdated dependencies are tracked by Dependabot.

## Keys and secrets

- The app only ever uses the Supabase **anon (public) key** in the browser, through
  `VITE_SUPABASE_ANON_KEY`. Access is limited by the row-level security policies.
- The Supabase **service-role key** bypasses row-level security. It is used only by
  `scripts/seed.mjs`, run on a developer machine. It must **never** be put in a `VITE_`
  variable, shipped to the client, or committed to this repository.
- Real keys belong in `.env.local`, which is ignored by git. `.env.example` holds
  placeholders only.
