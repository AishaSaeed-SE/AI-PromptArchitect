
export enum AppStage {
  INPUT = 'INPUT',
  CLARIFYING = 'CLARIFYING',
  TECH_STACK = 'TECH_STACK',
  MODEL_SELECT = 'MODEL_SELECT',
  GENERATING = 'GENERATING',
  RESULT = 'RESULT',
}

export enum AIModel {
  GEMINI = 'Google Gemini',
  CHATGPT = 'ChatGPT (OpenAI)',
  CLAUDE = 'Claude (Anthropic)',
  LOVABLE = 'Lovable/Bolt',
  GENERIC = 'Generic LLM',
}

export interface Message {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface AnalysisResult {
  isSufficient: boolean;
  missingInfo?: string[];
  nextQuestion?: string;
  summary?: string;
}

export interface TechStack {
  frontend: string[];
  backend: string[];
  database: string[];
}

export interface PromptConfig {
  topic: string;
  clarifications: Message[];
  techStack: TechStack;
  targetModel: AIModel;
}
