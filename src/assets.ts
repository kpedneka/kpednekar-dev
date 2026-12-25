import type { ImageMetadata } from 'astro';

// Everything in /assets is found by name: assets/dumpster.mp4, assets/cooking.jpg and so on.
const images = import.meta.glob<{ default: ImageMetadata }>('/assets/*.{jpg,jpeg,png,webp}', { eager: true });
const videos = import.meta.glob<string>('/assets/*.mp4', { eager: true, query: '?url', import: 'default' });

export const findImage = (id: string) =>
  ['jpg', 'jpeg', 'png', 'webp'].map((ext) => images[`/assets/${id}.${ext}`]?.default).find(Boolean);
export const findVideo = (id: string) => videos[`/assets/${id}.mp4`];

// Missing pieces show as labelled boxes while developing, and are left out of the real build.
export const showMissing = import.meta.env.DEV || process.env.SHOW_MISSING === '1';
