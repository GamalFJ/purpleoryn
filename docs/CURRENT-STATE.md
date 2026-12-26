# Current state

What **actually exists in the repository** as of the stabilization commit (2026-09-30). Planned work is
not described here — see [ROADMAP.md](ROADMAP.md). Update this file whenever implementation materially
changes.

## Repository

- Next.js 15 / React 19 / TypeScript / Tailwind 4 / Supabase site, `purpleoryn`.
- Validation available: `npm run typecheck`, `npm run lint`, `npm run build`. **No test runner exists.**
- Git: `main` is the only branch (owner decision, 2026-09-30); commits go straight to `main`, no PRs. Unmerged legacy commits are kept as tags `archive/presencia-digital-express` and `archive/faq-pedido-formal`. Production deploys from `main` on Vercel (project `purpleoryn`).
- Migrations in `supabase/migrations/` (latest two are chat state; see below).

## Chat (`POST /api/chat`) — working

- Validates input, logs messages (`chat_log_message`), rate-limits (60/session, 30 user msgs/IP/hour).
- Builds the system prompt per request from live plans/add-ons + FAQ (`lib/agent/prompt.ts`).
- Runs up to 3 tool rounds via `chatWithFallback` (`lib/ai`).
- Returns `{ reply, actions, state, intent, stateUpdate }`. On provider failure: 502 with the Spanish
  fallback text pointing to WhatsApp.
- If the AI provider or Supabase (anon) is not configured: 503 with the fallback text.

## AI providers — working

- `openrouter` (default model `openai/gpt-4o-mini`, overridable by `AI_MODEL`/`OPENROUTER_MODEL`) and
  `openai` (`OPENAI_MODEL`). `AI_PROVIDER` picks the primary; the other is fallback. Unset = OpenAI first.
- Not implemented: `anthropic`, `gemini` (names exist in types/env example only).
- **Deployed environment (checked 2026-09-30, names only; values are masked):** Production has `AI_PROVIDER`, `OPENROUTER_API_KEY` and `SUPABASE_SERVICE_ROLE_KEY`; `OPENAI_API_KEY` was removed, so OpenRouter is the only provider in production (no fallback). Whether `AI_PROVIDER` is exactly `openrouter` is unverified. Preview has none of the AI or service-role keys, so Preview chat returns the 503 fallback.

## Tools — working

`calculate_roi`, `recommend_plan`, `offer_call`, `record_qualification` (`lib/agent/tools.ts`; which are offered per turn depends on the capability). No handoff, booking, availability
or lead tools. `recommend_plan` shows "Elegir <plan>" (order form) for most plans, but for a plan sold by call
(Autoridad, per `TIER_CTA`) it shows "Hablar de Autoridad" opening the Cal.com booking, like the site's own button. `offer_call` only shows a Cal.com button and tells the model nothing was booked; the prompt
forbids saying a call was scheduled. The prompt also asks one question at a time on the booking path, and
chooses a plan from the plan facts (if the visitor needs appointment booking or order taking, only a plan whose
"Agente de IA" row says so may be recommended; the highlighted "Recomendado" plan is only a default).

## Orchestration (Step 5) — implemented in code, NOT yet verified live

`lib/agent/orchestrator.ts` picks one of four capabilities (receptionist, sales, booking, handoff) per turn from the stored
state/intent and the last message, adds a short addendum to the system prompt, and gates the tools (see ARCHITECTURE.md for the
table). Qualification memory (`record_qualification` → `chat_sessions.qualification`, no migration), the stronger active-flow intent
rule (fixes T3c), a safe fallback to the old behavior, and the read-only admin fields are implemented. Checked so far: typecheck,
lint, production build, and an offline harness over the pure modules (intent switching, capability, tool gating, addendum text,
qualification sanitizing, fallback). Verified live (2026-09-30, deploys b9faffd and ce57391): qualification memory (whitelisted fields only), plan
recommendation and `recommended_plan`, the Autoridad text (call button, no booking claim), state holding and intent inheritance, booking →
handoff (state held, `handoff_status = requested`, summary saved, nothing claimed as notified), a safe answer to an out-of-area question,
no state errors, the admin detail page (screenshots). Fixed since (D17, D18) and **verified live (2026-09-30/10-01, T9c)**: no switch out of booking on a
plan-fit phrase, no invented links, negation/plural-aware booking detection, wider which-plan phrases, server-side markdown stripping, the
WhatsApp number in the handoff reply, and the per-sale ROI question. Also verified live: the Autoridad, Conversión and call buttons, sales → booking, no switch on a weak keyword in booking, the admin list line. Not verified: T9 items 1 and 19.
Since then (2026-10-02, D19 to D25, "Oryn brain"): the plan is chosen in code from what the visitor wants the agent to do with their own customers (`lib/agent/plan-rubric.ts`, no default plan);
`chat_sessions.flow` keeps the asked questions, the sales stage and the alerts already sent; the tools `handoff_whatsapp` (prefilled WhatsApp message built in code) and `show_page` exist; saved facts are
checked against the visitor's words; reply sentences that ask permission to show a button or claim an unverified action are stripped; Telegram alerts fire once per conversation when a visitor is sent to
WhatsApp or shown the call button; the chat speaks "usted"; objection cards, a sales stage machine and the replay script (`scripts/oryn-replay.mjs`) exist. D26 (code-side guarantees, `b6f892a`) is deployed and 12 replay scripts passed live on it (TASKS.md T14); C2, D1, I1 and L1 still need a valid run (OpenRouter was out of credits, T15). Free-text `business_type` is now normalized in `sanitizeQualification` (`normalizeBusinessType`).
Not implemented and out of scope: a real human-handoff channel (the WhatsApp button only prefills a message; nobody is notified that the visitor wrote), Cal.com webhook, automatic booking, `booking_confirmed`, lead creation, lead score.

