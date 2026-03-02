'use client';

import { Search, Clock } from 'lucide-react';
import InteractiveBackground from '@/components/interactive-background';
import { motion } from 'motion/react';

export default function Page() {
  const tags = ['LLM', 'MLOps', '논문리뷰', '튜토리얼', '에이전트'];
  const recentSearches = ['Large Language Models', 'OpenAI DevDay 2024', 'LangChain Agents'];

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center bg-[#050505] text-white selection:bg-indigo-500/30 font-sans overflow-hidden">
      <InteractiveBackground />
      
      <div className="relative z-10 w-full max-w-2xl px-6 py-12 flex flex-col items-center">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center mb-10"
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
            FocusTube
          </h1>
          <p className="text-zinc-400 text-lg">
            AI 콘텐츠를 똑똑하게 탐색하세요
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="w-full mb-8 relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/30 to-purple-500/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition duration-500"></div>
          <div className="relative flex items-center w-full bg-zinc-900/40 border border-zinc-800/80 rounded-2xl backdrop-blur-xl overflow-hidden focus-within:border-indigo-500/50 focus-within:bg-zinc-900/60 focus-within:shadow-[0_0_30px_rgba(99,102,241,0.2)] transition-all duration-300">
            <div className="pl-5 pr-3 text-zinc-400">
              <Search className="w-5 h-5" />
            </div>
            <input 
              type="text" 
              placeholder="AI 관련 영상을 검색하세요" 
              className="w-full py-4 pr-5 bg-transparent text-white placeholder:text-zinc-500 focus:outline-none text-lg"
            />
          </div>
        </motion.div>

        {/* Tags */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          className="flex flex-wrap justify-center gap-3 mb-12 w-full"
        >
          {tags.map((tag) => (
            <button 
              key={tag}
              className="px-5 py-2 rounded-full bg-zinc-900/30 border border-zinc-800/80 text-zinc-300 text-sm font-medium hover:bg-zinc-800 hover:text-white hover:border-zinc-700 transition-all duration-200 backdrop-blur-md"
            >
              {tag}
            </button>
          ))}
        </motion.div>

        {/* Recent Searches */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
          className="w-full max-w-xl"
        >
          <h2 className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-4 px-2">
            최근 검색
          </h2>
          <div className="flex flex-col space-y-2">
            {recentSearches.map((item) => (
              <button 
                key={item}
                className="flex items-center w-full px-4 py-3 rounded-xl hover:bg-zinc-900/40 border border-transparent hover:border-zinc-800/50 text-zinc-400 hover:text-zinc-200 transition-all duration-200 group"
              >
                <Clock className="w-4 h-4 mr-4 text-zinc-600 group-hover:text-indigo-400 transition-colors" />
                <span className="text-sm font-medium">{item}</span>
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="absolute bottom-6 text-center z-10"
      >
        <p className="text-xs text-zinc-600">
          © 2024 FocusTube. All rights reserved.
        </p>
      </motion.footer>
    </main>
  );
}
