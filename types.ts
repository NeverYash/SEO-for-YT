export enum Tone {
  Exciting = 'Exciting',
  Professional = 'Professional',
  Funny = 'Funny',
  Educational = 'Educational',
  Dramatic = 'Dramatic',
  Clickbait = 'Clickbait (Moderate)',
}

export interface GeneratorOptions {
  script: string;
  tone: Tone;
  keywords?: string;
}

export interface GeneratedResult {
  titles: string[];
  description: string;
  tags: string[];
  hashtags: string[];
  hook: string;
}

export interface ValidationState {
  isValid: boolean;
  message: string;
}
