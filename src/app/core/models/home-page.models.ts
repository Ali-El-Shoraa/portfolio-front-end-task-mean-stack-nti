// ✅ Base Response Interface
export interface ApiResponse<T = any> {
  status: boolean;
  data: T;
}

// ✅ Hero Section
export interface Hero {
  _id: string;
  title: string;
  subtitle: string;
  backgroundImage: string | null;
}

// ✅ Service Item
export interface Service {
  _id: string;
  title: string;
  description: string;
  icon: string;
  image: string | null;
}

// ✅ Portfolio Item
export interface PortfolioItem {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  image: string;
}

// ✅ About Feature
export interface AboutFeature {
  _id: string;
  title: string;
}

// ✅ About Section
export interface About {
  _id: string;
  title: string;
  description: string;
  image: string;
  features: AboutFeature[];
}

// ✅ Services Section (مع Count)
export interface ServicesSection {
  data: Service[];
  count: number;
}

// ✅ Portfolio Section (مع Count)
export interface IPortfolioSection {
  data: PortfolioItem[];
  count: number;
}

export interface Client {
  _id: string;
  company: string;
  logo: string;
}

export interface ClientSection {
  data: Client[];
  count: number;
}

// ✅ Home Page Data الرئيسية (الأهم!)
export interface HomePageData {
  hero: Hero | null;
  services: ServicesSection;
  portfolio: IPortfolioSection;
  about: About | null;
  clients: ClientSection;
}

// ✅ Response الكامل
export interface HomePageResponse extends ApiResponse {
  status: boolean;
  data: HomePageData;
}
