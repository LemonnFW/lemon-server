// [LEMON PATCH] Builds the browser preview (Lemon sample data) for the website's UI playground:
//   npx vite build --config vite.demo.config.ts   ->  website/static/play/inventory/
// The game build (vite.config.ts -> build/) is untouched by this.
import { defineConfig, mergeConfig } from 'vite';
import { cpSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import base from './vite.config';

const outDir = fileURLToPath(new URL('../../../../../website/static/play/inventory', import.meta.url));
const images = ['phone.png', 'WEAPON_PISTOL.png', 'bandage.png', 'vehicle_key.svg', 'radio.png', 'sandwich.svg', 'water.png', 'bank_card.svg', 'black_money.svg', 'tv.svg', 'WEAPON_PETROLCAN.png'];

export default mergeConfig(base, defineConfig({
  // keeps the sample-data block that is normally dev-only
  define: { 'import.meta.env.DEV': 'true' },
  build: { outDir, emptyOutDir: true },
  plugins: [{
    name: 'lemon-demo-images',
    closeBundle() {
      mkdirSync(`${outDir}/images`, { recursive: true });
      for (const f of images) cpSync(fileURLToPath(new URL(`./images/${f}`, import.meta.url)), `${outDir}/images/${f}`);
    },
  }],
}));
