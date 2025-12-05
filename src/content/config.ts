import { defineCollection, z } from 'astro:content';

export const pages = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    hero: z.string().optional()
  })
});

export const posts = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.date(),
    summary: z.string().optional(),
    tags: z.array(z.string()).optional(),
    hero: z.string().optional()
  })
});

export const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    url: z.string().optional(),
    hero: z.string().optional()
  })
});

export const collections = { pages, posts, projects };
