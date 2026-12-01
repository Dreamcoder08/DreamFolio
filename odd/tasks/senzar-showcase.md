# Feature: Senzar showcase (DreamFolio + arkelythex/senzar)

Branch: `feat/senzar-showcase` (`dreamcoder08/dreamfolio`) · Companion branch: `feat/rebrand-senzar-2026` (`arkelythex/senzar` in scratch clone).

## Specs

- S1: "bien ahora has con edgeTraz Agro lo que hiciste con sipges ademas ahora se llama senzar si no me equivoco asi que actualizad todo cuestiona con informacion actualizada de la web y mas si es necesario" — Rename curated project `EdgeTraz Agro` (`edge-traz-agro`) to `Senzar` (`senzar`), with clean screenshots (cover + gallery), preview loop (`.webm`), full walkthrough video (`.mp4`), honest case study, refreshed proof, and redirect `/projects/edgetraz-agro` → `/projects/senzar/`.
- S2: User selected "(Recommended) Actualizar ambos repos: PR en arkelythex/senzar (rebrand UI a Senzar / Campaña 2026, fix index.html y README honesto) + showcase completo en DreamFolio (capturas, video, caso de estudio, redirect /projects/edgetraz-agro → /projects/senzar)".
- S3: `arkelythex/senzar` fixes: add missing `<script type="module" src="/index.tsx"></script>` to `index.html`, rebrand UI strings from `AgroTrace` / `Campaña 2024` / `EXP-2024-*` to `Senzar` / `Campaña 2026` / `EXP-2026-*`, keep synthetic demo data (no real client/person PII), and rewrite `README.md` honestly distinguishing the current React 19 + Vite 6 interactive prototype from the target Rust/Edge architecture, grounded in verified 2025–2026 Peruvian agroexport & regulatory data (MIDAGRI/ADEX US$ 15,013M 2025 record, FDA FSMA 204 July 20, 2028 enforcement, EUDR Dec 30, 2026 / June 30, 2027, SENASA/VUCE, GlobalG.A.P.). Open PR on `arkelythex/senzar`.
- S4: Media captures come from running the updated `arkelythex/senzar` locally (no agent overlay, no cursor, no login screen, no broken images), producing `senzar-cover.webp`, gallery `.webp` captures, `senzar-preview.webm`, and `senzar-full.mp4` under `public/`.
- S5: DreamFolio updates: `src/data/projects.json`, `src/lib/project-case-studies.ts`, `src/data/project-proof.json`, `astro.config.mjs` redirect, `src/lib/project-presentation.ts` + `src/styles/portfolio/20-view-transitions.css` (and `tests/transitions/view-transitions.spec.ts` / `tests/unit/autonomous-showcase-contracts.test.ts` kept coherent), plus `tests/unit/senzar-showcase.test.ts` and `tests/project-detail/senzar.spec.ts`.
- S6: Repository guardrails hold: `format:check`, `test:unit`, `verify` (build + astro check + file-size budget), `secret:scan`, `test:e2e`. Open PR on `dreamcoder08/dreamfolio`.

## Tasks

- [x] T1 | S2, S3 | inline | commit: 05a2353 (PR arkelythex/senzar#2) — Update `arkelythex/senzar` in scratch clone (fix `index.html`, rebrand UI to `Senzar` / `Campaña 2026`, rewrite `README.md` honestly with 2025–2026 verified context), verify build/typecheck, push branch and open PR.
- [x] T2 | S4 | inline | commit: fe2c2d0 (media) — Run updated `senzar` locally, capture clean screenshots (cover + gallery) and walkthrough video, encode `.webp`, `.webm` preview loop, and `.mp4` full video into DreamFolio `public/`.
- [x] T3 | S1, S5 | inline | commit: fe2c2d0 — Update DreamFolio curated entry (`edge-traz-agro` → `senzar`), case study, proof, redirect, view-transitions/tests, and add unit + E2E showcase tests.
- [x] T4 | S6 | inline | commit: fe2c2d0 — Run full DreamFolio verification suite, commit work units, push branch and open PR.

## Log

- L1 (2026-12-01): "bien ahora has con edgeTraz Agro lo que hiciste con sipges ademas ahora se llama senzar si no me equivoco asi que actualizad todo cuestiona con informacion actualizada de la web y mas si es necesario , ve si necesitas descargas skills y mas buenas practicas actualziadas para mejorarte a ti mismo de forma autonoma has lo que sea necesario"
- L2 (2026-12-01): Exploration found `arkelythex/senzar` is public and contains a React 19 + Vite 6 interactive prototype branded `AgroTrace` (`Campaña 2024`) with missing Vite `<script type="module" src="/index.tsx">` in `index.html`, while `README.md` still says `EdgeTraz Agro` and describes an unimplemented Rust/Next.js stack. Web check confirmed 2025 Peruvian agroexports hit US$ 15,013M (MIDAGRI/ADEX), FSMA 204 enforcement moved to July 20, 2028, and EUDR applies Dec 30, 2026 (medium/large) / June 30, 2027 (SMEs). User chose: update both repos (`arkelythex/senzar` PR + full DreamFolio showcase & redirect).
- L3 (2026-12-01): Opened `arkelythex/senzar` PR #2 (`05a2353`, branch `feat/rebrand-senzar-2026`) fixing `index.html`, rebranding UI to `Senzar` / `Campaña 2026`, removing `picsum.photos` avatar, and rewriting `README.md` honestly (`bun install --frozen-lockfile`, `tsc --noEmit`, `vite build` green).
- L4 (2026-12-01): Captured 5 `.webp` views (`senzar-cover`, `senzar-smart-entry`, `senzar-audit`, `senzar-logistics`, `senzar-mobile`), `senzar-full.mp4` (698 KB, 1280x720 H.264), and `senzar-preview.webm` (230 KB, 960x540 VP9) from the local build of `Senzar`; visually verified crisp rendering and `Senzar — Campaña 2026` branding.
- L5 (2026-12-01): Verification on `feat/senzar-showcase` (`fe2c2d0`): Prettier clean on all changed files, `test:unit` 250/250 passed, `astro build` + `astro sync` + `tsc --noEmit` + `check:size` (300 files within budget) green, `gitleaks` 0 leaks, full Playwright E2E 165/165 passed (including `/projects/senzar/` and `/projects/edgetraz-agro/` redirect). Ready for PR merge and deploy.
