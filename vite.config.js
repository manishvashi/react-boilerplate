import { defineConfig } from 'vite';
import path from 'path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [tailwindcss(), react()],
  resolve: {
    alias: {
      // Sets '@' as an alias pointing directly to your src folder
      '@': path.resolve(__dirname, './src'),
    },
  },
});
