import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'shell', // Shell app name
      remotes: {
        tasks: 'http://localhost:5001/remoteEntry.js',
        schedule: 'http://localhost:5002/remoteEntry.js',
        focusApp: 'http://localhost:5003/remoteEntry.js',
        notes: 'http://localhost:5004/remoteEntry.js',
      },
      shared: ['react', 'react-dom'], // shared dependencies
    }),
  ],
  server: {
    port: 5000,
    cors: true, 
    },
  resolve: {
    extensions: ['.js', '.jsx'],
  },
});
