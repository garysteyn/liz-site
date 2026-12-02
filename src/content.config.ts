import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Each artwork is a small Markdown file + an image next to it.
const artworks = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/artworks" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      year: z.number().optional(),
      category: z.enum(["Illustration", "Character design", "Animation", "3D", "Student work"]),
      medium: z.string().optional(),
      image: image(),
      alt: z.string(),
      // Grid card size: "standard" is a 4:5 card; "wide" spans two columns at the piece's own shape;
      // "full" spans the whole row as a cropped strip, and its page shows the piece scrolling sideways (banners).
      size: z.enum(["standard", "wide", "full"]).default("standard"),
      // Standard cards only: "contain" shows the whole piece instead of cropping it to 4:5.
      fit: z.enum(["cover", "contain"]).default("cover"),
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
