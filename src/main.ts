import './style.css';
import { cfg } from './config';
import { createNewGame, revealAt, toggleFlagAt } from './game/board';
import type { GameState } from './game/types';

type UiRefs = {
    seedInput: HTMLInputElement;
    playButton: HTMLButtonElement;
    grid: HTMLDivElement;
    progressBar: HTMLDivElement;
    progressText: HTMLDivElement;
    flagCount: HTMLDivElement;
    endModal: HTMLDivElement;
    endTitle: HTMLHeadingElement;
    replayButton: HTMLButtonElement;
    nextButton: HTMLButtonElement;
};

function renderShell(root: HTMLElement): UiRefs {
    root.innerHTML = `
        <div class="layout">
            <aside class="sidebar">
                <div class="brand">MineSweep</div>
                <div class="version">v${cfg.VERSION}</div>

                <div class="seedRow">
                    <input id="seedInput" inputmode="numeric" value="${cfg.seed}" aria-label="Game seed" />
                    <button id="playButton" class="btn" type="button">Play</button>
                </div>

                <div id="endModal" class="endModal" role="dialog" aria-modal="true" aria-label="Game result">
                    <h2 id="endTitle" class="endTitle">Victory</h2>
                    <div class="endActions">
                        <button id="replayButton" class="btn secondary" type="button">Replay</button>
                        <button id="nextButton" class="btn" type="button">Next</button>
                    </div>
                </div>
            </aside>

            <main class="stage">
                <div class="playArea">
                    <div class="hud" aria-label="Flags placed">
                        <div class="hudFlag" aria-hidden="true">🚩</div>
                        <div id="flagCount" class="hudCount">00</div>
                    </div>

                    <section class="boardFrame" aria-label="MineSweep board">
                        <div id="grid" class="grid" aria-label="Tile grid"></div>
                        <div class="progressWrap" aria-label="Progress">
                            <div id="progressBar" class="progressBar">
                                <div id="progressText" class="progressText">0/${cfg.SAFE_TILE_COUNT}</div>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    `;

    return {
        seedInput: mustGet<HTMLInputElement>('#seedInput'),
        playButton: mustGet<HTMLButtonElement>('#playButton'),
        grid: mustGet<HTMLDivElement>('#grid'),
        progressBar: mustGet<HTMLDivElement>('#progressBar'),
        progressText: mustGet<HTMLDivElement>('#progressText'),
        flagCount: mustGet<HTMLDivElement>('#flagCount'),
        endModal: mustGet<HTMLDivElement>('#endModal'),
        endTitle: mustGet<HTMLHeadingElement>('#endTitle'),
        replayButton: mustGet<HTMLButtonElement>('#replayButton'),
        nextButton: mustGet<HTMLButtonElement>('#nextButton'),
    };
}

function mustGet<T extends Element>(selector: string): T {
    const el = document.querySelector(selector);
    if (!el) throw new Error(`Missing element: ${selector}`);
    return el as T;
}

function buildPlaceholderGrid(grid: HTMLDivElement): void {
    grid.style.gridTemplateColumns = `repeat(${cfg.GRID_COLS}, 1fr)`;
    grid.replaceChildren();

    for (let row = 1; row <= cfg.GRID_ROWS; row++) {
        for (let col = 1; col <= cfg.GRID_COLS; col++) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'tile';
            btn.setAttribute('aria-label', `Tile ${col}, ${row}`);
            btn.dataset.row = String(row);
            btn.dataset.col = String(col);
            grid.appendChild(btn);
        }
    }

    grid.addEventListener('contextmenu', (e) => e.preventDefault());
}

function parseSeed(value: string): number {
    const seed = Number.parseInt(value.trim(), 10);
    return Number.isFinite(seed) ? seed : cfg.seed;
}

function setProgress(
    refs: UiRefs,
    revealedSafeCount: number,
    totalSafe: number,
): void {
    const clamped = Math.max(0, Math.min(revealedSafeCount, totalSafe));
    const pct = totalSafe === 0 ? 0 : (clamped / totalSafe) * 100;
    refs.progressBar.style.width = `${pct}%`;
    refs.progressText.textContent = `${clamped}/${totalSafe}`;
}

