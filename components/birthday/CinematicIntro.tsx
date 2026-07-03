'use client';

import { useState, useEffect } from 'react';

/**
 * CinematicIntro ΓÇö Full-screen opening experience
 * Soft glow, elegant text reveal, then fades away to reveal the site.
 */

interface CinematicIntroProps {
  onComplete: () => void;
}

export default function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'gone'>('visible');

  useEffect(() => {
    // Begin fade-out after 3.5 seconds
    const fadeTimer = setTimeout(() => {
      setPhase('fading');
    }, 3500);

    // Remove completely after fade animation
    const removeTimer = setTimeout(() => {
      setPhase('gone');
      onComplete();
    }, 4800);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, [onComplete]);

  if (phase === 'gone') return null;

  return (
    <div
      className={`cinematic-intro ${phase === 'fading' ? 'fade-out' : ''}`}
      role="presentation"
      aria-hidden="true"
    >
      {/* Ambient glow */}
      <div className="intro-glow" />

      {/* Decorative rose SVG */}
      <svg
        width="40"
        height="40"
        viewBox="0 0 24 24"
        fill="none"
        style={{
          opacity: 0,
          animation: 'intro-text-in 1.5s cubic-bezier(0.25, 0.1, 0.25, 1) 0.3s forwards',
          color: 'var(--blush-pink)',
          marginBottom: '24px',
        }}
      >
        <path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          fill="currentColor"
        />
      </svg>

      {/* Intro text */}
      <p className="intro-text">A Birthday Gift for You</p>
      <p className="intro-name">Simran</p>
    </div>
  );
}