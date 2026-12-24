import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const clases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/clases' }),
  schema: z.object({
    title: z.string(),
    order: z.number().int().positive(),
    duration: z.string(),
    summary: z.string(),
    objective: z.string(),
    promptExample: z.string(),
    checklist: z.array(z.string()).min(1),
    draft: z.boolean().default(false),
    level: z.enum(['Inicial', 'Intermedio', 'Avanzado']).default('Inicial'),
    module: z.string(),
  }),
});

export const collections = { clases };
