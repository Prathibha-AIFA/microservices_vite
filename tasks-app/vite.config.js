// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';


export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'tasks', // Remote name
      filename: 'remoteEntry.js',
      exposes: {
        './main': './src/main.jsx', // Component to expose
      },
      shared: ['react', 'react-dom'],
    }),
  ],
  server: {
    port: 5001,
    cors: true,
  },
  build: {
    // Important for Module Federation compatibility
    target: 'esnext',
  }
});
