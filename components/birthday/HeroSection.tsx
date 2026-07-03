'use client';

import { useRef, useEffect } from 'react';

/**
 * HeroSection ΓÇö Cinematic floral hero with title and glass CTA button
 */

// SVG Floral Corner Component
function FloralCorner() {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Rose */}
      <circle cx="20" cy="20" r="12" fill="currentColor" opacity="0.3" />
      <circle cx="20" cy="20" r="8" fill="currentColor" opacity="0.5" />
      <circle cx="20" cy="20" r="4" fill="currentColor" opacity="0.7" />
      {/* Petals */}
      <ellipse cx="10" cy="14" rx="6" ry="4" fill="currentColor" opacity="0.25" transform="rotate(-30 10 14)" />
      <ellipse cx="28" cy="12" rx="6" ry="4" fill="currentColor" opacity="0.25" transform="rotate(20 28 12)" />
      <ellipse cx="14" cy="28" rx="5" ry="3.5" fill="currentColor" opacity="0.2" transform="rotate(-50 14 28)" />
      {/* Vine */}
      <path d="M30 20 Q50 10 70 25 Q85 35 90 55" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.2" />
      <path d="M20 30 Q15 50 25 70 Q30 80 45 90" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.2" />
      {/* Small leaves */}
      <ellipse cx="55" cy="18" rx="5" ry="2.5" fill="currentColor" opacity="0.15" transform="rotate(30 55 18)" />
      <ellipse cx="75" cy="30" rx="4" ry="2" fill="currentColor" opacity="0.12" transform="rotate(45 75 30)" />
      <ellipse cx="22" cy="55" rx="4" ry="2" fill="currentColor" opacity="0.12" transform="rotate(-20 22 55)" />
      {/* Tiny buds */}
      <circle cx="65" cy="22" r="2" fill="currentColor" opacity="0.2" />
      <circle cx="30" cy="65" r="2" fill="currentColor" opacity="0.15" />
    </svg>
  );
}

// Rose SVG for decorative elements
function RoseIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C12 2 8 6 8 10C8 12.21 9.79 14 12 14C14.21 14 16 12.21 16 10C16 6 12 2 12 2Z" fill="currentColor" opacity="0.6" />
      <path d="M12 14C12 14 9 16 9 18.5C9 20.43 10.57 22 12.5 22C14.43 22 16 20.43 16 18.5C16 16 12 14 12 14Z" fill="currentColor" opacity="0.4" />
      <path d="M7 8C7 8 4 9 3 12C2.5 13.5 3.5 15 5 15C6 15 7.5 13 7 8Z" fill="currentColor" opacity="0.3" />
      <path d="M17 8C17 8 20 9 21 12C21.5 13.5 20.5 15 19 15C18 15 16.5 13 17 8Z" fill="currentColor" opacity="0.3" />
    </svg>
  );
}

interface HeroSectionProps {
  onOpenHeart: () => void;
}

export default function HeroSection({ onOpenHeart }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Staggered entrance animation using CSS animations
    const elements = titleRef.current?.querySelectorAll('.hero-animate');
    if (!elements) return;

    elements.forEach((el, i) => {
      const htmlEl = el as HTMLElement;
      htmlEl.style.opacity = '0';
      htmlEl.style.transform = 'translateY(30px)';
      htmlEl.style.transition = `opacity 1s cubic-bezier(0.25, 0.1, 0.25, 1) ${0.3 + i * 0.2}s, transform 1s cubic-bezier(0.25, 0.1, 0.25, 1) ${0.3 + i * 0.2}s`;

      requestAnimationFrame(() => {
        htmlEl.style.opacity = '1';
        htmlEl.style.transform = 'translateY(0)';
      });
    });
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // Ripple effect
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.left = `${e.clientX - rect.left}px`;
    ripple.style.top = `${e.clientY - rect.top}px`;
    ripple.style.width = ripple.style.height = '20px';
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 800);

    onOpenHeart();
  };

  return (
    <section ref={heroRef} className="hero-section" id="hero" aria-label="Birthday hero">
      <div ref={titleRef}>
        {/* Floral Frame */}
        <div className="hero-floral-frame hero-animate">
          <div className="corner corner-tl"><FloralCorner /></div>
          <div className="corner corner-tr"><FloralCorner /></div>
          <div className="corner corner-bl"><FloralCorner /></div>
          <div className="corner corner-br"><FloralCorner /></div>

          {/* Central decorative rose */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
            <RoseIcon className="" />
          </div>

          <h1 className="hero-title hero-animate">
            <span>Happy Birthday,</span>
            <span style={{ color: 'var(--dusty-rose)' }}>My Dearest Sister</span>
          </h1>
        </div>

        <p className="hero-subtitle hero-animate">Simran</p>

        <p className="hero-date hero-animate">July 4th, 2001</p>

        <div className="hero-age hero-animate">
          <span className="sparkle" />
          <span className="sparkle" />
          <span className="sparkle" />
          Turning 25 Γ£¿
        </div>

        {/* Floral divider */}
        <div className="floral-divider hero-animate" style={{ marginBottom: '40px' }}>
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C12 2 8 6 8 10C8 12.21 9.79 14 12 14C14.21 14 16 12.21 16 10C16 6 12 2 12 2Z" />
          </svg>
        </div>

        {/* Glass CTA Button */}
        <div className="hero-animate" style={{ display: 'flex', justifyContent: 'center' }}>
          <button
            className="glass-button"
            onClick={handleClick}
            aria-label="Open My Heart ΓÇö scroll to birthday content"
            id="open-heart-btn"
          >
            <span>Open My Heart</span>
          </button>
        </div>
      </div>
    </section>
  );
}