import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Product, Category } from '../types';
import { LinkCard } from './LinkCard';
interface CategorySectionProps {
  category: Category;
  title: string;
  emoji: string;
  products: Product[];
  onLinkClick: (id: string) => void;
  isActive: boolean;
}
const CATEGORY_ACCENT: Record<Category, string> = {
  hosting: 'border-blue-400/30',
  jobs: 'border-emerald-400/30',
  courses: 'border-violet-400/30',
  'remote-tools': 'border-amber-400/30',
  'side-gigs': 'border-rose-400/30'
};
export function CategorySection({
  category,
  title,
  emoji,
  products,
  onLinkClick,
  isActive
}: CategorySectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (isActive && containerRef.current) {
      const cards = containerRef.current.querySelectorAll('.link-card');
      gsap.fromTo(
        cards,
        {
          opacity: 0,
          y: 20
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'all'
        }
      );
    }
  }, [isActive, products]);
  if (products.length === 0) return null;
  const accent = CATEGORY_ACCENT[category] || 'border-gray-200';
  return (
    <div
      ref={containerRef}
      className="mb-12 scroll-mt-24"
      id={`section-${category}`}>

      <div className={`flex items-center gap-3 mb-6 pb-3 border-b ${accent}`}>
        <span className="text-2xl">{emoji}</span>
        <h2 className="text-lg font-bold tracking-wide text-[var(--color-text)] opacity-70 uppercase">
          {title}
        </h2>
        <span className="ml-auto text-xs font-medium text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">
          {products.length} {products.length === 1 ? 'tool' : 'tools'}
        </span>
      </div>

      {/* Desktop: Grid */}
      <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-5">
        {products.map((product, index) =>
        <LinkCard
          key={product.id}
          product={product}
          onLinkClick={onLinkClick}
          index={index} />

        )}
      </div>

      {/* Mobile: Stacked List */}
      <div className="md:hidden space-y-3">
        {products.map((product, index) =>
        <LinkCard
          key={product.id}
          product={product}
          onLinkClick={onLinkClick}
          index={index} />

        )}
      </div>
    </div>);

}