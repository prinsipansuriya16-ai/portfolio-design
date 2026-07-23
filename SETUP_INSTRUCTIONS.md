# Wiring Up Supabase — Setup Guide

## 1. Install dependencies

```bash
bun add @supabase/supabase-js @tanstack/react-query lucide-react
```
(Adjust to `npm`/`pnpm` if you're not using bun — the repo shows a `bun.lock`, so `bun add` is likely correct.)

## 2. Create the Supabase project

1. Go to supabase.com → New project.
2. In **SQL Editor**, paste and run `supabase/schema.sql` from this bundle.
   - **Before running it**, replace every occurrence of `you@example.com` with your real admin email.
3. In **Storage**, confirm the `portfolio-assets` bucket was created (the script creates it, but double-check it's marked **Public**).
4. In **Authentication → Providers**, enable **Email** (on by default) and, if you want Google sign-in, enable **Google** and fill in the OAuth Client ID/Secret from Google Cloud Console. Set the redirect URL in Google Cloud to:
   `https://<your-project-ref>.supabase.co/auth/v1/callback`
5. In **Authentication → Users**, manually create your admin user (email + password) so you have an account to log in with — or sign up once via the `/admin` login form.

## 3. Environment variables

Create `.env` at the project root (this is a Vite-based TanStack Start app, so vars must be prefixed `VITE_`):

```env
VITE_SUPABASE_URL=https://<your-project-ref>.supabase.co
VITE_SUPABASE_ANON_KEY=<your-anon-public-key>
VITE_ADMIN_EMAIL=you@example.com
```

Get the URL/anon key from **Project Settings → API**. Never commit `.env` — confirm it's in `.gitignore`.

## 4. Drop the files into your project

```
src/lib/supabase.ts              -> src/lib/supabase.ts
src/hooks/useAdminAuth.ts        -> src/hooks/useAdminAuth.ts
src/routes/admin.tsx             -> src/routes/admin.tsx
src/components/PortfolioSection.tsx -> src/components/PortfolioSection.tsx
src/components/ProjectModal.tsx  -> src/components/ProjectModal.tsx
supabase/schema.sql              -> supabase/schema.sql (reference only, not app code)
```

Because this project uses TanStack Router's file-based routing (`routeTree.gen.ts` is auto-generated), simply adding `src/routes/admin.tsx` and re-running the dev server (`bun run dev`) will regenerate the route tree and register `/admin` automatically. The route is "hidden" simply because nothing in your nav links to it — it's not listed anywhere in the UI.

## 5. Wrap the app in a QueryClientProvider

If not already present (check `src/router.tsx` or your root route), wrap the app once at the top level:

```tsx
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

// in your root component:
<QueryClientProvider client={queryClient}>
  <YourApp />
</QueryClientProvider>
```

## 6. Swap in the dynamic section

In whatever page currently renders your static "Selected Works" / skills grid, replace it with:

```tsx
import { PortfolioSection } from "@/components/PortfolioSection";

<PortfolioSection />
```

## 7. Seed some data

Fastest path: log into `/admin`, add 2–3 skills with cover photos, then add a project or two under each with images/PDFs. The homepage will reflect it immediately (React Query refetches on window focus by default).

## 8. Security notes

- The admin email check in `useAdminAuth.ts` is a **UX convenience** (keeps random logged-in users off the dashboard UI). The actual security boundary is the **RLS policies** in `schema.sql`, which check `auth.jwt() ->> 'email'` on every insert/update/delete — so even a modified client can't write data as anyone but the admin.
- Consider switching to the `admins` table approach noted at the bottom of `schema.sql` once you're happy with everything — it lets you manage admin emails via SQL insert instead of editing every policy.
- `is_published` on `skills`/`projects` lets you stage content (build it in the admin, flip published later) without deleting it.

## About the CSS "Unknown at rule" warnings in your screenshot

Those `@import`, `@source`, `@custom-variant`, `@theme`, `@utility` warnings in the Problems panel are expected — they're Tailwind CSS v4 syntax, and VS Code's built-in CSS language service doesn't recognize them yet. They're harmless lint noise, not real errors. To silence them, install the **Tailwind CSS IntelliSense** extension (which understands v4 at-rules) or add a `.vscode/settings.json` with `"css.lint.unknownAtRules": "ignore"`.
