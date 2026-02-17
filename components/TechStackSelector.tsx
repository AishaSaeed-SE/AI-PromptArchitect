import React, { useState } from 'react';
import { TechStack } from '../types';

interface TechStackSelectorProps {
  onConfirm: (stack: TechStack) => void;
  onSkip: () => void;
}

// Added 'type' to frontend options to distinguish between frameworks and libraries
const OPTIONS = {
  frontend: [
    { id: 'react', label: 'React.js', icon: '⚛️', type: 'framework' },
    { id: 'next', label: 'Next.js', icon: '▲', type: 'framework' },
    { id: 'vue', label: 'Vue.js', icon: '💚', type: 'framework' },
    { id: 'svelte', label: 'Svelte', icon: '🧡', type: 'framework' },
    { id: 'rn', label: 'React Native', icon: '📱', type: 'framework' },
    { id: 'tailwind', label: 'Tailwind CSS', icon: '🎨', type: 'lib' },
    { id: 'shadcn', label: 'Shadcn UI', icon: '🎭', type: 'lib' },
  ],
  backend: [
    { id: 'node', label: 'Node.js', icon: '🟩' },
    { id: 'python', label: 'Python', icon: '🐍' },
    { id: 'go', label: 'Go', icon: '🐹' },
    { id: 'supabase', label: 'Supabase', icon: '⚡' },
    { id: 'firebase', label: 'Firebase', icon: '🔥' },
    { id: 'express', label: 'Express.js', icon: '🚂' },
  ],
  database: [
    { id: 'postgres', label: 'PostgreSQL', icon: '🐘' },
    { id: 'mongo', label: 'MongoDB', icon: '🍃' },
    { id: 'mysql', label: 'MySQL', icon: '🐬' },
    { id: 'redis', label: 'Redis', icon: '🔴' },
    { id: 'sqlite', label: 'SQLite', icon: '🪶' },
  ]
};

const TechStackSelector: React.FC<TechStackSelectorProps> = ({ onConfirm, onSkip }) => {
  const [selections, setSelections] = useState<TechStack>({
    frontend: [],
    backend: [],
    database: []
  });

  const toggleSelection = (category: keyof TechStack, item: string, type?: string) => {
    setSelections(prev => {
      const current = prev[category];
      const exists = current.includes(item);

      // Deselect if already selected
      if (exists) {
        return {
          ...prev,
          [category]: current.filter(i => i !== item)
        };
      }

      // Logic for Frontend: Frameworks are single-choice (Radio), Libs are multi-choice
      if (category === 'frontend') {
        if (type === 'framework') {
          // Identify all framework labels
          const frameworkLabels = OPTIONS.frontend
            .filter(opt => opt.type === 'framework')
            .map(opt => opt.label);
          
          // Remove any existing framework selection
          const filtered = current.filter(i => !frameworkLabels.includes(i));
          
          return { ...prev, frontend: [...filtered, item] };
        } else {
          // Styling libraries - allow adding multiple
          return { ...prev, frontend: [...current, item] };
        }
      }

      // Logic for Backend & Database: Max 2 selections (FIFO behavior)
      if (category === 'backend' || category === 'database') {
        if (current.length >= 2) {
          // Remove the first selected item (oldest) to make room for the new one
          const [, ...rest] = current;
          return { ...prev, [category]: [...rest, item] };
        }
        return { ...prev, [category]: [...current, item] };
      }

      return prev;
    });
  };

  const handleConfirm = () => {
    onConfirm(selections);
  };

  const isAnySelected = 
    selections.frontend.length > 0 || 
    selections.backend.length > 0 || 
    selections.database.length > 0;

  return (
    <div className="w-full max-w-5xl mx-auto animate-fade-in pb-12">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white mb-3">
          Choose Your Tech Stack
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-lg">
          Select the technologies you want to use for this project.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
        {/* Frontend Column */}
        <div className="bg-white dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <span className="text-xl">💻</span>
              <h3 className="font-bold text-slate-800 dark:text-slate-100">Frontend & UI</h3>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md">1 Framework</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {OPTIONS.frontend.map(opt => (
              <button
                key={opt.id}
                onClick={() => toggleSelection('frontend', opt.label, opt.type)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition-all duration-200 ${
                  selections.frontend.includes(opt.label)
                    ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/20 scale-105'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-blue-400 dark:hover:border-blue-500/50'
                }`}
              >
                <span>{opt.icon}</span>
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Backend Column */}
        <div className="bg-white dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <span className="text-xl">⚙️</span>
              <h3 className="font-bold text-slate-800 dark:text-slate-100">Backend & API</h3>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md">Max 2</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {OPTIONS.backend.map(opt => (
              <button
                key={opt.id}
                onClick={() => toggleSelection('backend', opt.label)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition-all duration-200 ${
                  selections.backend.includes(opt.label)
                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-md shadow-emerald-500/20 scale-105'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-emerald-400 dark:hover:border-emerald-500/50'
                }`}
              >
                <span>{opt.icon}</span>
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Database Column */}
        <div className="bg-white dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
           <div className="flex items-center justify-between mb-6 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <span className="text-xl">🗄️</span>
              <h3 className="font-bold text-slate-800 dark:text-slate-100">Database</h3>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md">Max 2</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {OPTIONS.database.map(opt => (
              <button
                key={opt.id}
                onClick={() => toggleSelection('database', opt.label)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition-all duration-200 ${
                  selections.database.includes(opt.label)
                    ? 'bg-purple-600 border-purple-600 text-white shadow-md shadow-purple-500/20 scale-105'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-purple-400 dark:hover:border-purple-500/50'
                }`}
              >
                <span>{opt.icon}</span>
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-4">
        <button
          onClick={onSkip}
          className="px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium transition-colors"
        >
          Skip / Decide Later
        </button>
        <button
          onClick={handleConfirm}
          className={`flex items-center gap-2 px-8 py-3 rounded-xl font-bold text-white transition-all transform active:scale-95 shadow-lg ${
            isAnySelected 
              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-blue-500/25'
              : 'bg-slate-400 cursor-not-allowed opacity-50'
          }`}
          disabled={!isAnySelected}
        >
          Continue to Model Selection
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default TechStackSelector;