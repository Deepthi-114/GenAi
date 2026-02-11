
export type SkinTone = 'Fair' | 'Medium' | 'Olive' | 'Deep';
export type Gender = 'Male' | 'Female' | 'Non-binary';

export interface ColorInfo {
  hex: string;
  name: string;
}

export interface ColorPalette {
  primary: ColorInfo[];
  secondary: ColorInfo[];
  accents: ColorInfo[];
  description: string;
}

export interface Recommendation {
  category: string;
  outfit: string;
  shoes: string;
  reasoning: string;
}

export interface ShoppingLink {
  platform: string;
  query: string;
  url: string;
}

export interface StyleAnalysis {
  skinTone: SkinTone;
  toneDescription: string;
  palette: ColorPalette;
  recommendations: {
    Casual: Recommendation;
    Business: Recommendation;
    Formal: Recommendation;
    Party: Recommendation;
  };
  hairstyles: string[];
  accessories: string[];
  shoppingLinks: ShoppingLink[];
}

export interface AppState {
  image: string | null;
  gender: Gender;
  isAnalyzing: boolean;
  result: StyleAnalysis | null;
  error: string | null;
}
