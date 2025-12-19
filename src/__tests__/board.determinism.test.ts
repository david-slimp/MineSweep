import assert from 'node:assert/strict';
import test from 'node:test';

import { createNewGame } from '../game/board';

function bombSignature(seed: number): string {
    const state = createNewGame(seed);
    const bombIndices = state.cells
        .map((cell, index) => (cell.hasBomb ? index : -1))
        .filter((index) => index >= 0);
    return bombIndices.join(',');
}

test('same seed generates same bomb positions', () => {
    const a = bombSignature(808);
    const b = bombSignature(808);
    assert.equal(a, b);
});

test('different seeds generate different bomb positions', () => {
    const a = bombSignature(808);
    const b = bombSignature(809);
    assert.notEqual(a, b);
});

test('each seed remains deterministic across runs', () => {
    const seeds = [0, 1, 42, 808, 1234, 999_999];
    for (const seed of seeds) {
        const a = bombSignature(seed);
        const b = bombSignature(seed);
        assert.equal(a, b);
    }
});
