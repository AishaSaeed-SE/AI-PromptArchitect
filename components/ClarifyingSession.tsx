
import React, { useState, useEffect, useRef } from 'react';
import { Message } from '../types';

interface ClarifyingSessionProps {
  messages: Message[];
  isAnalyzing: boolean;
  onAnswer: (answer: string) => void;
  onFinishEarly: () => void;
  onRestart: () => void;
}

const ClarifyingSession: React.FC<ClarifyingSessionProps> = ({ 
  messages, 
  isAnalyzing, 
  onAnswer,
  onFinishEarly,
  onRestart
}) => {
  const [currentAnswer, setCurrentAnswer] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isAnalyzing]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentAnswer.trim() || isAnalyzing) return;
    onAnswer(currentAnswer);
    setCurrentAnswer('');
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col h-[75vh] md:h-[80vh] bg-white dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-700/50 shadow-2xl overflow-hidden backdrop-blur-sm transition-all">
      {/* Chat Header */}
      <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center shrink-0">
        <div>
          <h2 className="font-bold text-sm dark:text-white">Requirements Analysis</h2>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Iterative Process</p>
        </div>
        <div className="flex gap-4">
          <button onClick={onRestart} className="text-[10px] font-bold text-slate-400 hover:text-red-500 transition-colors uppercase">Restart</button>
          <button onClick={onFinishEarly} className="text-[10px] font-bold text-blue-500 hover:text-blue-400 transition-colors uppercase">Skip to Stack</button>
        </div>
      </div>

      {/* Messages Scrollable Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-custom bg-slate-50/30 dark:bg-transparent">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-2xl shadow-sm text-sm ${
              msg.role === 'user' 
                ? 'bg-blue-600 text-white rounded-br-none' 
                : 'bg-white dark:bg-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-bl-none'
            }`}>
              {msg.content}
            </div>
          </div>
        ))}
        {isAnalyzing && (
          <div className="flex justify-start">
            <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl border border-slate-200 dark:border-slate-700 flex gap-2">
              <div className="flex space-x-1">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <div className="p-4 border-t border-slate-100 dark:border-slate-800 shrink-0">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            autoFocus
            value={currentAnswer}
            onChange={(e) => setCurrentAnswer(e.target.value)}
            placeholder="Type your clarification..."
            className="flex-1 bg-slate-100 dark:bg-slate-800 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500/50 transition-all dark:text-white"
            disabled={isAnalyzing}
          />
          <button
            type="submit"
            disabled={!currentAnswer.trim() || isAnalyzing}
            className="bg-blue-600 hover:bg-blue-500 disabled:opacity-30 text-white p-3 rounded-xl transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
          </button>
        </form>
      </div>
    </div>
  );
};

export default ClarifyingSession;
