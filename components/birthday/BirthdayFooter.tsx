'use client';

/**
 * BirthdayFooter ΓÇö Minimal, elegant footer with floral divider
 * and a single blooming rose animation.
 */

export default function BirthdayFooter() {
  return (
    <footer className="birthday-footer" id="footer" aria-label="Footer">
      {/* Floral divider */}
      <div className="floral-divider" style={{ marginBottom: '24px' }}>
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
          <path d="M12 2C12 2 8 6 8 10C8 12.21 9.79 14 12 14C14.21 14 16 12.21 16 10C16 6 12 2 12 2Z" />
        </svg>
      </div>

      <p className="footer-love">Made with endless love Γ¥ñ∩╕Å</p>

      {/* Blooming rose */}
      <div className="footer-rose" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="10" r="5" fill="currentColor" opacity="0.5" />
          <circle cx="12" cy="10" r="3" fill="currentColor" opacity="0.7" />
          <ellipse cx="8" cy="8" rx="3" ry="2" fill="currentColor" opacity="0.3" transform="rotate(-20 8 8)" />
          <ellipse cx="16" cy="8" rx="3" ry="2" fill="currentColor" opacity="0.3" transform="rotate(20 16 8)" />
          <ellipse cx="9" cy="13" rx="3" ry="2" fill="currentColor" opacity="0.25" transform="rotate(-40 9 13)" />
          <ellipse cx="15" cy="13" rx="3" ry="2" fill="currentColor" opacity="0.25" transform="rotate(40 15 13)" />
          <line x1="12" y1="15" x2="12" y2="22" stroke="var(--sage-green)" strokeWidth="1.5" opacity="0.4" />
          <ellipse cx="9.5" cy="18" rx="3" ry="1.5" fill="var(--sage-green)" opacity="0.25" transform="rotate(-25 9.5 18)" />
        </svg>
      </div>
    </footer>
  );
}