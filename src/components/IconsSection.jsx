import React from 'react';
import silkBg from '../assets/image 62.png';
import iconsBottlesImg from '../assets/image 72.png';

const IconsSection = () => {
  return (
    <section className="icons-section" id="icons">
      <style>{`
        .icons-section {
          position: relative;
          width: 100%;
          padding: 95px 0 105px;
          background-color: #F6ECE6;
          overflow: hidden;
        }

        .icons-bg-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          z-index: 0;
          pointer-events: none;
        }

        .icons-container {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 1080px;
          margin: 0 auto;
          padding: 0 36px;
          box-sizing: border-box;
          text-align: center;
        }

        /* Section Header */
        .icons-header {
          max-width: 620px;
          margin: 0 auto 42px;
        }

        .icons-eyebrow {
          display: block;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: #E07A68;
          margin-bottom: 10px;
        }

        .icons-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 3rem;
          font-weight: 600;
          color: #1D1510;
          line-height: 1.15;
          margin: 0 0 10px;
        }

        .icons-title span {
          color: #E87461;
        }

        .icons-subtitle {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.94rem;
          color: #6E655F;
          margin: 0;
        }

        /* Center Dual-Bottle Showcase (Matches Figma Layout) */
        .icons-showcase-wrapper {
          max-width: 820px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .icons-bottles-box {
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-bottom: 22px;
          transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
          animation: iconsFloat 6s ease-in-out infinite;
        }

        .icons-bottles-box:hover {
          transform: scale(1.03);
        }

        .icons-dual-img {
          width: 100%;
          max-width: 740px;
          height: auto;
          object-fit: contain;
          filter: drop-shadow(0 18px 28px rgba(28, 18, 12, 0.14));
        }

        @keyframes iconsFloat {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-7px);
          }
        }

        /* 2-Column Captions Directly Below Each Bottle */
        .icons-details-grid {
          width: 100%;
          max-width: 740px;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 32px;
          text-align: center;
        }

        .icon-item-info {
          display: flex;
          flex-direction: column;
          align-items: center;
          transition: transform 0.35s ease;
          cursor: pointer;
        }

        .icon-item-info:hover {
          transform: translateY(-4px);
        }

        .icon-item-name {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 1.55rem;
          font-weight: 600;
          color: #1D1510;
          margin: 0 0 4px;
          transition: color 0.3s ease;
        }

        .icon-item-info:hover .icon-item-name {
          color: #E87461;
        }

        .icon-item-volume {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.78rem;
          color: #7A706A;
          margin: 0 0 8px;
        }

        .icon-item-price {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 1.1rem;
          font-weight: 700;
          color: #E87461;
        }

        /* ================= RESPONSIVE BREAKPOINTS ================= */

        /* 1. Laptop (1024px - 1200px) */
        @media (max-width: 1200px) {
          .icons-container {
            padding: 0 28px;
          }
          .icons-dual-img {
            max-width: 680px;
          }
          .icons-details-grid {
            max-width: 680px;
          }
        }

        /* 2. Tablet (768px - 992px) */
        @media (max-width: 992px) {
          .icons-section {
            padding: 75px 0 85px;
          }
          .icons-title {
            font-size: 2.55rem;
          }
          .icons-dual-img {
            max-width: 600px;
          }
          .icons-details-grid {
            max-width: 600px;
            gap: 24px;
          }
        }

        /* 3. Mobile Large (425px - 600px) */
        @media (max-width: 600px) {
          .icons-section {
            padding: 60px 0 70px;
          }
          .icons-container {
            padding: 0 20px;
          }
          .icons-header {
            margin-bottom: 30px;
          }
          .icons-title {
            font-size: 2.1rem;
          }
          .icons-subtitle {
            font-size: 0.86rem;
          }
          .icons-details-grid {
            gap: 16px;
          }
          .icon-item-name {
            font-size: 1.3rem;
          }
          .icon-item-volume {
            font-size: 0.72rem;
          }
          .icon-item-price {
            font-size: 1rem;
          }
        }

        /* 4. Mobile Medium (375px) */
        @media (max-width: 400px) {
          .icons-container {
            padding: 0 16px;
          }
          .icons-title {
            font-size: 1.9rem;
          }
          .icon-item-name {
            font-size: 1.2rem;
          }
          .icon-item-volume {
            font-size: 0.68rem;
          }
          .icon-item-price {
            font-size: 0.95rem;
          }
        }

        /* 5. Mobile Small (320px) */
        @media (max-width: 340px) {
          .icons-container {
            padding: 0 12px;
          }
          .icons-eyebrow {
            font-size: 0.65rem;
            letter-spacing: 2px;
          }
          .icons-title {
            font-size: 1.7rem;
          }
          .icons-details-grid {
            gap: 10px;
          }
          .icon-item-name {
            font-size: 1.08rem;
          }
          .icon-item-volume {
            font-size: 0.64rem;
          }
          .icon-item-price {
            font-size: 0.9rem;
          }
        }
      `}</style>

      {/* Silk Background Texture */}
      <img src={silkBg} alt="" className="icons-bg-img" />

      <div className="icons-container">
        {/* Header */}
        <div className="icons-header reveal active">
          <span className="icons-eyebrow">MOST LOVED FRAGRANCES</span>
          <h2 className="icons-title">
            The Icons of <span>ÉLORA.</span>
          </h2>
          <p className="icons-subtitle">
            Chosen to make every moment memorable.
          </p>
        </div>

        {/* Dual Bottles + Captions */}
        <div className="icons-showcase-wrapper reveal active">
          <div className="icons-bottles-box">
            <img
              src={iconsBottlesImg}
              alt="Amber Essence and Noir Intense"
              className="icons-dual-img"
            />
          </div>

          <div className="icons-details-grid">
            <div className="icon-item-info">
              <h3 className="icon-item-name">Amber Essence</h3>
              <p className="icon-item-volume">Eau de Parfum - 100ml</p>
              <span className="icon-item-price">$89</span>
            </div>

            <div className="icon-item-info">
              <h3 className="icon-item-name">Noir Intense</h3>
              <p className="icon-item-volume">Eau de Parfum - 100ml</p>
              <span className="icon-item-price">$99</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IconsSection;