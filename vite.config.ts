import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  // Для тестирования запуска проекта из TWA (чтобы локально запускать https с помощью ngrok)
  // server: {
  //   host: true,
  //   allowedHosts: ['.ngrok-free.app'],
  // },
});
