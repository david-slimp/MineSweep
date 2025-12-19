import { defineConfig } from 'vite';

export default defineConfig({
    base: './',
    // Treat repo-level `assets/` as "public" so files inside it are copied to `dist/`
    // (next to `index.html`) and served at `/<filename>` in dev/prod.
    publicDir: 'assets',
    server: {
        port: 8008,
        strictPort: false,
    },
});
