import { Product } from '../types';

const STORAGE_KEY = 'friendlycart_store_v1';
const DELAY_MS = 600; // Simulate network latency

const INITIAL_PRODUCTS: Product[] = [
// HOSTING
{
  id: '1',
  title: 'Hostinger',
  url: 'https://hostinger.com',
  imageUrl:
  'https://images.unsplash.com/photo-1558494949-ef526b0042a0?auto=format&fit=crop&q=80&w=200&h=200',
  price: 2.99,
  description: 'Fast & affordable web hosting',
  category: 'hosting',
  clicks: 124,
  isActive: true,
  createdAt: Date.now() - 10000000
},
{
  id: '2',
  title: 'Bluehost',
  url: 'https://bluehost.com',
  imageUrl:
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=200&h=200',
  price: 2.95,
  description: 'WordPress recommended hosting',
  category: 'hosting',
  clicks: 98,
  isActive: true,
  createdAt: Date.now() - 9000000
},
// JOBS
{
  id: '4',
  title: 'FlexJobs',
  url: 'https://flexjobs.com',
  imageUrl:
  'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&q=80&w=200&h=200',
  price: 24.95,
  description: 'Vetted remote job listings',
  category: 'jobs',
  clicks: 210,
  isActive: true,
  createdAt: Date.now() - 8000000
},
// COURSES
{
  id: '6',
  title: 'Skillshare',
  url: 'https://skillshare.com',
  imageUrl:
  'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=200&h=200',
  price: 13.99,
  description: 'Creative classes by experts',
  category: 'courses',
  clicks: 156,
  isActive: true,
  createdAt: Date.now() - 7000000
},
// REMOTE TOOLS
{
  id: '8',
  title: 'Notion',
  url: 'https://notion.so',
  imageUrl:
  'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=200&h=200',
  price: 10,
  description: 'All-in-one workspace',
  category: 'remote-tools',
  clicks: 450,
  isActive: true,
  createdAt: Date.now() - 6000000
},
// SIDE GIGS
{
  id: '10',
  title: 'Canva Pro',
  url: 'https://canva.com',
  imageUrl:
  'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=200&h=200',
  price: 12.99,
  description: 'Design anything easily',
  category: 'side-gigs',
  clicks: 280,
  isActive: true,
  createdAt: Date.now() - 5000000
}];


// Helper to simulate async delay
const delay = () => new Promise((resolve) => setTimeout(resolve, DELAY_MS));

// Helper to get data from local storage
const getStoredData = (): Product[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : INITIAL_PRODUCTS;
};

// Helper to save data to local storage
const setStoredData = (products: Product[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
};

export const api = {
  getProducts: async (): Promise<Product[]> => {
    await delay();
    return getStoredData();
  },

  addProduct: async (
  productData: Omit<Product, 'id' | 'clicks' | 'isActive' | 'createdAt'>)
  : Promise<Product> => {
    await delay();
    const products = getStoredData();
    const newProduct: Product = {
      ...productData,
      id: Math.random().toString(36).substr(2, 9),
      clicks: 0,
      isActive: true,
      createdAt: Date.now()
    };
    setStoredData([newProduct, ...products]);
    return newProduct;
  },

  removeProduct: async (id: string): Promise<void> => {
    await delay();
    const products = getStoredData();
    setStoredData(products.filter((p) => p.id !== id));
  },

  toggleProductActive: async (id: string): Promise<Product | undefined> => {
    await delay();
    const products = getStoredData();
    const updatedProducts = products.map((p) =>
    p.id === id ? { ...p, isActive: !p.isActive } : p
    );
    setStoredData(updatedProducts);
    return updatedProducts.find((p) => p.id === id);
  },

  recordClick: async (id: string): Promise<void> => {
    // No artificial delay for clicks to keep UI snappy, but still async
    const products = getStoredData();
    const updatedProducts = products.map((p) =>
    p.id === id ? { ...p, clicks: p.clicks + 1 } : p
    );
    setStoredData(updatedProducts);
  }
};