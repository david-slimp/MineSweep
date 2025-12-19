import type { GameConfig, SeededRandomGenerator } from './types/config';

/**
 * Main game configuration object with default values.
 * Contains all the game parameters and settings.
 */
export const cfg: GameConfig = {
    // Debug and version
    VERBOSE: 1, // 0=off 1=normal 2=debug
    VERSION: '0.1.0',

    // Game constants
    GAME_SPEED: 1, // 1=normal 2=faster
    width: 800,
    height: 600,
    seed: 808,

    GRID_COLS: 8,
    GRID_ROWS: 7,
    BOMB_COUNT: 11,
    SAFE_TILE_COUNT: 45,
    NO_BOMB_ZONE: {
        rowStart: 3,
        rowEnd: 5,
        colStart: 4,
        colEnd: 5,
    },
};

/**
 * Creates a deterministic seeded random number generator returning values in [0, 1).
 *
 * Notes:
 * - This is not cryptographically secure.
 * - We coerce the seed to an unsigned 32-bit integer for stability.
 */
export function seededRandomGenerator(seed: number): SeededRandomGenerator {
    let state = (seed | 0) >>> 0;

    const rng = (): number => {
        // mulberry32
        state = (state + 0x6d2b79f5) >>> 0;
        let t = state;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };

    Object.defineProperty(rng, 'seed', {
        value: state,
        writable: false,
        enumerable: false,
        configurable: false,
    });
    return rng as SeededRandomGenerator;
}

/**
 * Default seeded RNG instance using the default seed from config.
 */
export const rngInstance: SeededRandomGenerator = seededRandomGenerator(
    cfg.seed,
);
