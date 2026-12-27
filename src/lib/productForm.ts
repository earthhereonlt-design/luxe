import type { ProductInput } from '../types';

export const PRODUCT_CATEGORIES = [
  'Electronics', 'Fashion', 'Home & Kitchen', 'Beauty', 'Fitness', 'Gadgets', 'Accessories', 'Lifestyle',
] as const satisfies readonly ProductInput['category'][];

export function isWebUrl(value: string): boolean {
  try {
    const { protocol } = new URL(value);
    return protocol === 'https:' || protocol === 'http:';
  } catch {
    return false;
  }
}

export function prepareProduct(draft: Partial<ProductInput>, priceText: string, tagsText: string): ProductInput {
  const title = draft.title?.trim() ?? '';
  const description = draft.description?.trim() ?? '';
  const affiliateLink = draft.affiliate_link?.trim() ?? '';
  const slug = draft.slug?.trim() || title.toLowerCase().normalize('NFKD')
    .replace(/\p{Mark}+/gu, '')
    .replace(/[^\p{Letter}\p{Number}]+/gu, '-')
    .replace(/^-+|-+$/g, '');
  const price = priceText.trim() ? Number(priceText) : 0;

  if (!title || !description) throw new Error('Enter a product title and main description.');
  if (!isWebUrl(affiliateLink)) throw new Error('Enter an affiliate link that starts with http:// or https://.');
  if (!slug || !/^[\p{Letter}\p{Number}_-]+$/u.test(slug)) {
    throw new Error('Use letters, numbers, hyphens, or underscores in the product slug.');
  }
  if (!Number.isFinite(price) || price < 0) throw new Error('Enter a valid, non-negative price.');

  return {
    title,
    description,
    slug,
    affiliate_link: affiliateLink,
    category: draft.category || 'Lifestyle',
    short_description: draft.short_description?.trim() ?? '',
    meta_title: draft.meta_title?.trim() ?? '',
    meta_description: draft.meta_description?.trim() ?? '',
    tags: [...new Set(tagsText.split(',').map(tag => tag.trim()).filter(Boolean))],
    features: draft.features ?? [],
    images: draft.images ?? [],
    price,
    currency: draft.currency?.trim().toUpperCase() || 'USD',
  };
}

export async function readProductImages(files: File[]): Promise<string[]> {
  return Promise.all(files.map(async file => {
    const url = URL.createObjectURL(file);
    try {
      const image = new Image();
      image.src = url;
      await image.decode();

      const scale = Math.min(1, 1000 / Math.max(image.naturalWidth, image.naturalHeight));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const context = canvas.getContext('2d');
      if (!context) throw new Error('Image processing is unavailable.');
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL('image/jpeg', 0.85);
    } finally {
      URL.revokeObjectURL(url);
    }
  }));
}
