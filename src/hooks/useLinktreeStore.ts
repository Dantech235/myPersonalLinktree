import { useState, useEffect, useCallback } from 'react';
import { Product, LinktreeStore, StatsData } from '../types';
import { api } from '../services/api';

const EARNINGS_PER_CLICK = 0.05;

export function useLinktreeStore(): LinktreeStore {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await api.getProducts();
      setProducts(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch products');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial fetch
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const addProduct = async (
  productData: Omit<Product, 'id' | 'clicks' | 'isActive' | 'createdAt'>) =>
  {
    try {
      const newProduct = await api.addProduct(productData);
      setProducts((prev) => [newProduct, ...prev]);
    } catch (err) {
      console.error('Failed to add product', err);
      throw err;
    }
  };

  const removeProduct = async (id: string) => {
    try {
      await api.removeProduct(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      console.error('Failed to remove product', err);
    }
  };

  const toggleProductActive = async (id: string) => {
    // Optimistic update
    setProducts((prev) =>
    prev.map((p) => p.id === id ? { ...p, isActive: !p.isActive } : p)
    );
    try {
      await api.toggleProductActive(id);
    } catch (err) {
      // Revert on error
      setProducts((prev) =>
      prev.map((p) => p.id === id ? { ...p, isActive: !p.isActive } : p)
      );
      console.error('Failed to toggle product', err);
    }
  };

  const recordClick = async (id: string) => {
    // Optimistic update
    setProducts((prev) =>
    prev.map((p) => p.id === id ? { ...p, clicks: p.clicks + 1 } : p)
    );
    try {
      await api.recordClick(id);
    } catch (err) {
      console.error('Failed to record click', err);
    }
  };

  const getStats = (): StatsData => {
    const totalLinks = products.length;
    const totalClicks = products.reduce((sum, p) => sum + p.clicks, 0);
    const totalEarnings = totalClicks * EARNINGS_PER_CLICK;
    const avgCpc = totalClicks > 0 ? totalEarnings / totalClicks : 0;

    return {
      totalLinks,
      totalClicks,
      totalEarnings,
      avgCpc
    };
  };

  return {
    products,
    isLoading,
    error,
    fetchProducts,
    addProduct,
    removeProduct,
    toggleProductActive,
    recordClick,
    getStats
  };
}