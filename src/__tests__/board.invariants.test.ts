import assert from 'node:assert/strict';
import test from 'node:test';

import { cfg } from '../config';
import { createNewGame } from '../game/board';

function countBombs(seed: number): number {
    const state = createNewGame(seed);
    return state.cells.reduce((sum, cell) => sum + (cell.hasBomb ? 1 : 0), 0);
}

function countSafe(seed: number): number {
    const state = createNewGame(seed);
    return state.cells.reduce((sum, cell) => sum + (cell.hasBomb ? 0 : 1), 0);
}

function protectedZoneIsSafe(seed: number): boolean {
    const state = createNewGame(seed);
    return state.cells.every((cell) => {
        const inZone =
            cell.row >= cfg.NO_BOMB_ZONE.rowStart &&
            cell.row <= cfg.NO_BOMB_ZONE.rowEnd &&
            cell.col >= cfg.NO_BOMB_ZONE.colStart &&
            cell.col <= cfg.NO_BOMB_ZONE.colEnd;
        return inZone ? !cell.hasBomb : true;
    });
}

test('board invariants hold for multiple seeds', () => {
    const seeds = [0, 1, 2, 7, 42, 99, 808, 809, 1234, 999_999];
    for (const seed of seeds) {
        assert.equal(
            countBombs(seed),
            cfg.BOMB_COUNT,
            `seed ${seed}: expected ${cfg.BOMB_COUNT} bombs`,
        );
        assert.equal(
            countSafe(seed),
            cfg.SAFE_TILE_COUNT,
            `seed ${seed}: expected ${cfg.SAFE_TILE_COUNT} safe cells`,
        );
        assert.equal(
            protectedZoneIsSafe(seed),
            true,
            `seed ${seed}: expected protected zone to contain no bombs`,
        );
    }
});
