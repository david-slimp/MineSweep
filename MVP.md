# MineSweep — MVP (v0.1.0)

This document describes the MVP scope for MineSweep and the current implementation status, based on `PRD.md` and the current codebase.

## Summary

MineSweep is a colorful, mine-sweeper-style browser game featuring deterministic, seeded boards so players can replay and share game seeds.

## MVP Goals

- A fully playable 8×7 minesweeper game in the browser.
- Deterministic board generation from a seed.
- Clear, responsive controls (reveal + flag).
- Clear game end feedback (Victory/Loss) with quick replay/next-seed flow.

## MVP Scope (Required)

### Rules & Board

- Grid size: **8 columns × 7 rows** (56 tiles).
- Bombs: **11**.
- Safe tiles: **45**.
- Protected center “no-bomb zone”: cols **4–5** rows **3–5**, never contains bombs.
- Adjacent counts computed using 8-neighborhood.
- Reveal behavior:
    - Left-click reveals.
    - Revealing a bomb ends the game (Loss).
    - Revealing a zero tile flood-reveals connected zeros + bordering numbered tiles.
- Flagging:
    - Right-click toggles a flag.
    - Middle-click toggles a flag.
    - Board context menu is disabled so right-click works.
- Victory condition: **all 45 safe tiles** revealed.

### UI/UX

- Left sidebar:
    - Title + version
    - Seed input and **Play** button (restart with seed)
    - End-of-game banner appears near the top (under seed), with “Victory” or “Loss” and buttons:
        - **Replay** (same seed)
        - **Next** (seed + 1)
- Board area:
    - 8×7 grid.
    - Bottom progress bar showing `revealedSafeCount/45`.
    - Flags-placed HUD next to the board (with 2-digit count).

### Tech

- HTML/CSS/TypeScript with Vite.
- Deterministic seeded RNG.
- Production build deploys to `dist/` and can be deployed with `npm run deploy:prod` (uses `.env`).

## Current Implementation Status (v0.1.0)

### Implemented

- Seeded board generation and invariants:
    - Always 11 bombs / 45 safe tiles
    - Protected no-bomb zone enforced
    - Deterministic layout from seed
- Core gameplay:
    - Reveal, flood-reveal for zeros
    - Flag toggle on right/middle click
    - Victory/Loss detection and lockout (game phase stops interaction)
- UI:
    - Sidebar seed + Play, Victory/Loss banner with bounce/jump animation
    - Progress bar
    - Flags-placed HUD
    - Responsive scaling to fit viewport height (no vertical scrolling)

### Not Yet Implemented (Planned Next)

- Real image + sound assets (currently uses emoji placeholders).
- Settings toggles (mute, accessibility options).
- Additional UX refinements (animations, “bomb reveal” effects, transitions).
- Automated unit/integration tests (see Testing section).

## How To Run

### Local dev (hot reload)

- `npm install`
- `npm run dev`

### Typecheck + Build (MVP smoke checks)

- `npm run typecheck`
- `npm run build`
- Or: `npm test` (runs typecheck + build)

### Deploy (production)

- `npm run deploy:prod`

## Controls

- Left-click: reveal
- Right-click: toggle flag
- Middle-click: toggle flag

## Testing

### Current “tests” (available now)

- `npm run typecheck` (TypeScript compile checks)
- `npm run test:unit` (unit tests in `src/__tests__/`: determinism + invariants)
- `npm run build` (production build succeeds)
- `npm test` (typecheck + unit tests + build)

### Nice-to-have future tests (6+)

1. Flood-reveal correctness: revealing a zero reveals correct region + boundary numbers.
2. Flagging rules: cannot flag revealed tiles; flags toggle correctly; flagged tiles don’t reveal via left-click.
3. Win condition: victory triggers exactly at revealedSafeCount=45; no early/late wins.
4. Loss condition: revealing a bomb ends the game and reveals bombs consistently.
5. UI interaction: right-click does not open context menu on the grid.
6. “Replay/Next” flow: Replay preserves seed; Next increments seed and regenerates deterministically.

## Before Calling v0.1.0 “Done” (Recommended)

- DONE/PASSED: Do a quick manual QA pass with several seeds (including edge-ish ones like `0`, `1`, `808`, `999999`).
- DONE/PASSED: Confirm the production host path works (Vite `base` is set for subpath hosting).
- DONE/PASSED: Confirm deploy flow works end-to-end and the correct files land in the production directory.
- DONE/PASSED: Capture screenshots/GIFs for the release notes.
