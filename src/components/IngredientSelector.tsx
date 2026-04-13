"use client";

import { useState, useEffect, useRef } from "react";
import { Search, Plus, X } from "lucide-react";
import { ingredients as allIngredients } from "@/data/ingredients";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  onSelect: (ingredient: string) => void;
  selected: string[];
}

export default function IngredientSelector({ onSelect, selected }: Props) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (query.trim() === "") {
      setSuggestions([]);
      return;
    }

    const filtered = allIngredients
      .filter((item) => item.includes(query) && !selected.includes(item))
      .slice(0, 5);
    setSuggestions(filtered);
  }, [query, selected]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (item: string) => {
    onSelect(item);
    setQuery("");
    setSuggestions([]);
    setIsOpen(false);
  };

  return (
    <div className="relative w-full max-w-md mx-auto" ref={containerRef}>
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
        </div>
        <input
          type="text"
          className="block w-full pl-11 pr-4 py-3 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-2xl shadow-sm focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all text-lg"
          placeholder="재료를 검색해보세요 (예: 감자, 양파)"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
        />
      </div>

      <AnimatePresence>
        {isOpen && suggestions.length > 0 && (
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-50 w-full mt-2 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-2xl shadow-xl overflow-hidden"
          >
            {suggestions.map((item) => (
              <li
                key={item}
                className="px-4 py-3 hover:bg-orange-50 dark:hover:bg-orange-950/30 cursor-pointer flex items-center justify-between group"
                onClick={() => handleSelect(item)}
              >
                <span className="text-gray-700 dark:text-zinc-200 font-medium">{item}</span>
                <Plus className="h-4 w-4 text-orange-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
