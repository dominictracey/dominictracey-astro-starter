import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';

import react from '@astrojs/react';

export default defineConfig({
  site: 'https://dominictracey.com',
  output: 'static',
  PUBLIC_CLOUDINARY_CLOUD_NAME: 'dominictracey',
  integrations: [
    tailwind({ applyBaseStyles: true }),
    mdx(),
    react()
  ]
});