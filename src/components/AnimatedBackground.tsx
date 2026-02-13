import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
export function AnimatedBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!containerRef.current) return;
    const orbs = containerRef.current.querySelectorAll('.orb');
    orbs.forEach((orb) => {
      gsap.set(orb, {
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        scale: 0.8 + Math.random() * 0.4
      });
    });
    orbs.forEach((orb, i) => {
      gsap.to(orb, {
        x: `random(0, ${window.innerWidth})`,
        y: `random(0, ${window.innerHeight})`,
        duration: 25 + Math.random() * 15,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        delay: i * 3
      });
      gsap.to(orb, {
        scale: 'random(0.9, 1.1)',
        duration: 8 + Math.random() * 4,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true
      });
    });
    return () => {
      gsap.killTweensOf(orbs);
    };
  }, []);
  return (
    <div
      ref={containerRef}
      className="fixed inset-0 overflow-hidden pointer-events-none z-0"
      style={{
        backgroundColor: 'var(--color-bg)'
      }}>

      <div className="orb absolute w-[600px] h-[600px] rounded-full bg-blue-200/20 blur-[100px]" />
      <div className="orb absolute w-[500px] h-[500px] rounded-full bg-violet-200/20 blur-[120px]" />
      <div className="orb absolute w-[400px] h-[400px] rounded-full bg-emerald-200/15 blur-[80px]" />
      <div className="orb absolute w-[550px] h-[550px] rounded-full bg-rose-200/15 blur-[100px]" />
      <div className="orb absolute w-[450px] h-[450px] rounded-full bg-amber-100/30 blur-[90px]" />
    </div>);

}