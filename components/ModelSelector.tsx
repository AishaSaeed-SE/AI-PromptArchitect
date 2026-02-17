import React from 'react';
import { AIModel } from '../types';

interface ModelSelectorProps {
  onSelect: (model: AIModel) => void;
}

const MODELS = [
  { 
    id: AIModel.GEMINI, 
    name: 'Gemini 1.5/2.0', 
    desc: 'Best for logic, large context, and structured output.',
    color: 'from-blue-500 to-indigo-500'
  },
  { 
    id: AIModel.CHATGPT, 
    name: 'ChatGPT (GPT-4o)', 
    desc: 'Conversational, great for creative writing and reasoning.',
    color: 'from-emerald-500 to-teal-500'
  },
  { 
    id: AIModel.CLAUDE, 
    name: 'Claude 3.5 Sonnet', 
    desc: 'Excellent for coding, nuance, and following complex instructions.',
    color: 'from-orange-500 to-amber-500'
  },
  { 
    id: AIModel.LOVABLE, 
    name: 'Lovable / Bolt', 
    desc: 'Optimized for full-stack web app generation tools.',
    color: 'from-pink-500 to-rose-500'
  },
];

const ModelSelector: React.FC<ModelSelectorProps> = ({ onSelect }) => {
  return (
    <div className="w-full max-w-4xl mx-auto animate-fade-in">
      <h2 className="text-3xl font-bold text-center text-slate-800 dark:text-white mb-2">Choose your Architect</h2>
      <p className="text-center text-slate-500 dark:text-slate-400 mb-10">Which AI model will you use this prompt with?</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MODELS.map((model) => (
          <button
            key={model.id}
            onClick={() => onSelect(model.id)}
            className="relative group overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 text-left transition-all hover:border-slate-400 dark:hover:border-slate-500 hover:shadow-2xl hover:-translate-y-1"
          >
            <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${model.color} blur-[60px] opacity-10 dark:opacity-20 group-hover:opacity-30 dark:group-hover:opacity-40 transition-opacity`}></div>
            
            <div className="relative z-10">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">{model.name}</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{model.desc}</p>
            </div>
            
            <div className="mt-6 flex items-center text-sm font-medium text-slate-400 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
              Select Model 
              <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ModelSelector;