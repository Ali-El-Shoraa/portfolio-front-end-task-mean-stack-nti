export interface BlogArticle {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  image: string;
  imageUrl: string;
  category: string;
  author: string;
  tags: string[];
  isFeatured: boolean;
  createdAt: string;
}

export interface BlogResponse {
  status: boolean;
  data: BlogArticle[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
    hasNext: boolean;
  };
  categories: { _id: string; count: number }[];
}
