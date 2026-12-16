# Plan: Oryn Operations page + home section, hero video (DR site)

Date: 2026-12-15. Replaces the earlier "La Cove, viva" full-redesign plan, which the owner cancelled.
Source of truth for Oryn Operations: `oryn-operations-brief.md` (owner's Desktop, Oryn Operations folder).

**Scope now**
1. Home hero: one Higgsfield video as the background. Copy, buttons, founder photo logic and Ajustes fields unchanged.
2. `/oryn-operations`: new page, 10 sections, copy word for word from the brief.
3. Home: new Oryn Operations section right after Oryn Responde.
4. Nav: "Oryn Operations" in header, mobile menu, footer. Nothing removed.
5. Images (no video) illustrate the page sections and the service items.

**Not in scope:** the token/type/motion-library overhaul, GSAP/Lenis/OGL, inner-page restyles, Syne, season refactor, us/ca/ht, the Oryn chat assistant, Supabase `tiers`/`addons`, `/servicios` form, ROI calculator.

**Prices:** no Oryn Operations price anywhere in the repo, config, JSON-LD, metadata, OG images or committed docs. No `showPrices` flag, no founding block, no campaign strip. A repo search found none added so far. The Dia1 to Dia5 post copies were deleted from `_oryn-operations-assets/` (originals on the Desktop untouched).

---

## 0. Open questions (one round)

| # | Question | My recommendation |
|---|---|---|
| Q1 | **Which hero gets the video:** the home hero, or the `/oryn-operations` hero? | Home hero. The page hero uses photo-1 (technician), which already fits the H1. |
| Q2 | **"Illustrate each service":** the five items in "Lo que hace por su negocio" (one image each), or the three services in the comparison (Presence, Responde, Operations)? | The five items. Each card gets a dimmed photo behind the text. See §3. |
| Q3 | **Cal.com for DR:** `CAL_URL` and `CAL_URL_US` in `lib/site.ts` are the same US demo event (`purple-oryn-free-15-minute-lead-response-demo`). Which event should DR visitors get for "Agendar asesoría"? | Your call. The brief says not to guess, so I can't ship without it. |
| Q4 | **Branch:** the old brief said `redesign/cove-motion`; your rules say `main` only. | Build in this worktree, commit to `main` only when you say. |
| Q5 | **Video resolution vs budget** (see §2). | 480p, 5 s, under a dark overlay. |

**Answers (owner, 2026-12-15):** Q1 home hero. Q2 the three services: one image each for Oryn Presence, Oryn Responde and Oryn Operations (the comparison section, and the home teasers where they appear); the five "Lo que hace" cards stay text. Q3 DR Cal.com event: `https://cal.com/purple-cove-labs/20-min-cafe-virtual`, applied to the Oryn Operations links only (the rest of the DR site keeps its current link unless the owner says otherwise). Q4 build here, commit to `main` on request. Image count is now 3, not 5. Higgsfield cap approved: **67 credits**, hero video at 720p. Build status and spend: `docs/higgsfield-log.md` and `docs/CURRENT-STATE.md`.

---

## 1. Build

**Config:** `lib/oryn-operations.ts`, matching `lib/oryn-responde.ts`: copy, five items, flow steps, how-it-works steps, system/team columns, chips, 3 plans with features (brief §6), small print, comparison rows, FAQ, `pdf: null`, image paths. No price fields of any kind.

**Page `/oryn-operations`** (`app/oryn-operations/page.tsx` + `components/oryn-operations/*`), DR only, reusing `Header`, `Footer`, existing buttons, `Reveal` and tokens:

| # | Section | Visual |
|---|---|---|
| 1 | Hero | photo-1 (technician) right/behind, Deep Cove gradient over it |
| 2 | Problem | photo-2 (phone with unread bubbles) |
| 3 | Lo que hace | five cards, each with its own background image (§3) + note "El alcance de cada función depende del plan." |
| 4 | Así viaja una solicitud | sticky column, 7 steps light up on scroll (framer-motion `useScroll`), generic mock request card, caption "Ejemplo ilustrativo". No names, phones, prices or times |
| 5 | Cómo funciona | photo-4 (owner + laptop), 3 steps joined by a line that draws on scroll |
| 6 | Usted sigue al mando | two columns, "El sistema" / "Su equipo" |
| 7 | Para quién | 4 chips |
| 8 | Planes | 3 cards, Growth gold border + "Recomendado", each "Precio en asesoría" + WhatsApp ORYN button; text and small print under the cards |
| 9 | Comparación + FAQ | 3 rows (Presence → `/servicios`, Responde → `/oryn-responde`, Operations marked current); FAQ accordion |
| 10 | CTA final | photo-5 (waterfront at dusk) |

PDF card component renders only when `pdf` is set (renders nothing today).

**Home section** `components/home/OrynOperationsSection.tsx`, after `OrynRespondeShowcase`: photo-3 (violet waves) as background, copy + checklist + note + 2 buttons.

**Look:** Deep Cove base, gold and mint accents, gold on Growth. Calmer than Oryn Responde. framer-motion only (already installed); no new libraries.

**Links/analytics:** WhatsApp `https://wa.me/18096034113?text=ORYN`; Cal via `calUrl(…, "Consulta sobre Oryn Operations")` once Q3 is answered; existing `whatsapp_click` and Cal tracking with locations `home_oryn_operations`, `oryn_operations_hero`, `oryn_operations_plans`, `oryn_operations_final`.

**SEO:** `pageMetadata()` with the brief's title/description, canonical, `opengraph-image`/`twitter-image` following `/oryn-responde`, sitemap entry, new `serviceSchema()` (areaServed from `SITE.serviceAreas`, no offers/price), FAQPage JSON-LD.

**Hero video:** `HeroVideo` client component behind the existing hero content. `<video autoplay muted loop playsinline preload="none">` with a WebP poster (first frame), loaded after first paint, dark gradient overlay for text contrast. Mobile: same file, cropped with `object-cover`. Files in `public/media/hero/` (`hero.webm` + `hero.mp4`, target under 1.5 MB, via ffmpeg). Per your standing preference it is not gated on reduced motion.

**Image processing:** every image (the 5 board photos + new ones) converted to WebP with ffmpeg, about 1600 px longest edge, into `public/media/oryn-operations/`. Raw files stay in the git-ignored folders.

---

## 2. Higgsfield: quote (nothing generated)

Cap: **30 credits total**, retries included. Quotes from `estimate_video_cost` / `estimate_image_cost` with model `auto` today:

| Item | Model (auto) | Settings | Credits |
|---|---|---|---|
| Hero video | seedance_2_5 | 16:9, 5 s, **480p** | 15 |
| Hero video (alt) | seedance_2_5 | 16:9, 4 s, 720p | 28 |
| Hero video (alt) | seedance_2_5 | 16:9, 5 s, 720p | 35 (over cap) |
| Still image | gpt_image_2_6 | 16:9, 2k | 1.75 each |
| Still image | gpt_image_2_6 | 16:9, 1k | 1 each |

**Recommended spend**

| Item | Credits |
|---|---|
| 1 hero video, 480p, 5 s | 15 |
| 5 images, 2k, one per "Lo que hace" item | 8.75 |
| **Subtotal** | **23.75** |
| Reserve for one image retry (or two) | up to 6.25 |
| **Ceiling** | **30** |

The video cannot be retried inside the cap. If the first take is bad, I stop and ask.
720p (28) leaves room for only one 1k image and no retry, so the five section images would have to reuse the board photos.

**Trade-off at 480p:** soft on a large desktop screen. Behind a dark overlay, as a slow ambient loop with no faces or text, it reads as texture. That is the look I'd go for: slow camera drift over Santo Domingo at dusk in violet light, no people, no text, no logo, no Oryn.

**Image prompts (one per item, no text, no logos, no real people's faces up close, Deep Cove/violet light, Dominican home-services setting):**
1. Responde a sus clientes: phone on a van dashboard, abstract incoming-message glow
2. Captura y califica cada solicitud: clipboard and tablet with blank organized cards on a workbench
3. Agenda citas y envía recordatorios: wall calendar and tools in a small service-company office
4. Da seguimiento a las cotizaciones: folder of quotes beside a laptop, soft violet lamp light
5. Le envía reportes y alertas: owner glancing at a phone notification on a job site, back to camera

Every generation will be logged in `docs/higgsfield-log.md` (call, model, settings, credits). Nothing is generated until you say "yes, 23.75" (or another total up to 30).

---

## 3. Build order (after your green light)

1. `lib/oryn-operations.ts` + nav links
2. Home section
3. `/oryn-operations` sections 1 to 10, SEO, sitemap, OG images
4. Higgsfield generations (after your yes) → ffmpeg → wire images and hero video
5. `npm run typecheck` + `npm run lint`; update `docs/CURRENT-STATE.md` and `docs/DECISIONS.md`
6. Your manual checklist

---

## 4. Copy issues noticed (not changed)

- `lib/oryn-responde.ts` `positioning` (also the `/oryn-responde` meta description) uses tú: "tus clientes … te ayuda … cuando estás ocupado".
- `lib/seasonal.ts` greeting: "Felices fiestas te desea Purple Cove Labs" uses tú.
- `WhatsAppMock`: "¿Te lo reservo?", "Te esperamos." (the business talking to its own customer, arguably fine).
