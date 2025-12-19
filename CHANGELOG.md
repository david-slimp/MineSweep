# Changelog

All notable changes to MineSweep will be documented in this file.
Each release header uses `## [Major.Minor.Patch] - YYYY-MM-DD` (SemVer version + release date).

## [0.1.0] - 2025-12-18

### Added

- MVP gameplay: seeded, replayable 8×7 minesweeper with 11 bombs and protected center zone
- Interactions: left-click reveal, right/middle-click flag toggle, zero flood-reveal, victory/loss detection
- Win/Loss UX: animated Victory/Loss banner with Replay/Next controls
- UI: progress bar for revealed safe tiles and a flags-placed HUD counter
- Testing: unit tests in `src/__tests__/` with `npm run test:unit` and `npm test`
- Tooling: Husky hooks + lint-staged, ESLint, and Prettier

### Changed

- Default seed is `808` (used when input is invalid)

## [0.0.3] - 2025-12-18

### Changed

- UI polish: brighter clue numbers for better contrast
- UI polish: board scales up to reduce empty vertical space
- UI polish: sidebar + modal typography increased; seed input sized for ~6 digits
- UI polish: progress bar text re-centered after font size changes
- UI polish: Victory/Loss banner jumps up from bottom with ~3 bounces (Victory green, Loss red)
- UI polish: board scales to fit viewport height (no vertical scrolling)
- UI polish: clue numbers, flags, and bombs scaled up
- UI polish: added flags-placed HUD next to board; seed input font increased
- UI polish: flags-placed HUD now shows a 2-digit count
- Gameplay: default seed is now `808` (used when input is invalid)

## [0.0.2] - 2025-12-18

### Added

- Playable minesweeper logic (seeded board generation, protected center zone, reveal + flood-fill, flags, win/loss)
- Production deploy script wiring: `npm run deploy:prod` → `scripts/deploy.sh`

### Changed

- RNG switched to a stable 32-bit seeded generator for deterministic boards
- Docs updated: `PRD.md`, `README.md`
- Board visuals tuned toward the reference art style (stone tiles, larger comic numbers, flag sizing)

### Fixed

- Production builds now use relative asset paths (works when hosted at `/games/MineSweep/`)
- Static files placed in `assets/` now copy to `dist/` (next to `index.html`) during build

## [0.0.1] - 2025-06-02

### Added

- Vite + TypeScript project scaffold (`package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`)
- Initial UI shell (sidebar with seed + play, 8×7 board, progress bar, end-of-game modal)
- Initial repository scaffold and placeholders (`README.md`, `PRD.md`, `MVP.md`)
- Default `.gitignore`
- MIT license file for GitHub detection: `LICENSE.txt`
