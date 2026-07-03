'use client';

import { useRef, useEffect } from 'react';

/**
 * FloatingWishes ΓÇö Handwritten-style wish cards pinned with gold pins
 * Cards sway gently with CSS animation for an organic feel.
 */

// Small flower accent SVG
function SmallFlower() {
  return (
    <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="10" cy="6" rx="3" ry="5" fill="currentColor" opacity="0.4" />
      <ellipse cx="6" cy="10" rx="3" ry="5" fill="currentColor" opacity="0.3" transform="rotate(-72 6 10)" />
      <ellipse cx="8" cy="15" rx="3" ry="5" fill="currentColor" opacity="0.25" transform="rotate(-144 8 15)" />
      <ellipse cx="14" cy="15" rx="3" ry="5" fill="currentColor" opacity="0.25" transform="rotate(144 14 15)" />
      <ellipse cx="14" cy="10" rx="3" ry="5" fill="currentColor" opacity="0.3" transform="rotate(72 14 10)" />
      <circle cx="10" cy="10" r="2.5" fill="var(--champagne-gold)" opacity="0.5" />
    </svg>
  );
}

const WISHES = [
  "May your heart always overflow with joy and your days be filled with laughter.",
  "May every sunrise bring you peace and every sunset paint your sky with beautiful colors.",
  "May your dreams take flight and carry you to the most extraordinary places.",
  "May love surround you in every step, and may you always know how cherished you are.",
  "May this new year of your life be your most magical chapter yet.",
  "May happiness find you in the smallest moments and the grandest adventures alike.",
];

export default function FloatingWishes() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = containerRef.current?.querySelectorAll('.wish-card');
    if (!cards) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.style.opacity = '1';
            el.style.transform = 'translateY(0) rotate(0deg)';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    cards.forEach((card, i) => {
      const el = card as HTMLElement;
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px) rotate(-2deg)';
      el.style.transition = `opacity 0.8s cubic-bezier(0.25, 0.1, 0.25, 1) ${i * 0.12}s, transform 0.8s cubic-bezier(0.25, 0.1, 0.25, 1) ${i * 0.12}s`;
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="birthday-section" id="wishes" aria-label="Birthday wishes">
      <h2 className="section-heading">Wishes for You</h2>
      <div className="floral-divider">
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
          <path d="M12 2C12 2 8 6 8 10C8 12.21 9.79 14 12 14C14.21 14 16 12.21 16 10C16 6 12 2 12 2Z" />
        </svg>
      </div>
      <p className="section-subtitle">Words carried by the wind, meant just for you</p>

      <div className="wishes-container" ref={containerRef}>
        {WISHES.map((wish, i) => (
          <div key={i} className="wish-card" role="article">
            <div className="wish-pin" aria-hidden="true" />
            <p className="wish-text">&ldquo;{wish}&rdquo;</p>
            <div className="wish-flower" aria-hidden="true">
              <SmallFlower />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}