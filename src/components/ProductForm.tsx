import React, { useState } from 'react';
import { Plus, Loader2, X } from 'lucide-react';
import { Product, Category } from '../types';
interface ProductFormProps {
  onSubmit: (
  product: Omit<Product, 'id' | 'clicks' | 'isActive' | 'createdAt'>)
  => void;
  onCancel: () => void;
}
export function ProductForm({ onSubmit, onCancel }: ProductFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    url: '',
    imageUrl: '',
    price: '',
    description: '',
    category: 'hosting' as Category
  });
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    onSubmit({
      title: formData.title,
      url: formData.url,
      imageUrl:
      formData.imageUrl ||
      'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=200&h=200',
      price: parseFloat(formData.price) || 0,
      description: formData.description,
      category: formData.category
    });
    setIsLoading(false);
  };
  return (
    <div className="glass-panel p-6 rounded-2xl mb-8 animate-in fade-in slide-in-from-top-4 duration-500">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-white font-playfair">
          Add New Product
        </h2>
        <button
          onClick={onCancel}
          className="text-gray-400 hover:text-white transition-colors">

          <X size={20} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm text-gray-400">Product Name</label>
            <input
              required
              type="text"
              className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all"
              placeholder="e.g. Hostinger"
              value={formData.title}
              onChange={(e) =>
              setFormData({
                ...formData,
                title: e.target.value
              })
              } />

          </div>

          <div className="space-y-2">
            <label className="text-sm text-gray-400">Category</label>
            <select
              required
              className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all"
              value={formData.category}
              onChange={(e) =>
              setFormData({
                ...formData,
                category: e.target.value as Category
              })
              }>

              <option value="hosting">Hosting Platforms</option>
              <option value="jobs">Job Platforms</option>
              <option value="courses">Online Courses</option>
              <option value="remote-tools">Remote Tools</option>
              <option value="side-gigs">Side Gigs Tools</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm text-gray-400">Price ($)</label>
            <input
              required
              type="number"
              step="0.01"
              className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all"
              placeholder="0.00"
              value={formData.price}
              onChange={(e) =>
              setFormData({
                ...formData,
                price: e.target.value
              })
              } />

          </div>

          <div className="space-y-2">
            <label className="text-sm text-gray-400">
              Image URL (Optional)
            </label>
            <input
              type="url"
              className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all"
              placeholder="https://images.unsplash.com/..."
              value={formData.imageUrl}
              onChange={(e) =>
              setFormData({
                ...formData,
                imageUrl: e.target.value
              })
              } />

          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm text-gray-400">Destination URL</label>
          <input
            required
            type="url"
            className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all"
            placeholder="https://example.com/product"
            value={formData.url}
            onChange={(e) =>
            setFormData({
              ...formData,
              url: e.target.value
            })
            } />

        </div>

        <div className="space-y-2">
          <label className="text-sm text-gray-400">Description</label>
          <textarea
            required
            rows={3}
            className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all resize-none"
            placeholder="Short tagline (e.g. Fast & affordable web hosting)"
            value={formData.description}
            onChange={(e) =>
            setFormData({
              ...formData,
              description: e.target.value
            })
            } />

        </div>

        <div className="pt-2 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-2.5 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 transition-colors font-medium">

            Cancel
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="px-6 py-2.5 rounded-xl bg-amber-500 text-black font-semibold hover:bg-amber-400 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">

            {isLoading ?
            <Loader2 size={18} className="animate-spin" /> :

            <Plus size={18} />
            }
            Add Product
          </button>
        </div>
      </form>
    </div>);

}