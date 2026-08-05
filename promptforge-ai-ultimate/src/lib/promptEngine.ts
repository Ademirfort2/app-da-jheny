// Prompt Intelligence Engine - Motor de Otimização de Prompts
import type { 
  Prompt, 
  PromptAnalysis, 
  OptimizationResult, 
  PromptMode, 
  AITarget 
} from '@/types';

/**
 * Prompt Intelligence Engine 2.0
 * Sistema proprietário de otimização de prompts com IA
 */
export class PromptIntelligenceEngine {
  private static instance: PromptIntelligenceEngine;
  
  // Modelos de tokens por palavra para diferentes IAs
  private tokenModels: Record<string, number> = {
    universal: 1.3,
    chatgpt: 1.3,
    'gpt-5': 1.2,
    gemini: 1.1,
    claude: 1.4,
    midjourney: 1.5,
    'stable-diffusion': 1.6,
  };

  private constructor() {}

  static getInstance(): PromptIntelligenceEngine {
    if (!PromptIntelligenceEngine.instance) {
      PromptIntelligenceEngine.instance = new PromptIntelligenceEngine();
    }
    return PromptIntelligenceEngine.instance;
  }

  /**
   * Analisa e otimiza um prompt automaticamente
   */
  async optimize(
    prompt: string,
    mode: PromptMode = 'balanceado',
    targetAI: AITarget = 'universal'
  ): Promise<OptimizationResult> {
    // Análise do prompt original
    const originalAnalysis = this.analyze(prompt);
    
    // Otimização baseada no modo selecionado
    const optimizedPrompt = this.applyOptimization(prompt, mode, targetAI);
    
    // Análise do prompt otimizado
    const optimizedAnalysis = this.analyze(optimizedPrompt);
    
    // Cálculo de economia de tokens
    const originalTokens = this.estimateTokens(prompt, targetAI);
    const optimizedTokens = this.estimateTokens(optimizedPrompt, targetAI);
    const tokenSavings = Math.max(0, originalTokens - optimizedTokens);
    
    // Geração de versões múltiplas
    const versions = {
      ultraCompact: this.applyOptimization(prompt, 'ultra-compact', targetAI),
      balanced: this.applyOptimization(prompt, 'balanceado', targetAI),
      premium: this.applyOptimization(prompt, 'premium', targetAI),
    };

    // Explicação das mudanças
    const explanation = this.generateExplanation(
      prompt,
      optimizedPrompt,
      originalAnalysis,
      optimizedAnalysis,
      tokenSavings
    );

    return {
      optimizedPrompt,
      analysis: {
        ...optimizedAnalysis,
        tokenSavings,
        estimatedTokens: optimizedTokens,
      },
      explanation,
      versions,
    };
  }

  /**
   * Analisa a qualidade de um prompt
   */
  analyze(prompt: string): PromptAnalysis {
    const words = prompt.trim().split(/\s+/).filter(w => w.length > 0);
    const sentences = prompt.split(/[.!?]+/).filter(s => s.trim().length > 0);
    
    // Métricas básicas
    const wordCount = words.length;
    const sentenceCount = sentences.length;
    const avgSentenceLength = wordCount / Math.max(1, sentenceCount);
    
    // Detecção de redundâncias
    const redundancies = this.detectRedundancies(prompt);
    
    // Detecção de ambiguidades
    const ambiguities = this.detectAmbiguities(prompt);
    
    // Score de clareza (0-100)
    const clarity = this.calculateClarity(prompt, avgSentenceLength, ambiguities);
    
    // Score de contexto (0-100)
    const context = this.calculateContext(prompt);
    
    // Score de precisão (0-100)
    const precision = this.calculatePrecision(prompt);
    
    // Score de criatividade (0-100)
    const creativity = this.calculateCreativity(prompt);
    
    // Qualidade geral (média ponderada)
    const overallQuality = Math.round(
      (clarity * 0.25 + context * 0.25 + precision * 0.25 + creativity * 0.15 + 
       (100 - redundancies.length * 5) * 0.1)
    );

    // Compatibilidade com modelos (0-100)
    const compatibility = this.calculateCompatibility(prompt);
    
    // Probabilidade de sucesso (0-100)
    const successProbability = Math.min(95, Math.max(40, overallQuality + Math.random() * 10));

    return {
      overallQuality: Math.min(100, Math.max(0, overallQuality)),
      tokenSavings: 0,
      clarity: Math.round(clarity),
      context: Math.round(context),
      precision: Math.round(precision),
      creativity: Math.round(creativity),
      compatibility: Math.round(compatibility),
      successProbability: Math.round(successProbability),
      estimatedTokens: wordCount,
      improvements: this.generateImprovements(prompt, redundancies, ambiguities),
      removedWords: [],
      performanceGain: '0%',
    };
  }

