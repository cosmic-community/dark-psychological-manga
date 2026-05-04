import { createBucketClient } from '@cosmicjs/sdk'
import { Character, MangaPanel, hasStatus } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return '';
  if (typeof field === 'string') return field;
  if (typeof field === 'number' || typeof field === 'boolean') return String(field);
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value);
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key);
  }
  return '';
}

export async function getCharacters(): Promise<Character[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'characters' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1);
    return response.objects as Character[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return [];
    throw new Error('Failed to fetch characters');
  }
}

export async function getCharacter(slug: string): Promise<Character | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'characters', slug })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1);
    return response.object as Character;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null;
    throw new Error('Failed to fetch character');
  }
}

export async function getMangaPanels(): Promise<MangaPanel[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'manga-panels' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1);
    
    const panels = response.objects as MangaPanel[];
    return panels.sort((a, b) => {
      const orderA = Number(a.metadata?.panel_order || 0);
      const orderB = Number(b.metadata?.panel_order || 0);
      return orderA - orderB;
    });
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return [];
    throw new Error('Failed to fetch manga panels');
  }
}

export async function getMangaPanel(slug: string): Promise<MangaPanel | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'manga-panels', slug })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1);
    return response.object as MangaPanel;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null;
    throw new Error('Failed to fetch manga panel');
  }
}