import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { BoxIcon } from 'lucide-react';
interface StatsCardProps {
  label: string;
  value: string | number;
  icon: BoxIcon;
  trend?: string;
  isCurrency?: boolean;
  delay?: number;
}
export function StatsCard({
  label,
  value,
  icon: Icon,
  trend,
  isCurrency,
  delay = 0
}: StatsCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const valueRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    // Entrance animation
    gsap.fromTo(
      cardRef.current,
      {
        opacity: 0,
        y: 20
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        delay: delay * 0.1,
        ease: 'power2.out'
      }
    );
    // Counter animation for numbers
    if (typeof value === 'number') {
      const obj = {
        val: 0
      };
      gsap.to(obj, {
        val: value,
        duration: 1.5,
        ease: 'power2.out',
        delay: delay * 0.1 + 0.2,
        onUpdate: () => {
          if (valueRef.current) {
            valueRef.current.textContent = isCurrency ?
            `$${obj.val.toFixed(2)}` :
            Math.round(obj.val).toString();
          }
        }
      });
    }
  }, [value, delay, isCurrency]);
  return (
    <div
      ref={cardRef}
      className="glass-panel p-6 rounded-2xl relative overflow-hidden group hover:border-amber-500/30 transition-colors duration-300">

      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <Icon size={64} />
      </div>

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500">
            <Icon size={20} />
          </div>
          <span className="text-gray-400 text-sm font-medium uppercase tracking-wider">
            {label}
          </span>
        </div>

        <div className="flex items-baseline gap-2">
          <span
            ref={valueRef}
            className="text-3xl font-bold text-white font-playfair">

            {typeof value === 'string' ? value : 0}
          </span>
          {trend &&
          <span className="text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full border border-emerald-400/20">
              {trend}
            </span>
          }
        </div>
      </div>
    </div>);

}