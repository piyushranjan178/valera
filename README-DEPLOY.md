# The House of Luxmi & Raadha — theholr.in (v2)

Standalone Next.js 15.3 + React 19 + Tailwind CSS 4 app, stack-matched to
`piyushranjan178/valera` so it can replace the valera app. Built fresh from
the brand brief; no artifact source was read.

## Run locally
```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (verified passing)
npm start
```

## Deploy to theholr.in (via valera repo)
The live domain currently deploys from `piyushranjan178/valera`
(fork: `Cr7saurav/valera`). Do NOT overwrite blindly — use a branch + PR:

1. In the fork, create branch `feat/holr-v2-house`.
2. Replace the app with this folder's contents:
   - Copy `package.json`, `next.config.mjs`, `tsconfig.json`,
     `postcss.config.mjs`, `src/`, `public/`, `.env.example` into repo root.
   - Delete valera-only routes/components that are no longer used
     (old `src/app/*` pages, old components) so nothing stale ships.
   - Keep the repo's existing deployment config (host settings,
     domain theholr.in) untouched.
3. `npm install && npm run build` locally; fix anything the host flags.
4. Open PR fork → `piyushranjan178/valera`. Piyush reviews/merges.
5. After merge, the existing deployment pipeline publishes to theholr.in.
   Verify HTTPS, then check on a real phone (390px) end-to-end:
   hero → Enter the House (OTP) → inventory → detail tabs → ROI Lab →
   Buy Together → enquiry → profile.
6. Rollback = revert the merge commit; previous site returns.

> GitHub write access for the fork was blocked (403) when last attempted —
> resolve the GitHub App repository selection first, or push from a local
> clone with Saurav's/Piyush's own credentials.

## Environment variables
Copy `.env.example` to `.env.local` / host env settings:
- `NEXT_PUBLIC_OTP_PROVIDER` — empty = labelled demo OTP mode (code shown
  on screen). Set it (e.g. `msg91`) and implement `/api/otp/send` +
  `/api/otp/verify` server routes calling the SMS provider; the client in
  `src/lib/store.ts` already calls those endpoints when a provider is set.
  Never put provider keys in `NEXT_PUBLIC_*` vars.
- `OTP_PROVIDER_API_KEY`, `OTP_SENDER_ID` — server-only.
- `ENQUIRY_WEBHOOK_URL` — optional; enquiries currently save to
  localStorage + mailto/WhatsApp fallbacks. Wire a webhook/CRM/email route
  here for production lead capture.

## Known limits (honest list)
- OTP is demo mode until an SMS provider is connected (clearly labelled UI).
- Member profile, saved items, groups and enquiries persist in
  localStorage (per-device), not a server database. Founding-member numbers
  are per-device counters. Move to Supabase/DB for real accounts.
- Inventory prices, appreciation, yields, bank rates and group discounts
  are indicative modelling, labelled as such; confirm with developers/banks.
- Imagery is representative (Unsplash) + live Esri satellite tiles with
  approximate coordinates; 3D is a conceptual procedural massing model.
- `next@15.3.0` matches valera but npm flags a security advisory for this
  exact version — upgrade to the latest patched 15.3.x before/at deploy
  and re-run the build.
