import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per post. The file name is the URL: /novedades/<file name>/
const news = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/news' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      date: z.coerce.date(),
      /** Instagram artwork (4:5), placed next to the .md file. */
      cover: image().optional(),
      coverAlt: z.string().default(''),
      instagram: z.url().optional(),
      /** Drafts show in `astro dev` only. */
      draft: z.boolean().default(false),
    }),
});

export const collections = { news };
