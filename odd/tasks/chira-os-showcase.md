# Feature: CHIRA OS showcase (DreamFolio)

Branch: `feat/chira-os-showcase` · Repo: `dreamcoder08/dreamfolio` · Source: `Dreamcoder08/chira-os` (`main`).

## Specs

- S1: "bien ahora con chira-os" — Promote `Dreamcoder08/chira-os` (**CHIRA OS · Guardian**) to a curated project in DreamFolio (`/projects/chira-os/`) with clean authenticated captures (cover + 4 gallery `.webp`), 1080p30 H.264 walkthrough video (`chira-os-full.mp4`), 720p30 VP9 2-pass preview loop (`chira-os-preview.webm`), honest case study, proof entry, and shared-art view transitions.
- S2: Replace the old `public/images/repos/custom/dreamcoder08-chira-os.webp` (which showed an agent overlay, cursor, and login screen) with the clean authenticated cover. No login screen, no cursor, no agent overlay, and no real PII appear in any published media.
- S3: Respect CHIRA OS's explicit scientific/clinical disclaimer: never claim automated Fusarium R4T diagnosis (`"sin diagnóstico automático"`, `"una fotografía no confirma una enfermedad"`). All demo entities are explicitly synthetic (`Asociación Chira · Demo`, `La Ribera · Demo`, `Los Mangos`, `El Palmar`).
- S4: Videos follow `pattern/showcase-video-encoding`: lossless Retina 2x PNG frames (`3072×1728`) → `ffmpeg` Lanczos downscaling to 1080p30 H.264 High CRF 17 (`bt709`, `+faststart`) and 720p30 2-pass VP9 CRF 22 (`bt709`), visually verified from extracted frames.
- S5: Repository guardrails hold: Prettier, unit tests, `astro build` + `astro sync` + `tsc --noEmit` + `check:size`, `gitleaks`, Playwright E2E, CI + Lighthouse, merge, and live GitHub Pages check.

## Tasks

- [x] T1 | S2, S3, S4 | inline | commit: 6cdf285 (media) — Boot `apps/web` of `Dreamcoder08/chira-os` with synthetic authenticated API fixtures, capture lossless Retina 2x PNGs across all authenticated views (Parcelas, Mapa MapLibre, Inspecciones/Revisión, Nueva inspección, Mobile), encode `.webp` + 1080p H.264 + 720p VP9 2-pass, and replace the old custom cover.
- [x] T2 | S1, S3, S5 | inline | commit: 6cdf285 — Add curated `chira-os` entry to `projects.json`, extract case study data to `src/data/project-case-studies.json` (keeping `src/lib/project-case-studies.ts` under 200-line budget), add proof in `project-proof.json`, shared-art transitions in `project-presentation.ts` + `20-view-transitions.css`, and add unit + Playwright E2E tests.
- [x] T3 | S5 | inline | commit: 6cdf285 — Run full verification (Prettier, unit, build + tsc + check:size, gitleaks, Playwright E2E), commit work units, push and open PR.
- [ ] T4 | S1-S5 | inline | commit: pending — Confirm CI + Lighthouse green, merge PR, confirm GitHub Pages deploy and live `/DreamFolio/projects/chira-os/`.

## Log

- L1 (2026-12-01): "bien ahora con chira-os"
- L2 (2026-12-01): Mapped `Dreamcoder08/chira-os` (`main`): hexagonal modular monolith (React 19 + Vite 8 + Tailwind 4 + TanStack Query + Dexie IndexedDB + MapLibre GL local-only cartography; Fastify 5 + TypeBox + Sharp WebP/EXIF strip; pg-boss outbox worker; PostGIS 17 forced RLS with 3 DB roles + Better Auth + distroless runtime). Existing custom repo cover had an agent overlay, cursor, and login screen; replacing it with clean authenticated synthetic demo captures.
- L3 (2026-12-01): Built `apps/web` from `Dreamcoder08/chira-os`, intercepted API with synthetic Valle del Chira fixtures (`Asociación Chira · Demo`, 4 parcels, 5 inspections, coordinator role), captured lossless Retina 2x PNGs, encoded 5 `.webp` views (and replaced `public/images/repos/custom/dreamcoder08-chira-os.webp`), `chira-os-full.mp4` (1920×1080@30fps H.264 High CRF 17, 956 KB), and `chira-os-preview.webm` (1280×720@30fps VP9 2-pass CRF 22, 547 KB).
- L4 (2026-12-01): Extracted case study data to `src/data/project-case-studies.json` so `src/lib/project-case-studies.ts` stays at 31 lines (budget 200). Verification on `feat/chira-os-showcase` (`6cdf285`): Prettier clean, unit tests 254/254 passed, `astro build` (16 pages) + `astro sync` + `tsc --noEmit` + `check:size` (306 files within budget) green, `gitleaks` 0 leaks, focused Playwright E2E 12/12 passed.
