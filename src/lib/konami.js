// src/lib/konami.js
// Easter egg detector — Konami code + other hidden interactions

import { useEffect, useCallback } from 'react';

const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];

export function useKonami(onSuccess) {
  useEffect(() => {
    let idx = 0;

    const onKey = (e) => {
      if (e.key === KONAMI[idx]) {
        idx++;
        if (idx === KONAMI.length) {
          idx = 0;
          onSuccess?.();
        }
      } else {
        idx = 0;
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onSuccess]);
}

// SSG monogram click easter egg — click 5 times
export function useLogoClick(onSuccess) {
  useEffect(() => {
    let count = 0;
    let timer = null;

    const handler = () => {
      count++;
      clearTimeout(timer);
      timer = setTimeout(() => { count = 0; }, 2000);
      if (count >= 5) {
        count = 0;
        onSuccess?.();
      }
    };

    const el = document.getElementById('ssg-logo');
    el?.addEventListener('click', handler);
    return () => {
      el?.removeEventListener('click', handler);
      clearTimeout(timer);
    };
  }, [onSuccess]);
}
