"use client";

import { useState } from "react";
import IngredientSelector from "@/components/IngredientSelector";
import IngredientBasket from "@/components/IngredientBasket";
import RecipeGrid from "@/components/RecipeGrid";
import { motion, AnimatePresence } from "framer-motion";
import { UtensilsCrossed, Sparkles, Loader2 } from "lucide-react";

interface AIRecipe {
  name: string;
  ingredients: string[];
  description: string;
  reason: string;
}

export default function Home() {
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [aiRecipes, setAiRecipes] = useState<AIRecipe[] | undefined>(undefined);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const handleAdd = (ingredient: string) => {
    if (!selectedIngredients.includes(ingredient)) {
      setSelectedIngredients([...selectedIngredients, ingredient]);
      // Reset AI recipes if ingredients change? Maybe not, allow them to keep it until they ask again.
    }
  };

  const handleRemove = (ingredient: string) => {
    setSelectedIngredients(selectedIngredients.filter((i) => i !== ingredient));
  };

  const fetchAiRecipes = async () => {
    if (selectedIngredients.length === 0) return;
    
    setIsAiLoading(true);
    
    // Auto-scroll to the results area
    setTimeout(() => {
      document.getElementById("ai-results")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);

    try {
      const response = await fetch("/api/ai/recipes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ingredients: selectedIngredients }),
      });
      const data = await response.json();
      setAiRecipes(data.recipes);
    } catch (error) {
      console.error("AI Fetch error:", error);
      alert("AI 추천을 가져오는 데 실패했습니다.");
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black selection:bg-orange-500 selection:text-white pb-20">
      {/* Hero Section */}
      <header className="relative pt-20 pb-16 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none opacity-20">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-300 blur-[120px] rounded-full" />
          <div className="absolute top-[20%] right-[-10%] w-[30%] h-[30%] bg-purple-400 blur-[100px] rounded-full" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <div className="p-3 bg-orange-500 rounded-2xl shadow-lg shadow-orange-500/30">
              <UtensilsCrossed className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-black text-orange-500 tracking-tighter uppercase italic">Fridge Recipe</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-zinc-900 dark:text-zinc-50 mb-6 tracking-tight"
          >
            냉장고 속에 <span className="text-orange-500">뭐가</span> 있나요?
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-zinc-500 dark:text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-medium"
          >
            가지고 있는 재료를 선택해주시면, 만들 수 있는 요리를 <br className="hidden md:block" />
            최적의 순서로 추천해 드릴게요!
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <IngredientSelector onSelect={handleAdd} selected={selectedIngredients} />
          </motion.div>
        </div>
      </header>

      {/* Content Section */}
      <main className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <IngredientBasket 
            ingredients={selectedIngredients} 
            onRemove={handleRemove} 
          />
          
          <AnimatePresence>
            {selectedIngredients.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="flex justify-center mt-4"
              >
                <button
                  onClick={fetchAiRecipes}
                  disabled={isAiLoading}
                  className="group relative flex items-center gap-3 px-8 py-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-[2rem] font-black text-lg overflow-hidden transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-orange-400 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="relative z-10 flex items-center gap-2">
                    {isAiLoading ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <Sparkles className="h-5 w-5" />
                    )}
                    {isAiLoading ? "AI 셰프가 고민 중..." : "AI 셰프에게 물어보기"}
                  </span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-16" id="ai-results">
          <RecipeGrid 
            userIngredients={selectedIngredients} 
            aiRecipes={aiRecipes}
            isAiLoading={isAiLoading}
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-32 py-12 border-t border-zinc-100 dark:border-zinc-900">
        <div className="container mx-auto px-4 text-center">
          <p className="text-zinc-400 dark:text-zinc-600 font-medium tracking-tight">
            © 2026 Fridge Recipe App. Powered by Gemini AI.
          </p>
        </div>
      </footer>
    </div>
  );
}
