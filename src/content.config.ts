import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Each artwork is a small Markdown file + an image next to it.
const artworks = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/artworks" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      year: z.number(),
      category: z.enum(["Illustration", "Character design", "Animation", "Student work"]),
      medium: z.string().optional(),
      image: image(),
      alt: z.string(),
      featured: z.boolean().default(false),
      order: z.number().default(0),
    }),
});

// Each class offering is a Markdown file; the body is the longer description.
const classes = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/classes" }),
  schema: z.object({
    title: z.string(),
    ages: z.string(),
    format: z.string(), // e.g. "Online · 1-on-1"
    duration: z.string(),
    price: z.string(),
    summary: z.string(),
    color: z.enum(["coral", "sun", "teal", "lilac"]).default("coral"),
    order: z.number().default(0),
  }),
});

export const collections = { artworks, classes };
