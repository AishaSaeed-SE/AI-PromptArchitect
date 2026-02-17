
import React, { useState, useEffect } from 'react';
import TopicInput from './components/TopicInput';
import ClarifyingSession from './components/ClarifyingSession';
import TechStackSelector from './components/TechStackSelector';
import ModelSelector from './components/ModelSelector';
import PromptDisplay from './components/PromptDisplay';
import ApiKeyModal from './components/ApiKeyModal';
import { AppStage, AIModel, Message, TechStack } from './types';
import { analyzeInputRequirements, generateFinalPrompt, refineGeneratedPrompt } from './services/geminiService';

const STORAGE_KEY = 'PROMPT_ARCHITECT_KEY';

function App() {
  const [apiKey, setApiKey] = useState<string | null>(localStorage.getItem(STORAGE_KEY));
  const [stage, setStage] = useState<AppStage>(AppStage.INPUT);
  const [topic, setTopic] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [techStack, setTechStack] = useState<TechStack | null>(null);
  const [selectedModel, setSelectedModel] = useState<AIModel | null>(null);
  const [finalPrompt, setFinalPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleSaveKey = (key: string) => {
    localStorage.setItem(STORAGE_KEY, key);
    setApiKey(key);
  };

  const handleClearKey = () => {
    localStorage.removeItem(STORAGE_KEY);
    setApiKey(null);
    handleReset();
  };

  const handleTopicSubmit = async (newTopic: string) => {
    setErrorMessage(null);
    setTopic(newTopic);
    const initialMsg: Message = { role: 'user', content: newTopic };
    setMessages([initialMsg]);
    setStage(AppStage.CLARIFYING);
    setIsProcessing(true);

    try {
      const analysis = await analyzeInputRequirements(newTopic, [initialMsg]);
      if (analysis.isSufficient) {
        setStage(AppStage.TECH_STACK);
      } else {
        setMessages(prev => [
          ...prev, 
          { role: 'assistant', content: analysis.nextQuestion || "To help me architect the perfect prompt, could you elaborate on the main features?" }
        ]);
      }
    } catch (e: any) {
      setErrorMessage("API Error. Please verify your key is valid and has Gemini access.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClarificationAnswer = async (answer: string) => {
    setErrorMessage(null);
    const newHistory: Message[] = [...messages, { role: 'user', content: answer }];
    setMessages(newHistory);
    setIsProcessing(true);

    try {
      const analysis = await analyzeInputRequirements(topic, newHistory);
      if (analysis.isSufficient) {
        setStage(AppStage.TECH_STACK);
      } else {
        setMessages(prev => [
          ...prev,
          { role: 'assistant', content: analysis.nextQuestion || "That's helpful. One more thing: what's the desired design style?" }
        ]);
      }
    } catch (e: any) {
      setErrorMessage("Something went wrong during analysis.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleTechStackConfirm = (stack: TechStack) => {
    setTechStack(stack);
    setStage(AppStage.MODEL_SELECT);
  };

  const handleModelSelect = async (model: AIModel) => {
    setErrorMessage(null);
    setSelectedModel(model);
    setStage(AppStage.GENERATING);
    try {
      const prompt = await generateFinalPrompt(topic, messages, techStack, model);
      setFinalPrompt(prompt);
      setStage(AppStage.RESULT);
    } catch (e: any) {
      setErrorMessage("Generation failed. Check your API limits.");
      setStage(AppStage.MODEL_SELECT);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRefinePrompt = async (feedback: string) => {
    if (!selectedModel || !finalPrompt) return;
    setErrorMessage(null);
    setIsProcessing(true);
    try {
      const refined = await refineGeneratedPrompt(finalPrompt, feedback, selectedModel);
      setFinalPrompt(refined);
    } catch (e: any) {
      setErrorMessage("Refinement failed.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReset = () => {
    setStage(AppStage.INPUT);
    setTopic('');
    setMessages([]);
    setTechStack(null);
    setFinalPrompt('');
    setSelectedModel(null);
    setErrorMessage(null);
  };

  const isInternalScroll = stage === AppStage.CLARIFYING || stage === AppStage.RESULT;

  if (!apiKey) {
    return <ApiKeyModal onSave={handleSaveKey} />;
  }

  return (
    <div className={`h-screen flex flex-col font-sans transition-colors duration-300 ${darkMode ? 'dark text-slate-100' : 'text-slate-900'}`}>
      <header className="shrink-0 h-14 md:h-16 px-6 flex items-center justify-between border-b border-slate-200 dark:border-slate-800/50 bg-white/60 dark:bg-[#020617]/60 backdrop-blur-md z-50">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={handleReset}>
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
          </div>
          <span className="text-lg font-bold tracking-tight dark:text-white">PromptArchitect</span>
        </div>
        
        <div className="flex items-center gap-2 md:gap-3">
          <button 
            onClick={handleClearKey}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[10px] font-bold text-slate-500 hover:text-red-500 transition-colors"
            title="Update API Key"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
            API CONNECTED
          </button>
          <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-hidden relative flex flex-col items-center">
        <div className={`w-full max-w-7xl mx-auto flex flex-col items-center h-full px-4 ${isInternalScroll ? '' : 'overflow-y-auto py-8'} scrollbar-custom`}>
          
          {errorMessage && (
            <div className="w-full max-w-2xl mt-4 mb-2 animate-fade-in shrink-0">
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/50 rounded-lg p-3 text-red-600 dark:text-red-400 text-xs font-bold flex items-center justify-between">
                <span>{errorMessage}</span>
                <button onClick={() => setErrorMessage(null)}>✕</button>
              </div>
            </div>
          )}

          <div className="w-full h-full flex flex-col items-center justify-center">
            {stage === AppStage.INPUT && <TopicInput onNext={handleTopicSubmit} />}
            {stage === AppStage.CLARIFYING && (
              <ClarifyingSession 
                messages={messages} 
                isAnalyzing={isProcessing} 
                onAnswer={handleClarificationAnswer}
                onFinishEarly={() => setStage(AppStage.TECH_STACK)}
                onRestart={handleReset}
              />
            )}
            {stage === AppStage.TECH_STACK && <TechStackSelector onConfirm={handleTechStackConfirm} onSkip={() => setStage(AppStage.MODEL_SELECT)} />}
            {stage === AppStage.MODEL_SELECT && <ModelSelector onSelect={handleModelSelect} />}
            {stage === AppStage.GENERATING && (
              <div className="text-center animate-pulse">
                <div className="w-16 h-16 mx-auto mb-4 bg-blue-600 rounded-full blur-xl opacity-30"></div>
                <h2 className="text-xl font-bold mb-1">Synthesizing Prompt...</h2>
                <p className="text-sm text-slate-500">Wait a moment for the perfect architecture.</p>
              </div>
            )}
            {stage === AppStage.RESULT && (
              <PromptDisplay 
                prompt={finalPrompt} 
                model={selectedModel || AIModel.GENERIC} 
                onReset={handleReset} 
                onRefine={handleRefinePrompt}
                onChangeModel={() => setStage(AppStage.MODEL_SELECT)}
                isRefining={isProcessing}
              />
            )}
          </div>
        </div>
      </main>

      <footer className="shrink-0 h-10 flex items-center justify-center border-t border-slate-200 dark:border-slate-800/50 bg-white dark:bg-slate-950 text-[10px] text-slate-400 uppercase tracking-widest">
        Architecting Modern Solutions • Built for Efficiency
      </footer>
    </div>
  );
}

export default App;
