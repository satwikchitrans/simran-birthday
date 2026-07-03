'use client';

import { useState, useCallback } from 'react';
import CinematicIntro from '@/components/birthday/CinematicIntro';
import PetalCanvas from '@/components/birthday/PetalCanvas';
import HeroSection from '@/components/birthday/HeroSection';
import LetterSection from '@/components/birthday/LetterSection';
import PhotoGallery from '@/components/birthday/PhotoGallery';
import MemoryGarden from '@/components/birthday/MemoryGarden';
import ReasonsTimeline from '@/components/birthday/ReasonsTimeline';
import FloatingWishes from '@/components/birthday/FloatingWishes';
import GrandFinale from '@/components/birthday/GrandFinale';
import BirthdayFooter from '@/components/birthday/BirthdayFooter';

/**
 * Simran's Birthday Page — Ultra-Premium Cinematic Experience
 *
 * Flow:
 * 1. CinematicIntro overlay fades in, reveals "A Birthday Gift for You — Simran"
 * 2. Intro fades out → reveals Hero with floating petals
 * 3. "Open My Heart" button → smooth scroll to letter
 * 4. Scroll through: Letter → Gallery → Memory Garden → Timeline → Wishes → Finale → Footer
 */

export default function SimranBirthdayPage() {
  const [introComplete, setIntroComplete] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  const handleOpenHeart = useCallback(() => {
    const letterSection = document.getElementById('letter');
    if (letterSection) {
      letterSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <>
      {/* Cinematic Intro Overlay */}
      {!introComplete && <CinematicIntro onComplete={handleIntroComplete} />}

      {/* Floating Petals — always present after intro */}
      {introComplete && <PetalCanvas />}

      {/* Main Content */}
      <main>
        <HeroSection onOpenHeart={handleOpenHeart} />

        <LetterSection />

        <PhotoGallery />

        <MemoryGarden />

        <ReasonsTimeline />

        <FloatingWishes />

        <GrandFinale />
      </main>

      <BirthdayFooter />
    </>
  );
}
