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
    dateTitle: z.string().optional(),
    order: z.number().optional(),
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
    date: z.date().optional(),
    dateTitle: z.string().optional(),
    header_image_small: z.string().optional(),
    order: z.number().optional(),
    url: z.string().optional(),
    hero: z.string().optional()
  })
});

export const videos = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.date().optional(),
    dateTitle: z.string().optional(),
    order: z.number().optional(),
    youtubeId: z.string()
  })
});

export const collections = { pages, posts, projects, videos };
