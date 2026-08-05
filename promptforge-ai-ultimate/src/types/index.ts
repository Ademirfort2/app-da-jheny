// Tipos principais do PromptForge AI Ultimate

export interface Prompt {
  id: string;
  title: string;
  content: string;
  originalContent?: string;
  category: PromptCategory;
  mode: PromptMode;
  targetAI: AITarget;
  tokensUsed: number;
  tokensSaved?: number;
  qualityScore: number;
  createdAt: Date;
  updatedAt: Date;
  isFavorite: boolean;
  tags: string[];
}

export type PromptCategory = 
  | 'marketing'
  | 'copywriting'
  | 'codigo'
  | 'imagens'
  | 'videos'
  | 'redes-sociais'
  | 'seo'
  | 'negocios'
  | 'automacao'
  | 'agentes-ia'
  | 'estudos'
  | 'pesquisa'
  | 'landing-pages'
  | 'sites'
  | 'saas'
  | 'mobile'
  | 'geral';

export type PromptMode =
  | 'ultra-compact'
  | 'compact'
  | 'balanceado'
  | 'premium'
  | 'expert'
  | 'criativo'
  | 'tecnico'
  | 'marketing'
  | 'copywriting'
  | 'estudos'
  | 'pesquisa'
  | 'codigo'
  | 'landing-pages'
  | 'sites'
  | 'saas'
  | 'mobile'
  | 'imagens-ia'
  | 'videos-ia'
  | 'redes-sociais'
  | 'seo'
  | 'negocios'
  | 'automacoes'
  | 'agentes-ia';

export type AITarget =
  | 'chatgpt'
  | 'gpt-5'
  | 'gemini'
  | 'claude'
  | 'grok'
  | 'deepseek'
  | 'qwen'
  | 'llama'
  | 'mistral'
  | 'midjourney'
  | 'flux'
  | 'stable-diffusion'
  | 'ideogram'
  | 'veo'
  | 'runway'
  | 'kling'
  | 'hailuo-ai'
  | 'elevenlabs'
  | 'lovable'
  | 'bolt-new'
  | 'cursor'
  | 'windsurf'
  | 'replit-ai'
  | 'v0'
  | 'universal';

export interface PromptAnalysis {
  overallQuality: number;
  tokenSavings: number;
  clarity: number;
  context: number;
  precision: number;
  creativity: number;
  compatibility: number;
  successProbability: number;
  estimatedTokens: number;
  improvements: string[];
  removedWords: string[];
  performanceGain: string;
}

export interface Template {
  id: string;
  title: string;
  description: string;
  category: PromptCategory;
  mode: PromptMode;
  content: string;
  tags: string[];
  usageCount: number;
  rating: number;
}

export interface DashboardStats {
  totalPrompts: number;
  totalTokensSaved: number;
  averageQuality: number;
  mostUsedCategories: { category: string; count: number }[];
  recentPrompts: Prompt[];
  favoritePrompts: Prompt[];
}

export interface OptimizationResult {
  optimizedPrompt: string;
  analysis: PromptAnalysis;
  explanation: {
    whatChanged: string[];
    whyChanged: string[];
    expectedImpact: string;
    tokenSavings: number;
  };
  versions: {
    ultraCompact: string;
    balanced: string;
    premium: string;
  };
}

export interface UserPreferences {
  defaultMode: PromptMode;
  defaultAI: AITarget;
  theme: 'dark' | 'light' | 'system';
  language: 'pt-BR' | 'en' | 'es';
  autoSave: boolean;
  showExplanation: boolean;
}

