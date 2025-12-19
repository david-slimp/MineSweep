# MineSweep — Product Requirements Document (PRD)

Version: `v0.0.1` (start)  
Target MVP: `v0.1.0`

MineSweep is a colorful, web-based mine-sweeper–style puzzle game with seeded, replayable boards and a left-side control menu.

## Links

- GitHub: `https://github.com/david-slimp/MineSweep.git`
- Live (production): `https://rock808.com/games/MineSweep/`

## Visual Direction

- Fun, colorful, UI with chunky tiles, bright high-contrast numbers, and a satisfying green progress bar.
- Tile readability is the top priority (flags and bomb reveals must be unmistakable).

## Goals

- Deliver a fun, polished MVP minesweeper experience in the browser.
- Deterministic board generation from a user-provided seed (replayable, shareable).
- Fast interactions (left-click reveal, right/middle-click flag) with satisfying feedback (SFX/VFX).
- Clear win/loss feedback with easy replay/next-seed flow.

## Target Platforms

- Desktop browsers (Chrome/Edge/Firefox/Safari) with mouse input.
- Resolution: responsive layout, designed to look great from ~1024px wide and up.

## Game Rules (Fixed MVP Spec)

### Board

- Grid: **8 columns × 7 rows** (56 total tiles).
- Bombs: **11**.
- Safe tiles: **45**.
- A “no-bomb zone” in the middle **must always be safe**:
    - Columns **4–5** and rows **3–5** (inclusive), using **1-based indexing**.
    - That is a **2×3 area (2 columns × 3 rows = 6 tiles)** that can never contain bombs.

### Tile Contents

- Each tile is either a bomb or a safe tile.
- Safe tiles display a number (0–8) equal to adjacent bombs (8-neighborhood).
- Zero tiles reveal as “empty” (no number) and should flood-reveal connected zeros + bordering numbered tiles (MVP recommended behavior).

### Inputs

- **Left-click**: reveal the tile.
- **Right-click**: toggle a red flag on the tile (flag ↔ unflag).
- **Middle-click**: same as right-click (toggle flag).
- Prevent default browser context menu on the board so right-click works.

### Win/Loss

- Loss: revealing a bomb ends the game immediately.
- Victory: revealing all **45** safe tiles.
- After game end, board should become non-interactive (except replay/next).

## Progress Bar (Bottom)

- A green progress bar shows “found safe tiles”: `revealedSafeCount / 45`.
- The bar fills proportionally and shows the numeric text (e.g., `44/45`) centered.

## Seeded Board Generation

- The board is generated using a **seeded random number generator** so players can replay a specific seed.
- The UI displays the current seed and allows entering a new seed.
- Seed rules (MVP):
    - Treat the seed input as an integer. If invalid/empty, fall back to a safe default (e.g., `808`).
    - The same seed must always produce the same bomb layout.
- Constraints:
    - Always place exactly **11 bombs**.
    - Never place bombs in the defined middle no-bomb zone.

## UI/UX Requirements

### Layout

- Left-side vertical menu bar (fixed left column):
    - Game title at top-left: **MineSweep**
    - Version number under title: **v0.0.1**
    - Seed input (text field) showing current seed
    - “Play” button next to seed field to restart with the entered seed
- Main area: centered board panel with an 8×7 grid.
- Bottom of board panel: green progress bar.

### End-of-Game Modal

- An end-of-game banner appears under the seed controls and animates by “jumping” up from the bottom of the screen when the game ends.
- Shows:
    - Title: **Victory** or **Loss**
    - Buttons:
        - **Replay**: restart using the same seed
        - **Next**: increment seed by `+1`, restart using the new seed

### Art Direction (MVP-ready placeholders)

- Overall style: colorful, cartoony, high-contrast readability.
- Tiles: chunky beveled squares (stone feel).
- Numbers: bold colors per number (classic minesweeper-inspired palette).
- Flag: bright red flag icon (placeholder until assets exist).
- Bomb: cartoon bomb icon (placeholder until assets exist).

### Audio (planned)

- Use `howler.js` for SFX:
    - Reveal click, flag toggle, victory stinger, loss stinger.
- For `v0.1.0`, allow muting via a simple toggle (optional).

## Technical Requirements

### Stack

- HTML5 + CSS + TypeScript
- Bundler/dev server: **Vite** with HMR (hot updates)

### Architecture (MVP)

- Pure deterministic game state:
    - `seed` → `board` (bomb positions) → derived neighbor counts.
    - Input events mutate state: reveal/flag.
    - Render updates from state (no hidden side effects).
- Game phases: `playing` → `victory | loss`.

### Tooling (recommended)

- Git/GitHub for version control.
- ESLint + Prettier for consistency.
- Husky for pre-commit hooks (format/lint/typecheck) once the project stabilizes.
- Optional: semantic-release for automated versioning/changelogs (later; manual for now is fine).

## Milestones

### v0.0.1

- Initial repository scaffold and docs placeholders.

### v0.1.0 (MVP)

- Fully playable minesweeper:
    - 8×7 grid, 11 bombs, middle no-bomb zone honored.
    - Left/right/middle click behaviors.
    - Flood-reveal for zeros.
    - Progress bar `found/45`.
    - Seed input + Play button.
    - Victory/Loss modal with Replay/Next.
- Basic placeholder art + SFX hooks (even if assets are temporary).

## MVP Acceptance Criteria (v0.1.0)

- Given a seed, restarting the game with the same seed produces the same bomb layout.
- Bomb count is always 11; safe count is always 45.
- No-bomb zone (rows 3–5, cols 4–5) never contains bombs.
- Left-click reveals tiles; right/middle toggles flags without opening the context menu.
- Victory triggers exactly when 45 safe tiles are revealed; loss triggers on revealing a bomb.
- End-of-game modal appears from bottom of left menu with working Replay and Next actions.
