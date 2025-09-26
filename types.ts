
export type BackgroundOption = 'modern_office' | 'outdoor_blur' | 'solid_gray' | 'studio_backdrop' | 'bookshelf';
export type StyleOption = 'photorealistic' | 'professional' | 'corporate' | 'dramatic_lighting' | 'soft_focus';

export interface SelectOption<T> {
  value: T;
  label: string;
}

export interface GeneratedImage {
    title: string;
    url: string;
}
