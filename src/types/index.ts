export type Category =
'hosting' |
'jobs' |
'courses' |
'remote-tools' |
'side-gigs';

export type Theme = 'light' | 'dark' | 'ocean' | 'sunset';

export interface Product {
  id: string;
  title: string;
  url: string;
  imageUrl: string;
  price: number;
  description: string;
  category: Category;
  clicks: number;
  isActive: boolean;
  createdAt: number;
}

export interface StatsData {
  totalLinks: number;
  totalClicks: number;
  totalEarnings: number;
  avgCpc: number;
}

export interface LinktreeStore {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>;
  addProduct: (
  product: Omit<Product, 'id' | 'clicks' | 'isActive' | 'createdAt'>)
  => Promise<void>;
  removeProduct: (id: string) => Promise<void>;
  toggleProductActive: (id: string) => Promise<void>;
  recordClick: (id: string) => Promise<void>;
  getStats: () => StatsData;
}