## Conversation state — implemented, verified live (Step 4)

- Columns on `chat_sessions` (migration `20260930000000_chat_state.sql`).
- Hardening migration `20260930010000_chat_state_hardening.sql`: drops the anon-callable
  `chat_update_state`; adds `chat_state_can_transition`, `chat_apply_state` (used by the route) and
  `chat_apply_trusted_state` (unused); all service-role only.
- Route reads the stored intent via the service role, resolves intent (with affirmation inheritance),
  and applies state through `chat_apply_state`. Refused/failed updates are reported as
  `stateUpdate: "rejected" | "failed"`; the previous state is kept.
- **Migration status (verified 2026-09-30 against the live database).** The Supabase project is named
  **"Purple Cove Labs Website"** (ref `vmrsgltwsznyfnihfefu`, org "Purple Cove Labs"); the other projects in
  that org are different products.
  - `20260930000000_chat_state.sql` was **already applied** out-of-band (columns, constraints, indexes all
    present) but is **not recorded** in the migration history. Same for the repo's
    `20260920000000_document_uploads.sql` (columns and `site-docs` bucket exist, not in history).
  - `20260930010000_chat_state_hardening.sql` was **applied** on 2026-09-30 (history name
    `chat_state_hardening`, version `20260930135319`). Verified afterwards: `chat_update_state` is gone;
    `chat_apply_state` and `chat_apply_trusted_state` are executable by `service_role` only;
    `chat_state_can_transition` and the internal function are not executable by `anon`/`authenticated`;
    the transition function returns the expected results; a smoke call with an unknown session id
    returns `session_not_found`/`invalid_state` and touches no rows.
  - History drift: applied versions use dashboard/tool timestamps, not the repo filenames, and the history
    has `pin_set_updated_at_search_path` with no repo file. `supabase db push` would try to re-run
    unrecorded migrations; use the MCP/SQL editor or reconcile the history first.
  - Not yet exercised end to end: production deployed this code from `main` on 2026-09-30, but no chat has run against the new functions yet (all existing
    sessions are still `state = 'new'`).
- Requires `SUPABASE_SERVICE_ROLE_KEY` in the server environment; without it state updates report
  `"failed"`. It is set in Production (not in Preview).
- `chat_sessions.qualification` exists but nothing writes it. `booking_confirmed` and `completed` are
  never set by any code. Nothing calls `chat_apply_trusted_state`.
- State is telemetry only: not used by the prompt, tools, `ChatPanel` or the admin panel.

## Intent handling

Deterministic regex over the last message (`lib/chat-state.ts`, classifier unchanged). Outside an active flow, a message that names no
topic continues the stored intent. Inside an active flow (sales / booking / human_handoff) weak keywords do not switch it; asking to
book, asking for a person, or an explicit price question (from booking/handoff) do. Booking and handoff are only detected from a real request:
text after a negation is ignored and plural objects ("agendar citas", "llamadas") do not count (D18). A plan-fit phrase inside booking/handoff does not
(D17: it is usually the goal of the call, and the sales capability cannot show the call button).
On inherited turns the stored state is held. Known limitations: still keyword regex; the first message of a conversation with no keyword
is `unknown`; a genuinely off-topic message inside an active flow keeps that flow. The Step 4 live tests are in docs/TASKS.md
(T3b, T3c). The Step 5 rule is verified offline only.

## UI

- `ChatLauncher` (floating button, lazy-loads) and `ChatPanel` (sessionStorage history, starter chips,
  renders `roi` / `recommend_plan` / `offer_call` actions). It ignores `state`, `intent`, `stateUpdate`.
