export type Language = 'en' | 'zh';

export interface LocalizedString {
  en: string;
  zh: string;
}

export interface Dimension {
  id: string;
  name: LocalizedString;
  positiveLabel: LocalizedString; // Score > 50%
  negativeLabel: LocalizedString; // Score < 50%
  description: LocalizedString;
  positiveDesc: LocalizedString;
  negativeDesc: LocalizedString;
}

export interface Question {
  id: string;
  text: LocalizedString;
  weights: Record<string, number>; // dimensionId -> weight multiplier
}

export interface AnalysisResult {
  dimensionId: string;
  score: number; // -100 to 100 raw, or normalized 0-100
  normalizedScore: number; // 0 to 100
  label: string; // Already localized when computed
}

export interface KinkCharacter {
  name: string;
  minScore: number;
  maxScore: number;
  percentile: string;
  description: LocalizedString;
}

export type ScreenState = 'landing' | 'quiz' | 'analyzing' | 'results';
