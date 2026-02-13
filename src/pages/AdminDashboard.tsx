import React, { useEffect, useState, useRef } from 'react';
import {
  LayoutDashboard,
  MousePointer2,
  DollarSign,
  TrendingUp,
  Plus,
  ArrowLeft,
  Trash2,
  Edit2,
  Eye,
  EyeOff,
  Filter } from
'lucide-react';
import gsap from 'gsap';
import { useLinktreeStore } from '../hooks/useLinktreeStore';
import { StatsCard } from '../components/StatsCard';
import { ProductForm } from '../components/ProductForm';
import { Category } from '../types';
interface AdminDashboardProps {
  onBack: () => void;
}
const CATEGORY_LABELS: Record<Category, string> = {
  hosting: 'Hosting',
  jobs: 'Jobs',
  courses: 'Courses',
  'remote-tools': 'Remote Tools',
  'side-gigs': 'Side Gigs'
};
const CATEGORY_COLORS: Record<Category, string> = {
  hosting: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  jobs: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  courses: 'text-violet-400 bg-violet-400/10 border-violet-400/20',
  'remote-tools': 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  'side-gigs': 'text-rose-400 bg-rose-400/10 border-rose-400/20'
};
export function AdminDashboard({ onBack }: AdminDashboardProps) {
  const { products, getStats, removeProduct, toggleProductActive, addProduct } =
  useLinktreeStore();
  const [showAddForm, setShowAddForm] = useState(false);
  const [filterCategory, setFilterCategory] = useState<Category | 'all'>('all');
  const stats = getStats();
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Page entrance animation
    gsap.fromTo(
      containerRef.current,
      {
        opacity: 0,
        x: 20
      },
      {
        opacity: 1,
        x: 0,
        duration: 0.5,
        ease: 'power2.out'
      }
    );
  }, []);
  const filteredProducts =
  filterCategory === 'all' ?
  products :
  products.filter((p) => p.category === filterCategory);
  return (
    <div
      ref={containerRef}
      className="min-h-screen w-full relative admin-theme">

      {/* Dark background for admin */}
      <div className="fixed inset-0 bg-[#0a0a0a] z-0" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-gray-400 hover:text-white mb-4 transition-colors group">

              <ArrowLeft
                size={18}
                className="group-hover:-translate-x-1 transition-transform" />

              Back to Public Page
            </button>
            <h1 className="text-3xl md:text-4xl font-bold text-white font-playfair">
              Dashboard
            </h1>
            <p className="text-gray-400 mt-1">
              Manage your products and track performance
            </p>
          </div>

          <button
            onClick={() => setShowAddForm(true)}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 text-black font-semibold hover:bg-amber-400 transition-all shadow-lg shadow-amber-500/20 ${showAddForm ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>

            <Plus size={20} />
            Add New Product
          </button>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <StatsCard
            label="Total Links"
            value={stats.totalLinks}
            icon={LayoutDashboard}
            delay={0} />

          <StatsCard
            label="Total Clicks"
            value={stats.totalClicks}
            icon={MousePointer2}
            trend="+12%"
            delay={1} />

          <StatsCard
            label="Total Earnings"
            value={stats.totalEarnings}
            icon={DollarSign}
            isCurrency
            trend="+8.5%"
            delay={2} />

          <StatsCard
            label="Avg. CPC"
            value={stats.avgCpc}
            icon={TrendingUp}
            isCurrency
            delay={3} />

        </div>

        {/* Add Product Form */}
        {showAddForm &&
        <ProductForm
          onSubmit={(data) => {
            addProduct(data);
            setShowAddForm(false);
          }}
          onCancel={() => setShowAddForm(false)} />

        }

        {/* Products Table/List */}
        <div className="glass-panel rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <h2 className="text-xl font-bold text-white font-playfair">
              Active Products
            </h2>

            <div className="flex items-center gap-2 bg-white/5 rounded-lg p-1">
              <Filter size={16} className="text-gray-400 ml-2" />
              <select
                value={filterCategory}
                onChange={(e) =>
                setFilterCategory(e.target.value as Category | 'all')
                }
                className="bg-transparent text-sm text-white border-none focus:ring-0 cursor-pointer py-1 pr-8">

                <option value="all">All Categories</option>
                <option value="hosting">Hosting</option>
                <option value="jobs">Jobs</option>
                <option value="courses">Courses</option>
                <option value="remote-tools">Remote Tools</option>
                <option value="side-gigs">Side Gigs</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-white/5 text-gray-400 text-sm uppercase tracking-wider">
                  <th className="p-6 font-medium">Product</th>
                  <th className="p-6 font-medium">Category</th>
                  <th className="p-6 font-medium">Status</th>
                  <th className="p-6 font-medium text-right">Clicks</th>
                  <th className="p-6 font-medium text-right">Earnings</th>
                  <th className="p-6 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredProducts.map((product) =>
                <tr
                  key={product.id}
                  className="hover:bg-white/5 transition-colors group">

                    <td className="p-6">
                      <div className="flex items-center gap-4">
                        <img
                        src={product.imageUrl}
                        alt={product.title}
                        className="w-12 h-12 rounded-lg object-cover border border-white/10" />

                        <div>
                          <h3 className="font-medium text-white">
                            {product.title}
                          </h3>
                          <a
                          href={product.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm text-gray-500 hover:text-amber-500 truncate max-w-[200px] block">

                            {product.url}
                          </a>
                        </div>
                      </div>
                    </td>
                    <td className="p-6">
                      <span
                      className={`inline-block px-2 py-1 rounded text-xs font-medium border ${CATEGORY_COLORS[product.category]}`}>

                        {CATEGORY_LABELS[product.category]}
                      </span>
                    </td>
                    <td className="p-6">
                      <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${product.isActive ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-gray-500/10 text-gray-400 border-gray-500/20'}`}>

                        <span
                        className={`w-1.5 h-1.5 rounded-full ${product.isActive ? 'bg-emerald-400' : 'bg-gray-400'}`} />

                        {product.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="p-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <span className="text-white font-medium">
                          {product.clicks}
                        </span>
                        <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <div
                          className="h-full bg-amber-500 rounded-full"
                          style={{
                            width: `${Math.min(product.clicks / 500 * 100, 100)}%`
                          }} />

                        </div>
                      </div>
                    </td>
                    <td className="p-6 text-right">
                      <span className="text-white font-medium">
                        ${(product.clicks * 0.05).toFixed(2)}
                      </span>
                    </td>
                    <td className="p-6 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                        onClick={() => toggleProductActive(product.id)}
                        className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                        title={product.isActive ? 'Deactivate' : 'Activate'}>

                          {product.isActive ?
                        <EyeOff size={18} /> :

                        <Eye size={18} />
                        }
                        </button>
                        <button
                        className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-amber-400 transition-colors"
                        title="Edit">

                          <Edit2 size={18} />
                        </button>
                        <button
                        onClick={() => removeProduct(product.id)}
                        className="p-2 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-colors"
                        title="Delete">

                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>);

}