// src/components/Tilt3D.jsx
// Premium 3D perspective tilt container with dynamic specular spotlight glare
// Supports preserve-3d for true multi-layer depth

import React, { useRef, useState } from 'react';

export default function Tilt3D({
  children,
  className = '',
  maxTilt = 10,
  scale = 1.02,
  spotlight = true,
  spotlightColor = 'rgba(49, 90, 114, 0.14)',
  style = {},
  ...props
}) {
  const cardRef = useRef(null);
  const [transformStyle, setTransformStyle] = useState({});
  const [glareStyle, setGlareStyle] = useState({});
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;

    setTransformStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`,
      transition: 'transform 0.08s ease-out',
    });

    if (spotlight) {
      setGlareStyle({
        background: `radial-gradient(circle 280px at ${x}px ${y}px, ${spotlightColor} 0%, transparent 80%)`,
        opacity: 1,
      });
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTransformStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)',
    });
    setGlareStyle({
      opacity: 0,
      transition: 'opacity 0.4s ease-out',
    });
  };

  return (
    <div
      ref={cardRef}
      className={`relative ${className}`}
      style={{
        transformStyle: 'preserve-3d',
        willChange: 'transform',
        ...style,
        ...transformStyle,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      {/* Dynamic spotlight glare */}
      {spotlight && (
        <div
          className="absolute inset-0 pointer-events-none rounded-[inherit] z-20"
          style={{
            ...glareStyle,
            transition: 'opacity 0.25s ease',
          }}
        />
      )}

      {/* Children content with preserve-3d context */}
      <div className="relative w-full h-full" style={{ transformStyle: 'preserve-3d' }}>
        {children}
      </div>
    </div>
  );
}
