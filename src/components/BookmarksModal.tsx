import React from "react";
import { Bookmark, X, ArrowRight, Trash2 } from "lucide-react";
import { BlogPost } from "../types";

interface BookmarksModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookmarkedPosts: BlogPost[];
  onReadPost: (post: BlogPost) => void;
  onRemoveBookmark: (postId: string) => void;
}

export const BookmarksModal: React.FC<BookmarksModalProps> = ({
  isOpen,
  onClose,
  bookmarkedPosts,
  onReadPost,
  onRemoveBookmark
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-stone-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-stone-900 border-l border-stone-800 h-full p-6 flex flex-col justify-between text-stone-100 shadow-2xl">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-stone-800 mb-6">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30">
                <Bookmark className="w-4 h-4 fill-current" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-stone-100">Saved Stories</h3>
                <p className="text-[11px] text-stone-400">
                  {bookmarkedPosts.length} {bookmarkedPosts.length === 1 ? "article" : "articles"} in your reading list
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-stone-800 text-stone-400 hover:text-stone-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List of Bookmarks */}
          <div className="space-y-4 overflow-y-auto max-h-[70vh] pr-1">
            {bookmarkedPosts.length === 0 ? (
              <div className="text-center py-12 text-stone-500 space-y-2">
                <Bookmark className="w-8 h-8 mx-auto text-stone-600 stroke-[1.5]" />
                <p className="text-sm font-medium">Your reading list is empty.</p>
                <p className="text-xs text-stone-600">
                  Click the bookmark icon on any article to save it for later reading.
                </p>
              </div>
            ) : (
              bookmarkedPosts.map((post) => (
                <div
                  key={post.id}
                  className="group bg-stone-950 p-3.5 rounded-xl border border-stone-800 hover:border-amber-500/40 transition-all flex items-center justify-between gap-3 cursor-pointer"
                  onClick={() => {
                    onReadPost(post);
                    onClose();
                  }}
                >
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 object-cover rounded-lg shrink-0 border border-stone-800"
                  />
                  <div className="flex-grow min-w-0">
                    <span className="text-[10px] uppercase tracking-wider text-amber-400 font-bold">
                      {post.category}
                    </span>
                    <h4 className="font-serif text-xs font-bold text-stone-100 group-hover:text-amber-300 transition-colors truncate">
                      {post.title}
                    </h4>
                    <p className="text-[10px] text-stone-400">{post.readTime}</p>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveBookmark(post.id);
                    }}
                    className="p-1.5 rounded-lg text-stone-500 hover:text-rose-400 hover:bg-stone-900 transition-colors"
                    title="Remove from bookmarks"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="pt-4 border-t border-stone-800 text-center">
          <button
            onClick={onClose}
            className="w-full bg-stone-800 hover:bg-stone-700 text-stone-200 font-semibold py-2.5 rounded-xl text-xs transition-colors"
          >
            Close List
          </button>
        </div>
      </div>
    </div>
  );
};
