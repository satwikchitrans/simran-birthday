'use client';

import { useRef, useEffect } from 'react';

/**
 * ReasonsTimeline ΓÇö Elegant vertical timeline with blooming rose nodes
 * Each reason fades in on scroll with staggered animations.
 */

// Rose node SVG
function RoseNode() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="5" fill="currentColor" opacity="0.5" />
      <circle cx="12" cy="12" r="3" fill="currentColor" opacity="0.7" />
      <ellipse cx="8" cy="10" rx="3" ry="2" fill="currentColor" opacity="0.3" transform="rotate(-20 8 10)" />
      <ellipse cx="16" cy="10" rx="3" ry="2" fill="currentColor" opacity="0.3" transform="rotate(20 16 10)" />
      <ellipse cx="10" cy="15" rx="3" ry="2" fill="currentColor" opacity="0.25" transform="rotate(-40 10 15)" />
      <ellipse cx="14" cy="15" rx="3" ry="2" fill="currentColor" opacity="0.25" transform="rotate(40 14 15)" />
    </svg>
  );
}

interface Reason {
  title: string;
  description: string;
}

const REASONS: Reason[] = [
  {
    title: 'Your Kindness',
    description: 'The way you care for everyone around you, always putting others first with such genuine warmth.',
  },
  {
    title: 'Your Radiant Smile',
    description: 'A single smile from you can make the whole world feel brighter and more beautiful.',
  },
  {
    title: 'Your Inner Strength',
    description: 'You face every challenge with such quiet courage and determination. You are far stronger than you know.',
  },
  {
    title: 'Your Boundless Courage',
    description: 'The fearless way you chase your dreams and stand up for what you believe in inspires everyone around you.',
  },
  {
    title: 'Your Beautiful Laughter',
    description: 'That laugh is pure magic ΓÇö it fills every room with joy and turns ordinary moments into extraordinary ones.',
  },
  {
    title: 'Your Endless Love',
    description: 'The love you give so freely and unconditionally is the most beautiful gift anyone could ever receive.',
  },
  {
    title: 'Your Dreams',
    description: 'Your ambitions and dreams inspire all of us. The world is yours to conquer, and you will.',
  },
];

export default function ReasonsTimeline() {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = timelineRef.current?.querySelectorAll('.timeline-item');
    if (!items) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.style.opacity = '1';
            el.style.transform = 'translateX(0)';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -30px 0px' }
    );

    items.forEach((item, i) => {
      const el = item as HTMLElement;
      el.style.opacity = '0';
      el.style.transform = 'translateX(-20px)';
      el.style.transition = `opacity 0.8s cubic-bezier(0.25, 0.1, 0.25, 1) ${i * 0.1}s, transform 0.8s cubic-bezier(0.25, 0.1, 0.25, 1) ${i * 0.1}s`;
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="birthday-section" id="reasons" aria-label="Reasons you are amazing">
      <h2 className="section-heading">Why You&apos;re Amazing</h2>
      <div className="floral-divider">
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
          <path d="M12 2C12 2 8 6 8 10C8 12.21 9.79 14 12 14C14.21 14 16 12.21 16 10C16 6 12 2 12 2Z" />
        </svg>
      </div>
      <p className="section-subtitle">Seven reasons why you light up our world</p>

      <div className="timeline" ref={timelineRef}>
        {REASONS.map((reason, i) => (
          <div key={i} className="timeline-item">
            <div className="timeline-node">
              <RoseNode />
            </div>
            <h3 className="timeline-title">{reason.title}</h3>
            <p className="timeline-desc">{reason.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}