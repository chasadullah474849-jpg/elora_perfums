import React, { useEffect, useState } from 'react';

const Preloader = () => {
  const [fadeOut, setFadeOut] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    // Start fade out after 1.8 seconds
    const timer1 = setTimeout(() => {
      setFadeOut(true);
    }, 1800);

    // Completely remove from DOM after fade transition finishes
    const timer2 = setTimeout(() => {
      setHidden(true);
    }, 2400);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  if (hidden) return null;

  return (
    <div className={`preloader-overlay ${fadeOut ? 'fade-out' : ''}`}>
      <div className="preloader-content">
        {/* Luxury Perfume Bottle SVG Icon */}
        <div className="perfume-loader-icon">
          <svg
            width="76"
            height="92"
            viewBox="0 0 76 92"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Bottle Cap */}
            <rect
              x="28"
              y="6"
              width="20"
              height="12"
              rx="2"
              stroke="#D4AF37"
              strokeWidth="2.2"
            />
            {/* Neck & Atomizer */}
            <rect
              x="32"
              y="18"
              width="12"
              height="8"
              stroke="#E2BE79"
              strokeWidth="2"
            />
            <path
              d="M24 26H52"
              stroke="#D4AF37"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {/* Glass Bottle Body */}
            <rect
              x="14"
              y="28"
              width="48"
              height="56"
              rx="8"
              stroke="#D4AF37"
              strokeWidth="2.4"
              fill="rgba(212, 175, 55, 0.08)"
            />
            {/* Inner Gold Label */}
            <rect
              x="23"
              y="40"
              width="30"
              height="32"
              rx="3"
              stroke="#E2BE79"
              strokeWidth="1.5"
            />
            {/* Decorative Sparkle */}
            <circle cx="38" cy="56" r="3" fill="#F26B5B" />
          </svg>
        </div>

        <h2 className="preloader-brand">ÉLORA.</h2>
        <span className="preloader-sub">PARFUMS</span>

        <div className="preloader-bar">
          <div className="preloader-progress"></div>
        </div>
      </div>
    </div>
  );
};

export default Preloader;