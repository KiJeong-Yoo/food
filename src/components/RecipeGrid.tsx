"use client";

import { useMemo } from "react";
import { recipes } from "@/data/recipes";
import RecipeCard from "./RecipeCard";
import AIRecipeCard from "./AIRecipeCard";
import { motion, AnimatePresence } from "framer-motion";
import { Filter, Sparkles } from "lucide-react";

interface AIRecipe {
  name: string;
  ingredients: string[];
  description: string;
  reason: string;
}

interface Props {
  userIngredients: string[];
  aiRecipes?: AIRecipe[];
  isAiLoading?: boolean;
}

export default function RecipeGrid({ userIngredients, aiRecipes, isAiLoading }: Props) {
  const rankedRecipes = useMemo(() => {
    if (userIngredients.length === 0) return recipes;

    return [...recipes]
      .map((recipe) => {
        const matchCount = recipe.ingredients.filter((i) =>
          userIngredients.includes(i)
        ).length;
        return { ...recipe, matchCount };
      })
      .sort((a, b) => b.matchCount - a.matchCount);
  }, [userIngredients]);

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-12">
      {/* Curated Section */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-2">
          <Filter className="h-5 w-5 text-gray-400" />
          <h2 className="text-2xl font-bold text-gray-800 dark:text-zinc-100 italic">추천 레시피</h2>
        </div>
        <p className="text-sm text-gray-400 dark:text-zinc-500 font-medium">
          {userIngredients.length > 0 ? "재료 매칭 순으로 정렬됨" : "모든 레시피 보기"}
        </p>
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {rankedRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              userIngredients={userIngredients}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* AI Section */}
      {(aiRecipes?.length || isAiLoading) && (
        <div className="mt-20">
          <div className="flex items-center gap-2 mb-8">
            <Sparkles className="h-6 w-6 text-orange-500" />
            <h2 className="text-2xl font-black text-gray-900 dark:text-white italic tracking-tight">AI 셰프의 특별 제안</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {isAiLoading ? (
              // Loading Skeleton
              Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-[400px] w-full bg-zinc-100 dark:bg-zinc-900 rounded-[2.5rem] animate-pulse" />
              ))
            ) : (
              aiRecipes?.map((recipe, index) => (
                <AIRecipeCard key={index} recipe={recipe} />
              ))
            )}
          </div>
        </div>
      )}

      {rankedRecipes.length === 0 && !aiRecipes && !isAiLoading && (
        <div className="text-center py-20">
          <p className="text-gray-400 text-lg">결과가 없습니다.</p>
        </div>
      )}
    </div>
  );
}
