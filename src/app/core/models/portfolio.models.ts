export interface PortfolioItem {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  image: string;
  status: string;
  duration?: string;
  category?: string;
}
export interface ProjectDetails {
  _id: string;
  title: string;
  slug: string;
  image: string;
  shortDescription: string;
  fullDescription: string;
  client: string;
  category: string;
  duration: string;
  dateDisplay: string;
  status: string;
  technologies: { name: string; icon?: string }[];
  liveUrl?: string;
}

export interface PortfolioResponse {
  status: boolean;
  data: PortfolioItem[];
  pagination: { page: number; limit: number; total: number; pages: number; hasNext: boolean };
}
