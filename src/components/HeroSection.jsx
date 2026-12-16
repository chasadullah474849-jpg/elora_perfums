import React, { useState } from 'react';
import heroImg from '../assets/hero55.png';

const HeroSection = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <style>{`
        .hero-wrapper {
          position: relative;
          width: 100%;
          min-height: 92vh;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
          background-color: #120a06;
          color: #ffffff;
        }

        .hero-bg-image {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center right;
          z-index: 0;
        }

        .hero-vignette {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            rgba(18, 10, 6, 0.78) 0%,
            rgba(18, 10, 6, 0.42) 48%,
            rgba(18, 10, 6, 0.08) 100%
          );
          z-index: 1;
          pointer-events: none;
        }

        .hero-top-shadow {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 150px;
          background: linear-gradient(
            180deg,
            rgba(12, 7, 4, 0.9) 0%,
            rgba(12, 7, 4, 0.48) 55%,
            rgba(12, 7, 4, 0) 100%
          );
          z-index: 2;
          pointer-events: none;
        }

        /* ================= NAVBAR ================= */
        .navbar {
          position: relative;
          z-index: 20;
          padding: 24px 0;
        }

        .nav-container {
          width: 100%;
          max-width: 1360px;
          margin: 0 auto;
          padding: 0 48px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .brand-logo {
          display: flex;
          flex-direction: column;
          text-decoration: none;
          color: #ffffff;
          z-index: 25;
        }

        .logo-main {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 30px;
          font-weight: 700;
          letter-spacing: 2px;
          line-height: 1;
        }

        .logo-sub {
          font-size: 9px;
          letter-spacing: 4px;
          color: #e28576;
          margin-top: 4px;
          font-weight: 600;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 32px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .nav-links a {
          text-decoration: none;
          color: rgba(255, 255, 255, 0.88);
          font-size: 14px;
          font-weight: 500;
          transition: color 0.25s ease;
        }

        .nav-links a:hover {
          color: #e28576;
        }

        .mobile-drawer-cta {
          display: none;
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 14px;
          z-index: 25;
        }

        .icon-btn {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.14);
          color: #ffffff;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .icon-btn:hover {
          background: #e28576;
          border-color: #e28576;
        }

        .mobile-menu-toggle {
          display: none;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: #ffffff;
          width: 38px;
          height: 38px;
          border-radius: 8px;
          font-size: 18px;
          cursor: pointer;
          align-items: center;
          justify-content: center;
        }

        /* ================= HERO CONTENT ================= */
        .hero-content-grid {
          position: relative;
          z-index: 5;
          width: 100%;
          max-width: 1360px;
          margin: auto;
          padding: 50px 48px 100px;
          display: flex;
          justify-content: flex-start;
          align-items: center;
          text-align: left;
        }

        .hero-text {
          max-width: 540px;
          width: 100%;
        }

        .section-eyebrow {
          display: block;
          font-size: 12px;
          font-weight: 600;
          color: #e28576;
          letter-spacing: 2.5px;
          margin-bottom: 14px;
          text-transform: uppercase;
        }

        .hero-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 64px;
          font-weight: 600;
          line-height: 1.08;
          color: #ffffff;
          margin: 0 0 18px 0;
        }

        .hero-title span {
          font-style: italic;
          color: #f3b5a9;
        }

        .hero-desc {
          font-size: 15.5px;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.88);
          margin: 0 0 32px 0;
          max-width: 450px;
        }

        .hero-buttons {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .btn-coral {
          background-color: #e28576;
          color: #ffffff;
          text-decoration: none;
          padding: 14px 28px;
          border-radius: 999px;
          font-size: 14px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: all 0.3s ease;
          box-shadow: 0 8px 24px rgba(226, 133, 118, 0.35);
        }

        .btn-coral:hover {
          background-color: #d17060;
          transform: translateY(-2px);
        }

        .btn-white {
          background-color: rgba(255, 255, 255, 0.95);
          color: #1c120d;
          text-decoration: none;
          padding: 14px 28px;
          border-radius: 999px;
          font-size: 14px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .btn-white:hover {
          background-color: #ffffff;
          transform: translateY(-2px);
        }

        /* =========================================================
           RESPONSIVE BREAKPOINTS (TABLET, MOBILE L, M, S - 320px+)
           ========================================================= */

        /* Tablet & Small Laptop (max-width: 992px) */
        @media (max-width: 992px) {
          .nav-container,
          .hero-content-grid {
            padding-left: 28px;
            padding-right: 28px;
          }

          .mobile-menu-toggle {
            display: inline-flex;
          }

          .nav-links {
            position: fixed;
            top: 0;
            right: -100%;
            width: 270px;
            height: 100vh;
            background: rgba(18, 10, 6, 0.97);
            backdrop-filter: blur(12px);
            flex-direction: column;
            align-items: flex-start;
            padding: 95px 32px 40px;
            gap: 22px;
            transition: right 0.35s cubic-bezier(0.22, 1, 0.36, 1);
            border-left: 1px solid rgba(226, 133, 118, 0.2);
            z-index: 22;
          }

          .nav-links.open {
            right: 0;
          }

          .nav-links a {
            font-size: 16px;
          }

          .hero-title {
            font-size: 52px;
          }
        }

        /* Mobile Large (max-width: 576px) */
        @media (max-width: 576px) {
          .hero-wrapper {
            min-height: 88vh;
          }

          .nav-container {
            padding: 0 20px;
          }

          .nav-shop-btn {
            display: none;
          }

          .mobile-drawer-cta {
            display: block;
            margin-top: 10px;
            width: 100%;
          }

          .mobile-drawer-cta .btn-coral {
            width: 100%;
          }

          .hero-vignette {
            background: linear-gradient(
              180deg,
              rgba(15, 8, 5, 0.65) 0%,
              rgba(15, 8, 5, 0.72) 55%,
              rgba(15, 8, 5, 0.88) 100%
            );
          }

          .hero-bg-image {
            object-position: 68% center;
          }

          .hero-content-grid {
            padding: 36px 20px 64px;
          }

          .hero-title {
            font-size: 42px;
          }

          .hero-desc {
            font-size: 14.5px;
            margin-bottom: 26px;
          }

          .hero-buttons {
            flex-direction: column;
            align-items: stretch;
            gap: 12px;
            width: 100%;
          }

          .hero-buttons .btn-coral,
          .hero-buttons .btn-white {
            width: 100%;
            padding: 14px 20px;
          }
        }

        /* Mobile Medium (max-width: 425px) */
        @media (max-width: 425px) {
          .logo-main {
            font-size: 26px;
          }

          .logo-sub {
            font-size: 8px;
            letter-spacing: 3px;
          }

          .nav-actions {
            gap: 8px;
          }

          .icon-btn,
          .mobile-menu-toggle {
            width: 34px;
            height: 34px;
          }

          .hero-title {
            font-size: 36px;
          }

          .section-eyebrow {
            font-size: 10.5px;
            letter-spacing: 2px;
          }
        }

        /* Mobile Small (max-width: 360px - including 320px screen) */
        @media (max-width: 360px) {
          .nav-container {
            padding: 0 14px;
          }

          .hero-content-grid {
            padding: 24px 14px 48px;
          }

          .logo-main {
            font-size: 23px;
          }

          .section-eyebrow {
            font-size: 10px;
            letter-spacing: 1.6px;
            margin-bottom: 10px;
          }

          .hero-title {
            font-size: 31px;
            line-height: 1.12;
            margin-bottom: 12px;
          }

          .hero-desc {
            font-size: 13.5px;
            line-height: 1.55;
            margin-bottom: 22px;
          }

          .hero-buttons .btn-coral,
          .hero-buttons .btn-white {
            padding: 12px 16px;
            font-size: 13px;
          }
        }
      `}</style>

      <header className="hero-wrapper" id="home">
        {/* Full-Bleed Background Image */}
        <img
          src={heroImg}
          alt="Élora Amber Essence Perfume"
          className="hero-bg-image"
        />

        {/* Left-Side Readability Vignette */}
        <div className="hero-vignette" />

        {/* Top Navbar Shadow Overlay */}
        <div className="hero-top-shadow" />

        {/* Navbar */}
        <nav className="navbar">
          <div className="nav-container">
            <a href="#home" className="brand-logo">
              <span className="logo-main">ÉLORA.</span>
              <span className="logo-sub">PARFUMS</span>
            </a>

            <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
              <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
              <li><a href="#signature" onClick={() => setMenuOpen(false)}>Shop All</a></li>
              <li><a href="#collections" onClick={() => setMenuOpen(false)}>Collections ▾</a></li>
              <li><a href="#story" onClick={() => setMenuOpen(false)}>Our Story</a></li>
              <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
              <li className="mobile-drawer-cta">
                <a href="#signature" className="btn-coral" onClick={() => setMenuOpen(false)}>
                  Shop Now →
                </a>
              </li>
            </ul>

            <div className="nav-actions">
              <button className="icon-btn" aria-label="Search">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </button>

              <button className="icon-btn" aria-label="Cart">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1.003 1.003 0 0 0 20 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
                </svg>
              </button>

              <a href="#signature" className="btn-coral nav-shop-btn">Shop Now →</a>

              <button
                className="mobile-menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle Menu"
              >
                {menuOpen ? '✕' : '☰'}
              </button>
            </div>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="hero-content-grid">
          <div className="hero-text reveal active">
            <span className="section-eyebrow">THE ART OF FINE FRAGRANCE</span>

            <h1 className="hero-title">
              A Scent That <br />
              <span>Defines You.</span>
            </h1>

            <p className="hero-desc">
              Discover the art of luxury fragrances, crafted to leave a lasting
              impression. Experience elegance in every drop.
            </p>

            <div className="hero-buttons">
              <a href="#signature" className="btn-coral">Explore Collection →</a>
              <a href="#story" className="btn-white">Discover Our Story</a>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default HeroSection;