import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';


export default defineConfig(({ mode }) => ({
    plugins: [react()],
    root: path.resolve(__dirname),
    build: {
        outDir: path.resolve(__dirname, '../public'),
        emptyOutDir: true,
        manifest: true,
        rollupOptions: {
            input: path.resolve(__dirname, 'src/main.jsx')
        }
    },
    server: {
        port: 5173,
        strictPort: true
    }
}));