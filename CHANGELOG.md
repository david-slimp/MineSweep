# Changelog

All notable changes to MineSweep will be documented in this file.
Dates use the `YYYY-MM-DD` format.

## [Unreleased]

## [0.0.2] - 2025-12-18

### Added
- Vite + TypeScript project scaffold (`package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`)
- Initial UI shell (sidebar with seed + play, 8×7 board, progress bar, end-of-game modal)
- Playable minesweeper logic (seeded board generation, protected center zone, reveal + flood-fill, flags, win/loss)
- Production deploy script wiring: `npm run deploy:prod` → `scripts/deploy.sh`
- MIT license file for GitHub detection: `LICENSE.txt`

### Changed
- RNG switched to a stable 32-bit seeded generator for deterministic boards
- Docs updated: `PRD.md`, `README.md`
- Board visuals tuned toward the reference art style (stone tiles, larger comic numbers, flag sizing)

### Fixed
- Production builds now use relative asset paths (works when hosted at `/games/MineSweep/`)
- Static files placed in `assets/` now copy to `dist/` (next to `index.html`) during build

### Removed
- Extra license files (`LICENSE-AGPL3.txt`, `LICENSE-GPL3.txt`)
- Typo-named notes file (`dev_notoes.txt`)

## [0.0.1] - 2025-06-02

### Added
- Initial repository scaffold and placeholders (`README.md`, `PRD.md`, `MVP.md`)
- Baseline licenses (`LICENSE-MIT.txt`, `LICENSE-AGPL3.txt`, `LICENSE-GPL3.txt`)
- Default `.gitignore`
