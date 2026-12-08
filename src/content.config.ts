import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const recipe = defineCollection({
  loader: glob({ pattern: '**/[^_.]*.md', base: './src/content/recipe' }),
  schema: z.object({
    pubDate: z.coerce.date(),
    title: z.string(),
    description: z.string().optional(),
    category: z.string().optional(),
    keyIngredient: z.string().optional(),
    status: z.string().optional(),
  }),
});

export const collections = { recipe };
