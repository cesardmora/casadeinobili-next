'use client';

import { useBackToTop } from '@/hooks/useBackToTop';

export default function BackToTop() {
  const { isVisible, scrollToTop } = useBackToTop();

  return (
    <button
      id="backToTop"
      className={isVisible ? 'visible' : ''}
      onClick={scrollToTop}
      aria-label="Back to top"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M18 15l-6-6-6 6" />
      </svg>
    </button>
  );
}
