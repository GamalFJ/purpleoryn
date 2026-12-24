# Oryn Presence — Product

Source of truth for *what the product is*. Everything here was verified against the
repository on 2026-09-30. Where something is a rule or intent rather than something
in code, it says so. Implementation status lives in [CURRENT-STATE.md](CURRENT-STATE.md).

## Context

- **Purple Cove Labs (PCL)** is a solo-founder web + AI studio (founder: Gamal Jastram).
  Identity constants live in `lib/site.ts` (name, phone, email, service area, Cal.com link).
- **Oryn Presence** is the AI-powered digital-presence productized service PCL sells.
  This repository (`purpleoryn`, deployed at `purpleoryn.com`) is its marketing site,
  order flow, admin panel and the **Oryn** chat assistant.
- Service area on the live site: Santo Domingo, Santo Domingo Este, Santo Domingo Oeste
  (`SITE.serviceAreas`). PCL is set up as a service-area business; no street address is published.

## What is sold

Three independent services with one scope each (D30): Oryn Presence, Oryn Frecuente ("Próximamente") and Oryn
Operations. The public copy lives in `lib/services.ts` and the `services` table. **Prices are private** (table
`service_private`, edited in the admin) and appear nowhere in the repository or on the site. Projects are paid
50% / 25% / 25%.

Rules that must hold everywhere:

- Currency is written with the `RD$` prefix and no space; decimals are kept exactly.

## The Oryn conversational AI

**One conversational system**, not several bots. It is the chat widget on the public site
(`ChatLauncher` → `ChatPanel` → `POST /api/chat`), backed by one prompt, one tool set and one
conversation store (`chat_sessions` / `chat_messages`).

Product intent: that single system has four capabilities.

| Capability | What it means | Status |
| --- | --- | --- |
| AI Receptionist | Greets, answers questions from approved facts (plans, pricing, FAQ, process) | Implemented in code (Step 5 receptionist capability: approved facts only, no call button); live check pending |
| AI Sales Agent | Qualifies the visitor, runs the ROI method, recommends one plan | Implemented: sales capability with `calculate_roi`, `recommend_plan`, `record_qualification`; Autoridad opens the call booking |
| AI Booking Agent | Offers the free 20-minute call | Partial: booking capability with `offer_call` (Cal.com link only; never claims a booking); no availability lookup, booking creation or confirmation |
| Human Handoff | Routes the visitor to a person | Minimal: handoff capability points to WhatsApp and the call; intent/status recorded; never claims anyone was notified; no alert or notification tool |

These are capabilities of the one system — not separate agents, APIs, databases or widgets.

## Language and content rules

- **Client-facing AI output is Dominican Spanish** ("usted", warm, direct, no emojis, short
  replies). The system prompt is written in English and instructs Spanish output.
- **Admin and developer-facing content stays in English** (admin panel labels for
  conversations are currently English; code, comments, docs and logs are English).
- **Never invent business information** — no prices, discounts, delivery times, guarantees,
  results, client names, addresses or hours that are not in the prompt's approved facts.
  When a fact is missing the assistant says it will confirm on the call or points to WhatsApp.
- The assistant does not collect phone numbers, emails or payment details in chat; the plan
  form and the call collect contact details.

## Multi-market note

The database has a `markets` table (`do`, `us`, `ca`, `ht`) and middleware routes by host,
but only `do` (Dominican Republic) is live: `READY_MARKETS = {"do"}`; other hosts redirect to
`/coming-soon`. The chat and all customer copy are Dominican-market only today.

## Out of scope for the product today

Not built (see [ROADMAP.md](ROADMAP.md)): WhatsApp-native conversations, a Cal.com webhook or
API integration, human-handoff notifications, an orchestration layer, Kapso.