function setEndModal(refs: UiRefs, mode: 'hidden' | 'victory' | 'loss'): void {
    refs.endModal.classList.remove('show', 'victory', 'loss');
    if (mode === 'hidden') {
        return;
    }

    refs.endTitle.textContent = mode === 'victory' ? 'Victory' : 'Loss';
    refs.endModal.classList.add(mode);
    // Re-trigger the bounce animation reliably.
    requestAnimationFrame(() => refs.endModal.classList.add('show'));
}

function setFlagCount(refs: UiRefs, flaggedCount: number): void {
    refs.flagCount.textContent = String(flaggedCount).padStart(2, '0');
}

function cellIndexFromButton(btn: HTMLButtonElement): number | null {
    const row = Number.parseInt(btn.dataset.row ?? '', 10);
    const col = Number.parseInt(btn.dataset.col ?? '', 10);
    if (!Number.isFinite(row) || !Number.isFinite(col)) return null;
    if (row < 1 || row > cfg.GRID_ROWS) return null;
    if (col < 1 || col > cfg.GRID_COLS) return null;
    return (row - 1) * cfg.GRID_COLS + (col - 1);
}

function applyTileVisual(
    btn: HTMLButtonElement,
    state: GameState,
    index: number,
): void {
    const cell = state.cells[index];
    btn.classList.toggle('revealed', cell.revealed);
    btn.classList.toggle('flagged', cell.flagged);
    btn.classList.remove(
        'n0',
        'n1',
        'n2',
        'n3',
        'n4',
        'n5',
        'n6',
        'n7',
        'n8',
        'bomb',
    );

    if (cell.flagged && !cell.revealed) {
        btn.textContent = '🚩';
        return;
    }

    if (!cell.revealed) {
        btn.textContent = '';
        return;
    }

    if (cell.hasBomb) {
        btn.textContent = '💣';
        btn.classList.add('bomb');
        return;
    }

    if (cell.adjacentBombs === 0) {
        btn.textContent = '';
        btn.classList.add('n0');
        return;
    }

    btn.textContent = String(cell.adjacentBombs);
    btn.classList.add(`n${cell.adjacentBombs}` as const);
}

function renderBoard(refs: UiRefs, state: GameState): void {
    const buttons =
        refs.grid.querySelectorAll<HTMLButtonElement>('button.tile');
    buttons.forEach((btn) => {
        const idx = cellIndexFromButton(btn);
        if (idx === null) return;
        applyTileVisual(btn, state, idx);
    });

    setFlagCount(
        refs,
        state.cells.reduce((sum, cell) => sum + (cell.flagged ? 1 : 0), 0),
    );
    setProgress(refs, state.revealedSafeCount, cfg.SAFE_TILE_COUNT);
    if (state.phase === 'victory') setEndModal(refs, 'victory');
    else if (state.phase === 'loss') setEndModal(refs, 'loss');
    else setEndModal(refs, 'hidden');
}

function main(): void {
    const root = mustGet<HTMLElement>('#app');
    const refs = renderShell(root);
    buildPlaceholderGrid(refs.grid);
    setProgress(refs, 0, cfg.SAFE_TILE_COUNT);
    setEndModal(refs, 'hidden');

    let state: GameState = createNewGame(cfg.seed);

    const restart = (seed: number) => {
        refs.seedInput.value = String(seed);
        state = createNewGame(seed);
        renderBoard(refs, state);
    };

    refs.grid.addEventListener('mousedown', (e) => {
        const target = e.target;
        if (!(target instanceof HTMLButtonElement)) return;
        if (!target.classList.contains('tile')) return;
        const idx = cellIndexFromButton(target);
        if (idx === null) return;

        if (e.button === 0) {
            state = revealAt(state, idx);
            renderBoard(refs, state);
            return;
        }

        if (e.button === 1 || e.button === 2) {
            e.preventDefault();
            state = toggleFlagAt(state, idx);
            renderBoard(refs, state);
        }
    });

    refs.playButton.addEventListener('click', () =>
        restart(parseSeed(refs.seedInput.value)),
    );
    refs.replayButton.addEventListener('click', () =>
        restart(parseSeed(refs.seedInput.value)),
    );
    refs.nextButton.addEventListener('click', () => {
        const current = parseSeed(refs.seedInput.value);
        restart(current + 1);
    });

    restart(cfg.seed);
}

main();
