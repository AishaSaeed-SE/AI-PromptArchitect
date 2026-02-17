
import React, { useState, useEffect } from 'react';

interface TopicInputProps {
  onNext: (topic: string) => void;
}

const TEMPLATES = [
  { 
    icon: "🤖", 
    title: "AI SaaS", 
    desc: "Next.js + AI + Stripe Payments", 
    prompt: "A comprehensive AI-powered Software-as-a-Service platform. It should include user authentication via NextAuth, a subscription-based billing system using Stripe, and a core AI feature like automated content generation or data analysis using the Gemini API. The UI should be a sleek, modern dashboard with dark mode support and real-time usage tracking for users." 
  },
  { 
    icon: "👤", 
    title: "Portfolio", 
    desc: "Pro showcase with animations", 
    prompt: "A high-end developer portfolio built with React and Framer Motion. It needs a smooth scrolling experience, a dynamic project gallery with filtering, an interactive 'about me' timeline, and a contact form integrated with a backend service. The aesthetic should be 'minimalist tech' with subtle glassmorphism and high-quality typography." 
  },
  { 
    icon: "🎮", 
    title: "Web Game", 
    desc: "Canvas + Physics + Audio", 
    prompt: "An interactive browser-based rhythm or puzzle game using HTML5 Canvas. It should feature a custom physics engine for movement, spatial audio using Tone.js, and a global leaderboard stored in a cloud database. I want the gameplay to be addictive with satisfying visual feedback and a progressive difficulty system." 
  },
  { 
    icon: "🛍️", 
    title: "E-comm", 
    desc: "Modern Shop + Inventory", 
    prompt: "A full-scale e-commerce marketplace platform. Features must include a high-performance product search with category filters, a persistent shopping cart, a secure guest checkout flow, and a dedicated vendor dashboard for inventory management. The design should focus on high conversion rates and mobile-first responsiveness." 
  },
  { 
    icon: "📅", 
    title: "Booking", 
    desc: "Smarter Scheduling System", 
    prompt: "A sophisticated appointment booking system for service providers (like doctors or salons). It should include a real-time availability calendar, automated email/SMS reminders, and a user profile section to manage upcoming and past bookings. Needs a clean, trust-inspiring UI with intuitive time-slot selection." 
  },
  { 
    icon: "✍️", 
    title: "Blog", 
    desc: "AI-Enhanced CMS + Markdown", 
    prompt: "A modern content platform built for speed and SEO. It should support Markdown-based writing, an AI assistant to suggest titles and summaries, and a deep-linkable table of contents. The frontend should use static generation for lightning-fast loads, and include a robust commenting system and social sharing features." 
  },
  { 
    icon: "📱", 
    title: "Fitness App", 
    desc: "Track Workouts & Nutrition", 
    prompt: "A fitness and wellness tracking application. Users should be able to log daily workouts, track caloric intake via a food database, and visualize their progress through interactive weekly charts. Include social features like 'fitness challenges' and personal best notifications to keep users motivated." 
  },
  { 
    icon: "🧠", 
    title: "AI Agent", 
    desc: "Context-Aware Support RAG", 
    prompt: "An advanced AI Support Agent using Retrieval Augmented Generation (RAG). It should connect to a vector database (like Pinecone) to ingest company documents and provide accurate, context-aware answers to user queries. The interface should be a slide-out chat widget that can be easily embedded into any website." 
  },
  { 
    icon: "🎨", 
    title: "Design Tool", 
    desc: "Collaborative Canvas Editor", 
    prompt: "A web-based graphic design tool similar to Canva. It needs to support drag-and-drop elements, layer management, text styling, and image filters using Fabric.js. Key features include the ability to export designs in multiple formats (PNG, SVG) and a template library for quick starting." 
  },
  { 
    icon: "📊", 
    title: "Dashboard", 
    desc: "Real-time Analytics + Charts", 
    prompt: "A professional business intelligence dashboard. It should aggregate data from multiple APIs and display it using interactive Recharts or D3.js visualizations. Include features like custom date range filtering, PDF report exporting, and role-based access control for different team members." 
  },
  { 
    icon: "💼", 
    title: "Job Board", 
    desc: "Postings + ATS Features", 
    prompt: "A niche job board platform connecting employers with specialized talent. It should feature a robust job search engine, a 'one-click' application process with resume parsing, and an employer portal to track applicant stages (ATS). The design should emphasize clarity and ease of navigation for job seekers." 
  },
  { 
    icon: "🌍", 
    title: "Travel Plan", 
    desc: "Itinerary + Maps + Budget", 
    prompt: "A collaborative travel planning tool for groups. Users can create shared itineraries, pin locations on a Google Maps integration, and split expenses using a built-in budget tracker. It should also suggest local attractions based on the user's destination using a travel API." 
  }
];

