import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z
      .union([z.array(z.string()), z.string()])
      .optional()
      .transform((val) => {
        if (!val) return [];
        const list = Array.isArray(val) ? val : val.split(/[\s,]+/);
        return list.map((t) => t.replace(/^#/, '').trim()).filter(Boolean);
      }),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
