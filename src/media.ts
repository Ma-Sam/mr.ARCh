import type { ImageMetadata } from 'astro';

const media = import.meta.glob<{ default: ImageMetadata }>([
  './media/*.jpg',
  './media/student-work/**/*.{webp,jpg,jpeg,png}',
], {eager:true});

export function getVisual(name: string) {
  const file = name.includes('.') ? name : name + '.jpg';
  const image = media[`./media/${file}`]?.default;
  if (!image) throw new Error(`Missing visual asset: ${file}`);
  return image;
}
