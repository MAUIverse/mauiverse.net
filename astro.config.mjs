import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import pagefind from 'astro-pagefind';
import watchContributors from './scripts/watch-contributors.mjs';

export default defineConfig({
  site: 'https://mauiverse.net',
  integrations: [tailwind(), pagefind(), watchContributors()],
  output: 'static',
});
