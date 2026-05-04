export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface Character extends CosmicObject {
  type: 'characters';
  metadata: {
    name?: string;
    role?: string;
    personality?: string;
    relationship?: string;
    backstory?: string;
    portrait?: {
      url: string;
      imgix_url: string;
    };
    theme_color?: string;
  };
}

export interface MangaPanel extends CosmicObject {
  type: 'manga-panels';
  metadata: {
    panel_title?: string;
    panel_order?: number;
    scene_description?: string;
    narration?: string;
    mood?: string;
    lighting_style?: string;
    panel_image?: {
      url: string;
      imgix_url: string;
    };
    featured_characters?: Character[];
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}