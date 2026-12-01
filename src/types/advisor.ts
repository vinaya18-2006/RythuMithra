export type LanguageCode = 'te' | 'en' | 'hi';

export type CropId =
  | 'tomato'
  | 'paddy'
  | 'cotton'
  | 'chilli'
  | 'groundnut'
  | 'maize'
  | 'banana'
  | 'wheat';

export type SymptomId =
  | 'yellow_leaves'
  | 'leaf_curl'
  | 'leaf_spots'
  | 'wilting'
  | 'pests_worms'
  | 'flower_fruit_drop'
  | 'root_stem_rot';

export interface LocalizedText {
  en: string;
  te: string;
  hi: string;
}

export interface AdvisorSessionState {
  cropId: CropId | null;
  symptomId: SymptomId | null;
  durationText: string | null;
  stage: 'initial' | 'awaiting_crop' | 'awaiting_symptom' | 'awaiting_duration' | 'guidance_ready';
}

export interface GuidanceReport {
  cropLabel: string;
  symptomLabel: string;
  durationSummary: string;
  summary: string;
  possibleCauses: string[];
  safeImmediateSteps: string[];
  whatToObserve: string[];
  whenToSeekExpert: string[];
  expertDisclaimer: string;
  chemicalSafetyNote: string;
  helplineNumber: string;
  source: 'local-knowledge-base' | 'local-plus-gemini';
}

export interface QuickReplyOption {
  id: string;
  label: string;
  value: string;
}

export interface AdvisorApiRequest {
  transcript: string;
  language: LanguageCode;
  session: AdvisorSessionState;
  inputMethod?: 'voice' | 'text' | 'example';
}

export interface AdvisorApiResponse {
  replyText: string;
  transliterationHelper?: string;
  spokenText: string;
  detectedCrop: { id: CropId; label: string } | null;
  detectedSymptom: { id: SymptomId; label: string } | null;
  detectedDuration: string | null;
  needsFollowUp: boolean;
  followUpQuestion?: string;
  quickReplies: QuickReplyOption[];
  guidance: GuidanceReport | null;
  updatedSession: AdvisorSessionState;
  source: 'local-knowledge-base' | 'local-plus-gemini';
}

export interface ChatTurn {
  id: string;
  role: 'farmer' | 'assistant';
  text: string;
  transliterationHelper?: string;
  spokenText?: string;
  inputMethod?: 'voice' | 'text' | 'example';
  timestamp: string;
  language: LanguageCode;
  detectedCropLabel?: string;
  detectedSymptomLabel?: string;
  detectedDuration?: string;
  quickReplies?: QuickReplyOption[];
  guidance?: GuidanceReport | null;
  source?: 'local-knowledge-base' | 'local-plus-gemini';
}

export interface CropCatalogItem {
  id: CropId;
  names: LocalizedText;
  season: LocalizedText;
  commonSymptoms: SymptomId[];
  quickTip: LocalizedText;
  samplePrompt: LocalizedText;
}
