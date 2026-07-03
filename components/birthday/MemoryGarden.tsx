'use client';

import { useState, useRef, useEffect } from 'react';

/**
 * MemoryGarden ΓÇö Grid of blooming flowers that expand into glass cards
 * Each flower represents a cherished memory with Simran.
 */

// Flower SVGs
function RoseFlower({ color = 'var(--blush-pink)' }: { color?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="24" cy="16" rx="6" ry="10" fill={color} opacity="0.7" />
      <ellipse cx="16" cy="22" rx="6" ry="10" fill={color} opacity="0.55" transform="rotate(-60 16 22)" />
      <ellipse cx="32" cy="22" rx="6" ry="10" fill={color} opacity="0.55" transform="rotate(60 32 22)" />
      <ellipse cx="18" cy="32" rx="6" ry="10" fill={color} opacity="0.4" transform="rotate(-120 18 32)" />
      <ellipse cx="30" cy="32" rx="6" ry="10" fill={color} opacity="0.4" transform="rotate(120 30 32)" />
      <circle cx="24" cy="24" r="5" fill="var(--champagne-gold)" opacity="0.6" />
      {/* Stem */}
      <line x1="24" y1="34" x2="24" y2="46" stroke="var(--sage-green)" strokeWidth="1.5" opacity="0.5" />
      <ellipse cx="20" cy="40" rx="4" ry="2" fill="var(--sage-green)" opacity="0.3" transform="rotate(-30 20 40)" />
    </svg>
  );
}

function TulipFlower({ color = 'var(--tulip-peach)' }: { color?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 8 C20 8 16 14 16 22 C16 26 20 28 24 28 C28 28 32 26 32 22 C32 14 28 8 24 8Z" fill={color} opacity="0.6" />
      <path d="M20 10 C16 12 14 18 15 24 C15 26 18 27 20 26 C22 25 20 18 20 10Z" fill={color} opacity="0.4" />
      <path d="M28 10 C32 12 34 18 33 24 C33 26 30 27 28 26 C26 25 28 18 28 10Z" fill={color} opacity="0.4" />
      {/* Stem */}
      <line x1="24" y1="28" x2="24" y2="46" stroke="var(--sage-green)" strokeWidth="1.5" opacity="0.5" />
      <ellipse cx="28" cy="36" rx="4" ry="2" fill="var(--sage-green)" opacity="0.3" transform="rotate(20 28 36)" />
    </svg>
  );
}

interface Memory {
  id: number;
  title: string;
  description: string;
  flower: 'rose' | 'tulip';
  color: string;
}

const MEMORIES: Memory[] = [
  {
    id: 1,
    title: 'Midnight Talks',
    description: 'Those endless late-night conversations where we shared dreams, fears, and everything in between. Those moments are pure gold.',
    flower: 'rose',
    color: 'var(--blush-pink)',
  },
  {
    id: 2,
    title: 'Family Weddings',
    description: 'Dancing together at family celebrations, your energy lighting up the whole venue. Nobody dances with more joy than you.',
    flower: 'tulip',
    color: 'var(--tulip-peach)',
  },
  {
    id: 3,
    title: 'Your Laughter',
    description: 'That infectious laugh that can turn any bad day into a beautiful one. It\'s honestly the best sound in the world.',
    flower: 'rose',
    color: 'var(--dusty-rose)',
  },
  {
    id: 4,
    title: 'Festival Days',
    description: 'Celebrating Diwali, Holi, and every festival together ΓÇö the decorations, the food, the joy. Every festival is special because you\'re there.',
    flower: 'tulip',
    color: 'var(--champagne-gold)',
  },
  {
    id: 5,
    title: 'Your Style',
    description: 'The way you carry yourself with such grace and elegance. Every outfit, every look ΓÇö absolutely stunning, always.',
    flower: 'rose',
    color: 'var(--blush-pink)',
  },
  {
    id: 6,
    title: 'Shared Secrets',
    description: 'All those secrets we\'ve kept safe for each other. Having a sister who understands without words is the greatest blessing.',
    flower: 'tulip',
    color: 'var(--sage-green)',
  },
];

export default function MemoryGarden() {
  const [activeMemory, setActiveMemory] = useState<Memory | null>(null);
  const gardenRef = useRef<HTMLDivElement>(null);

  // Scroll-triggered entrance animation
  useEffect(() => {
    const flowers = gardenRef.current?.querySelectorAll('.memory-flower');
    if (!flowers) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.style.opacity = '1';
            el.style.transform = 'scale(1)';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    flowers.forEach((flower, i) => {
      const el = flower as HTMLElement;
      el.style.opacity = '0';
      el.style.transform = 'scale(0.7)';
      el.style.transition = `opacity 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) ${i * 0.1}s, transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) ${i * 0.1}s`;
      observer.observe(flower);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="birthday-section" id="memories" aria-label="Memory garden">
      <h2 className="section-heading">Memory Garden</h2>
      <div className="floral-divider">
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
          <path d="M12 2C12 2 8 6 8 10C8 12.21 9.79 14 12 14C14.21 14 16 12.21 16 10C16 6 12 2 12 2Z" />
        </svg>
      </div>
      <p className="section-subtitle">Tap a flower to bloom a memory</p>

      <div className="memory-garden" ref={gardenRef}>
        {MEMORIES.map((memory) => (
          <button
            key={memory.id}
            className="memory-flower"
            onClick={() => setActiveMemory(memory)}
            aria-label={`Open memory: ${memory.title}`}
          >
            {memory.flower === 'rose' ? (
              <RoseFlower color={memory.color} />
            ) : (
              <TulipFlower color={memory.color} />
            )}
            <span className="memory-label">{memory.title}</span>
          </button>
        ))}
      </div>

      {/* Memory Modal */}
      {activeMemory && (
        <div
          className="memory-modal-overlay"
          onClick={() => setActiveMemory(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Memory: ${activeMemory.title}`}
          style={{
            animation: 'fadeIn 0.4s ease-out',
          }}
        >
          <div
            className="memory-modal-card"
            onClick={(e) => e.stopPropagation()}
            style={{
              animation: 'scaleIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'center' }}>
              {activeMemory.flower === 'rose' ? (
                <RoseFlower color={activeMemory.color} />
              ) : (
                <TulipFlower color={activeMemory.color} />
              )}
            </div>
            <h3>{activeMemory.title}</h3>
            <p>{activeMemory.description}</p>
            <button
              onClick={() => setActiveMemory(null)}
              style={{
                marginTop: '24px',
                padding: '10px 28px',
                background: 'none',
                border: '1px solid var(--champagne-gold-light)',
                borderRadius: '100px',
                color: 'var(--champagne-gold-dark)',
                fontFamily: 'var(--font-cormorant)',
                fontSize: '15px',
                letterSpacing: '0.08em',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
              aria-label="Close memory"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.85); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </section>
  );
}