export type GamePhase = 'playing' | 'victory' | 'loss';

export type Cell = {
    readonly row: number; // 1-based
    readonly col: number; // 1-based
    hasBomb: boolean;
    adjacentBombs: number;
    revealed: boolean;
    flagged: boolean;
};

export type GameState = {
    seed: number;
    phase: GamePhase;
    cells: Cell[];
    revealedSafeCount: number;
};

