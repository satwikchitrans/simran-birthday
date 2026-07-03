'use client';

import { useRef, useEffect } from 'react';

/**
 * LetterSection ΓÇö Heartfelt birthday letter on luxury handmade paper
 * with wax seal, pressed flower decorations, and scroll-triggered paragraph reveals.
 */

// Wax seal heart icon
function WaxSealIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        fill="currentColor"
      />
    </svg>
  );
}

// Small pressed flower SVG
function PressedFlower({ style }: { style?: React.CSSProperties }) {
  return (
    <svg
      viewBox="0 0 40 40"
      width="40"
      height="40"
      fill="none"
      style={style}
      className="letter-flower"
      aria-hidden="true"
    >
      <ellipse cx="20" cy="12" rx="5" ry="8" fill="var(--blush-pink)" opacity="0.5" transform="rotate(0 20 12)" />
      <ellipse cx="12" cy="18" rx="5" ry="8" fill="var(--blush-pink)" opacity="0.4" transform="rotate(-72 12 18)" />
      <ellipse cx="15" cy="27" rx="5" ry="8" fill="var(--blush-pink)" opacity="0.35" transform="rotate(-144 15 27)" />
      <ellipse cx="25" cy="27" rx="5" ry="8" fill="var(--blush-pink)" opacity="0.35" transform="rotate(144 25 27)" />
      <ellipse cx="28" cy="18" rx="5" ry="8" fill="var(--blush-pink)" opacity="0.4" transform="rotate(72 28 18)" />
      <circle cx="20" cy="20" r="4" fill="var(--champagne-gold)" opacity="0.5" />
    </svg>
  );
}

const LETTER_PARAGRAPHS = [
  "My dearest Simran, on this beautiful day, I want you to know that you are the most precious gift our family has ever received.",
  "Twenty-five years ago, the world became a more beautiful place because you arrived. Your presence has been a blessing that words cannot fully capture.",
  "You have this rare, extraordinary ability to light up every room you walk into. Your smile is a remedy for the hardest days, and your laughter is the most beautiful melody.",
  "Through every challenge, you've shown a strength and grace that inspires everyone around you. You face life with courage, kindness, and an unwavering spirit that I deeply admire.",
  "I've watched you grow into the most incredible person ΓÇö compassionate, strong, brilliant, and endlessly loving. Every single day, you make the world around you better.",
  "On your 25th birthday, I wish you everything your beautiful heart desires ΓÇö boundless happiness, extraordinary adventures, love that takes your breath away, and dreams that know no limits.",
  "May this new chapter of your life be the most magical one yet. You deserve every star in the sky, and I'll always be here cheering you on.",
];

export default function LetterSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const paragraphs = sectionRef.current?.querySelectorAll('.letter-paragraph');
    if (!paragraphs) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.opacity = '1';
            (entry.target as HTMLElement).style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
    );

    paragraphs.forEach((p, i) => {
      const el = p as HTMLElement;
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = `opacity 0.8s cubic-bezier(0.25, 0.1, 0.25, 1) ${i * 0.08}s, transform 0.8s cubic-bezier(0.25, 0.1, 0.25, 1) ${i * 0.08}s`;
      observer.observe(p);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="letter-section birthday-section" id="letter" aria-label="Birthday letter">
      <h2 className="section-heading">A Letter for You</h2>
      <div className="floral-divider">
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
          <path d="M12 2C12 2 8 6 8 10C8 12.21 9.79 14 12 14C14.21 14 16 12.21 16 10C16 6 12 2 12 2Z" />
        </svg>
      </div>
      <p className="section-subtitle">Words from the heart</p>

      <div className="letter-card" ref={sectionRef}>
        {/* Pressed flowers */}
        <PressedFlower style={{ top: 16, left: 16, transform: 'rotate(-30deg)' }} />
        <PressedFlower style={{ bottom: 16, right: 16, transform: 'rotate(150deg)' }} />

        {/* Wax seal */}
        <div className="letter-wax-seal">
          <WaxSealIcon />
        </div>

        {/* Letter content */}
        <p className="letter-greeting">My Dearest Simran,</p>

        {LETTER_PARAGRAPHS.map((text, i) => (
          <p key={i} className="letter-paragraph">
            {text}
          </p>
        ))}

        <p className="letter-signature">
          With all my love, always Γ¥ñ∩╕Å
          <br />
          <span style={{ fontSize: '0.85em', color: 'var(--warm-gray)' }}>Your Brother</span>
        </p>
      </div>
    </section>
  );
}