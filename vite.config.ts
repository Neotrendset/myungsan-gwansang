import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

import { cloudflare } from "@cloudflare/vite-plugin";

export default defineConfig({
  plugins: [react(), tailwindcss(), cloudflare()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'mediapipe-vision': ['@mediapipe/tasks-vision'],
          'iching-data': [
            './src/data/hexagram64Data.ts',
            './src/data/ichingData.ts',
            './src/data/glossaryData.ts',
          ],
          'face-data': ['./src/data/faceData.ts', './src/data/chalsaekData.ts'],
        },
      },
    },
  },
})
