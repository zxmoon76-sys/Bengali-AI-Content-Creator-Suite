export type Category = 'social' | 'blog' | 'email' | 'youtube' | 'marketing' | 'utility';

export type Tone = 'Funny' | 'Professional' | 'Emotional' | 'Informative' | 'Sales' | 'Friendly';

export type Language = 'Bengali' | 'English' | 'Both';

export interface GenerationRequest {
  category: Category;
  topic: string;
  tone: Tone;
  language: Language;
  additionalInfo?: string;
}

export interface Variant {
  title: string;
  content: string;
}

export interface GenerationResponse {
  variants: Variant[];
}
