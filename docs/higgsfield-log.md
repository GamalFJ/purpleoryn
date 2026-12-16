# Higgsfield generation log

Owner-approved cap for this task: **67 credits** (2026-12-15). Board: "Oryn Operations: holiday push" (canvas 7737ca5a).

| # | Date (UTC) | What | Model / settings | Credits (quoted) | Result |
|---|---|---|---|---|---|
| 1 | 2026-12-16 01:48 | Home hero ambient loop, Santo Domingo waterfront at dusk | seedance_2_5, t2v, 16:9, 5 s, 720p, no audio | 35 | **Failed** ("Generation Failed", request b01c6e0f). Refund not confirmed: usage report returned nothing |
| 2 | 2026-12-16 01:48 | Service image: Oryn Presence (storefront, owner at laptop) | gpt_image_2_6, 4:3, 2k, quality low | 1.25 | OK → `public/media/services/oryn-presence.webp` |
| 3 | 2026-12-16 01:48 | Service image: Oryn Responde (phone with message bubbles) | gpt_image_2_6, 4:3, 2k, quality low | 1.25 | OK → `public/media/services/oryn-responde.webp` |
| 4 | 2026-12-16 01:48 | Service image: Oryn Operations (technician in van with tablet) | gpt_image_2_6, 4:3, 2k, quality low | 1.25 | OK → `public/media/services/oryn-operations.webp` |
| 5 | 2026-12-16 02:07 | Home hero loop, retry (owner approved), city name removed from prompt | seedance_2_5, t2v, 16:9, 4 s, 720p, no audio | 28 | **Failed** ("Generation Failed", request f2845f81). Empty job id, same as #1 |

Spent: 3.75 confirmed, plus up to 63 if both failed videos were charged (66.75 worst case, under the 67 cap). Both failures returned an empty job id, which suggests the job never started. No further retries without the owner.

Hero video used instead: made locally with ffmpeg from photo-5 (no credits). WebM 1.05 MB, MP4 1.07 MB, 16 s loop.

Not generated here (already on the board, downloaded at no cost): photo-1 to photo-5 → `public/media/oryn-operations/`.

Note: draft-then-upscale is not available through the board tools, so the video was requested at 720p directly. A first board
attempt defaulted the images to `imagegen_2_0` at 7 credits each; those nodes were removed before running (nothing charged).
