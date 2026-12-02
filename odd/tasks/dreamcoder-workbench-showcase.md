# Feature: Dreamcoder Workbench showcase (DreamFolio)

Branch: `feat/dreamcoder-workbench-showcase` · Repo: `dreamcoder08/dreamfolio` · Source: `Dreamcoder08/Dreamcoder-Workbench` (`main`).

## Specs

- S1: "muy bien ahora con dreamcoder workbench" — Upgrade `dreamcoder-workbench` to a full SIPGES/Senzar-grade showcase: crisp cover + 4 gallery captures (`.webp`), 1080p30 H.264 walkthrough video (`dreamcoder-workbench-full.mp4`), 720p30 VP9 2-pass preview loop (`dreamcoder-workbench-preview.webm`), and an evidence-backed case study with verified metrics.
- S2: All claims and visuals must come directly from verified `Dreamcoder08/Dreamcoder-Workbench` repository evidence: real `dreamcoder.webp` (Herdr + Gentle Shell OLED cockpit), exact `tokens.json` palette (Dark OLED `#000000` 16.83:1, Light Cocoa/Lúcuma `#f9f6f2` 16.30:1, Dusk `#ebe4d6`, WCAG 2.2 + APCA contrast floors), verbatim `DREAMCODER_OPERATOR_REPORT.md` Control Center TUI/CLI contracts (24 subcommands, 13 versioned JSON contracts), 45+ renderers, 22 GNU Stow overlay packages, 120 test files (Python 3.11–3.14, ≥80% coverage, `mypy --strict`, `ruff`, `shellcheck`, BATS), and 5 ADRs.
- S3: Videos follow `pattern/showcase-video-encoding`: lossless Retina 2x PNG frames (`3072×1728`) → `ffmpeg` Lanczos downscaling to 1080p30 H.264 High CRF 17 (`bt709`, `+faststart`) and 720p30 2-pass VP9 CRF 22 (`bt709`), visually verified from extracted frames.
- S4: Preserve `SHARED_ART_PROJECT_IDS` (`dreamcoder-workbench` stays in shared art transitions), strict CSP, Prettier, unit tests, Playwright E2E, file-size budget, and `gitleaks`.

## Tasks

- [x] T1 | S2, S3 | inline | commit: 93b8fd3 (media) — Generate cover + 4 gallery `.webp` captures and encode 1080p H.264 + 720p VP9 2-pass videos from lossless Retina 2x frames; visually verify extracted frames.
- [x] T2 | S1, S2, S4 | inline | commit: 93b8fd3 — Update `src/data/projects.json` and `src/lib/project-case-studies.ts`, and add `tests/unit/dreamcoder-workbench-showcase.test.ts` and `tests/project-detail/dreamcoder-workbench.spec.ts`.
- [x] T3 | S4 | inline | commit: 93b8fd3 — Run full verification (Prettier, unit, build + tsc + check:size, gitleaks, Playwright E2E), commit work units, push and open PR.
- [x] T4 | S1-S4 | inline | commit: 291f83d (merge #146) — Confirm CI + Lighthouse green, merge PR, confirm GitHub Pages deploy and live `/DreamFolio/projects/dreamcoder-workbench/`.

## Log

- L1 (2026-12-01): "muy bien ahora con dreamcoder workbench"
- L2 (2026-12-01): Mapped `Dreamcoder08/Dreamcoder-Workbench` (`main`): real hero `dreamcoder.webp` (1884×978 Herdr + Gentle Shell OLED cockpit), Python 3.11–3.14 `dreamcoder-theme` engine with 45+ renderers from `tokens.json` (Dark/Light/Dusk + WCAG 2.2/APCA floors), 22 GNU Stow overlay packages, 24 CLI subcommands, 13 versioned JSON Control Center contracts, Go Bubbletea installer, 120 test files, 5 ADRs, passing CI.
- L3 (2026-12-01): Generated cover (real `dreamcoder.webp`), 4 crisp gallery captures (`tokens`, `control`, `pipeline`, `mobile`), `dreamcoder-workbench-full.mp4` (1920×1080@30fps H.264 High CRF 17, 1.3 MB) and `dreamcoder-workbench-preview.webm` (1280×720@30fps VP9 2-pass CRF 22, 762 KB) from lossless Retina 2x PNG frames (`3072×1728`); visually verified extracted frames.
- L4 (2026-12-01): Verification on `feat/dreamcoder-workbench-showcase` (`93b8fd3`): Prettier clean, unit tests 252/252 passed, `astro build` + `astro sync` + `tsc --noEmit` + `check:size` (303 files within budget) green, `gitleaks` 0 leaks, Playwright focused E2E 12/12 passed (including `@PROJECT-DETAIL-WORKBENCH` and `@VT-SHARED-dreamcoder-workbench`).
- L5 (2026-12-01): PR #146 CI + Lighthouse green, merged as `291f83d`; Pages deploy run `46790964623` succeeded. Verified live `/DreamFolio/projects/dreamcoder-workbench/` (HTTP 200), `dreamcoder-workbench-full.mp4` (1,278,521 B) and `dreamcoder-workbench-preview.webm` (779,707 B). Feature closed.
