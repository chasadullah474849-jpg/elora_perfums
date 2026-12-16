import React from 'react';
import silkBg from '../assets/image 62.png'; // Agar aap ke folder mein .jpg hai to 'image 62.jpg' likhein
import forHimBg from '../assets/image 63.png';
import forHerBg from '../assets/image 64.png';

const CollectionsSection = () => {
  return (
    <section
      className="collections-section"
      id="collections"
      style={{
        backgroundImage: `url("${silkBg}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <style>{`
        .collections-section {
          position: relative;
          width: 100%;
          padding: 95px 0 105px;
          background-color: #F6ECE6;
          overflow: hidden;
        }

        .collections-bg-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          opacity: 1;
          z-index: 0;
          pointer-events: none;
        }

        .collections-container {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 1220px;
          margin: 0 auto;
          padding: 0 36px;
          box-sizing: border-box;
        }

        .collections-header {
          text-align: center;
          margin-bottom: 52px;
        }

        .collections-eyebrow {
          display: block;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: #E07A68;
          margin-bottom: 10px;
        }

        .collections-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 3rem;
          font-weight: 600;
          color: #1D1510;
          line-height: 1.15;
          margin: 0;
        }

        .collections-title span {
          color: #E87461;
        }

        /* 2-Column Grid */
        .collections-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 32px;
        }

        /* Collection Card with Full-Bleed Perfume Background */
        .collection-card {
          position: relative;
          height: 335px;
          border-radius: 22px;
          overflow: hidden;
          display: flex;
          align-items: center;
          padding: 36px 40px;
          box-shadow: 0 18px 42px rgba(28, 18, 12, 0.08);
          transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.45s cubic-bezier(0.22, 1, 0.36, 1);
          cursor: pointer;
          box-sizing: border-box;
        }

        .collection-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 26px 56px rgba(28, 18, 12, 0.14);
        }

        .collection-card-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: right center;
          z-index: 0;
          transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .collection-card:hover .collection-card-bg {
          transform: scale(1.06);
        }

        /* Left gradient for crisp text contrast */
        .collection-card-gradient-him {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            rgba(232, 224, 219, 0.90) 0%,
            rgba(232, 224, 219, 0.45) 45%,
            rgba(232, 224, 219, 0) 75%
          );
          z-index: 1;
          pointer-events: none;
        }

        .collection-card-gradient-her {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            rgba(244, 217, 218, 0.90) 0%,
            rgba(244, 217, 218, 0.45) 45%,
            rgba(244, 217, 218, 0) 75%
          );
          z-index: 1;
          pointer-events: none;
        }

        .collection-card-content {
          position: relative;
          z-index: 2;
          max-width: 245px;
          text-align: left;
        }

        .collection-card-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 2.3rem;
          font-weight: 600;
          color: #1D1510;
          line-height: 1.15;
          margin: 0 0 10px;
        }

        .collection-card-desc {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.9rem;
          color: #4E4540;
          line-height: 1.55;
          margin: 0 0 24px;
        }

        .collection-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background-color: #F26B5B;
          color: #FFFFFF;
          text-decoration: none;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.84rem;
          font-weight: 600;
          padding: 11px 22px;
          border-radius: 50px;
          box-shadow: 0 8px 20px rgba(242, 107, 91, 0.32);
          transition: all 0.35s ease;
        }

        .collection-btn:hover {
          background-color: #E05848;
          transform: translateY(-2px);
          box-shadow: 0 12px 26px rgba(242, 107, 91, 0.42);
        }

        .collection-btn .arrow-icon {
          display: inline-block;
          transition: transform 0.3s ease;
        }

        .collection-btn:hover .arrow-icon {
          transform: translateX(4px);
        }

        /* Laptop */
        @media (max-width: 1200px) {
          .collections-container { padding: 0 28px; }
          .collections-grid { gap: 24px; }
          .collection-card { height: 305px; padding: 30px 32px; }
          .collection-card-title { font-size: 2.05rem; }
        }

        /* Tablet */
        @media (max-width: 992px) {
          .collections-section { padding: 75px 0 85px; }
          .collections-title { font-size: 2.5rem; }
          .collections-grid {
            grid-template-columns: 1fr;
            max-width: 640px;
            margin: 0 auto;
            gap: 26px;
          }
          .collection-card { height: 315px; padding: 34px 38px; }
        }

        /* Mobile Large */
        @media (max-width: 600px) {
          .collections-section { padding: 60px 0 70px; }
          .collections-container { padding: 0 20px; }
          .collections-header { margin-bottom: 36px; }
          .collections-title { font-size: 2.1rem; }
          .collection-card { height: 265px; padding: 24px; border-radius: 18px; }
          .collection-card-content { max-width: 195px; }
          .collection-card-title { font-size: 1.85rem; }
          .collection-card-desc { font-size: 0.82rem; margin-bottom: 18px; }
          .collection-btn { padding: 9px 18px; font-size: 0.78rem; }
        }

        /* Mobile Medium */
        @media (max-width: 400px) {
          .collections-container { padding: 0 16px; }
          .collections-title { font-size: 1.9rem; }
          .collection-card { height: 245px; padding: 20px; }
          .collection-card-content { max-width: 175px; }
          .collection-card-title { font-size: 1.65rem; }
          .collection-card-desc { font-size: 0.78rem; margin-bottom: 15px; }
          .collection-btn { padding: 8px 15px; font-size: 0.74rem; }
        }

        /* Mobile Small */
        @media (max-width: 340px) {
          .collections-container { padding: 0 12px; }
          .collections-title { font-size: 1.7rem; }
          .collection-card { height: 225px; padding: 18px 16px; }
          .collection-card-content { max-width: 155px; }
          .collection-card-title { font-size: 1.5rem; }
          .collection-card-desc { font-size: 0.74rem; margin-bottom: 12px; }
          .collection-btn { padding: 7px 13px; font-size: 0.7rem; }
        }
      `}</style>

      {/* Full-Bleed Silk Background Image */}
      <img src={silkBg} alt="Silk Background" className="collections-bg-img" />

      <div className="collections-container">
        {/* Section Header */}
        <div className="collections-header reveal active">
          <span className="collections-eyebrow">FIND YOUR SIGNATURE</span>
          <h2 className="collections-title">
            Fragrances For <span>Every You.</span>
          </h2>
        </div>

        {/* 2 Cards: For Him & For Her */}
        <div className="collections-grid">
          <div className="collection-card reveal active">
            <img
              src={forHimBg}
              alt="Élora Noir Intense For Him"
              className="collection-card-bg"
            />
            <div className="collection-card-gradient-him" />
            <div className="collection-card-content">
              <h3 className="collection-card-title">For Him</h3>
              <p className="collection-card-desc">
                Bold. Refined. Distinctive.
              </p>
              <a href="#signature" className="collection-btn">
                Explore Collection <span className="arrow-icon">→</span>
              </a>
            </div>
          </div>

          <div
            className="collection-card reveal active"
            style={{ transitionDelay: '0.15s' }}
          >
            <img
              src={forHerBg}
              alt="Élora Rosé Élixir For Her"
              className="collection-card-bg"
            />
            <div className="collection-card-gradient-her" />
            <div className="collection-card-content">
              <h3 className="collection-card-title">For Her</h3>
              <p className="collection-card-desc">
                Elegant. Graceful. Timeless.
              </p>
              <a href="#signature" className="collection-btn">
                Explore Collection <span className="arrow-icon">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CollectionsSection;