export const AI_TARGETS: { value: AITarget; label: string; icon: string }[] = [
  { value: 'chatgpt', label: 'ChatGPT', icon: '🤖' },
  { value: 'gpt-5', label: 'GPT-5', icon: '🧠' },
  { value: 'gemini', label: 'Gemini', icon: '💎' },
  { value: 'claude', label: 'Claude', icon: '🎭' },
  { value: 'grok', label: 'Grok', icon: '⚡' },
  { value: 'deepseek', label: 'DeepSeek', icon: '🔍' },
  { value: 'qwen', label: 'Qwen', icon: '🐉' },
  { value: 'llama', label: 'Llama', icon: '🦙' },
  { value: 'mistral', label: 'Mistral', icon: '🌪️' },
  { value: 'midjourney', label: 'Midjourney', icon: '🎨' },
  { value: 'flux', label: 'FLUX', icon: '⚡' },
  { value: 'stable-diffusion', label: 'Stable Diffusion', icon: '🖼️' },
  { value: 'ideogram', label: 'Ideogram', icon: '📝' },
  { value: 'veo', label: 'Veo', icon: '🎬' },
  { value: 'runway', label: 'Runway', icon: '✈️' },
  { value: 'kling', label: 'Kling', icon: '🔔' },
  { value: 'hailuo-ai', label: 'Hailuo AI', icon: '🌊' },
  { value: 'elevenlabs', label: 'ElevenLabs', icon: '🎙️' },
  { value: 'lovable', label: 'Lovable', icon: '❤️' },
  { value: 'bolt-new', label: 'Bolt.new', icon: '⚡' },
  { value: 'cursor', label: 'Cursor', icon: '🎯' },
  { value: 'windsurf', label: 'Windsurf', icon: '🏄' },
  { value: 'replit-ai', label: 'Replit AI', icon: '💻' },
  { value: 'v0', label: 'v0', icon: '🔷' },
  { value: 'universal', label: 'Universal', icon: '🌐' },
];

export const PROMPT_MODES: { value: PromptMode; label: string; description: string }[] = [
  { value: 'ultra-compact', label: 'Ultra Compact', description: 'Máxima economia de tokens' },
  { value: 'compact', label: 'Compact', description: 'Equilíbrio entre tamanho e qualidade' },
  { value: 'balanceado', label: 'Balanceado', description: 'Qualidade e tamanho equilibrados' },
  { value: 'premium', label: 'Premium', description: 'Alta qualidade com contexto completo' },
  { value: 'expert', label: 'Expert', description: 'Nível profissional avançado' },
  { value: 'criativo', label: 'Criativo', description: 'Foco em criatividade e inovação' },
  { value: 'tecnico', label: 'Técnico', description: 'Precisão técnica detalhada' },
  { value: 'marketing', label: 'Marketing', description: 'Otimizado para marketing' },
  { value: 'copywriting', label: 'Copywriting', description: 'Persuasão e conversão' },
  { value: 'codigo', label: 'Código', description: 'Desenvolvimento e programação' },
  { value: 'imagens-ia', label: 'Imagens IA', description: 'Geração de imagens' },
  { value: 'videos-ia', label: 'Vídeos IA', description: 'Geração de vídeos' },
  { value: 'redes-sociais', label: 'Redes Sociais', description: 'Conteúdo para redes sociais' },
  { value: 'seo', label: 'SEO', description: 'Otimização para buscadores' },
  { value: 'agentes-ia', label: 'Agentes IA', description: 'Automação e agentes inteligentes' },
];

export const CATEGORIES: { value: PromptCategory; label: string; icon: string }[] = [
  { value: 'marketing', label: 'Marketing', icon: '📢' },
  { value: 'copywriting', label: 'Copywriting', icon: '✍️' },
  { value: 'codigo', label: 'Código', icon: '💻' },
  { value: 'imagens', label: 'Imagens', icon: '🎨' },
  { value: 'videos', label: 'Vídeos', icon: '🎬' },
  { value: 'redes-sociais', label: 'Redes Sociais', icon: '📱' },
  { value: 'seo', label: 'SEO', icon: '🔍' },
  { value: 'negocios', label: 'Negócios', icon: '💼' },
  { value: 'automacao', label: 'Automação', icon: '⚙️' },
  { value: 'agentes-ia', label: 'Agentes IA', icon: '🤖' },
  { value: 'estudos', label: 'Estudos', icon: '📚' },
  { value: 'pesquisa', label: 'Pesquisa', icon: '🔬' },
  { value: 'landing-pages', label: 'Landing Pages', icon: '🎯' },
  { value: 'sites', label: 'Sites', icon: '🌐' },
  { value: 'saas', label: 'SaaS', icon: '☁️' },
  { value: 'mobile', label: 'Mobile', icon: '📲' },
  { value: 'geral', label: 'Geral', icon: '⭐' },
];
