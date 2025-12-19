export type SeededRandomGenerator = (() => number) & { readonly seed: number };

export type GameConfig = {
    VERBOSE: 0 | 1 | 2;
    VERSION: string;

    GAME_SPEED: number;
    width: number;
    height: number;

    seed: number;

    GRID_COLS: number;
    GRID_ROWS: number;
    BOMB_COUNT: number;
    SAFE_TILE_COUNT: number;

    NO_BOMB_ZONE: {
        rowStart: number; // 1-based inclusive
        rowEnd: number; // 1-based inclusive
        colStart: number; // 1-based inclusive
        colEnd: number; // 1-based inclusive
    };
};
