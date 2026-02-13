import React, { useRef } from 'react';
import { ChevronRight, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { Product, Category } from '../types';
interface LinkCardProps {
  product: Product;
  onLinkClick: (id: string) => void;
  index: number;
}
const CATEGORY_COLORS: Record<Category, string> = {
  hosting: 'bg-blue-500',
  jobs: 'bg-emerald-500',
  courses: 'bg-violet-500',
  'remote-tools': 'bg-amber-500',
  'side-gigs': 'bg-rose-500'
};
const CATEGORY_TEXT: Record<Category, string> = {
  hosting: 'text-blue-600',
  jobs: 'text-emerald-600',
  courses: 'text-violet-600',
  'remote-tools': 'text-amber-600',
  'side-gigs': 'text-rose-600'
};
const CATEGORY_BG: Record<Category, string> = {
  hosting: 'bg-blue-50',
  jobs: 'bg-emerald-50',
  courses: 'bg-violet-50',
  'remote-tools': 'bg-amber-50',
  'side-gigs': 'bg-rose-50'
};
const CATEGORY_HOVER_SHADOW: Record<Category, string> = {
  hosting: '0 12px 28px -8px rgba(59, 130, 246, 0.25)',
  jobs: '0 12px 28px -8px rgba(16, 185, 129, 0.25)',
  courses: '0 12px 28px -8px rgba(139, 92, 246, 0.25)',
  'remote-tools': '0 12px 28px -8px rgba(245, 158, 11, 0.25)',
  'side-gigs': '0 12px 28px -8px rgba(244, 63, 94, 0.25)'
};
export function LinkCard({ product, onLinkClick, index }: LinkCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const accentColor = CATEGORY_COLORS[product.category] || 'bg-gray-500';
  const textColor = CATEGORY_TEXT[product.category] || 'text-gray-600';
  const bgColor = CATEGORY_BG[product.category] || 'bg-gray-50';
  const hoverShadow =
  CATEGORY_HOVER_SHADOW[product.category] ||
  '0 12px 28px -8px rgba(0,0,0,0.15)';
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    gsap.to(cardRef.current, {
      scale: 0.97,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      onComplete: () => {
        onLinkClick(product.id);
        window.open(product.url, '_blank');
      }
    });
  };
  const handleMouseEnter = () => {
    gsap.to(cardRef.current, {
      y: -6,
      boxShadow: hoverShadow,
      duration: 0.35,
      ease: 'power2.out'
    });
  };
  const handleMouseLeave = () => {
    gsap.to(cardRef.current, {
      y: 0,
      boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.03)',
      duration: 0.35,
      ease: 'power2.out'
    });
  };
  return (
    <div
      ref={cardRef}
      className="link-card w-full bg-white rounded-2xl cursor-pointer relative overflow-hidden border border-gray-100/80 transition-colors"
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        opacity: 0,
        transform: 'translateY(20px)',
        boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.03)'
      }}>

      {/* Desktop: Vertical Card Layout */}
      <div className="hidden md:block">
        {/* Image */}
        <div className="relative h-36 w-full overflow-hidden">
          <div
            className={`absolute top-0 left-0 right-0 h-1 ${accentColor} z-10`} />

          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />

          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
          {product.price > 0 &&
          <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-bold text-gray-800 shadow-sm">
              ${product.price}/mo
            </div>
          }
          {product.price === 0 &&
          <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-emerald-500/90 backdrop-blur-sm text-xs font-bold text-white shadow-sm">
              Free
            </div>
          }
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="text-base font-bold text-gray-900 mb-1 leading-tight">
            {product.title}
          </h3>
          <p
            className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2"
            style={{
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}>

            {product.description}
          </p>
          <div className="flex items-center justify-between">
            <span
              className={`text-xs font-semibold ${textColor} ${bgColor} px-2.5 py-1 rounded-full`}>

              {product.category.replace('-', ' ')}
            </span>
            <span
              className={`flex items-center gap-1 text-sm font-semibold ${textColor} transition-colors`}>

              Explore <ArrowUpRight size={14} />
            </span>
          </div>
        </div>
      </div>

      {/* Mobile: Compact Horizontal Layout */}
      <div className="md:hidden p-3 relative">
        <div
          className={`absolute left-0 top-0 bottom-0 w-1.5 ${accentColor} rounded-l-2xl`} />


        <div className="flex items-center gap-3 pl-3">
          <div
            className={`flex-shrink-0 w-12 h-12 rounded-xl overflow-hidden ${bgColor} p-0.5`}>

            <img
              src={product.imageUrl}
              alt={product.title}
              className="w-full h-full object-cover rounded-lg" />

          </div>

          <div className="flex-grow min-w-0 py-0.5">
            <h3 className="text-[15px] font-semibold text-gray-900 leading-tight mb-0.5">
              {product.title}
            </h3>
            <p className="text-[12px] text-gray-500 truncate leading-snug">
              {product.description}
            </p>
          </div>

          <div className="flex-shrink-0 text-gray-300">
            <ChevronRight size={18} strokeWidth={2.5} />
          </div>
        </div>
      </div>
    </div>);

}