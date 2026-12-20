import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// El prefijo de producción coincide con el nombre del repositorio en GitHub Pages.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/biblioteca-rainiero-morroni-pfy2202/' : '/',
}));