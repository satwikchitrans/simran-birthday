'use client';

import dynamic from 'next/dynamic';

/**
 * PhotoGallery ΓÇö Wrapper for the CircularGallery WebGL component
 * Displays Simran's photos in a stunning curved 3D gallery.
 */

const CircularGallery = dynamic(
  () => import('./CircularGallery').then((mod) => mod.CircularGallery),
  { ssr: false }
);

const GALLERY_ITEMS = [
  { image: '/simran/gallery/IMG-20260609-WA0013.jpg', text: 'Γ£¿' },
  { image: '/simran/gallery/IMG-20260609-WA0008.jpg', text: '≡ƒî╕' },
  { image: '/simran/gallery/IMG-20260609-WA0015.jpg', text: '≡ƒÆ½' },
  { image: '/simran/gallery/IMG-20260609-WA0020.jpg', text: '≡ƒî╣' },
  { image: '/simran/gallery/IMG-20260609-WA0025.jpg', text: 'Γ£¿' },
  { image: '/simran/gallery/IMG-20260609-WA0011.jpg', text: '≡ƒÆÉ' },
  { image: '/simran/gallery/IMG-20260609-WA0022.jpg', text: '≡ƒî╖' },
  { image: '/simran/gallery/IMG-20260609-WA0024.jpg', text: '≡ƒÆ½' },
  { image: '/simran/gallery/IMG-20260609-WA0005.jpg', text: '≡ƒî╕' },
  { image: '/simran/gallery/IMG-20260609-WA0021.jpg', text: 'Γ£¿' },
  { image: '/simran/gallery/IMG-20260609-WA0016.jpg', text: '≡ƒî╣' },
  { image: '/simran/gallery/IMG-20260609-WA0014.jpg', text: '≡ƒÆÉ' },
  { image: '/simran/gallery/IMG-20260609-WA0017.jpg', text: '≡ƒî╖' },
  { image: '/simran/gallery/IMG-20260609-WA0018.jpg', text: 'Γ£¿' },
  { image: '/simran/gallery/IMG-20260609-WA0023.jpg', text: '≡ƒî╕' },
  { image: '/simran/gallery/IMG-20260609-WA0007.jpg', text: '≡ƒÆ½' },
];

export default function PhotoGallery() {
  return (
    <section className="gallery-section birthday-section" id="gallery" aria-label="Photo gallery">
      <h2 className="section-heading" style={{ padding: '0 var(--content-padding)' }}>
        Moments We Cherish
      </h2>
      <div className="floral-divider" style={{ padding: '0 var(--content-padding)' }}>
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
          <path d="M12 2C12 2 8 6 8 10C8 12.21 9.79 14 12 14C14.21 14 16 12.21 16 10C16 6 12 2 12 2Z" />
        </svg>
      </div>
      <p className="section-subtitle" style={{ padding: '0 var(--content-padding)' }}>
        Swipe to explore our beautiful memories
      </p>

      <div className="gallery-container">
        <CircularGallery
          items={GALLERY_ITEMS}
          bend={3}
          textColor="var(--charcoal)"
          borderRadius={0.06}
          scrollEase={0.03}
          scrollSpeed={2.5}
          font="500 16px sans-serif"
        />
      </div>
    </section>
  );
}