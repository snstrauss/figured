export type Language = "he" | "en";

export type ColorKey =
  | "blue"
  | "teal"
  | "violet"
  | "rose"
  | "indigo"
  | "orange"
  | "slate"
  | "green"
  | "amber";

export interface Category {
  id: string;
  name: string;
  colorKey: ColorKey;
  entryIds: string[];
}

export interface NameDictionary {
  categories: Record<string, { name: string }>;
  symptoms: Record<string, { name: string; generalDescription: string }>;
}

export interface ProfileSummary {
  id: string;
  name: string;
}

export const fitRatings = [1, 2, 3, 4, 5] as const;
export type FitRating = (typeof fitRatings)[number];

export interface SymptomAssessment {
  impactRating?: number | null;
  fitRating?: FitRating;
  personalExamples?: string[];
}

export type AssessmentChanges = {
  fitRating?: FitRating;
  personalExperience?: string;
};

export interface Profile extends ProfileSummary {
  symptoms: Record<string, SymptomAssessment>;
}

export interface Catalog {
  categories: Category[];
  translations: Record<Language, NameDictionary>;
}
