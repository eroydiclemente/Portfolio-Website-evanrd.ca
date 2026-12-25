import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per project. Files starting with "_" are ignored,
// so _template.md can sit next to the real ones.
const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    builtWith: z.array(z.string()),
    order: z.number(),
    code: z.url().optional(),
    demo: z.url().optional(),
  }),
});

export const collections = { projects };
