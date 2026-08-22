import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/Qivanta_7thSem-Project_Utsav-lal_92301703009/',
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  }
});
