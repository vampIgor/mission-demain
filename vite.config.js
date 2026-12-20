import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Chemins relatifs : le site fonctionne à la racine comme dans un sous-dossier
  // (par exemple https://vampigor.github.io/mission-demain/).
  base: './',
});
