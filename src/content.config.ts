import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { skillNames } from './skills';

// One markdown file per project. `kind: featured` gets its own page,
// `kind: small` is a row on the home page.
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      kind: z.enum(['featured', 'small']),
      order: z.number(),
      summary: z.string(),
      stack: z.array(z.string()),
      skills: z.array(z.enum(skillNames)),
      repo: z.url().optional(),
      repoNote: z.string().optional(),
      date: z.string().optional(),
      context: z.string().optional(),
      // The measured number that leads the project, and what it measures.
      metric: z.object({ value: z.string(), label: z.string() }).optional(),
      problem: z.string().optional(),
      flow: z
        .array(z.object({ by: z.enum(['code', 'model', 'person']), step: z.string(), detail: z.string() }))
        .optional(),
      chart: z
        .object({
          title: z.string(),
          note: z.string().optional(),
          bars: z.array(z.object({ label: z.string(), value: z.number(), main: z.boolean().optional() })),
        })
        .optional(),
      shot: z.object({ src: image(), alt: z.string(), caption: z.string() }).optional(),
    }),
});

export const collections = { projects };