const TopicInput: React.FC<TopicInputProps> = ({ onNext }) => {
  const [input, setInput] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);

  useEffect(() => {
    const handleResize = () => setItemsPerPage(window.innerWidth < 768 ? 1 : 3);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalPages = Math.ceil(TEMPLATES.length / itemsPerPage);

  const nextPage = () => setCurrentIndex(prev => (prev + 1) % totalPages);
  const prevPage = () => setCurrentIndex(prev => (prev - 1 + totalPages) % totalPages);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim().length > 3) onNext(input);
  };

  const visibleTemplates = TEMPLATES.slice(currentIndex * itemsPerPage, (currentIndex * itemsPerPage) + itemsPerPage);

  return (
    <div className="w-full max-w-5xl flex flex-col items-center animate-fade-in-up h-full justify-center py-2">
      <div className="text-center mb-4 shrink-0">
        <h1 className="text-2xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500 mb-1">
          Project Architect
        </h1>
        <p className="text-slate-500 text-xs md:text-sm">Describe your vision or pick a starter blueprint for a deep-dive analysis.</p>
      </div>

      <div className="w-full mb-4 relative px-8 shrink-0">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {visibleTemplates.map((t, i) => (
            <button
              key={`${currentIndex}-${i}`}
              onClick={() => onNext(t.prompt)}
              className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-blue-500 hover:shadow-lg transition-all text-left flex flex-col group h-[100px] md:h-[110px]"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xl">{t.icon}</span>
                <span className="text-[8px] font-bold text-blue-500 opacity-0 group-hover:opacity-100 uppercase tracking-tighter">Launch Blueprint</span>
              </div>
              <h3 className="font-bold text-xs mb-0.5 group-hover:text-blue-500 transition-colors line-clamp-1">{t.title}</h3>
              <p className="text-[10px] text-slate-500 line-clamp-2 leading-tight">{t.desc}</p>
            </button>
          ))}
        </div>
        <button onClick={prevPage} className="absolute left-0 top-1/2 -translate-y-1/2 p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-400">❮</button>
        <button onClick={nextPage} className="absolute right-0 top-1/2 -translate-y-1/2 p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-400">❯</button>
      </div>

      <div className="flex gap-1 mb-4">
        {Array.from({ length: totalPages }).map((_, i) => (
          <div key={i} className={`h-1 rounded-full transition-all ${i === currentIndex ? 'w-4 bg-blue-500' : 'w-1 bg-slate-300 dark:bg-slate-700'}`} />
        ))}
      </div>

      <form onSubmit={handleSubmit} className="w-full max-w-2xl relative group shrink-0">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl blur opacity-10 group-hover:opacity-25 transition duration-500"></div>
        <div className="relative flex items-center">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe your vision (e.g. A marketplace for local farmers...)"
            className="w-full p-3 pr-14 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-blue-500/50 resize-none h-20 md:h-24 shadow-sm"
          />
          <button
            type="submit"
            disabled={input.trim().length <= 3}
            className="absolute right-2.5 bottom-2.5 bg-blue-600 hover:bg-blue-500 text-white p-2 rounded-lg transition-all disabled:opacity-30 transform active:scale-95"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
          </button>
        </div>
      </form>
    </div>
  );
};

export default TopicInput;