- Admin `conversaciones` (read-only) now also shows `state`, `intent`, `booking_status`, `handoff_status`, the last error code and the saved qualification (Step 5; not yet seen live).

## Three services, one scope each (D30, 2026-12-23) — deployed

This section supersedes the plan, add-on, order-form, ROI and tool details in the sections above.

- **Source:** `lib/services.ts` (fallback and seed, quiz) + `lib/services-server.ts` (table `services`, 1.2 s timeout;
  a service missing from a successful read is hidden). Example conversations: `lib/scenes.ts`.
- **Public:** new homepage, `/servicios` with comparison table, one template (`components/services/ServicePage.tsx`)
  for the three service pages, one form (`ServiceLeadForm`, `submitServiceLead` → `market_leads`), `/gracias?servicio=`.
  Three presentation PDFs under `public/docs/default/`, served by `lib/docs-server.ts`.
- **Removed 2026-12-23:** the "Cómo trabajamos" PDF and its download (to be rewritten), the old client policy PDF, and the
  old price constants (`lib/tiers.ts`, `lib/addons.ts`). The diagram `FlowScene` stays on Operations.
- **No orders from forms.** Orders are created in the admin from a lead, with payment stages (50/25/25).
- **Admin:** `/admin/servicios` (public content + private prices), `/admin/leads` (market leads, bookings, read-only
  archive of `leads`), `/admin/orders`, Overview.
- **Chat:** recommends a service (`lib/agent/service-rubric.ts`), tool `recommend_service`; no ROI, no prices (the reply
  lint removes amounts). The recommendation is stored in `chat_sessions.flow.recommended_service`.
- **Database (2026-12-23):** both D30 migrations are applied; the old plan and add-on rows, Dominican market prices,
  lead price figures and chat amounts are gone.
- **Pending:** two old PDFs are still public in Storage, `telegram-notify` needs redeploying (it now skips `do` rows),
  private prices are not entered, and nothing was tested against the live site. The chat has no OpenRouter credits (T15).

## Integrations

| Integration | Reality |
| --- | --- |
| Cal.com | Webhook endpoint (`POST /api/webhooks/calcom`) with HMAC-SHA256 signature verification (`CAL_WEBHOOK_SECRET`), idempotent `BOOKING_CREATED`, `BOOKING_RESCHEDULED`, `BOOKING_CANCELLED` sync to `market_bookings` and `market_leads`, and direct `CAL_URL` links. |
| WhatsApp | `wa.me` links and a click-attribution beacon (`/api/go/whatsapp` → `market_leads`). Not connected to chat sessions; no chat handoff channel. |
| Telegram | Alerts for `/servicios` orders, U.S. website leads (`notifyUsWebsiteLead`), Cal.com bookings created/rescheduled/cancelled, and critical webhook errors via `lib/telegram.ts`. Multi-market edge function (`telegram-notify`) also available. |
| Supabase | Anon, cookie and service-role clients; RLS on; migrations in repo (including `20261121000000_crm_calcom_integration.sql`). |
| Kapso | Not present. |

## Portfolio

- `/portafolio` renders the published rows of `portfolio_items` (`getPortfolio`); with no rows it shows the "Casos de éxito
  próximamente" placeholder. Rows are managed in the admin (`/admin/portafolio`).
- Seven project covers (16:9 WebP, real captures of the delivered sites) live in `public/portafolio/`.
  `supabase/seeds/portfolio-snapshots.sql` inserts the seven rows (no results claimed, no links); it must be run once in the
  purpleoryn Supabase project's SQL editor — it was NOT applied from the repo session, and the Supabase connector there
  points at a different project.

## Multi-market Architecture & US Lead Response System Update (2026-11)

- Subdomain routing via `middleware.ts`:
  - `us.purpleoryn.com` rewrites `/` to `/us` with `x-market: us`, `x-market-locale: en`.
  - `ca.purpleoryn.com` rewrites `/` to `/ca`, `ht.purpleoryn.com` rewrites `/` to `/ht`.
  - Default domain `purpleoryn.com` serves the Dominican Republic site.
