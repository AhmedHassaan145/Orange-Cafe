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

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', handleDocumentReady, {
        once: true,
      });
    } else {
      handleDocumentReady();
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsLogoDrawn(true);
    } else {
      setIsDrawing(true);
    }

    return () => {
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
