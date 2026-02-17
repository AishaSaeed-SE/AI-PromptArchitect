
import React, { useState } from 'react';
import { AIModel } from '../types';

interface PromptDisplayProps {
  prompt: string;
  model: AIModel;
  onReset: () => void;
  onRefine: (feedback: string) => Promise<void>;
  onChangeModel: () => void;
  isRefining: boolean;
}

const PromptDisplay: React.FC<PromptDisplayProps> = ({ 
  prompt, 
  model, 
  onReset,
  onRefine,
  onChangeModel,
  isRefining
}) => {
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRefineSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedback.trim() || isRefining) return;
    await onRefine(feedback);
    setFeedback('');
  };

  return (
    <div className="w-full max-w-5xl h-[75vh] md:h-[80vh] flex flex-col bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden transition-all">
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
          <span className="font-bold text-sm">Target: {model}</span>
        </div>
        <div className="flex gap-2">
          <button onClick={onChangeModel} className="text-[10px] font-bold text-slate-400 hover:text-blue-500 transition-colors uppercase">Change Model</button>
          <button onClick={onReset} className="text-[10px] font-bold text-slate-400 hover:text-red-500 transition-colors uppercase">New Architect</button>
        </div>
      </div>

      {/* Main Prompt Scrollable Area */}
      <div className="flex-1 overflow-y-auto p-6 md:p-10 bg-slate-50/50 dark:bg-[#0d1117] relative scrollbar-custom">
        {isRefining && (
          <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm">
            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-2"></div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-500">Refining...</span>
          </div>
        )}
        <pre className="font-mono text-xs md:text-sm leading-relaxed whitespace-pre-wrap text-slate-700 dark:text-slate-300">
          {prompt}
        </pre>
      </div>

      {/* Bottom Action Bar */}
      <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950/50 shrink-0">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <form onSubmit={handleRefineSubmit} className="flex-1 w-full flex gap-2">
            <input
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Suggest a refinement..."
              className="flex-1 bg-slate-100 dark:bg-slate-800 border-none rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-blue-500/50 dark:text-white"
              disabled={isRefining}
            />
            <button type="submit" disabled={!feedback.trim() || isRefining} className="bg-slate-800 dark:bg-slate-700 text-white px-4 rounded-xl text-xs font-bold uppercase hover:bg-slate-700 transition-all">Adjust</button>
          </form>
          
          <button
            onClick={handleCopy}
            className={`w-full md:w-auto flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold transition-all shadow-lg shadow-blue-500/10 ${
              copied ? 'bg-green-600 text-white' : 'bg-blue-600 text-white hover:bg-blue-500'
            }`}
          >
            {copied ? '✓ COPIED' : '⧉ COPY PROMPT'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PromptDisplay;
