import { BlogPost, Comment, Category } from "../types";
import { INITIAL_POSTS, INITIAL_COMMENTS } from "../data/seedData";

const STORAGE_KEY_BOOKMARKS = "classy_journal_bookmarks_v1";
const STORAGE_KEY_LIKED_POSTS = "classy_journal_liked_posts_v1";

export class StorageService {
  // Initialize storage for local browser preferences
  static initialize(): void {
    if (!localStorage.getItem(STORAGE_KEY_BOOKMARKS)) {
      localStorage.setItem(STORAGE_KEY_BOOKMARKS, JSON.stringify([]));
    }
    if (!localStorage.getItem(STORAGE_KEY_LIKED_POSTS)) {
      localStorage.setItem(STORAGE_KEY_LIKED_POSTS, JSON.stringify([]));
    }
  }

  // --- BLOG POSTS (SQLite API) ---
  static async fetchPosts(includeUnpublished = false): Promise<BlogPost[]> {
    try {
      const res = await fetch(`/api/articles?includeUnpublished=${includeUnpublished}`);
      if (!res.ok) throw new Error("Failed to fetch articles");
      const data: BlogPost[] = await res.json();
      return data;
    } catch (err) {
      console.error("API Fetch error, fallback to seed:", err);
      return includeUnpublished ? INITIAL_POSTS : INITIAL_POSTS.filter(p => p.isPublished);
    }
  }

  static async fetchPostBySlug(slug: string, isAdmin = false): Promise<BlogPost | undefined> {
    try {
      const res = await fetch(`/api/articles/${slug}?admin=${isAdmin}`);
      if (!res.ok) return undefined;
      const data: BlogPost = await res.json();
      return data;
    } catch {
      return undefined;
    }
  }

  static async savePostRemote(postData: Partial<BlogPost>): Promise<BlogPost> {
    const isEdit = Boolean(postData.id);
    const url = isEdit ? `/api/articles/${postData.id}` : "/api/articles";
    const method = isEdit ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(postData),
    });

    if (!res.ok) {
      throw new Error("Failed to save article to database");
    }

    const saved: BlogPost = await res.json();
    return saved;
  }

  static async deletePostRemote(id: string): Promise<boolean> {
    try {
      const res = await fetch(`/api/articles/${id}`, { method: "DELETE" });
      return res.ok;
    } catch {
      return false;
    }
  }

  static async togglePublishPostRemote(id: string, currentPost: BlogPost): Promise<BlogPost> {
    return this.savePostRemote({ id, isPublished: !currentPost.isPublished });
  }

  static async toggleFeaturePostRemote(id: string, currentPost: BlogPost): Promise<BlogPost> {
    return this.savePostRemote({ id, isFeatured: !currentPost.isFeatured });
  }

  static async incrementViewsRemote(id: string): Promise<void> {
    try {
      await fetch(`/api/articles/${id}/view`, { method: "POST" });
    } catch {
      // ignore
    }
  }

  static async toggleLikeRemote(id: string, currentPost: BlogPost): Promise<{ likes: number; isLiked: boolean }> {
    const liked = this.getLikedPosts();
    const isLiked = liked.includes(id);

    let newLiked: string[];
    if (isLiked) {
      newLiked = liked.filter(pId => pId !== id);
    } else {
      newLiked = [...liked, id];
    }
    localStorage.setItem(STORAGE_KEY_LIKED_POSTS, JSON.stringify(newLiked));

    try {
      const res = await fetch(`/api/articles/${id}/like`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ decrement: isLiked }),
      });
      if (res.ok) {
        const updated: BlogPost = await res.json();
        return { likes: updated.likes, isLiked: !isLiked };
      }
    } catch {
      // fallback
    }

    const fallbackLikes = isLiked ? Math.max(0, currentPost.likes - 1) : currentPost.likes + 1;
    return { likes: fallbackLikes, isLiked: !isLiked };
  }

  static getLikedPosts(): string[] {
    this.initialize();
    try {
      const data = localStorage.getItem(STORAGE_KEY_LIKED_POSTS);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  // --- BOOKMARKS (Browser User Preference) ---
  static getBookmarks(): string[] {
    this.initialize();
    try {
      const data = localStorage.getItem(STORAGE_KEY_BOOKMARKS);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  static toggleBookmark(postId: string): boolean {
    const bookmarks = this.getBookmarks();
    const isBookmarked = bookmarks.includes(postId);
    let updated: string[];
    if (isBookmarked) {
      updated = bookmarks.filter(id => id !== postId);
    } else {
      updated = [...bookmarks, postId];
    }
    localStorage.setItem(STORAGE_KEY_BOOKMARKS, JSON.stringify(updated));
    return !isBookmarked;
  }

  // --- COMMENTS (SQLite API) ---
  static async fetchComments(postId?: string): Promise<Comment[]> {
    try {
      const url = postId ? `/api/comments?postId=${postId}` : "/api/comments";
      const res = await fetch(url);
      if (!res.ok) return [];
      const comments: Comment[] = await res.json();
      return comments;
    } catch {
      return [];
    }
  }

  static async addCommentRemote(postId: string, authorName: string, content: string, authorEmail?: string): Promise<Comment> {
    const res = await fetch("/api/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ postId, authorName, content, authorEmail }),
    });

    if (!res.ok) {
      throw new Error("Failed to add comment");
    }

    const comment: Comment = await res.json();
    return comment;
  }

  static async deleteCommentRemote(id: string): Promise<boolean> {
    try {
      const res = await fetch(`/api/comments/${id}`, { method: "DELETE" });
      return res.ok;
    } catch {
      return false;
    }
  }

  // --- ADMIN AUTHENTICATION (Server-Backed) ---
  static async loginRemote(username: string, password: string): Promise<boolean> {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  static async logoutRemote(): Promise<boolean> {
    try {
      const res = await fetch("/api/auth/logout", { method: "POST" });
      return res.ok;
    } catch {
      return false;
    }
  }

  static async checkAuthRemote(): Promise<boolean> {
    try {
      const res = await fetch("/api/auth/me");
      if (!res.ok) return false;
      const data = await res.json();
      return Boolean(data.authenticated);
    } catch {
      return false;
    }
  }

  static async resetToDefault(): Promise<void> {
    // Reset browser preferences or reload remote posts
    localStorage.removeItem(STORAGE_KEY_BOOKMARKS);
    localStorage.removeItem(STORAGE_KEY_LIKED_POSTS);
  }

  // Helper utils
  static slugify(text: string): string {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  static calculateReadTime(text: string): string {
    const words = text.split(/\s+/).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    return `${minutes} min read`;
  }
}

