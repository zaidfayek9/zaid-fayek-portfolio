import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

export default defineConfig({
    plugins: [react()],
    base: './',
    root: fileURLToPath(new URL('.', import.meta.url)),
    build: { outDir: 'dist', emptyOutDir: true },
    resolve: {
        alias: {
            '@instinct/files': fileURLToPath(new URL('./src/instinct-files.tsx', import.meta.url)),
        },
    },
});