- **U.S. Market Offer (`/us`)**:
  - Positioned as the **Purple Oryn Lead Response System** for U.S. home-service contractors (HVAC & plumbing, with initial prospecting focus in Dallas–Fort Worth, Texas).
  - Primary Message: "Your Next Customer Shouldn't Have to Wait."
  - Supporting Message: "Capture, qualify, and follow up with potential customers automatically—so your team can focus on delivering great service."
  - Frozen Packages:
    - **Starter — Lead Response Sprint**: $1,250 implementation ($875 deposit, $375 remaining balance before production launch), $297/month ongoing.
    - **Premium — Phone + Web Conversion System**: $2,500 implementation ($1,750 deposit, $750 remaining balance before production launch), $397/month ongoing.
    - Clear disclaimers that third-party telecommunications and carrier usage charges are separate.
  - Components: Dedicated `UsLeadResponseLanding` with interactive HVAC/Plumbing workflow simulation, 5 operational challenge callouts, 4-step solution sequence, 5-step implementation roadmap, 8 accurate FAQs, Cal.com calendar integration (`CAL_URL`), and direct demo request capture wired to `submitMarketOrder` (`market_leads` & Telegram notifications).

## Known gaps / risks

1. Migration history in Supabase is out of sync with the repo (see above); the deployed code that calls
   `chat_apply_state` may not be live yet.
2. `chat_log_message` and legacy `chat_record_outcome` remain callable with the anon key (unchanged).
   `chat_record_outcome` can set `recommended_plan` / `handoff` for any known session UUID. Untouched
   by the stabilization on purpose.
3. Human handoff is a status flag only (`handoff_status = 'requested'`); no notification exists.
4. `handoff_summary` stores the visitor's raw message (≤500 chars) and could contain contact details the
   visitor typed.
5. Two overlapping outcome models (`recommended_plan`/`handoff` and `booking_status`/`handoff_status`).
6. Concurrent requests on one session can interleave state writes (last write wins under the row lock).
7. Four old local worktree folders still hold legacy branches with uncommitted work (feat/presencia-digital-express, feat/purpleoryn-rebuild,
   fix/header-tablet-overflow, claude/como-trabajamos-road-page-d93721). Nothing was deleted; they are outside this repo's main history.
8. Sonnet 5.5 and `gpt-4.1-mini` were tried and rejected (D19); production runs the default `openai/gpt-4o-mini`. A stronger runtime model has not been adopted: with `AI_MODEL` unset OpenRouter uses the default `openai/gpt-4o-mini`, which sometimes ignores
   prompt ordering rules. T9c is complete. The rotated OpenRouter key is live in production (TASKS.md T10).

## 2026-12-24 — UI changes (D31), deployed (c36ccb5)

Light/dark toggle in the DR header, purple dark palette, home hero scene (`components/home/HeroScene.tsx`), seven illustrated screens on
`/oryn-operations` (`components/services/FlowMock.tsx`). Migration `20261223000200_operations_listing_site_copy.sql` was applied and verified on 2026-12-24.
Christmas images shrunk to 192px WebP (originals in `brand/logo/seasonal/`). Known speed issue, not fixed: every page renders per request because the root layout reads `headers()`.

## 2026-12-24 — Caching and interaction pass (D32), deployed

Dominican pages and `/us` are static with a 5-minute refresh; darker dark palette; springy hover and press feedback (`.press` in `app/globals.css`,
`components/motion/PressFeedback.tsx`).

## 2026-12-25 — Conversion pass, phase 1 (D33), deployed (440eec2)

This section supersedes the chat UI, home page and form details above.

- **Website chat is off** (`SHOW_CHAT` in `lib/site.ts`): no button, `/api/chat` returns 404. Admin conversations remain as history.
- **WhatsApp leads** in the header, heroes, closing block, quiz result, "Cómo trabajamos" and the phone bar (`StickyCta`, now also on the home page).
- **Home** shows available services only, plus one "Próximamente" link. `getServices()` lists available services first.
- **Services** have a `descriptor` in `lib/services.ts`, shown beside the name.
- **Form:** name, WhatsApp, type of business, optional message. Older answers still show in `/admin/leads`.
- **`/como-trabajamos`:** all seven steps are written out; the road is measured from the icons and never crosses the text.
- `/api/go/whatsapp` now logs insert errors, which Supabase returns instead of throwing.

## 2026-12-26 — How payment works (D34)

- `/oryn-presence` and `/oryn-operations` show "Cómo se paga" (`components/services/ServicePayment.tsx`) after "Incluido cada mes": one setup payment split 50/25/25,
  then a fixed monthly fee, with no amounts. Hidden while a service is coming soon. The FAQs have a matching "¿Cómo se paga?".
- The split on the page is fixed text. The admin's "Payment split %" is private and does not change it.

## 2026-12-25 — Loading speed pass

- Google Tag Manager loads after the page is finished and idle (`lazyOnload`), on every market. It was the largest single block of the main thread.
- Service heroes, the `/servicios` intro and the service cards move in but no longer fade from transparent, so their text shows before JavaScript runs.
- Service photos: 1280px for heroes (`image`), 960px for cards (`imageSmall`). The originals are in git history (440eec2).
- The endless animations were measured (56 to 58 fps with them, 60 without) and left alone.
