import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    name: z.string(),
    order: z.number(),
    color: z.string(),
    idea: z.string(),
    secondLabel: z.string().default('The design'),
    second: z.string(),
    inProgress: z.boolean().default(false),
    repo: z.string().default(''),
    live: z.string().default(''),
    video: z.string().default(''),
    mediaDescription: z.string(),
    readMore: z
      .array(z.object({ title: z.string(), source: z.string(), url: z.string().default('') }))
      .default([]),
  }),
});

export const collections = { projects };
