import React from 'react';
import philosophyImg from '../assets/image 66.png';

const PhilosophySection = () => {
  return (
    <section className="philosophy-section" id="story">
      <style>{`
        .philosophy-section {
          background-color: #FFFFFF;
          padding: 95px 0 105px;
          width: 100%;
          position: relative;
          overflow: hidden;
        }

        .philosophy-container {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 40px;
          box-sizing: border-box;
        }

        .philosophy-grid {
          display: grid;
          grid-template-columns: 1fr 1.05fr;
          align-items: center;
          gap: 60px;
        }

        /* Left Column: Text */
        .philosophy-text {
          text-align: left;
          max-width: 500px;
        }

        .philosophy-eyebrow {
          display: block;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: #E07A68;
          margin-bottom: 12px;
        }

        .philosophy-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 3.15rem;
          font-weight: 600;
          color: #1D1510;
          line-height: 1.12;
          margin: 0 0 22px;
        }

        .philosophy-title span {
          display: block;
          color: #E87461;
        }

        .philosophy-desc {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.96rem;
          color: #5E554F;
          line-height: 1.72;
          margin: 0 0 18px;
        }

        .philosophy-desc-secondary {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.94rem;
          color: #6E655F;
          line-height: 1.7;
          margin: 0 0 32px;
        }

        .philosophy-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background-color: #F26B5B;
          color: #FFFFFF;
          text-decoration: none;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.88rem;
          font-weight: 600;
          padding: 13px 28px;
          border-radius: 50px;
          box-shadow: 0 10px 24px rgba(242, 107, 91, 0.32);
          transition: all 0.35s ease;
        }

        .philosophy-btn:hover {
          background-color: #E05848;
          transform: translateY(-3px);
          box-shadow: 0 14px 30px rgba(242, 107, 91, 0.42);
        }

        .philosophy-btn .arrow-icon {
          display: inline-block;
          transition: transform 0.3s ease;
        }

        .philosophy-btn:hover .arrow-icon {
          transform: translateX(5px);
        }

        /* Right Column: Bottle Artwork */
        .philosophy-media {
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .philosophy-bottle-img {
          width: 100%;
          max-width: 500px;
          height: auto;
          object-fit: contain;
          transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
          animation: subtleFloat 5.5s ease-in-out infinite;
        }

        .philosophy-media:hover .philosophy-bottle-img {
          transform: scale(1.04);
        }

        @keyframes subtleFloat {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        /* ================= RESPONSIVE BREAKPOINTS ================= */

        /* 1. Laptop (1024px - 1200px) */
        @media (max-width: 1200px) {
          .philosophy-container {
            padding: 0 32px;
          }
          .philosophy-grid {
            gap: 40px;
          }
          .philosophy-title {
            font-size: 2.75rem;
          }
          .philosophy-bottle-img {
            max-width: 440px;
          }
        }

        /* 2. Tablet (768px - 992px) */
        @media (max-width: 992px) {
          .philosophy-section {
            padding: 75px 0 85px;
          }
          .philosophy-grid {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 45px;
          }
          .philosophy-text {
            max-width: 580px;
            margin: 0 auto;
            text-align: center;
          }
          .philosophy-title {
            font-size: 2.5rem;
          }
          .philosophy-bottle-img {
            max-width: 420px;
          }
        }

        /* 3. Mobile Large (425px - 600px) */
        @media (max-width: 600px) {
          .philosophy-section {
            padding: 60px 0 70px;
          }
          .philosophy-container {
            padding: 0 20px;
          }
          .philosophy-title {
            font-size: 2.15rem;
          }
          .philosophy-desc,
          .philosophy-desc-secondary {
            font-size: 0.9rem;
          }
          .philosophy-bottle-img {
            max-width: 340px;
          }
        }

        /* 4. Mobile Medium (375px) */
        @media (max-width: 400px) {
          .philosophy-container {
            padding: 0 16px;
          }
          .philosophy-title {
            font-size: 1.95rem;
          }
          .philosophy-desc,
          .philosophy-desc-secondary {
            font-size: 0.85rem;
          }
          .philosophy-bottle-img {
            max-width: 300px;
          }
          .philosophy-btn {
            padding: 11px 24px;
            font-size: 0.84rem;
          }
        }

        /* 5. Mobile Small (320px) */
        @media (max-width: 340px) {
          .philosophy-container {
            padding: 0 12px;
          }
          .philosophy-eyebrow {
            font-size: 0.65rem;
            letter-spacing: 2px;
          }
          .philosophy-title {
            font-size: 1.75rem;
          }
          .philosophy-bottle-img {
            max-width: 260px;
          }
          .philosophy-btn {
            padding: 10px 20px;
            font-size: 0.8rem;
          }
        }
      `}</style>

      <div className="philosophy-container">
        <div className="philosophy-grid">
          {/* Left Column */}
          <div className="philosophy-text reveal active">
            <span className="philosophy-eyebrow">OUR PHILOSOPHY</span>
            <h2 className="philosophy-title">
              Beyond Fragrance.
              <span>An Expression of You.</span>
            </h2>
            <p className="philosophy-desc">
              At ÉLORA, we believe fragrance is more than a scent. It’s an
              identity, a memory, and an expression of individuality.
            </p>
            <p className="philosophy-desc-secondary">
              Every fragrance is thoughtfully crafted to create an unforgettable
              experience.
            </p>
            <a href="#icons" className="philosophy-btn">
              Discover Our Story <span className="arrow-icon">→</span>
            </a>
          </div>

          {/* Right Column */}
          <div
            className="philosophy-media reveal active"
            style={{ transitionDelay: '0.15s' }}
          >
            <img
              src={philosophyImg}
              alt="Élora Amber Essence Philosophy"
              className="philosophy-bottle-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;