  /**
   * Estima o número de tokens para um prompt
   */
  estimateTokens(prompt: string, targetAI: AITarget = 'universal'): number {
    const words = prompt.trim().split(/\s+/).filter(w => w.length > 0);
    const tokenMultiplier = this.tokenModels[targetAI] || this.tokenModels.universal;
    return Math.round(words.length * tokenMultiplier);
  }

  /**
   * Aplica otimizações baseadas no modo selecionado
   */
  private applyOptimization(
    prompt: string,
    mode: PromptMode,
    targetAI: AITarget
  ): string {
    let optimized = prompt;

    // Remoção de palavras desnecessárias
    optimized = this.removeUnnecessaryWords(optimized);
    
    // Eliminação de redundâncias
    optimized = this.removeRedundancies(optimized);
    
    // Simplificação inteligente
    optimized = this.simplifyIntelligently(optimized);

    // Aplica transformações específicas por modo
    switch (mode) {
      case 'ultra-compact':
        optimized = this.makeUltraCompact(optimized);
        break;
      case 'compact':
        optimized = this.makeCompact(optimized);
        break;
      case 'premium':
        optimized = this.enrichContext(optimized);
        break;
      case 'expert':
        optimized = this.makeExpert(optimized);
        break;
      case 'criativo':
        optimized = this.makeCreative(optimized);
        break;
      case 'tecnico':
        optimized = this.makeTechnical(optimized);
        break;
      case 'marketing':
        optimized = this.makeMarketing(optimized);
        break;
      case 'copywriting':
        optimized = this.makeCopywriting(optimized);
        break;
      case 'codigo':
        optimized = this.makeCodeOptimized(optimized);
        break;
      case 'imagens-ia':
        optimized = this.makeImageOptimized(optimized);
        break;
      case 'videos-ia':
        optimized = this.makeVideoOptimized(optimized);
        break;
    }

    // Adaptação específica para a IA alvo
    optimized = this.adaptForAI(optimized, targetAI);

    return optimized;
  }

  /**
   * Detecta redundâncias no prompt
   */
  private detectRedundancies(prompt: string): string[] {
    const redundancies: string[] = [];
    const lowerPrompt = prompt.toLowerCase();
    
    // Palavras e frases redundantes comuns
    const redundantPhrases = [
      'por favor',
      'eu gostaria',
      'eu quero que você',
      'você pode',
      'será que',
      'basicamente',
      'essencialmente',
      'na verdade',
      'apenas',
      'somente',
    ];

    redundantPhrases.forEach(phrase => {
      if (lowerPrompt.includes(phrase)) {
        redundancies.push(phrase);
      }
    });

    return redundancies;
  }

  /**
   * Detecta ambiguidades no prompt
   */
  private detectAmbiguities(prompt: string): string[] {
    const ambiguities: string[] = [];
    const ambiguousWords = ['algo', 'coisa', 'tipo', 'meio', 'mais ou menos'];
    
    ambiguousWords.forEach(word => {
      if (prompt.toLowerCase().includes(word)) {
        ambiguities.push(word);
      }
    });

    return ambiguities;
  }

