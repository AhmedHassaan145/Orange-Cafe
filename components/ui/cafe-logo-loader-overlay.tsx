'use client';

import { useEffect, useState } from 'react';
import { CafeLogoLoader } from '@/components/ui/cafe-logo-loader';

export function CafeLogoLoaderOverlay() {
  const [isDocumentReady, setIsDocumentReady] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isLogoDrawn, setIsLogoDrawn] = useState(false);
  const isReady = isDocumentReady && isLogoDrawn;

  useEffect(() => {
    const handleDocumentReady = () => setIsDocumentReady(true);
    let timeout: number | undefined;
    let animationFrame: number | undefined;

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', handleDocumentReady, {
        once: true,
      });
    } else {
      handleDocumentReady();
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      timeout = window.setTimeout(() => setIsLogoDrawn(true), 0);
    } else {
      animationFrame = window.requestAnimationFrame(() => setIsDrawing(true));
    }

    return () => {
      if (timeout !== undefined) {
        window.clearTimeout(timeout);
      }
      if (animationFrame !== undefined) {
        window.cancelAnimationFrame(animationFrame);
      }
      document.removeEventListener('DOMContentLoaded', handleDocumentReady);
    };
  }, []);

  return (
    <div
      className={
        'cafe-loader-overlay' +
        (isDrawing ? ' cafe-loader-overlay-animating' : '') +
        (isReady ? ' cafe-loader-overlay-hidden' : '')
      }
      aria-hidden="true"
    >
      <CafeLogoLoader onDrawingComplete={() => setIsLogoDrawn(true)} />
    </div>
  );
}
