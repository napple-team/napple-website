import type { ImageMetadata } from "astro";
import site from "./site.json";

const images = import.meta.glob<ImageMetadata>("./images/products/*", {
  eager: true, import: "default",
});

export const products = site.products.map(product => {
  const path = Object.keys(images).find(key => key.includes(`/${product.slug}.`));
  if (!path) throw new Error(`Missing screenshot: ${product.slug}`);
  return { ...product, image: images[path], href: `/products/${product.slug}/` };
});
