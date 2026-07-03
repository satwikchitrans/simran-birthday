'use client';

import { useRef, useEffect, useMemo } from 'react';

/**
 * GrandFinale ΓÇö Emotional closing section with floral bloom,
 * luxury quote, and sparkle particles.
 */

// Large decorative floral SVG
function FloralArrangement() {
  return (
    <svg
      viewBox="0 0 200 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: 'clamp(180px, 50vw, 280px)', height: 'auto', marginBottom: '40px' }}
      aria-hidden="true"
    >
      {/* Central rose */}
      <circle cx="100" cy="80" r="16" fill="var(--blush-pink)" opacity="0.5" />
      <circle cx="100" cy="80" r="10" fill="var(--blush-pink)" opacity="0.7" />
      <circle cx="100" cy="80" r="5" fill="var(--champagne-gold)" opacity="0.6" />

      {/* Rose petals */}
      <ellipse cx="88" cy="72" rx="10" ry="7" fill="var(--blush-pink)" opacity="0.35" transform="rotate(-30 88 72)" />
      <ellipse cx="112" cy="72" rx="10" ry="7" fill="var(--blush-pink)" opacity="0.35" transform="rotate(30 112 72)" />
      <ellipse cx="86" cy="88" rx="10" ry="7" fill="var(--blush-pink)" opacity="0.3" transform="rotate(-60 86 88)" />
      <ellipse cx="114" cy="88" rx="10" ry="7" fill="var(--blush-pink)" opacity="0.3" transform="rotate(60 114 88)" />
      <ellipse cx="100" cy="64" rx="8" ry="6" fill="var(--blush-pink)" opacity="0.4" />

      {/* Left tulip */}
      <path d="M55 90 C50 80 46 65 48 55 C50 45 55 50 58 58 C61 50 66 45 68 55 C70 65 66 80 61 90Z" fill="var(--tulip-peach)" opacity="0.5" />
      <line x1="58" y1="90" x2="58" y2="130" stroke="var(--sage-green)" strokeWidth="1.5" opacity="0.4" />
      <ellipse cx="50" cy="110" rx="8" ry="4" fill="var(--sage-green)" opacity="0.25" transform="rotate(-20 50 110)" />

      {/* Right tulip */}
      <path d="M139 90 C134 80 130 65 132 55 C134 45 139 50 142 58 C145 50 150 45 152 55 C154 65 150 80 145 90Z" fill="var(--tulip-peach)" opacity="0.5" />
      <line x1="142" y1="90" x2="142" y2="130" stroke="var(--sage-green)" strokeWidth="1.5" opacity="0.4" />
      <ellipse cx="150" cy="115" rx="8" ry="4" fill="var(--sage-green)" opacity="0.25" transform="rotate(20 150 115)" />

      {/* Small side roses */}
      <circle cx="70" cy="100" r="8" fill="var(--dusty-rose)" opacity="0.35" />
      <circle cx="70" cy="100" r="4" fill="var(--dusty-rose)" opacity="0.5" />
      <circle cx="130" cy="100" r="8" fill="var(--dusty-rose)" opacity="0.35" />
      <circle cx="130" cy="100" r="4" fill="var(--dusty-rose)" opacity="0.5" />

      {/* Leaves & vines */}
      <path d="M58 130 Q40 140 30 155" stroke="var(--sage-green)" strokeWidth="1" fill="none" opacity="0.3" />
      <path d="M142 130 Q160 140 170 155" stroke="var(--sage-green)" strokeWidth="1" fill="none" opacity="0.3" />
      <ellipse cx="36" cy="148" rx="8" ry="3.5" fill="var(--sage-green)" opacity="0.2" transform="rotate(-35 36 148)" />
      <ellipse cx="164" cy="148" rx="8" ry="3.5" fill="var(--sage-green)" opacity="0.2" transform="rotate(35 164 148)" />

      {/* Tiny buds */}
      <circle cx="42" cy="120" r="3" fill="var(--blush-pink-light)" opacity="0.3" />
      <circle cx="158" cy="120" r="3" fill="var(--blush-pink-light)" opacity="0.3" />
      <circle cx="80" cy="55" r="2.5" fill="var(--tulip-peach-light)" opacity="0.3" />
      <circle cx="120" cy="55" r="2.5" fill="var(--tulip-peach-light)" opacity="0.3" />
    </svg>
  );
}

export default function GrandFinale() {
  const sectionRef = useRef<HTMLElement>(null);

  // Generate sparkle positions
  const sparkles = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      left: `${10 + Math.random() * 80}%`,
      top: `${20 + Math.random() * 60}%`,
      delay: `${i * 0.4}s`,
      duration: `${2 + Math.random() * 2}s`,
      size: `${3 + Math.random() * 3}px`,
    }));
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const els = section.querySelectorAll('.finale-animate');
            els.forEach((el, i) => {
              const htmlEl = el as HTMLElement;
              htmlEl.style.transition = `opacity 1s cubic-bezier(0.25, 0.1, 0.25, 1) ${0.2 + i * 0.25}s, transform 1s cubic-bezier(0.25, 0.1, 0.25, 1) ${0.2 + i * 0.25}s`;
              htmlEl.style.opacity = '1';
              htmlEl.style.transform = 'translateY(0) scale(1)';
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(section);

    // Initialize hidden state
    const els = section.querySelectorAll('.finale-animate');
    els.forEach((el) => {
      const htmlEl = el as HTMLElement;
      htmlEl.style.opacity = '0';
      htmlEl.style.transform = 'translateY(30px) scale(0.95)';
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="finale-section birthday-section" id="finale" aria-label="Grand finale">
      {/* Sparkle particles */}
      {sparkles.map((s, i) => (
        <div
          key={i}
          className="sparkle-particle"
          aria-hidden="true"
          style={{
            left: s.left,
            top: s.top,
            animationDelay: s.delay,
            animationDuration: s.duration,
            width: s.size,
            height: s.size,
          }}
        />
      ))}

      <div className="finale-animate">
        <FloralArrangement />
      </div>

      <div className="finale-animate">
        <div className="floral-divider" style={{ marginBottom: '32px' }}>
          <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path d="M12 2C12 2 8 6 8 10C8 12.21 9.79 14 12 14C14.21 14 16 12.21 16 10C16 6 12 2 12 2Z" />
          </svg>
        </div>
      </div>

      <div className="finale-animate">
        <p className="finale-quote">
          May your life bloom with endless happiness, beautiful dreams, love, peace, laughter, and unforgettable moments.
        </p>
      </div>

      <div className="finale-animate" style={{ marginTop: '40px' }}>
        <p
          style={{
            fontFamily: 'var(--font-cormorant)',
            fontSize: 'clamp(16px, 3.5vw, 20px)',
            color: 'var(--dusty-rose)',
            fontStyle: 'italic',
            letterSpacing: '0.03em',
          }}
        >
          Happy 25th Birthday, Simran ≡ƒî╣
        </p>
      </div>
    </section>
  );
}