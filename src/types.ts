export type Category = 
  | "All"
  | "Design"
  | "Technology"
  | "Culture"
  | "Business"
  | "Lifestyle"
  | "Editorial";

export interface Author {
  name: string;
  role: string;
  avatar: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  coverCaption?: string;
  category: Category;
  tags: string[];
  author: Author;
  publishedAt: string;
  updatedAt?: string;
  readTime: string;
  isPublished: boolean;
  isFeatured?: boolean;
  views: number;
  likes: number;
  commentsCount: number;
}

export interface Comment {
  id: string;
  postId: string;
  authorName: string;
  authorEmail?: string;
  content: string;
  createdAt: string;
  isApproved: boolean;
}

export interface FilterState {
  category: Category;
  searchQuery: string;
  tag: string | null;
  sortBy: "latest" | "popular" | "oldest";
}

export interface AdminCredentials {
  username: string;
  passwordHash?: string;
}
