
import type { HugStyle, Background } from './types';

export const HUG_STYLES: HugStyle[] = [
  { id: 'friendly', label: 'Friendly', promptValue: 'friendly, warm' },
  { id: 'emotional', label: 'Emotional', promptValue: 'deeply emotional, heartfelt' },
  { id: 'comforting', label: 'Comforting', promptValue: 'comforting, reassuring' },
  { id: 'supportive', label: 'Supportive', promptValue: 'supportive, encouraging'},
];

export const BACKGROUNDS: Background[] = [
  { id: 'home', label: 'Childhood Home', promptValue: 'in a cozy, nostalgic living room from their childhood' },
  { id: 'park', label: 'Sunny Park', promptValue: 'in a beautiful, sunny park with green grass and trees' },
  { id: 'fantasy', label: 'Fantasy Land', promptValue: 'in a magical, dreamlike fantasy landscape with soft colors' },
  { id: 'beach', label: 'Peaceful Beach', promptValue: 'on a peaceful beach at sunset' },
];
