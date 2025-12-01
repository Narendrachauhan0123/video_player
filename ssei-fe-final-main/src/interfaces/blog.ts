export interface Author {
    id: number;
    documentId: string;
    name: string;
    email: string;
    bio?: string;
    title?: string;
    social_links?: {
      twitter?: string;
      linkedin?: string;
      website?: string;
    };
    avatar?: MediaFormat;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
  }
  
  export interface Category {
    id: number;
    documentId: string;
    name: string;
    slug: string;
    description: string;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
  }
  
  export interface MediaFormat {
    id: number;
    documentId: string;
    name: string;
    alternativeText: string | null;
    caption: string | null;
    width: number;
    height: number;
    formats: Record<string, any>;
    hash: string;
    ext: string;
    mime: string;
    size: number;
    url: string;
    previewUrl: string | null;
    provider: string;
    provider_metadata: Record<string, any>;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
  }
  
  export interface Blog {
    id: number;
    documentId: string;
    title: string;
    description: string;
    slug: string;
    content: string;
    featured: boolean;
    publishedDate: string;
    readTime: number;
    tags: string[];
    cover: MediaFormat;
    author: Author;
    category: Category;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
  }
  
  export interface BlogResponse {
    data: Blog[];
    meta: {
      pagination: {
        page: number;
        pageSize: number;
        pageCount: number;
        total: number;
      };
    };
  }
  
  export interface SingleBlogResponse {
    data: Blog;
    meta: Record<string, any>;
  }
  
  export interface BlogFilters {
    category?: string;
    author?: string;
    featured?: boolean;
    search?: string;
    page?: number;
    pageSize?: number;
    sort?: string;
  }