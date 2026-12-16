import React from 'react';
import amberImg from '../assets/image 58.png';
import floraImg from '../assets/image 59.png';
import noirImg from '../assets/image 60.png';
import roseImg from '../assets/image 61.png';

const signatureProducts = [
  {
    id: 1,
    name: 'Amber Essence',
    notes: 'Warm • Woody • Sensual',
    price: '$89',
    image: amberImg,
    featured: false,
  },
  {
    id: 2,
    name: 'Flora Bloom',
    notes: 'Floral • Fresh • Elegant',
    price: '$75',
    image: floraImg,
    featured: true,
  },
  {
    id: 3,
    name: 'Noir Intense',
    notes: 'Dark • Spicy • Bold',
    price: '$99',
    image: noirImg,
    featured: false,
  },
  {
    id: 4,
    name: 'Rose Élixir',
    notes: 'Rose • Musk • Soft',
    price: '$85',
    image: roseImg,
    featured: false,
  },
];

const SignatureScents = () => {
  return (
    <section className="signature-section" id="signature">
      <style>{`
        .signature-section {
          background-color: #FFFFFF;
          padding: 90px 0 100px;
          width: 100%;
          position: relative;
          overflow: hidden;
        }

        .signature-container {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 36px;
          box-sizing: border-box;
        }

        .signature-header {
          text-align: center;
          max-width: 650px;
          margin: 0 auto 55px;
        }

        .signature-eyebrow {
          display: block;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: #E07A68;
          margin-bottom: 10px;
        }

        .signature-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 3rem;
          font-weight: 600;
          color: #1D1510;
          line-height: 1.15;
          margin: 0 0 12px;
        }

        .signature-title span {
          color: #E87461;
        }

        .signature-subtitle {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.95rem;
          color: #6E655F;
          line-height: 1.6;
          margin: 0;
        }

        .signature-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 26px;
          align-items: stretch;
        }

        .scent-card {
          background: #FFFFFF;
          border-radius: 18px;
          padding: 22px 18px 28px;
          text-align: center;
          border: 1px solid rgba(29, 21, 16, 0.06);
          box-shadow: 0 6px 24px rgba(28, 18, 12, 0.03);
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.4s cubic-bezier(0.22, 1, 0.36, 1),
                      border-color 0.35s ease;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .scent-card.featured-card {
          box-shadow: 0 18px 42px rgba(28, 18, 12, 0.09);
          border-color: rgba(232, 116, 97, 0.22);
        }

        .scent-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 24px 50px rgba(28, 18, 12, 0.13);
          border-color: rgba(212, 175, 55, 0.45);
        }

        .scent-img-wrapper {
          width: 100%;
          height: 230px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
          overflow: hidden;
          border-radius: 12px;
        }

        .scent-bottle-img {
          width: auto;
          height: 210px;
          max-width: 100%;
          object-fit: contain;
          transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
          filter: drop-shadow(0 10px 16px rgba(28, 18, 12, 0.12));
        }

        .scent-card:hover .scent-bottle-img {
          transform: scale(1.07) translateY(-4px);
        }

        .scent-info {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .scent-name {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 1.42rem;
          font-weight: 600;
          color: #1D1510;
          margin: 0 0 6px;
          transition: color 0.3s ease;
        }

        .scent-card:hover .scent-name {
          color: #E87461;
        }

        .scent-notes {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.78rem;
          color: #8A817C;
          margin: 0 0 10px;
        }

        .scent-price {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 1.05rem;
          font-weight: 700;
          color: #E87461;
        }

        .signature-cta {
          text-align: center;
          margin-top: 48px;
        }

        .signature-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background-color: #F26B5B;
          color: #FFFFFF;
          text-decoration: none;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.88rem;
          font-weight: 600;
          padding: 13px 30px;
          border-radius: 50px;
          box-shadow: 0 10px 24px rgba(242, 107, 91, 0.32);
          transition: all 0.35s ease;
        }

        .signature-btn:hover {
          background-color: #E05848;
          transform: translateY(-3px);
          box-shadow: 0 14px 30px rgba(242, 107, 91, 0.42);
        }

        .signature-btn .arrow-icon {
          display: inline-block;
          transition: transform 0.3s ease;
        }

        .signature-btn:hover .arrow-icon {
          transform: translateX(5px);
        }

        /* Laptop */
        @media (max-width: 1200px) {
          .signature-container {
            padding: 0 28px;
          }
          .signature-grid {
            gap: 20px;
          }
          .scent-img-wrapper {
            height: 205px;
          }
          .scent-bottle-img {
            height: 190px;
          }
        }

        /* Tablet */
        @media (max-width: 992px) {
          .signature-section {
            padding: 75px 0 85px;
          }
          .signature-title {
            font-size: 2.5rem;
          }
          .signature-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 24px;
            max-width: 680px;
            margin: 0 auto;
          }
          .scent-img-wrapper {
            height: 220px;
          }
          .scent-bottle-img {
            height: 200px;
          }
        }

        /* Mobile Large */
        @media (max-width: 600px) {
          .signature-section {
            padding: 60px 0 70px;
          }
          .signature-container {
            padding: 0 20px;
          }
          .signature-title {
            font-size: 2.1rem;
          }
          .signature-grid {
            grid-template-columns: 1fr;
            gap: 20px;
            max-width: 360px;
          }
        }

        /* Mobile Medium */
        @media (max-width: 400px) {
          .signature-container {
            padding: 0 16px;
          }
          .signature-title {
            font-size: 1.9rem;
          }
          .scent-img-wrapper {
            height: 195px;
          }
          .scent-bottle-img {
            height: 180px;
          }
        }

        /* Mobile Small */
        @media (max-width: 340px) {
          .signature-container {
            padding: 0 12px;
          }
          .signature-title {
            font-size: 1.7rem;
          }
          .scent-img-wrapper {
            height: 175px;
          }
          .scent-bottle-img {
            height: 160px;
          }
        }
      `}</style>

      <div className="signature-container">
        {/* Section Header */}
        <div className="signature-header reveal active">
          <span className="signature-eyebrow">CURATED FOR YOU</span>
          <h2 className="signature-title">
            Discover Our <span>Signature Scents</span>
          </h2>
          <p className="signature-subtitle">
            Explore fragrances designed for every mood, moment, and personality.
          </p>
        </div>

        {/* 4-Column Product Grid */}
        <div className="signature-grid">
          {signatureProducts.map((item, index) => (
            <div
              key={item.id}
              className={`scent-card reveal active ${item.featured ? 'featured-card' : ''}`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="scent-img-wrapper">
                <img
                  src={item.image}
                  alt={item.name}
                  className="scent-bottle-img"
                />
              </div>

              <div className="scent-info">
                <h3 className="scent-name">{item.name}</h3>
                <p className="scent-notes">{item.notes}</p>
                <span className="scent-price">{item.price}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Button */}
        <div className="signature-cta reveal active">
          <a href="#collections" className="signature-btn">
            View All Fragrances <span className="arrow-icon">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default SignatureScents;