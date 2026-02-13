import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { useLinktreeStore } from '../hooks/useLinktreeStore';
import { CategorySection } from '../components/CategorySection';
import { AnimatedBackground } from '../components/AnimatedBackground';
import { ThemePicker } from '../components/ThemePicker';
import { Category } from '../types';
import {
  ChevronRight,
  Loader2,
  ShoppingCart,
  Menu,
  X,
  Sparkles,
  MousePointer,
  Layers,
  FolderOpen } from
'lucide-react';
const CATEGORIES: {
  id: Category | 'all';
  label: string;
  emoji: string;
  color: string;
  hoverBg: string;
}[] = [
{
  id: 'all',
  label: 'All',
  emoji: '✨',
  color: 'bg-gray-900',
  hoverBg: 'hover:bg-gray-100'
},
{
  id: 'hosting',
  label: 'Hosting',
  emoji: '🌐',
  color: 'bg-blue-500',
  hoverBg: 'hover:bg-blue-50'
},
{
  id: 'jobs',
  label: 'Jobs',
  emoji: '💼',
  color: 'bg-emerald-500',
  hoverBg: 'hover:bg-emerald-50'
},
{
  id: 'courses',
  label: 'Courses',
  emoji: '📚',
  color: 'bg-violet-500',
  hoverBg: 'hover:bg-violet-50'
},
{
  id: 'remote-tools',
  label: 'Tools',
  emoji: '🛠',
  color: 'bg-amber-500',
  hoverBg: 'hover:bg-amber-50'
},
{
  id: 'side-gigs',
  label: 'Gigs',
  emoji: '💡',
  color: 'bg-rose-500',
  hoverBg: 'hover:bg-rose-50'
}];

