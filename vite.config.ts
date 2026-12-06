import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

export default defineConfig({
    plugins: [react()],
    // relative asset paths so the built site works from a repo subfolder
    base: './',
    resolve: {
        alias: {
            '@instinct/files': fileURLToPath(new URL('./src/instinct-files.tsx', import.meta.url)),
        },
    },
});
