"use client";

import { X, ShoppingBasket } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  ingredients: string[];
  onRemove: (ingredient: string) => void;
}

export default function IngredientBasket({ ingredients, onRemove }: Props) {
  return (
    <div className="w-full max-w-2xl mx-auto my-8">
      <div className="flex items-center gap-2 mb-4 px-2">
        <ShoppingBasket className="h-5 w-5 text-orange-500" />
        <h2 className="text-xl font-bold text-gray-800 dark:text-zinc-100 italic">내 재료 바구니</h2>
        <span className="bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 px-2.5 py-0.5 rounded-full text-sm font-bold">
          {ingredients.length}
        </span>
      </div>

      {ingredients.length === 0 ? (
        <div className="p-8 border-2 border-dashed border-gray-200 dark:border-zinc-800 rounded-3xl text-center">
          <p className="text-gray-400 dark:text-zinc-500">요리에 사용할 재료를 담아보세요!</p>
        </div>
      ) : (
        <div className="flex flex-wrap gap-2 p-2">
          <AnimatePresence mode="popLayout">
            {ingredients.map((item) => (
              <motion.div
                key={item}
                layout
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-orange-400 to-orange-500 text-white rounded-full shadow-md shadow-orange-200 dark:shadow-none font-medium"
              >
                <span>{item}</span>
                <button
                  onClick={() => onRemove(item)}
                  className="hover:bg-white/20 rounded-full p-0.5 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
