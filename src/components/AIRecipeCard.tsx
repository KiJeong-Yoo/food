"use client";

import { Sparkles, ExternalLink, Info } from "lucide-react";
import { motion } from "framer-motion";

interface Props {
  recipe: {
    name: string;
    ingredients: string[];
    description: string;
    reason: string;
  };
}

export default function AIRecipeCard({ recipe }: Props) {
  const blogSearchUrl = `https://www.google.com/search?q=${recipe.name}+레시피+블로그`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -5 }}
      className="relative p-[2px] rounded-[2.5rem] bg-gradient-to-br from-purple-500 via-orange-400 to-pink-500 overflow-hidden shadow-xl"
    >
      <div className="bg-white dark:bg-zinc-950 rounded-[2.4rem] p-6 h-full flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 px-3 py-1 bg-orange-100 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400 rounded-full text-xs font-bold uppercase tracking-widest">
            <Sparkles className="h-3 w-3" />
            AI 추천 요리
          </div>
        </div>

        <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-2 tracking-tight">
          {recipe.name}
        </h3>
        
        <p className="text-gray-600 dark:text-zinc-400 text-sm leading-relaxed mb-4 font-medium">
          {recipe.description}
        </p>

        <div className="mt-auto space-y-4">
          <div className="p-3.5 bg-zinc-50 dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-zinc-800">
            <div className="flex items-start gap-2">
              <Info className="h-4 w-4 text-orange-500 mt-0.5 shrink-0" />
              <p className="text-xs text-zinc-500 dark:text-zinc-500 italic leading-snug">
                {recipe.reason}
              </p>
            </div>
          </div>

          <a
            href={blogSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-4 bg-zinc-900 dark:bg-white dark:text-zinc-900 text-white hover:bg-orange-500 dark:hover:bg-orange-500 dark:hover:text-white rounded-2xl font-bold transition-all group"
          >
            레시피 검색하기
            <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