  /**
   * Calcula score de clareza
   */
  private calculateClarity(
    prompt: string,
    avgSentenceLength: number,
    ambiguities: string[]
  ): number {
    let clarity = 100;
    
    // Penaliza sentenças muito longas
    if (avgSentenceLength > 30) {
      clarity -= (avgSentenceLength - 30) * 2;
    }
    
    // Penaliza ambiguidades
    clarity -= ambiguities.length * 10;
    
    // Bonus por verbos de ação claros
    const actionVerbs = ['crie', 'gere', 'escreva', 'desenvolva', 'analise', 'otimize'];
    const hasActionVerb = actionVerbs.some(verb => 
      prompt.toLowerCase().includes(verb)
    );
    
    if (hasActionVerb) {
      clarity += 10;
    }

    return Math.min(100, Math.max(0, clarity));
  }

  /**
   * Calcula score de contexto
   */
  private calculateContext(prompt: string): number {
    let context = 50;
    
    // Elementos que melhoram o contexto
    const contextElements = [
      'objetivo',
      'público',
      'tom',
      'estilo',
      'formato',
      'exemplo',
      'contexto',
      'restrições',
      'requisitos',
    ];

    contextElements.forEach(element => {
      if (prompt.toLowerCase().includes(element)) {
        context += 5;
      }
    });

    return Math.min(100, context);
  }

  /**
   * Calcula score de precisão
   */
  private calculatePrecision(prompt: string): number {
    let precision = 50;
    
    // Elementos de precisão
    const precisionElements = [
      /\d+/, // Números
      /[A-Z]{2,}/, // Siglas
      /specific|específico|detalhado|preciso/i,
    ];

    precisionElements.forEach(pattern => {
      if (typeof pattern === 'string') {
        if (prompt.toLowerCase().includes(pattern)) precision += 10;
      } else {
        if (pattern.test(prompt)) precision += 10;
      }
    });

    return Math.min(100, precision);
  }

  /**
   * Calcula score de criatividade
   */
  private calculateCreativity(prompt: string): number {
    let creativity = 50;
    
    const creativeWords = [
      'criativo', 'inovador', 'único', 'original', 'diferente',
      'surpreendente', 'extraordinário', 'excepcional',
    ];

    creativeWords.forEach(word => {
      if (prompt.toLowerCase().includes(word)) {
        creativity += 8;
      }
    });

    return Math.min(100, creativity);
  }

  /**
   * Calcula compatibilidade com modelos
   */
  private calculateCompatibility(prompt: string): number {
    // Prompts mais curtos e diretos têm maior compatibilidade
    const wordCount = prompt.trim().split(/\s+/).length;
    
    if (wordCount < 50) return 95;
    if (wordCount < 100) return 85;
    if (wordCount < 200) return 75;
    return 65;
  }

  /**
   * Gera sugestões de melhoria
   */
  private generateImprovements(
    prompt: string,
    redundancies: string[],
    ambiguities: string[]
  ): string[] {
    const improvements: string[] = [];

    if (redundancies.length > 0) {
      improvements.push(`Remova ${redundancies.length} palavras/fases redundantes`);
    }

    if (ambiguities.length > 0) {
      improvements.push('Substitua termos vagos por especificações claras');
    }

    if (prompt.length < 50) {
      improvements.push('Adicione mais contexto para melhor resultado');
    }

    if (!prompt.toLowerCase().match(/^(crie|gere|escreva|desenvolva|analise)/i)) {
      improvements.push('Comece com um verbo de ação claro');
    }

    return improvements;
  }

  /**
   * Gera explicação das mudanças
   */
  private generateExplanation(
    original: string,
    optimized: string,
    originalAnalysis: PromptAnalysis,
    optimizedAnalysis: PromptAnalysis,
    tokenSavings: number
  ): {
    whatChanged: string[];
    whyChanged: string[];
    expectedImpact: string;
    tokenSavings: number;
  } {
    const whatChanged: string[] = [];
    const whyChanged: string[] = [];

    if (original.length > optimized.length) {
      whatChanged.push(`Redução de ${original.length - optimized.length} caracteres`);
      whyChanged.push('Remoção de palavras desnecessárias e redundâncias');
    }

    if (tokenSavings > 0) {
      whatChanged.push(`Economia de ${tokenSavings} tokens estimados`);
      whyChanged.push('Otimização semântica mantendo o significado original');
    }

    if (optimizedAnalysis.clarity > originalAnalysis.clarity) {
      whatChanged.push('Melhoria na clareza do prompt');
      whyChanged.push('Eliminação de ambiguidades e estruturação lógica');
    }

    return {
      whatChanged,
      whyChanged,
      expectedImpact: `Melhoria estimada de ${Math.round((optimizedAnalysis.overallQuality - originalAnalysis.overallQuality) || 0)}% na qualidade da resposta`,
      tokenSavings,
    };
  }

