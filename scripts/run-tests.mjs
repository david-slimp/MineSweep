import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';

import { build } from 'esbuild';

const projectRoot = process.cwd();
const testsDir = path.join(projectRoot, 'src', '__tests__');
const outDir = path.join(projectRoot, '.test-dist');

async function listTestEntries() {
    const entries = await fs.readdir(testsDir, { withFileTypes: true });
    return entries
        .filter((e) => e.isFile() && e.name.endsWith('.test.ts'))
        .map((e) => path.join(testsDir, e.name));
}

async function ensureCleanDir(dir) {
    await fs.rm(dir, { recursive: true, force: true });
    await fs.mkdir(dir, { recursive: true });
}

function runNodeTests(files) {
    return new Promise((resolve) => {
        const child = spawn(process.execPath, ['--test', ...files], {
            stdio: 'inherit',
        });
        child.on('close', (code) => resolve(code ?? 1));
    });
}

async function main() {
    const entries = await listTestEntries();
    if (entries.length === 0) {
        console.log('No tests found in src/__tests__ (expected *.test.ts).');
        process.exit(0);
    }

    await ensureCleanDir(outDir);

    const outputs = [];
    for (const entry of entries) {
        const baseName = path.basename(entry).replace(/\.test\.ts$/, '');
        const outfile = path.join(outDir, `${baseName}.test.mjs`);
        outputs.push(outfile);

        await build({
            entryPoints: [entry],
            outfile,
            bundle: true,
            platform: 'node',
            format: 'esm',
            target: 'node22',
            sourcemap: false,
            logLevel: 'silent',
        });
    }

    const code = await runNodeTests(outputs);
    process.exit(code);
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
