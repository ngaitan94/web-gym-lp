// @ts-check
import { defineConfig } from 'astro/config';
import path from 'node:path';

// https://astro.build/config
export default defineConfig({
  vite: {
    server: {
      fs: {
        // Allow Astro dev toolbar when node_modules is outside project (e.g. hoisted or OneDrive paths)
        allow: [process.cwd(), path.join(process.env.HOME || process.env.USERPROFILE || '', 'node_modules')],
      },
    },
  },
});
