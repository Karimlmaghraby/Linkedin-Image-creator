
import type { SelectOption, BackgroundOption, StyleOption } from './types';

export const BACKGROUND_OPTIONS: SelectOption<BackgroundOption>[] = [
  { value: 'modern_office', label: 'Modern Office' },
  { value: 'outdoor_blur', label: 'Outdoor (Blurred)' },
  { value: 'solid_gray', label: 'Solid Gray' },
  { value: 'studio_backdrop', label: 'Studio Backdrop' },
  { value: 'bookshelf', label: 'Bookshelf / Library' },
];

export const STYLE_OPTIONS: SelectOption<StyleOption>[] = [
  { value: 'photorealistic', label: 'Photorealistic' },
  { value: 'professional', label: 'Professional' },
  { value: 'corporate', label: 'Corporate' },
  { value: 'dramatic_lighting', label: 'Dramatic Lighting' },
  { value: 'soft_focus', label: 'Soft Focus' },
];
