import React, { useState } from "react";
import { Send, Lock, Heart, CheckCircle2 } from "lucide-react";
import { Category } from "../types";

interface FooterProps {
  onSelectCategory: (cat: Category) => void;
  onOpenAdmin: () => void;
  onGoHome: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory, onOpenAdmin, onGoHome }) => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-stone-950 text-stone-400 border-t border-stone-800 mt-20 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-stone-800">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <button onClick={onGoHome} className="flex items-center gap-3 text-left">
              <div className="w-9 h-9 rounded-lg bg-amber-500 text-stone-950 flex items-center justify-center font-serif font-bold text-lg">
                C
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-stone-100">
                CLASSY JOURNAL
              </span>
            </button>
            <p className="text-sm text-stone-400 max-w-sm leading-relaxed">
              An independent digital publication dedicated to timeless journalism, design architecture, cultural insights, and forward-thinking technology stories.
            </p>
            <div className="pt-2 flex items-center gap-3 text-xs text-stone-500">
              <span>Published Daily</span>
              <span>•</span>
              <span>Editorial Integrity</span>
              <span>•</span>
              <span>No Clickbait</span>
            </div>
          </div>

          {/* Quick Categories */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold tracking-wider text-stone-200 uppercase">
              Explore Topics
            </h4>
            <ul className="space-y-2 text-sm">
              {(["Design", "Technology", "Culture", "Business", "Lifestyle", "Editorial"] as Category[]).map(cat => (
                <li key={cat}>
                  <button
                    onClick={() => {
                      onSelectCategory(cat);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="hover:text-amber-400 transition-colors"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Box */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-semibold tracking-wider text-stone-200 uppercase">
              The Sunday Dispatch
            </h4>
            <p className="text-sm text-stone-400">
              Get our weekly selection of long-form stories and curated design essays delivered directly to your inbox.
            </p>

            {subscribed ? (
              <div className="p-3 rounded-lg bg-emerald-950/60 border border-emerald-800/60 text-emerald-300 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Thank you! You are now subscribed to Classy Journal.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-stone-900 border border-stone-800 rounded-lg px-3.5 py-2 text-sm text-stone-200 focus:outline-none focus:border-amber-500/80 flex-grow placeholder-stone-600"
                />
                <button
                  type="submit"
                  className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-semibold px-4 py-2 rounded-lg text-sm transition-colors flex items-center justify-center"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} Classy Journal. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              onClick={onOpenAdmin}
              className="hover:text-amber-400 flex items-center gap-1 transition-colors text-stone-400"
            >
              <Lock className="w-3 h-3 text-amber-500" />
              <span>Admin Portal</span>
            </button>
            <span className="flex items-center gap-1 text-stone-600">
              Crafted with <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> for stories
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