export function LinkTreePage() {
  const { products, recordClick, isLoading, getStats } = useLinktreeStore();
  const [activeTab, setActiveTab] = useState<Category | 'all'>('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const activeProducts = products.filter((p) => p.isActive);
  const stats = getStats();
  const contentRef = useRef<HTMLDivElement>(null);
  const getProductsByCategory = (category: Category) => {
    return activeProducts.filter((p) => p.category === category);
  };
  const handleTabClick = (category: Category | 'all') => {
    setActiveTab(category);
    setMobileMenuOpen(false);
    if (contentRef.current) {
      contentRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };
  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(
      '.fc-header',
      {
        opacity: 0,
        y: -30
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power3.out'
      }
    ).
    fromTo(
      '.fc-hero',
      {
        opacity: 0,
        y: 30
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power3.out'
      },
      '-=0.4'
    ).
    fromTo(
      '.fc-stat',
      {
        opacity: 0,
        scale: 0.9
      },
      {
        opacity: 1,
        scale: 1,
        duration: 0.4,
        stagger: 0.1,
        ease: 'back.out(1.5)'
      },
      '-=0.3'
    );
  }, []);
  return (
    <div className="min-h-screen w-full relative transition-colors duration-500">
      <AnimatedBackground />

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* ─── HEADER ─── */}
        <header
          className="fc-header sticky top-0 z-50 w-full backdrop-blur-2xl border-b border-black/[0.04]"
          style={{
            backgroundColor:
            'color-mix(in srgb, var(--color-bg) 85%, transparent)'
          }}>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            {/* Logo */}
            <button
              className="flex items-center gap-2.5 group"
              onClick={() => handleTabClick('all')}>

              <div className="bg-gradient-to-br from-blue-600 to-violet-600 text-white p-2 rounded-xl shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-shadow">
                <ShoppingCart size={20} strokeWidth={2.5} />
              </div>
              <span className="text-xl font-bold tracking-tight text-[var(--color-text)] hidden sm:block">
                FriendlyCart
              </span>
            </button>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1 bg-black/[0.03] rounded-full px-1.5 py-1">
              {CATEGORIES.map((cat) =>
              <button
                key={cat.id}
                onClick={() => handleTabClick(cat.id)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-1.5 ${activeTab === cat.id ? `${cat.color} text-white shadow-sm` : `text-[var(--color-text)]/60 ${cat.hoverBg}`}`}>

                  <span className="text-sm">{cat.emoji}</span>
                  {cat.label}
                </button>
              )}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              <ThemePicker />
              <button
                className="md:hidden p-2 rounded-xl text-[var(--color-text)] hover:bg-black/5 transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>

                {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>

          {/* Mobile Dropdown Menu */}
          {mobileMenuOpen &&
          <div
            className="md:hidden border-t border-black/[0.04] shadow-xl"
            style={{
              backgroundColor: 'var(--color-bg)'
            }}>

              <div className="px-4 py-4 grid grid-cols-2 gap-2">
                {CATEGORIES.map((cat) =>
              <button
                key={cat.id}
                onClick={() => handleTabClick(cat.id)}
                className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${activeTab === cat.id ? `${cat.color} text-white shadow-md` : 'bg-black/[0.03] text-[var(--color-text)]/70'}`}>

                    <span className="text-lg">{cat.emoji}</span>
                    {cat.label}
                  </button>
              )}
              </div>
            </div>
          }
        </header>

        {/* ─── MAIN ─── */}
        <main className="flex-1">
          {/* Hero (Desktop) */}
          <div className="fc-hero hidden md:block py-16 lg:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-4xl lg:text-5xl font-extrabold mb-5 text-[var(--color-text)] tracking-tight leading-tight">
                Discover the best tools for
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-violet-600 to-rose-500">
                  modern creators
                </span>
              </h2>
              <p className="text-lg text-[var(--color-text)]/50 max-w-xl mx-auto mb-10 leading-relaxed">
                Hand-picked resources to build, grow, and monetize your digital
                presence.
              </p>

              {/* Stats */}
              <div className="flex items-center justify-center gap-6 flex-wrap">
                <div className="fc-stat flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/60 backdrop-blur-sm border border-white/30 shadow-sm">
                  <MousePointer size={16} className="text-blue-500" />
                  <span className="text-sm font-bold text-[var(--color-text)]">
                    {stats.totalClicks.toLocaleString()}
                  </span>
                  <span className="text-sm text-[var(--color-text)]/40">
                    clicks
                  </span>
                </div>
                <div className="fc-stat flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/60 backdrop-blur-sm border border-white/30 shadow-sm">
                  <Layers size={16} className="text-violet-500" />
                  <span className="text-sm font-bold text-[var(--color-text)]">
                    {stats.totalLinks}
                  </span>
                  <span className="text-sm text-[var(--color-text)]/40">
                    curated tools
                  </span>
                </div>
                <div className="fc-stat flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/60 backdrop-blur-sm border border-white/30 shadow-sm">
                  <FolderOpen size={16} className="text-emerald-500" />
                  <span className="text-sm font-bold text-[var(--color-text)]">
                    5
                  </span>
                  <span className="text-sm text-[var(--color-text)]/40">
                    categories
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Hero (compact) */}
          <div className="md:hidden px-5 pt-6 pb-4">
            <h2 className="text-xl font-bold text-[var(--color-text)] mb-1">
              <Sparkles size={18} className="inline text-amber-500 mr-1" />
              Discover tools
            </h2>
            <p className="text-sm text-[var(--color-text)]/50">
              Curated picks for creators
            </p>
          </div>

          {/* Content */}
          <div
            ref={contentRef}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-8">

            {isLoading ?
            <div className="flex flex-col items-center justify-center py-32 opacity-50">
                <Loader2
                size={36}
                className="animate-spin mb-3 text-blue-500" />

                <p className="text-base font-medium text-[var(--color-text)]">
                  Loading directory...
                </p>
              </div> :

            <div className="min-h-[50vh]">
                {activeTab === 'all' ?
              CATEGORIES.filter((c) => c.id !== 'all').map((cat) =>
              <CategorySection
                key={cat.id}
                category={cat.id as Category}
                title={cat.label}
                emoji={cat.emoji}
                products={getProductsByCategory(cat.id as Category)}
                onLinkClick={recordClick}
                isActive={true} />

              ) :

              <CategorySection
                category={activeTab as Category}
                title={
                CATEGORIES.find((c) => c.id === activeTab)?.label || ''
                }
                emoji={
                CATEGORIES.find((c) => c.id === activeTab)?.emoji || ''
                }
                products={getProductsByCategory(activeTab as Category)}
                onLinkClick={recordClick}
                isActive={true} />

              }
              </div>
            }
          </div>

          {/* Footer */}
          <footer className="border-t border-black/[0.04] mt-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-2 opacity-40">
                  <div className="bg-gray-200 p-1.5 rounded-lg">
                    <ShoppingCart size={14} className="text-gray-500" />
                  </div>
                  <span className="font-semibold text-sm text-[var(--color-text)]">
                    FriendlyCart
                  </span>
                </div>
                <p className="text-xs text-[var(--color-text)]/30">
                  © {new Date().getFullYear()} FriendlyCart. Curated with care.
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-1 text-sm font-medium text-blue-500 hover:text-blue-600 transition-colors">

                  Submit a tool <ChevronRight size={14} />
                </a>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </div>);

}