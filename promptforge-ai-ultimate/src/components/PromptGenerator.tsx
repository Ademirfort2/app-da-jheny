'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, Wand2, Copy, Save, Share2, Download, Trash2, 
  ChevronDown, Check, RotateCcw, Zap, Brain, Target,
  Moon, Sun, Monitor, Search, Star, History, Settings,
  ArrowRight, BarChart3, FileText, Code, Image, Video
} from 'lucide-react';
import { promptEngine } from '@/lib/promptEngine';
import type { PromptMode, AITarget, PromptCategory, OptimizationResult } from '@/types';
import { PROMPT_MODES, AI_TARGETS, CATEGORIES } from '@/types';
import { cn } from '@/lib/utils';

export default function PromptGenerator() {
  const [inputPrompt, setInputPrompt] = useState('');
  const [selectedMode, setSelectedMode] = useState<PromptMode>('balanceado');
  const [selectedAI, setSelectedAI] = useState<AITarget>('universal');
  const [selectedCategory, setSelectedCategory] = useState<PromptCategory>('geral');
  const [optimizationResult, setOptimizationResult] = useState<OptimizationResult | null>(null);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [showExplanation, setShowExplanation] = useState(true);
  const [copied, setCopied] = useState(false);

  const handleOptimize = async () => {
    if (!inputPrompt.trim()) return;
    
    setIsOptimizing(true);
    try {
      const result = await promptEngine.optimize(inputPrompt, selectedMode, selectedAI);
      setOptimizationResult(result);
    } catch (error) {
      console.error('Erro ao otimizar:', error);
    } finally {
      setIsOptimizing(false);
    }
  };

  const handleCopy = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const qualityColor = (score: number) => {
    if (score >= 90) return 'text-green-400';
    if (score >= 70) return 'text-blue-400';
    if (score >= 50) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold gradient-text">PromptForge AI Ultimate</h1>
                <p className="text-sm text-gray-400">Prompt Intelligence Engine 2.0</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="glass p-2 rounded-lg hover:bg-white/10 transition-all">
                <Moon className="w-5 h-5" />
              </button>
              <button className="glass p-2 rounded-lg hover:bg-white/10 transition-all">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Input Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Input Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass rounded-2xl p-6"
            >
              <label className="block text-sm font-medium mb-2">
                Seu Prompt ou Ideia
              </label>
              <textarea
                value={inputPrompt}
                onChange={(e) => setInputPrompt(e.target.value)}
                placeholder="Ex: Quero criar um vídeo para vender um perfume..."
                className="w-full h-40 bg-black/30 border border-white/10 rounded-xl p-4 resize-none focus:outline-none focus:border-primary-500 transition-colors"
              />
              
              {/* Quick Actions */}
              <div className="flex flex-wrap gap-2 mt-4">
                <button
                  onClick={() => setInputPrompt('Crie uma landing page para SaaS')}
                  className="text-xs glass px-3 py-1.5 rounded-lg hover:bg-white/10 transition-all"
                >
                  🎯 Landing Page
                </button>
                <button
                  onClick={() => setInputPrompt('Gere um post viral para Instagram')}
                  className="text-xs glass px-3 py-1.5 rounded-lg hover:bg-white/10 transition-all"
                >
                  📱 Post Instagram
                </button>
                <button
                  onClick={() => setInputPrompt('Escreva código para API REST')}
                  className="text-xs glass px-3 py-1.5 rounded-lg hover:bg-white/10 transition-all"
                >
                  💻 API REST
                </button>
                <button
                  onClick={() => setInputPrompt('Crie imagem de produto profissional')}
                  className="text-xs glass px-3 py-1.5 rounded-lg hover:bg-white/10 transition-all"
                >
                  🎨 Imagem Produto
                </button>
              </div>
            </motion.div>

            {/* Options */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass rounded-2xl p-6"
            >
              <div className="grid md:grid-cols-3 gap-4">
                {/* Category */}
                <div>
                  <label className="block text-xs font-medium mb-2 text-gray-400">
                    Categoria
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value as PromptCategory)}
                    className="w-full bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary-500"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.icon} {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Mode */}
                <div>
                  <label className="block text-xs font-medium mb-2 text-gray-400">
                    Modo
                  </label>
                  <select
                    value={selectedMode}
                    onChange={(e) => setSelectedMode(e.target.value as PromptMode)}
                    className="w-full bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary-500"
                  >
                    {PROMPT_MODES.map((mode) => (
                      <option key={mode.value} value={mode.value}>
                        {mode.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* AI Target */}
                <div>
                  <label className="block text-xs font-medium mb-2 text-gray-400">
                    IA Alvo
                  </label>
                  <select
                    value={selectedAI}
                    onChange={(e) => setSelectedAI(e.target.value as AITarget)}
                    className="w-full bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary-500"
                  >
                    {AI_TARGETS.map((ai) => (
                      <option key={ai.value} value={ai.value}>
                        {ai.icon} {ai.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Optimize Button */}
              <button
                onClick={handleOptimize}
                disabled={!inputPrompt.trim() || isOptimizing}
                className={cn(
                  'w-full mt-6 bg-gradient-to-r from-primary-500 to-accent-500 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all',
                  (!inputPrompt.trim() || isOptimizing) && 'opacity-50 cursor-not-allowed',
                  !isOptimizing && 'hover:glow hover:scale-[1.02]'
                )}
              >
                {isOptimizing ? (
                  <>
                    <RotateCcw className="w-5 h-5 animate-spin" />
                    Otimizando...
                  </>
                ) : (
                  <>
                    <Wand2 className="w-5 h-5" />
                    Otimizar com IA
                  </>
                )}
              </button>
            </motion.div>

            {/* Result */}
            <AnimatePresence>
              {optimizationResult && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="glass rounded-2xl p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold flex items-center gap-2">
                      <Zap className="w-5 h-5 text-yellow-400" />
                      Prompt Otimizado
                    </h3>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleCopy(optimizationResult.optimizedPrompt)}
                        className="glass p-2 rounded-lg hover:bg-white/10 transition-all"
                        title="Copiar"
                      >
                        {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                      </button>
                      <button className="glass p-2 rounded-lg hover:bg-white/10 transition-all" title="Salvar">
                        <Save className="w-4 h-4" />
                      </button>
                      <button className="glass p-2 rounded-lg hover:bg-white/10 transition-all" title="Exportar">
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="bg-black/30 rounded-xl p-4 mb-4 font-mono text-sm whitespace-pre-wrap">
                    {optimizationResult.optimizedPrompt}
                  </div>

                  {/* Analysis */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    {[
                      { label: 'Qualidade', value: optimizationResult.analysis.overallQuality, icon: Star },
                      { label: 'Clareza', value: optimizationResult.analysis.clarity, icon: Brain },
                      { label: 'Precisão', value: optimizationResult.analysis.precision, icon: Target },
                      { label: 'Tokens', value: optimizationResult.analysis.estimatedTokens, icon: Zap },
                    ].map((metric, index) => (
                      <div key={index} className="bg-black/20 rounded-xl p-4 text-center">
                        <metric.icon className={cn('w-5 h-5 mx-auto mb-2', qualityColor(metric.value))} />
                        <div className={cn('text-2xl font-bold', qualityColor(metric.value))}>
                          {metric.value}
                        </div>
                        <div className="text-xs text-gray-400">{metric.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Explanation */}
                  {showExplanation && optimizationResult.explanation.whatChanged.length > 0 && (
                    <div className="border-t border-white/10 pt-4">
                      <button
                        onClick={() => setShowExplanation(!showExplanation)}
                        className="flex items-center gap-2 text-sm font-medium mb-3"
                      >
                        <BarChart3 className="w-4 h-4" />
                        Explicação das Mudanças
                        <ChevronDown className={cn('w-4 h-4 transition-transform', showExplanation && 'rotate-180')} />
                      </button>
                      
                      <AnimatePresence>
                        {showExplanation && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="space-y-3 overflow-hidden"
                          >
                            {optimizationResult.explanation.whatChanged.map((change, index) => (
                              <div key={index} className="flex items-start gap-2 text-sm">
                                <Check className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                                <span>{change}</span>
                              </div>
                            ))}
                            <div className="text-xs text-gray-400 mt-3 pt-3 border-t border-white/10">
                              {optimizationResult.explanation.expectedImpact}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass rounded-2xl p-6"
            >
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Estatísticas
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-400">Prompts Criados</span>
                  <span className="font-bold">0</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-400">Tokens Economizados</span>
                  <span className="font-bold text-green-400">0</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-400">Qualidade Média</span>
                  <span className="font-bold">-</span>
                </div>
              </div>
            </motion.div>

            {/* Templates */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Templates
                </h3>
                <Search className="w-4 h-4 text-gray-400" />
              </div>
              
              <div className="space-y-2">
                {[
                  { icon: '📢', name: 'Anúncios', count: 156 },
                  { icon: '📱', name: 'Redes Sociais', count: 243 },
                  { icon: '💻', name: 'Código', count: 189 },
                  { icon: '🎨', name: 'Imagens', count: 127 },
                  { icon: '🎬', name: 'Vídeos', count: 98 },
                  { icon: '📝', name: 'Copywriting', count: 176 },
                ].map((template, index) => (
                  <button
                    key={index}
                    className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-all text-left"
                  >
                    <span className="text-sm">{template.icon} {template.name}</span>
                    <span className="text-xs text-gray-400">{template.count}</span>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Recent */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="glass rounded-2xl p-6"
            >
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <History className="w-5 h-5" />
                Recentes
              </h3>
              <p className="text-sm text-gray-400 text-center py-4">
                Nenhum prompt recente
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
