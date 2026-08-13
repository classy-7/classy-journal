import React, { useState } from "react";
import {
  Search,
  Bookmark,
  Lock,
  Menu,
  X,
  Compass,
  TrendingUp,
  Clock,
  Sparkles,
  SlidersHorizontal
} from "lucide-react";
import { Category } from "../types";

interface JournalNavbarProps {
  categories: Category[];
  selectedCategory: Category;
  onSelectCategory: (cat: Category) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortBy: "latest" | "popular" | "oldest";
  onSortChange: (sort: "latest" | "popular" | "oldest") => void;
  bookmarksCount: number;
  onOpenBookmarks: () => void;
  onOpenAdmin: () => void;
  onGoHome: () => void;
}

export const JournalNavbar: React.FC<JournalNavbarProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  bookmarksCount,
  onOpenBookmarks,
  onOpenAdmin,
  onGoHome
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-stone-950/90 backdrop-blur-xl border-b border-stone-800/90">
      {/* Top Banner Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <button
          onClick={() => {
            onGoHome();
            onSelectCategory("All");
          }}
          className="flex items-center gap-3 group text-left"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 text-stone-950 flex items-center justify-center font-serif font-extrabold text-xl shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
            C
          </div>
          <div>
            <h1 className="font-serif text-xl sm:text-2xl font-black tracking-tight text-stone-100 uppercase group-hover:text-amber-300 transition-colors">
              Classy Journal
            </h1>
            <p className="hidden sm:block text-[10px] font-mono tracking-widest text-amber-500/90 uppercase">
              Curated Journalism & Design
            </p>
          </div>
        </button>

        {/* Center Search Input */}
        <div className="hidden md:flex items-center flex-1 max-w-md mx-4 relative">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3 pointer-events-none" />
          <input
            type="text"
            placeholder="Search stories, topics, or authors..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-stone-900/90 border border-stone-800 rounded-xl pl-10 pr-4 py-2 text-xs text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500/80 transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange("")}
              className="absolute right-3 top-2.5 text-stone-500 hover:text-stone-300 text-xs"
            >
              Clear
            </button>
          )}
        </div>

        {/* Right CTA / Action Buttons */}
        <div className="flex items-center gap-2.5">
          {/* Sort Selector */}
          <div className="hidden lg:flex items-center gap-1 bg-stone-900 border border-stone-800 rounded-xl p-1 text-xs">
            <button
              onClick={() => onSortChange("latest")}
              className={`px-2.5 py-1 rounded-lg font-medium transition-colors flex items-center gap-1 ${
                sortBy === "latest" ? "bg-amber-500 text-stone-950 font-bold" : "text-stone-400 hover:text-stone-200"
              }`}
            >
              <Clock className="w-3 h-3" />
              <span>Latest</span>
            </button>
            <button
              onClick={() => onSortChange("popular")}
              className={`px-2.5 py-1 rounded-lg font-medium transition-colors flex items-center gap-1 ${
                sortBy === "popular" ? "bg-amber-500 text-stone-950 font-bold" : "text-stone-400 hover:text-stone-200"
              }`}
            >
              <TrendingUp className="w-3 h-3" />
              <span>Popular</span>
            </button>
          </div>

          {/* Bookmarks Toggle */}
          <button
            onClick={onOpenBookmarks}
            className="relative p-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-300 hover:text-amber-400 hover:border-amber-500/40 transition-all flex items-center gap-2 text-xs font-semibold"
            title="Open Saved Reading List"
          >
            <Bookmark className="w-4 h-4 text-amber-400 fill-amber-400/20" />
            <span className="hidden sm:inline">Saved</span>
            {bookmarksCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-amber-500 text-stone-950 text-[10px] font-bold">
                {bookmarksCount}
              </span>
            )}
          </button>

          {/* Admin Login Modal Trigger */}
          <button
            onClick={onOpenAdmin}
            className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 hover:bg-amber-500 hover:text-stone-950 font-bold transition-all text-xs flex items-center gap-1.5"
            title="Admin Editorial Portal"
          >
            <Lock className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Admin</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-300"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Categories Navigation Bar */}
      <div className="border-t border-stone-800/80 bg-stone-950/80 overflow-x-auto no-scrollbar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1 py-2">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  isSelected
                    ? "bg-amber-500 text-stone-950 font-bold shadow-md shadow-amber-500/20"
                    : "text-stone-400 hover:text-stone-200 hover:bg-stone-900"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-stone-800 bg-stone-950 p-4 space-y-4 animate-in slide-in-from-top-2">
          {/* Search bar inside drawer */}
          <div className="relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3 pointer-events-none" />
            <input
              type="text"
              placeholder="Search stories..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-stone-900 border border-stone-800 rounded-xl pl-9 pr-3 py-2 text-xs text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Mobile Sort Options */}
          <div className="flex items-center justify-between text-xs text-stone-400 pt-2 border-t border-stone-800">
            <span>Sort Order:</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  onSortChange("latest");
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-1 rounded-lg ${sortBy === "latest" ? "bg-amber-500 text-stone-950 font-bold" : "bg-stone-900"}`}
              >
                Latest
              </button>
              <button
                onClick={() => {
                  onSortChange("popular");
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-1 rounded-lg ${sortBy === "popular" ? "bg-amber-500 text-stone-950 font-bold" : "bg-stone-900"}`}
              >
                Popular
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
