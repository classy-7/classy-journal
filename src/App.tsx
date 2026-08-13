import React, { useState, useEffect } from "react";
import { BlogPost, Category, FilterState } from "./types";
import { StorageService } from "./services/storage";
import { SeoService } from "./services/seo";
import { JournalNavbar } from "./components/JournalNavbar";
import { HeroFeatured } from "./components/HeroFeatured";
import { ArticleCard } from "./components/ArticleCard";
import { ArticleReader } from "./components/ArticleReader";
import { BookmarksModal } from "./components/BookmarksModal";
import { AdminLoginModal } from "./components/AdminLoginModal";
import { AdminDashboard } from "./components/AdminDashboard";
import { Footer } from "./components/Footer";
import { WindBackground } from "./components/WindBackground";
import { Sparkles, BookOpen, Filter, X, Tag, SlidersHorizontal, RefreshCw, AlertCircle, ArrowLeft } from "lucide-react";

const CATEGORIES: Category[] = [
  "All",
  "Design",
  "Technology",
  "Culture",
  "Business",
  "Lifestyle",
  "Editorial"
];

export default function App() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [is404, setIs404] = useState(false);
  
  // Modals & Navigation
  const [isBookmarksOpen, setIsBookmarksOpen] = useState(false);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  // Filters State
  const [filter, setFilter] = useState<FilterState>({
    category: "All",
    searchQuery: "",
    tag: null,
    sortBy: "latest"
  });

  // Load initial data
  const loadData = async () => {
    StorageService.initialize();
    const isAuthed = await StorageService.checkAuthRemote();
    if (isAuthed) {
      setIsAdminLoggedIn(true);
    }
    const loadedPosts = await StorageService.fetchPosts(isAuthed);
    setPosts(loadedPosts);
    setBookmarks(StorageService.getBookmarks());
  };

  // Sync route from URL
  const syncRouteFromUrl = async () => {
    StorageService.initialize();
    const allPosts = await StorageService.fetchPosts(true);
    const path = window.location.pathname;

    if (path.startsWith("/article/")) {
      const slug = path.replace("/article/", "").trim();
      const match = allPosts.find(p => p.slug === slug || p.id === slug);
      if (match) {
        setSelectedPost(match);
        setIs404(false);
      } else {
        setSelectedPost(null);
        setIs404(true);
      }
    } else if (path.startsWith("/category/")) {
      const catSlug = path.replace("/category/", "").trim().toLowerCase();
      const matchCat = CATEGORIES.find(c => c.toLowerCase() === catSlug);
      if (matchCat) {
        setFilter(prev => ({ ...prev, category: matchCat, tag: null }));
      }
      setSelectedPost(null);
      setIs404(false);
    } else {
      setSelectedPost(null);
      setIs404(false);
    }
  };

  useEffect(() => {
    loadData();
    syncRouteFromUrl();

    const handlePopState = () => {
      syncRouteFromUrl();
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Update SEO Head metadata whenever view state changes
  useEffect(() => {
    if (isAdminLoggedIn) {
      SeoService.updateMeta({
        title: "Admin Dashboard | Classy Journal",
        description: "Classy Journal Editorial Administration Panel",
        robots: "noindex, nofollow"
      });
    } else if (is404) {
      SeoService.updateMeta({
        title: "404 - Page Not Found | Classy Journal",
        description: "The requested article or page could not be found on Classy Journal.",
        robots: "noindex, follow"
      });
    } else if (selectedPost) {
      SeoService.updateMeta({
        title: `${selectedPost.title} | Classy Journal`,
        description: selectedPost.excerpt,
        canonicalUrl: `${window.location.origin}/article/${selectedPost.slug}`,
        ogType: "article",
        ogImage: selectedPost.coverImage,
        post: selectedPost,
        robots: "index, follow"
      });
    } else {
      const catTitle = filter.category !== "All"
        ? `${filter.category} Stories | Classy Journal`
        : "Classy Journal - Technology, Business, Design & Lifestyle";
      const catUrl = filter.category !== "All"
        ? `${window.location.origin}/category/${filter.category.toLowerCase()}`
        : `${window.location.origin}/`;
      SeoService.updateMeta({
        title: catTitle,
        description: "Classy Journal publishes insightful articles about technology, business, design, culture, lifestyle and the digital world.",
        canonicalUrl: catUrl,
        robots: "index, follow"
      });
    }
  }, [selectedPost, isAdminLoggedIn, is404, filter.category]);

  // Handlers
  const handleSelectCategory = (category: Category) => {
    setFilter(prev => ({ ...prev, category, tag: null }));
    setSelectedPost(null);
    setIs404(false);
    const newPath = category === "All" ? "/" : `/category/${category.toLowerCase()}`;
    window.history.pushState({}, "", newPath);
  };

  const handleGoHome = () => {
    setSelectedPost(null);
    setIs404(false);
    setFilter({ category: "All", searchQuery: "", tag: null, sortBy: "latest" });
    window.history.pushState({}, "", "/");
  };

  const handleSearchChange = (searchQuery: string) => {
    setFilter(prev => ({ ...prev, searchQuery }));
  };

  const handleSortChange = (sortBy: "latest" | "popular" | "oldest") => {
    setFilter(prev => ({ ...prev, sortBy }));
  };

  const handleSelectTag = (tag: string | null) => {
    setFilter(prev => ({ ...prev, tag }));
  };

  const handleToggleBookmark = (postId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    StorageService.toggleBookmark(postId);
    setBookmarks(StorageService.getBookmarks());
  };

  const handleReadPost = (post: BlogPost) => {
    setSelectedPost(post);
    setIs404(false);
    window.history.pushState({ slug: post.slug }, "", `/article/${post.slug}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Filter & Sort Posts
  const filteredPosts = posts.filter(post => {
    if (filter.category !== "All" && post.category !== filter.category) {
      return false;
    }
    if (filter.tag && !post.tags.includes(filter.tag)) {
      return false;
    }
    if (filter.searchQuery.trim()) {
      const q = filter.searchQuery.toLowerCase();
      const titleMatch = post.title.toLowerCase().includes(q);
      const excerptMatch = post.excerpt.toLowerCase().includes(q);
      const authorMatch = post.author.name.toLowerCase().includes(q);
      const tagMatch = post.tags.some(t => t.toLowerCase().includes(q));
      if (!titleMatch && !excerptMatch && !authorMatch && !tagMatch) {
        return false;
      }
    }
    return true;
  }).sort((a, b) => {
    if (filter.sortBy === "popular") {
      return (b.views + b.likes * 2) - (a.views + a.likes * 2);
    }
    if (filter.sortBy === "oldest") {
      return new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime();
    }
    // Default latest
    return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
  });

  // Featured Post logic
  const featuredPost = posts.find(p => p.isFeatured) || posts[0];
  const gridPosts = selectedPost
    ? filteredPosts
    : filteredPosts.filter(p => p.id !== (featuredPost?.id));

  // Bookmarked Post objects
  const bookmarkedPosts = posts.filter(p => bookmarks.includes(p.id));

  // Collect all unique tags
  const allTags: string[] = Array.from(new Set<string>(posts.flatMap(p => p.tags))).slice(0, 10);

  // If Admin Dashboard mode is active
  if (isAdminLoggedIn) {
    return (
      <AdminDashboard
        onLogout={() => setIsAdminLoggedIn(false)}
        onViewSite={() => {
          setIsAdminLoggedIn(false);
          loadData();
        }}
      />
    );
  }

  return (
    <div className="relative min-h-screen bg-stone-950 text-stone-100 font-sans selection:bg-amber-500 selection:text-stone-950 flex flex-col justify-between">
      {/* Background Animated Ambient Effects */}
      <WindBackground />

      {/* Top Main Navigation */}
      <JournalNavbar
        categories={CATEGORIES}
        selectedCategory={filter.category}
        onSelectCategory={handleSelectCategory}
        searchQuery={filter.searchQuery}
        onSearchChange={handleSearchChange}
        sortBy={filter.sortBy}
        onSortChange={handleSortChange}
        bookmarksCount={bookmarks.length}
        onOpenBookmarks={() => setIsBookmarksOpen(true)}
        onOpenAdmin={() => setIsAdminLoginOpen(true)}
        onGoHome={handleGoHome}
      />

      {/* Main Content Area */}
      <main className="relative z-10 flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* VIEW 0: 404 Error State */}
        {is404 ? (
          <div className="max-w-2xl mx-auto py-16 px-4 text-center space-y-6 bg-stone-900/60 border border-stone-800 rounded-2xl my-12 shadow-2xl">
            <AlertCircle className="w-16 h-16 text-amber-500/80 mx-auto" />
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-100">
              404 — Story Not Found
            </h1>
            <p className="text-stone-400 text-sm sm:text-base leading-relaxed max-w-md mx-auto font-sans">
              The article you are looking for may have been moved, renamed, or is no longer published in Classy Journal.
            </p>
            <div className="pt-4">
              <button
                onClick={handleGoHome}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm transition-all shadow-lg hover:shadow-amber-500/20"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Return to Journal Homepage</span>
              </button>
            </div>
          </div>
        ) : selectedPost ? (
          /* VIEW 1: Full Article Reader */
          <ArticleReader
            post={selectedPost}
            allPosts={posts}
            onBack={() => {
              handleGoHome();
              loadData();
            }}
            onReadPost={handleReadPost}
          />
        ) : (
          /* VIEW 2: Publication Homepage / Feed */
          <div className="space-y-12">
            
            {/* Active Filters Bar if searching or filtering by tag */}
            {(filter.searchQuery || filter.tag || filter.category !== "All") && (
              <div className="bg-stone-900/80 border border-stone-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-stone-400 font-semibold flex items-center gap-1">
                    <Filter className="w-3.5 h-3.5 text-amber-500" />
                    <span>Active Filters:</span>
                  </span>

                  {filter.category !== "All" && (
                    <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2.5 py-1 rounded-lg font-bold">
                      Category: {filter.category}
                    </span>
                  )}

                  {filter.tag && (
                    <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2.5 py-1 rounded-lg font-bold">
                      Tag: #{filter.tag}
                    </span>
                  )}

                  {filter.searchQuery && (
                    <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2.5 py-1 rounded-lg font-bold">
                      Search: "{filter.searchQuery}"
                    </span>
                  )}

                  <span className="text-stone-500">({filteredPosts.length} results)</span>
                </div>

                <button
                  onClick={() => setFilter({ category: "All", searchQuery: "", tag: null, sortBy: "latest" })}
                  className="text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1 hover:underline"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Reset All Filters</span>
                </button>
              </div>
            )}

            {/* Featured Cover Story (Shown when no strict search query and on 'All' category) */}
            {!filter.searchQuery && !filter.tag && filter.category === "All" && featuredPost && (
              <HeroFeatured
                post={featuredPost}
                onReadPost={handleReadPost}
                isBookmarked={bookmarks.includes(featuredPost.id)}
                onToggleBookmark={handleToggleBookmark}
              />
            )}

            {/* Topic Tags Bar */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar text-xs">
              <span className="text-stone-500 font-mono uppercase tracking-wider flex items-center gap-1 shrink-0 mr-1">
                <Tag className="w-3 h-3 text-amber-500" />
                <span>Popular Topics:</span>
              </span>
              <button
                onClick={() => handleSelectTag(null)}
                className={`px-3 py-1 rounded-full border transition-all shrink-0 ${
                  filter.tag === null
                    ? "bg-amber-500/20 border-amber-500 text-amber-400 font-bold"
                    : "bg-stone-900 border-stone-800 text-stone-400 hover:text-stone-200"
                }`}
              >
                All Tags
              </button>
              {allTags.map(t => (
                <button
                  key={t}
                  onClick={() => handleSelectTag(filter.tag === t ? null : t)}
                  className={`px-3 py-1 rounded-full border transition-all shrink-0 ${
                    filter.tag === t
                      ? "bg-amber-500/20 border-amber-500 text-amber-400 font-bold"
                      : "bg-stone-900 border-stone-800 text-stone-400 hover:text-stone-200"
                  }`}
                >
                  #{t}
                </button>
              ))}
            </div>

            {/* Main Article Grid */}
            <section className="space-y-6">
              <div className="flex items-center justify-between border-b border-stone-800/80 pb-4">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-stone-100 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-amber-500" />
                  <span>
                    {filter.category === "All" ? "Latest Journal Stories" : `${filter.category} Articles`}
                  </span>
                </h2>
                <span className="text-xs font-mono text-stone-500">
                  Showing {gridPosts.length} {gridPosts.length === 1 ? "story" : "stories"}
                </span>
              </div>

              {gridPosts.length === 0 ? (
                <div className="bg-stone-900/60 border border-stone-800 rounded-2xl p-12 text-center space-y-4">
                  <Sparkles className="w-10 h-10 text-amber-500/60 mx-auto" />
                  <h3 className="font-serif text-xl font-bold text-stone-200">No Stories Match Your Search</h3>
                  <p className="text-stone-400 text-xs max-w-md mx-auto">
                    Try adjusting your category filter, clearing your tag selection, or searching for broader terms.
                  </p>
                  <button
                    onClick={() => setFilter({ category: "All", searchQuery: "", tag: null, sortBy: "latest" })}
                    className="px-4 py-2 rounded-xl bg-amber-500 text-stone-950 font-bold text-xs hover:bg-amber-400 transition-colors"
                  >
                    Clear All Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                  {gridPosts.map(post => (
                    <ArticleCard
                      key={post.id}
                      post={post}
                      onReadPost={handleReadPost}
                      isBookmarked={bookmarks.includes(post.id)}
                      onToggleBookmark={handleToggleBookmark}
                    />
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer
        onSelectCategory={handleSelectCategory}
        onOpenAdmin={() => setIsAdminLoginOpen(true)}
        onGoHome={handleGoHome}
      />

      {/* Saved Bookmarks Modal */}
      <BookmarksModal
        isOpen={isBookmarksOpen}
        onClose={() => setIsBookmarksOpen(false)}
        bookmarkedPosts={bookmarkedPosts}
        onReadPost={handleReadPost}
        onRemoveBookmark={(postId) => {
          StorageService.toggleBookmark(postId);
          setBookmarks(StorageService.getBookmarks());
        }}
      />

      {/* Admin Login Modal */}
      <AdminLoginModal
        isOpen={isAdminLoginOpen}
        onClose={() => setIsAdminLoginOpen(false)}
        onSuccess={() => {
          setIsAdminLoggedIn(true);
        }}
      />
    </div>
  );
}

