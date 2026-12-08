import type { CollectionEntry } from "astro:content";

// Width of the large image on an artwork's own page. ArtworkCard preloads the same image before navigating there,
// so both must ask for the same size (and so the same optimised file).
export function pageImageWidth(art: CollectionEntry<"artworks">): number {
  const { size, image } = art.data;
  return size === "full" ? image.width : Math.min(image.width, 1400);
}