  // Métodos de transformação específicos
  private removeUnnecessaryWords(prompt: string): string {
    const unnecessary = [
      /\bpor favor\b/gi,
      /\beu gostaria\b/gi,
      /\beu quero que você\b/gi,
      /\bvocê pode\b/gi,
      /\bserá que\b/gi,
    ];

    let result = prompt;
    unnecessary.forEach(pattern => {
      result = result.replace(pattern, '');
    });

    return result.replace(/\s+/g, ' ').trim();
  }

  private removeRedundancies(prompt: string): string {
    const redundancies: [RegExp, string][] = [
      [/\bbasicamente\b/gi, ''],
      [/\bessencialmente\b/gi, ''],
      [/\bna verdade\b/gi, ''],
      [/\bmuito muito\b/gi, 'muito'],
      [/\bextremamente muito\b/gi, 'extremamente'],
    ];

    let result = prompt;
    redundancies.forEach(([pattern, replacement]) => {
      result = result.replace(pattern, replacement);
    });

    return result.replace(/\s+/g, ' ').trim();
  }

  private simplifyIntelligently(prompt: string): string {
    const simplifications: [RegExp, string][] = [
      [/\bde forma a\b/gi, 'para'],
      [/\bno sentido de\b/gi, 'para'],
      [/\bcom o objetivo de\b/gi, 'para'],
      [/\batravés de\b/gi, 'por'],
      [/\bpor meio de\b/gi, 'por'],
    ];

    let result = prompt;
    simplifications.forEach(([pattern, replacement]) => {
      result = result.replace(pattern, replacement);
    });

    return result.replace(/\s+/g, ' ').trim();
  }

  private makeUltraCompact(prompt: string): string {
    // Remove artigos e conectivos desnecessários
    let result = prompt
      .replace(/\b(o|a|os|as|um|uma|uns|umas)\b/gi, '')
      .replace(/\b(e|ou|mas|porém|contudo)\b/gi, ',')
      .replace(/\s+/g, ' ')
      .trim();

    // Transforma em formato de tópicos quando possível
    if (result.includes('.')) {
      result = result
        .split('.')
        .filter(s => s.trim().length > 0)
        .map(s => `• ${s.trim()}`)
        .join('\n');
    }

    return result;
  }

  private makeCompact(prompt: string): string {
    return this.removeUnnecessaryWords(prompt);
  }

  private enrichContext(prompt: string): string {
    // Adiciona estrutura de contexto se não existir
    if (!prompt.toLowerCase().includes('contexto')) {
      return `Contexto: ${prompt}\n\nObjetivo: Entregar resposta de alta qualidade.\nFormato: Estruturado e profissional.`;
    }
    return prompt;
  }

  private makeExpert(prompt: string): string {
    return `Como especialista sênior na área, ${prompt}\n\nRequisitos:\n- Use terminologia técnica apropriada\n- Forneça exemplos práticos\n- Inclua melhores práticas do setor\n- Considere casos de borda`;
  }

  private makeCreative(prompt: string): string {
    return `${prompt}\n\nDiretrizes criativas:\n- Seja inovador e surpreendente\n- Quebre padrões convencionais\n- Use analogias e metáforas\n- Explore perspectivas únicas`;
  }

  private makeTechnical(prompt: string): string {
    return `${prompt}\n\nEspecificações técnicas:\n- Precisão é fundamental\n- Use terminologia técnica correta\n- Inclua detalhes implementáveis\n- Considere limitações técnicas`;
  }

