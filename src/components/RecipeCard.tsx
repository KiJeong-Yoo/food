"use client";

import { Recipe } from "@/data/recipes";
import { ExternalLink, CheckCircle2, Circle } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

interface Props {
  recipe: Recipe;
  userIngredients: string[];
}

export default function RecipeCard({ recipe, userIngredients }: Props) {
  const matched = recipe.ingredients.filter((i) => userIngredients.includes(i));
  const missing = recipe.ingredients.filter((i) => !userIngredients.includes(i));
  const matchPercentage = Math.round((matched.length / recipe.ingredients.length) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="group relative bg-white dark:bg-zinc-900 rounded-[2.5rem] overflow-hidden shadow-lg border border-gray-100 dark:border-zinc-800 transition-all hover:shadow-2xl hover:border-orange-200 dark:hover:border-orange-950/50"
    >
      <div className="relative h-56 w-full overflow-hidden">
        <Image
          src={recipe.imageUrl}
          alt={recipe.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-4 left-6">
          <h3 className="text-2xl font-bold text-white mb-1">{recipe.name}</h3>
          <div className="flex items-center gap-2">
            <div className="h-2 w-24 bg-white/30 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${matchPercentage}%` }}
                className="h-full bg-orange-400"
              />
            </div>
            <span className="text-xs font-bold text-white/90">{matchPercentage}% 매칭</span>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="space-y-4">
          <div>
            <span className="text-xs font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wider">포함된 재료</span>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {matched.map((i) => (
                <span key={i} className="flex items-center gap-1 text-sm text-green-600 dark:text-green-400 font-medium">
                  <CheckCircle2 className="h-3.5 w-3.5" /> {i}
                </span>
              ))}
            </div>
          </div>

          {missing.length > 0 && (
            <div>
              <span className="text-xs font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wider">부족한 재료</span>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {missing.map((i) => (
                  <span key={i} className="flex items-center gap-1 text-sm text-gray-400 dark:text-zinc-500">
                    <Circle className="h-3.5 w-3.5" /> {i}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <a
          href={recipe.blogSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 flex items-center justify-center gap-2 w-full py-3.5 bg-zinc-100 dark:bg-zinc-800 hover:bg-orange-500 dark:hover:bg-orange-600 hover:text-white text-zinc-600 dark:text-zinc-300 rounded-2xl font-bold transition-all group/btn"
        >
          블로그 레시피 보기
          <ExternalLink className="h-4 w-4 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
        </a>
      </div>
    </motion.div>
  );
}
