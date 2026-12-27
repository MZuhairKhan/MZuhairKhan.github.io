# Content checklist

Tick a box when that item is fully done. Paths are relative to the repo root.

---

## 1. Detail stubs

Every role/award below has a dedicated `…/<slug>` page. For each stub you can:
- **Photos** — drop image files in the listed `public/…` folder, then add them to that entry's
  `images` array as `{ src: '/folder/file.jpg', alt: '…', caption: '…' }` (alt required, caption optional).
- **Detail** — the lead paragraph; separate paragraphs with a blank line. Items marked **⚠ verify**
  contain wording I drafted/extrapolated — please confirm or correct.

### Experience — data: `src/data/experience.ts` · photos → `public/experience/`

- [ ] **Data Engineer** — `/experience/lifeline-data-engineer` — ended Sep 2026 · photos: _none_ · detail: drafted (expand if you like)
- [ ] **Trainee · Harbor by AaltoES** — `/experience/lifeline-trainee` — photos: _none_ · detail: drafted (expand if you like)
- [x] **Research Trainee · VTT** — `/experience/vtt-research-trainee` — photos: ✅ Q50 launch · detail: ✅ confirmed Dec 2026
- [x] **Research Assistant · Pico Group** — `/experience/pico-research-assistant` — photos: ✅ ×2 · detail: ✅ confirmed Dec 2026

### Leadership — data: `src/data/leadership.ts` · photos → `public/leadership/`

- [x] **Founder & Organiser · Aalto Quantum Journal Club** — `/leadership/aalto-quantum-journal-club` — ended Dec 2026 · photos: ✅ session · detail: ✅
- [ ] **Vice Chair · AaltoAI** — `/leadership/aaltoai-vice-chair` — ended Dec 2026 · photos: ✅ event · detail: two bullets (add event names or numbers if you like)

### Awards — data: `src/data/achievements.ts` · photos → `public/awards/`

- [x] **Deep Dive 2026 · PrinSys** — `/awards/mimir-deep-dive-2026` — photos: ✅ team · detail: ✅
- [ ] **Deep Dive 2024 · Mimir** — `/awards/mimir-deep-dive` — photos: ✅ ×2 (win + presenting) · detail: ✅
- [ ] **Dash Hackathon 2023** — `/awards/dash-hackathon-2023` — photos: ✅ ×1 (stage) · detail: ✅

> To give any other award its own stub: add `slug`, `detail`, and `images` to its entry in
> `achievements.ts` — the card will automatically link to `/awards/<slug>`.

---

## 2. Other content

- [ ] **Poster session** (talks) — not added yet (no details). When ready, add it to `src/data/talks.ts`
  (id, venue, event, title, role, description, date, location, an `image` in `public/thumbs/`, links) and
  tell me which experience role it relates to so I can cross-link it.
- [x] **Bachelor's thesis body** — real abstract and results are in place.
- [x] **Unction thumbnail** — now the Junction Quantum Hack banner.

## 3. Project logos (event/hackathon cards)

Wired (logo plate on the card): **Harbor**, **Womanium Hackathon — IQM Challenge**,
**IonQ Challenge** (MIT iQuHACK + IonQ), **Classiq Challenge** (MIT iQuHACK + Classiq). Two still need a clean asset —
drop a square PNG/SVG in `public/logos/` and tell me, or I'll wire it:

- [x] **Junction** — the Junction Quantum Hack banner you linked is now the project card thumbnail (it's an 8:5 banner, so used full-bleed rather than on the small logo plate).
- [x] **IMC Prosperity** — the Prosperity 3 banner you linked is now the Alphapolis card thumbnail.

---

## 4. Done (recent)

- [x] Projects all set to **archived except Pause**.
- [x] DAQC-VQE renamed to **Womanium Hackathon — IQM Challenge**.
- [x] **Alphapolis** project added (IMC Prosperity 3) and linked from the IMC award.
- [x] **Lifeline Data Engineer** detail rewritten from the Harbor poster (company-specific names removed).
- [x] **Award stubs**: thumbnail shown full-width at the top, extra photos directly under, not repeated. Dash photo added; Dash + Deep Dive have stubs.
- [x] **IBM Quantum Challenge** split into Fall 2022 + Spring 2023 (Credly badges) — moved to the certifications row.
- [x] **QSilver** & **QBronze** split out (renamed, QWorld seal badges, linking to the full diplomas) — in the certifications row.
- [x] Quantum ML Battle talk — full details from the ad; poster shown **uncropped at 1:1**.
- [x] Introduction to Helmi talk — real ENCCS podium photo.
- [x] Quantum ML Battle year confirmed: **May 2024**.
- [x] Junction Quantum Hack — "Main Stage" → **"Top 5"** (achievement + project).
- [x] IQM — real Womanium/IQM certificate as the card image.
- [x] QuEra — Intro to Programming with Neutral Atoms — added as a credential.
- [x] **Certifications row** on the awards page — 5 Credly badges (Quantum Business Foundations,
  Variational Algorithm Design, Basics of Quantum Information, Quantum-Safe Cryptography,
  Qubit × Qubit Winter School) with official logos + "Verify on Credly" links.
- [x] IBM Quantum Challenge — "Verify on Credly" link.
- [x] Harbor logo nested under Lifeline; Pico penguin nested under Aalto.
- [x] Company/award logos sit on the page background (no white card).

- [x] **AaltoAI and Aalto Quantum Journal Club photos** — one each, Dec 2026. To add more, use `heroImage` and `images` in `src/data/leadership.ts` (hero plus at most six, captioned with event and date). Originals in `Reference/photos/`, resized to ~1600 px.
