import React from 'react';
import lotusIcon from '../assets/Lotus.png';
import diamondIcon from '../assets/Diamond.png';
import deliveryIcon from '../assets/Delivery truck.png';
import shieldIcon from '../assets/Shield with checkmark.png';
import medallionBg from '../assets/Shield with checkmark medallion.png';

const featuresList = [
  {
    id: 1,
    icon: lotusIcon,
    title: 'Carefully Crafted',
    description: 'Thoughtfully selected fragrance compositions.',
  },
  {
    id: 2,
    icon: diamondIcon,
    title: 'Premium Quality',
    description: 'An elevated fragrance experience in every bottle.',
  },
  {
    id: 3,
    icon: deliveryIcon,
    title: 'Secure Delivery',
    description: 'Reliable shipping with secure packaging.',
  },
  {
    id: 4,
    icon: shieldIcon,
    title: 'Secure Checkout',
    description: 'Safe and convenient online payments.',
  },
];

const FeaturesSection = () => {
  return (
    <section className="features-section" id="features">
      <style>{`
        .features-section {
          background-color: #FFFFFF;
          padding: 90px 0 100px;
          width: 100%;
          position: relative;
          overflow: hidden;
        }

        .features-container {
          width: 100%;
          max-width: 1220px;
          margin: 0 auto;
          padding: 0 36px;
          box-sizing: border-box;
          text-align: center;
        }

        /* Header */
        .features-header {
          max-width: 640px;
          margin: 0 auto 62px;
        }

        .features-eyebrow {
          display: block;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: #E07A68;
          margin-bottom: 10px;
        }

        .features-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 3rem;
          font-weight: 600;
          color: #1D1510;
          line-height: 1.15;
          margin: 0;
        }

        .features-title span {
          color: #E87461;
        }

        /* 4-Column Grid */
        .features-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 32px;
          align-items: start;
        }

        .feature-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 16px 12px;
          border-radius: 18px;
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
          cursor: default;
        }

        .feature-item:hover {
          transform: translateY(-8px);
        }

        /* Circular Medallion Wrapper */
        .feature-medallion {
          position: relative;
          width: 82px;
          height: 82px;
          border-radius: 50%;
          background: radial-gradient(circle at 30% 30%, #FBF5EE 0%, #F4E9DC 100%);
          border: 1px solid rgba(212, 175, 55, 0.25);
          box-shadow: 0 10px 24px rgba(212, 175, 55, 0.12);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 22px;
          overflow: hidden;
          transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.45s ease,
                      border-color 0.35s ease;
        }

        .feature-medallion-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 50%;
          z-index: 0;
          opacity: 0.85;
        }

        .feature-item:hover .feature-medallion {
          transform: scale(1.08);
          box-shadow: 0 14px 30px rgba(212, 175, 55, 0.24);
          border-color: rgba(212, 175, 55, 0.6);
        }

        .feature-icon-img {
          position: relative;
          z-index: 1;
          width: 44px;
          height: 44px;
          object-fit: contain;
          mix-blend-mode: multiply;
          transition: transform 0.4s ease;
        }

        .feature-item:hover .feature-icon-img {
          transform: scale(1.08);
        }

        .feature-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 1.45rem;
          font-weight: 600;
          color: #1D1510;
          margin: 0 0 8px;
          transition: color 0.3s ease;
        }

        .feature-item:hover .feature-title {
          color: #E87461;
        }

        .feature-desc {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.82rem;
          color: #6E655F;
          line-height: 1.6;
          max-width: 220px;
          margin: 0 auto;
        }

        /* ================= RESPONSIVE BREAKPOINTS ================= */

        /* 1. Laptop (1024px - 1200px) */
        @media (max-width: 1200px) {
          .features-container {
            padding: 0 28px;
          }
          .features-grid {
            gap: 24px;
          }
        }

        /* 2. Tablet (768px - 992px) -> 2x2 Grid */
        @media (max-width: 992px) {
          .features-section {
            padding: 75px 0 85px;
          }
          .features-title {
            font-size: 2.55rem;
          }
          .features-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 32px 24px;
            max-width: 640px;
            margin: 0 auto;
          }
        }

        /* 3. Mobile Large (425px - 600px) */
        @media (max-width: 600px) {
          .features-section {
            padding: 60px 0 70px;
          }
          .features-container {
            padding: 0 20px;
          }
          .features-header {
            margin-bottom: 42px;
          }
          .features-title {
            font-size: 2.1rem;
          }
          .features-grid {
            grid-template-columns: 1fr;
            gap: 28px;
            max-width: 340px;
          }
          .feature-medallion {
            width: 74px;
            height: 74px;
            margin-bottom: 16px;
          }
          .feature-icon-img {
            width: 40px;
            height: 40px;
          }
        }

        /* 4. Mobile Medium (375px) */
        @media (max-width: 400px) {
          .features-container {
            padding: 0 16px;
          }
          .features-title {
            font-size: 1.9rem;
          }
          .feature-title {
            font-size: 1.35rem;
          }
          .feature-desc {
            font-size: 0.8rem;
          }
        }

        /* 5. Mobile Small (320px) */
        @media (max-width: 340px) {
          .features-container {
            padding: 0 12px;
          }
          .features-eyebrow {
            font-size: 0.65rem;
            letter-spacing: 2px;
          }
          .features-title {
            font-size: 1.7rem;
          }
          .feature-medallion {
            width: 68px;
            height: 68px;
          }
          .feature-icon-img {
            width: 36px;
            height: 36px;
          }
        }
      `}</style>

      <div className="features-container">
        {/* Header */}
        <div className="features-header reveal active">
          <span className="features-eyebrow">WHY CHOOSE ÉLORA?</span>
          <h2 className="features-title">
            The Details Make the <span>Difference.</span>
          </h2>
        </div>

        {/* 4 Features Grid */}
        <div className="features-grid">
          {featuresList.map((item, index) => (
            <div
              key={item.id}
              className="feature-item reveal active"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="feature-medallion">
                <img
                  src={medallionBg}
                  alt=""
                  className="feature-medallion-bg"
                />
                <img
                  src={item.icon}
                  alt={item.title}
                  className="feature-icon-img"
                />
              </div>

              <h3 className="feature-title">{item.title}</h3>
              <p className="feature-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;