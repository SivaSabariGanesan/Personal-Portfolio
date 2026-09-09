// src/components/world/AchievementToast.jsx
// Achievement unlock notification — bottom right, Signal Orange edge
// Auto-dismisses, queued

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from '../../lib/scroll';
import { useAchievements } from '../../lib/achievements';

export default function AchievementToast() {
  const { queue, dequeue } = useAchievements();
  const toastRef = useRef(null);
  const [current, setCurrent] = useState(null);
  const [showing, setShowing] = useState(false);

  useEffect(() => {
    if (queue.length > 0 && !showing) {
      const achievement = queue[0];
      setCurrent(achievement);
      setShowing(true);
      dequeue();

      // Animate in
      const toast = toastRef.current;
      if (!toast) return;

      const tl = gsap.timeline({
        onComplete: () => {
          setShowing(false);
          setCurrent(null);
        },
      });

      tl.to(toast, { x: 0, opacity: 1, duration: 0.5, ease: 'power3.out' })
        .to(toast, { x: '110%', opacity: 0, duration: 0.4, ease: 'power3.in', delay: 3.5 });
    }
  }, [queue, showing, dequeue]);

  if (!current) return null;

  return (
    <div ref={toastRef} className="achievement-toast">
      {/* Orange accent line at top */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5"
        style={{ background: 'var(--color-orange)' }}
      />

      <div style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '0.55rem',
        letterSpacing: '0.18em',
        color: 'var(--color-orange)',
        marginBottom: '0.4rem',
      }}>
        ACHIEVEMENT UNLOCKED
      </div>

      <div style={{
        fontFamily: 'var(--font-display)',
        fontWeight: 700,
        fontSize: '0.875rem',
        color: 'var(--color-bone)',
        marginBottom: '0.3rem',
        letterSpacing: '-0.01em',
      }}>
        {current.title}
      </div>

      <div style={{
        fontFamily: 'var(--font-body)',
        fontSize: '0.75rem',
        color: 'var(--color-muted)',
        marginBottom: '0.5rem',
        lineHeight: 1.4,
      }}>
        {current.desc}
      </div>

      <div style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '0.6rem',
        letterSpacing: '0.1em',
        color: 'var(--color-orange)',
      }}>
        +{current.xp} XP
      </div>
    </div>
  );
}
