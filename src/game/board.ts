import { cfg, seededRandomGenerator } from '../config';
import type { Cell, GameState } from './types';

function indexFromRowCol(row: number, col: number): number {
    return (row - 1) * cfg.GRID_COLS + (col - 1);
}

function inNoBombZone(row: number, col: number): boolean {
    return (
        row >= cfg.NO_BOMB_ZONE.rowStart &&
        row <= cfg.NO_BOMB_ZONE.rowEnd &&
        col >= cfg.NO_BOMB_ZONE.colStart &&
        col <= cfg.NO_BOMB_ZONE.colEnd
    );
}

function neighborsOf(index: number): number[] {
    const row = Math.floor(index / cfg.GRID_COLS) + 1;
    const col = (index % cfg.GRID_COLS) + 1;

    const out: number[] = [];
    for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
            if (dr === 0 && dc === 0) continue;
            const nr = row + dr;
            const nc = col + dc;
            if (nr < 1 || nr > cfg.GRID_ROWS) continue;
            if (nc < 1 || nc > cfg.GRID_COLS) continue;
            out.push(indexFromRowCol(nr, nc));
        }
    }
    return out;
}

function shuffleInPlace<T>(arr: T[], rand: () => number): void {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
}

export function createNewGame(seed: number): GameState {
    const rng = seededRandomGenerator(seed);

    const cells: Cell[] = [];
    for (let row = 1; row <= cfg.GRID_ROWS; row++) {
        for (let col = 1; col <= cfg.GRID_COLS; col++) {
            cells.push({
                row,
                col,
                hasBomb: false,
                adjacentBombs: 0,
                revealed: false,
                flagged: false,
            });
        }
    }

    const bombCandidates: number[] = [];
    for (let row = 1; row <= cfg.GRID_ROWS; row++) {
        for (let col = 1; col <= cfg.GRID_COLS; col++) {
            if (inNoBombZone(row, col)) continue;
            bombCandidates.push(indexFromRowCol(row, col));
        }
    }

    shuffleInPlace(bombCandidates, rng);
    const bombIndices = new Set(bombCandidates.slice(0, cfg.BOMB_COUNT));
    for (const idx of bombIndices) cells[idx].hasBomb = true;

    for (let i = 0; i < cells.length; i++) {
        if (cells[i].hasBomb) continue;
        let count = 0;
        for (const n of neighborsOf(i)) if (cells[n].hasBomb) count++;
        cells[i].adjacentBombs = count;
    }

    return {
        seed,
        phase: 'playing',
        cells,
        revealedSafeCount: 0,
    };
}

export function revealAt(state: GameState, index: number): GameState {
    if (state.phase !== 'playing') return state;
    const cell = state.cells[index];
    if (!cell) return state;
    if (cell.revealed || cell.flagged) return state;

    if (cell.hasBomb) {
        for (const c of state.cells) {
            if (c.hasBomb) c.revealed = true;
        }
        return { ...state, phase: 'loss' };
    }

    const queue: number[] = [index];
    const visited = new Set<number>();
    let newlyRevealed = 0;

    while (queue.length > 0) {
        const current = queue.shift()!;
        if (visited.has(current)) continue;
        visited.add(current);

        const c = state.cells[current];
        if (c.revealed || c.flagged) continue;
        if (c.hasBomb) continue;

        c.revealed = true;
        newlyRevealed++;

        if (c.adjacentBombs === 0) {
            for (const n of neighborsOf(current)) {
                if (!visited.has(n)) queue.push(n);
            }
        }
    }

    const revealedSafeCount = state.revealedSafeCount + newlyRevealed;
    const phase =
        revealedSafeCount >= cfg.SAFE_TILE_COUNT ? 'victory' : state.phase;
    return { ...state, revealedSafeCount, phase };
}

export function toggleFlagAt(state: GameState, index: number): GameState {
    if (state.phase !== 'playing') return state;
    const cell = state.cells[index];
    if (!cell) return state;
    if (cell.revealed) return state;
    cell.flagged = !cell.flagged;
    return { ...state };
}
