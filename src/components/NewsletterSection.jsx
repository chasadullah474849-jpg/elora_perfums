import React, { useState } from 'react';
import newsletterBg from '../assets/image 68.png';

const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <section className="newsletter-section" id="newsletter">
      <style>{`
        .newsletter-section {
          position: relative;
          width: 100%;
          min-height: 430px;
          display: flex;
          align-items: center;
          background-color: #F6ECE4;
          overflow: hidden;
          padding: 85px 0;
          box-sizing: border-box;
        }

        .newsletter-bg-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: right center;
          z-index: 0;
          pointer-events: none;
          transition: transform 8s ease-out;
        }

        .newsletter-section:hover .newsletter-bg-img {
          transform: scale(1.03);
        }

        .newsletter-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            rgba(248, 239, 232, 0.88) 0%,
            rgba(248, 239, 232, 0.45) 48%,
            rgba(248, 239, 232, 0) 75%
          );
          z-index: 1;
          pointer-events: none;
        }

        .newsletter-container {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 48px;
          box-sizing: border-box;
          display: flex;
          justify-content: flex-start;
        }

        .newsletter-content {
          max-width: 470px;
          text-align: left;
        }

        .newsletter-eyebrow {
          display: block;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: #D49A5A;
          margin-bottom: 10px;
        }

        .newsletter-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 2.95rem;
          font-weight: 600;
          color: #1D1510;
          line-height: 1.15;
          margin: 0 0 14px;
        }

        .newsletter-title span {
          color: #D49A5A;
        }

        .newsletter-desc {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.92rem;
          color: #5E554F;
          line-height: 1.65;
          margin: 0 0 28px;
          max-width: 410px;
        }

        .newsletter-form {
          display: flex;
          align-items: center;
          background: #FFFFFF;
          border-radius: 50px;
          padding: 6px 6px 6px 20px;
          box-shadow: 0 14px 34px rgba(28, 18, 12, 0.08);
          border: 1px solid rgba(212, 154, 90, 0.22);
          max-width: 435px;
          transition: box-shadow 0.35s ease, border-color 0.35s ease, transform 0.35s ease;
        }

        .newsletter-form:focus-within {
          box-shadow: 0 18px 40px rgba(212, 154, 90, 0.18);
          border-color: #D49A5A;
          transform: translateY(-2px);
        }

        .newsletter-input-group {
          display: flex;
          align-items: center;
          gap: 10px;
          flex: 1;
          min-width: 0;
        }

        .newsletter-mail-icon {
          color: #A89E96;
          flex-shrink: 0;
        }

        .newsletter-input {
          border: none;
          outline: none;
          background: transparent;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.85rem;
          color: #1D1510;
          width: 100%;
        }

        .newsletter-input::placeholder {
          color: #9C928B;
        }

        .newsletter-submit-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background-color: #D49A5A;
          color: #FFFFFF;
          border: none;
          border-radius: 50px;
          padding: 12px 24px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.84rem;
          font-weight: 600;
          cursor: pointer;
          flex-shrink: 0;
          box-shadow: 0 6px 18px rgba(212, 154, 90, 0.35);
          transition: all 0.35s ease;
        }

        .newsletter-submit-btn:hover {
          background-color: #C28646;
          transform: translateY(-1px);
          box-shadow: 0 10px 24px rgba(212, 154, 90, 0.45);
        }

        .newsletter-submit-btn .arrow-icon {
          display: inline-block;
          transition: transform 0.3s ease;
        }

        .newsletter-submit-btn:hover .arrow-icon {
          transform: translateX(4px);
        }

        .newsletter-success {
          margin-top: 12px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.84rem;
          font-weight: 600;
          color: #2E7D32;
          animation: fadeInUp 0.4s ease;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* 1. Laptop (1024px - 1200px) */
        @media (max-width: 1200px) {
          .newsletter-container { padding: 0 36px; }
          .newsletter-title { font-size: 2.65rem; }
        }

        /* 2. Tablet (768px - 992px) */
        @media (max-width: 992px) {
          .newsletter-section { min-height: 380px; padding: 70px 0; }
          .newsletter-overlay {
            background: linear-gradient(
              90deg,
              rgba(248, 239, 232, 0.94) 0%,
              rgba(248, 239, 232, 0.78) 58%,
              rgba(248, 239, 232, 0.25) 100%
            );
          }
          .newsletter-title { font-size: 2.35rem; }
        }

        /* 3. Mobile Large (425px - 600px) */
        @media (max-width: 600px) {
          .newsletter-section { min-height: auto; padding: 60px 0; }
          .newsletter-container { padding: 0 20px; }
          .newsletter-overlay { background: rgba(248, 239, 232, 0.88); }
          .newsletter-title { font-size: 2.05rem; }
          .newsletter-desc { font-size: 0.86rem; margin-bottom: 22px; }
          .newsletter-form { padding: 5px 5px 5px 16px; }
          .newsletter-submit-btn { padding: 10px 18px; font-size: 0.8rem; }
        }

        /* 4. Mobile Medium (375px) */
        @media (max-width: 400px) {
          .newsletter-container { padding: 0 16px; }
          .newsletter-title { font-size: 1.85rem; }
          .newsletter-form {
            flex-direction: column;
            align-items: stretch;
            border-radius: 18px;
            padding: 12px;
            gap: 10px;
            background: rgba(255, 255, 255, 0.96);
          }
          .newsletter-input-group { padding: 4px 6px; }
          .newsletter-submit-btn { width: 100%; justify-content: center; padding: 11px 18px; }
        }

        /* 5. Mobile Small (320px) */
        @media (max-width: 340px) {
          .newsletter-container { padding: 0 12px; }
          .newsletter-eyebrow { font-size: 0.64rem; letter-spacing: 2px; }
          .newsletter-title { font-size: 1.65rem; }
          .newsletter-desc { font-size: 0.8rem; }
        }
      `}</style>

      {/* Full-Bleed Silk & Perfume Banner */}
      <img
        src={newsletterBg}
        alt="Stay Close to the Scent"
        className="newsletter-bg-img"
      />
      <div className="newsletter-overlay" />

      <div className="newsletter-container">
        <div className="newsletter-content reveal active">
          <span className="newsletter-eyebrow">A LITTLE LUXURY IN YOUR INBOX</span>
          <h2 className="newsletter-title">
            Stay Close to the <span>Scent.</span>
          </h2>
          <p className="newsletter-desc">
            Be the first to discover new arrivals, exclusive collections, and
            special offers.
          </p>

          <form className="newsletter-form" onSubmit={handleSubmit}>
            <div className="newsletter-input-group">
              <svg
                className="newsletter-mail-icon"
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="newsletter-input"
              />
            </div>

            <button type="submit" className="newsletter-submit-btn">
              Subscribe <span className="arrow-icon">→</span>
            </button>
          </form>

          {subscribed && (
            <p className="newsletter-success">
              Thank you for subscribing to ÉLORA Parfums!
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;