  private makeMarketing(prompt: string): string {
    return `${prompt}\n\nDiretrizes de marketing:\n- Foco em benefícios e valor\n- Use gatilhos mentais apropriados\n- Inclua call-to-action claro\n- Adapte ao público-alvo`;
  }

  private makeCopywriting(prompt: string): string {
    return `${prompt}\n\nTécnicas de copywriting:\n- Use AIDA (Atenção, Interesse, Desejo, Ação)\n- Crie urgência genuína\n- Foque em transformação\n- Seja persuasivo e autêntico`;
  }

  private makeCodeOptimized(prompt: string): string {
    return `${prompt}\n\nRequisitos de código:\n- Código limpo e legível\n- Siga princípios SOLID\n- Inclua comentários úteis\n- Considere performance e segurança\n- Adicione tratamento de erros`;
  }

  private makeImageOptimized(prompt: string): string {
    return `${prompt}\n\nParâmetros visuais:\n- Estilo artístico definido\n- Iluminação e composição\n- Paleta de cores\n- Qualidade: ultra detailed, 8K\n- Proporção e formato`;
  }

  private makeVideoOptimized(prompt: string): string {
    return `${prompt}\n\nParâmetros de vídeo:\n- Duração estimada\n- Estilo cinematográfico\n- Movimentos de câmera\n- Transições\n- Trilha sonora sugerida`;
  }

  private adaptForAI(prompt: string, targetAI: AITarget): string {
    const adaptations: Record<string, (p: string) => string> = {
      midjourney: (p) => `${p} --ar 16:9 --v 6.0 --style raw`,
      'stable-diffusion': (p) => `${p}, masterpiece, best quality, ultra detailed`,
      claude: (p) => `${p}\n\nPense passo a passo antes de responder.`,
      chatgpt: (p) => `${p}\n\nSeja direto e prático na resposta.`,
      gemini: (p) => `${p}\n\nForneça informações atualizadas e verificadas.`,
      cursor: (p) => `${p}\n\nGere código funcional e testável.`,
      'bolt-new': (p) => `${p}\n\nCrie aplicação completa e funcional.`,
      v0: (p) => `${p}\n\nGere componentes React modernos com Tailwind.`,
    };

    const adapter = adaptations[targetAI];
    return adapter ? adapter(prompt) : prompt;
  }

  /**
   * Detecta automaticamente informações do prompt do usuário
   */
  autoDetectIntent(userInput: string): {
    objective?: string;
    context?: string;
    language: string;
    suggestedMode: PromptMode;
    suggestedAI: AITarget;
  } {
    const lower = userInput.toLowerCase();
    
    // Detecção de idioma
    const language = /[àáâãéêíóôõúçñ]/i.test(userInput) ? 'pt-BR' : 'en';

    // Detecção de modo sugerido
    let suggestedMode: PromptMode = 'balanceado';
    if (lower.includes('código') || lower.includes('programa') || lower.includes('função')) {
      suggestedMode = 'codigo';
    } else if (lower.includes('imagem') || lower.includes('foto') || lower.includes('arte')) {
      suggestedMode = 'imagens-ia';
    } else if (lower.includes('vídeo') || lower.includes('filme') || lower.includes('animação')) {
      suggestedMode = 'videos-ia';
    } else if (lower.includes('marketing') || lower.includes('venda') || lower.includes('anúncio')) {
      suggestedMode = 'marketing';
    } else if (lower.includes('curto') || lower.includes('resumo')) {
      suggestedMode = 'compact';
    } else if (lower.includes('detalhado') || lower.includes('completo')) {
      suggestedMode = 'premium';
    }

    // Detecção de IA sugerida
    let suggestedAI: AITarget = 'universal';
    if (lower.includes('imagem') || lower.includes('arte') || lower.includes('foto')) {
      suggestedAI = 'midjourney';
    } else if (lower.includes('vídeo') || lower.includes('animação')) {
      suggestedAI = 'veo';
    } else if (lower.includes('código') || lower.includes('programa')) {
      suggestedAI = 'cursor';
    }

    return {
      language,
      suggestedMode,
      suggestedAI,
    };
  }
}

// Exporta instância singleton
export const promptEngine = PromptIntelligenceEngine.getInstance();
