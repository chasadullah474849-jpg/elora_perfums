import React from "react";

const FooterSection = () => {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        :root {
          --elora-gold: #c99a5b;
          --elora-bg-dark: #140d09;
          --text-ivory: #f9f6f3;
          --text-stone: #b8aea6;
          --font-serif: 'Cormorant Garamond', Georgia, serif;
          --font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .elora-complete-footer-wrapper {
          width: 100%;
          font-family: var(--font-sans);
          overflow-x: hidden;
          background-color: var(--elora-bg-dark);
        }

        .elora-container {
          max-width: 1220px;
          margin: 0 auto;
          padding: 0 32px;
          position: relative;
          z-index: 3;
        }

        @keyframes waveShimmer {
          0%, 100% {
            opacity: 0.85;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.015);
          }
        }

        /* ================= MAIN FOOTER ================= */
        .elora-main-footer {
          position: relative;
          background: radial-gradient(circle at 80% 90%, #2b1b11 0%, #140d09 65%);
          color: var(--text-ivory);
          padding: 72px 0 34px;
          overflow: hidden;
        }

        .golden-waves-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 1;
          animation: waveShimmer 8s ease-in-out infinite;
        }

        .footer-z {
          position: relative;
          z-index: 3;
        }

        .footer-columns-grid {
          display: grid;
          grid-template-columns: 1.45fr 1fr 1fr 1fr;
          gap: 0;
          padding-bottom: 52px;
        }

        .footer-col {
          padding: 0 28px;
        }

        .footer-col:first-child {
          padding-left: 0;
        }

        .footer-col:last-child {
          padding-right: 0;
        }

        /* Desktop/Laptop par saari divider lines show hongi */
        .with-divider {
          border-left: 1px solid rgba(201, 154, 91, 0.22);
        }

        .elora-brand-mark {
          display: inline-flex;
          flex-direction: column;
          text-decoration: none;
          color: #ffffff;
          margin-bottom: 18px;
        }

        .brand-title {
          font-family: var(--font-serif);
          font-size: 36px;
          font-weight: 600;
          letter-spacing: 2px;
          line-height: 1;
        }

        .brand-sub {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 9.5px;
          font-weight: 600;
          letter-spacing: 3.5px;
          color: var(--elora-gold);
          margin-top: 6px;
        }

        .gold-dash {
          display: inline-block;
          width: 24px;
          height: 1px;
          background-color: var(--elora-gold);
        }

        .brand-description {
          font-size: 13.5px;
          line-height: 1.7;
          color: var(--text-stone);
          max-width: 265px;
          margin: 0;
        }

        .col-heading {
          font-family: var(--font-serif);
          font-size: 20px;
          font-weight: 600;
          color: #ffffff;
          margin: 0 0 20px 0;
        }

        .col-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin: 0;
          padding: 0;
        }

        .col-list a {
          text-decoration: none;
          color: var(--text-stone);
          font-size: 13.5px;
          display: inline-block;
          transition: color 0.25s ease, transform 0.25s ease;
        }

        .col-list a:hover {
          color: var(--elora-gold);
          transform: translateX(5px);
        }

        /* Social Circles */
        .social-circles-row {
          display: flex;
          align-items: center;
          gap: 11px;
          flex-wrap: wrap;
        }

        .social-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .social-btn:hover {
          background-color: var(--elora-gold);
          border-color: var(--elora-gold);
          color: #140d09;
          transform: translateY(-4px);
        }

        /* Footer Bottom Bar */
        .footer-bottom-bar {
          border-top: 1px solid rgba(201, 154, 91, 0.22);
          padding-top: 26px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }

        .copyright-label {
          font-size: 12.5px;
          color: #968b83;
          margin: 0;
        }

        .payment-cards-group {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .card-pill {
          background: #ffffff;
          height: 28px;
          min-width: 46px;
          padding: 0 10px;
          border-radius: 4px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
          transition: transform 0.25s ease;
        }

        .card-pill:hover {
          transform: translateY(-2px);
        }

        .visa-pill span {
          color: #1a1f71;
          font-weight: 800;
          font-style: italic;
          font-size: 12.5px;
        }

        .circle-r,
        .circle-o {
          width: 13px;
          height: 13px;
          border-radius: 50%;
          display: inline-block;
        }
        .circle-r {
          background-color: #eb001b;
        }
        .circle-o {
          background-color: #f79e1b;
          margin-left: -5px;
          opacity: 0.92;
        }

        .paypal-pill {
          gap: 3px;
        }
        .p-bold {
          color: #003087;
          font-weight: 900;
          font-style: italic;
          font-size: 13px;
        }
        .p-name {
          color: #0079c1;
          font-weight: 700;
          font-size: 11px;
        }

        .apple-pill {
          color: #000000;
          gap: 2px;
          font-weight: 600;
          font-size: 11.5px;
        }

        /* =========================================================
           RESPONSIVE MEDIA QUERIES (LAPTOP, TABLET, MOBILE L / M / S)
           ========================================================= */

        /* Laptop (max-width: 1024px) */
        @media (max-width: 1024px) {
          .footer-col {
            padding: 0 18px;
          }
        }

        /* Tablet & All Mobile Screens (max-width: 768px) */
        /* Side wali lines remove, sirf Quick Links & Customer Care ke center mein line */
        @media (max-width: 768px) {
          .elora-main-footer {
            padding: 48px 0 28px;
          }
          .elora-container {
            padding: 0 22px;
          }
          .footer-columns-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 32px 0;
            padding-bottom: 36px;
          }
          .brand-col {
            grid-column: 1 / -1;
            padding: 0;
          }
          .brand-description {
            max-width: 100%;
          }
          .quick-links-col {
            padding: 0 16px 0 0;
            border-left: none;
          }
          .customer-care-col {
            padding: 0 0 0 18px;
            border-left: 1px solid rgba(201, 154, 91, 0.25);
          }
          .social-col {
            grid-column: 1 / -1;
            padding: 0;
            border-left: none;
          }
          .footer-bottom-bar {
            flex-direction: column;
            text-align: center;
            gap: 14px;
          }
        }

        /* Mobile Medium (max-width: 425px) */
        @media (max-width: 425px) {
          .elora-container {
            padding: 0 16px;
          }
          .footer-columns-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 26px 0;
          }
          .quick-links-col {
            padding: 0 12px 0 0;
            border-left: none;
          }
          .customer-care-col {
            padding: 0 0 0 14px;
            border-left: 1px solid rgba(201, 154, 91, 0.28);
          }
          .social-col {
            border-left: none;
          }
          .col-heading {
            font-size: 18px;
            margin-bottom: 14px;
          }
          .col-list {
            gap: 10px;
          }
          .col-list a {
            font-size: 13px;
          }
        }

        /* Mobile Small (max-width: 360px - including 320px screen) */
        @media (max-width: 360px) {
          .elora-container {
            padding: 0 14px;
          }
          .brand-title {
            font-size: 28px;
          }
          .footer-columns-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 24px 0;
          }
          .quick-links-col {
            padding: 0 10px 0 0;
            border-left: none;
          }
          .customer-care-col {
            padding: 0 0 0 12px;
            border-left: 1px solid rgba(201, 154, 91, 0.3);
          }
          .social-col {
            border-left: none;
          }
          .col-heading {
            font-size: 16.5px;
            margin-bottom: 12px;
          }
          .col-list {
            gap: 8px;
          }
          .col-list a {
            font-size: 12px;
          }
          .payment-cards-group {
            justify-content: center;
            gap: 6px;
          }
          .card-pill {
            min-width: 40px;
            padding: 0 7px;
            height: 26px;
          }
        }
      `}</style>

      <div className="elora-complete-footer-wrapper">
        {/* ================= MAIN FOOTER WITH GOLDEN WAVES ================= */}
        <footer className="elora-main-footer">
          <svg
            className="golden-waves-svg"
            viewBox="0 0 1440 500"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="goldWave1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f3c677" stopOpacity="0.85" />
                <stop offset="35%" stopColor="#c9934b" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#140d09" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="goldWave2" x1="100%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#f5cc82" stopOpacity="0.9" />
                <stop offset="45%" stopColor="#b8823c" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#140d09" stopOpacity="0" />
              </linearGradient>
              <filter id="glowBlur" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Top Left Sweeping Golden Curve */}
            <path
              d="M -50,120 Q 120,10 380,-10"
              fill="none"
              stroke="url(#goldWave1)"
              strokeWidth="4"
              filter="url(#glowBlur)"
            />
            <path
              d="M -50,135 Q 140,25 420,-10"
              fill="none"
              stroke="url(#goldWave1)"
              strokeWidth="1.5"
            />

            {/* Bottom Right Flowing Golden Waves */}
            <path
              d="M 550,510 C 850,470 1150,390 1490,260"
              fill="none"
              stroke="url(#goldWave2)"
              strokeWidth="5"
              filter="url(#glowBlur)"
            />
            <path
              d="M 650,510 C 920,480 1200,410 1490,295"
              fill="none"
              stroke="url(#goldWave2)"
              strokeWidth="2"
            />
          </svg>

          <div className="elora-container footer-z">
            <div className="footer-columns-grid">
              {/* Column 1: Brand */}
              <div className="footer-col brand-col">
                <a href="#top" className="elora-brand-mark">
                  <span className="brand-title">ÉLORA.</span>
                  <span className="brand-sub">
                    <i className="gold-dash"></i> PARFUMS
                  </span>
                </a>
                <p className="brand-description">
                  The art of fine fragrance. Discover scents that become a part of
                  your story.
                </p>
              </div>

              {/* Column 2: Quick Links */}
              <div className="footer-col links-col quick-links-col with-divider">
                <h4 className="col-heading">Quick Links</h4>
                <ul className="col-list">
                  <li><a href="#home">Home</a></li>
                  <li><a href="#shop">Shop All</a></li>
                  <li><a href="#collections">Collections</a></li>
                  <li><a href="#story">Our Story</a></li>
                  <li><a href="#contact">Contact</a></li>
                </ul>
              </div>

              {/* Column 3: Customer Care */}
              <div className="footer-col links-col customer-care-col with-divider">
                <h4 className="col-heading">Customer Care</h4>
                <ul className="col-list">
                  <li><a href="#shipping">Shipping & Delivery</a></li>
                  <li><a href="#returns">Returns</a></li>
                  <li><a href="#faqs">FAQs</a></li>
                  <li><a href="#privacy">Privacy Policy</a></li>
                  <li><a href="#terms">Terms & Conditions</a></li>
                </ul>
              </div>

              {/* Column 4: Follow Us */}
              <div className="footer-col social-col with-divider">
                <h4 className="col-heading">Follow Us</h4>
                <div className="social-circles-row">
                  <a href="#instagram" aria-label="Instagram" className="social-btn">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                    </svg>
                  </a>
                  <a href="#facebook" aria-label="Facebook" className="social-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V7.05c0-1.05.29-1.73 1.76-1.73z" />
                    </svg>
                  </a>
                  <a href="#tiktok" aria-label="TikTok" className="social-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                    </svg>
                  </a>
                  <a href="#youtube" aria-label="YouTube" className="social-btn">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Footer Bottom Copyright & Payment Icons */}
            <div className="footer-bottom-bar">
              <p className="copyright-label">
                © 2026 ÉLORA PARFUMS. All Rights Reserved.
              </p>

              <div className="payment-cards-group">
                <div className="card-pill visa-pill" title="Visa">
                  <span>VISA</span>
                </div>

                <div className="card-pill mc-pill" title="Mastercard">
                  <span className="circle-r"></span>
                  <span className="circle-o"></span>
                </div>

                <div className="card-pill paypal-pill" title="PayPal">
                  <span className="p-bold">P</span>
                  <span className="p-name">PayPal</span>
                </div>

                <div className="card-pill apple-pill" title="Apple Pay">
                  <svg width="11" height="13" viewBox="0 0 170 170" fill="currentColor">
                    <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.13-1.9-14.34-6.08-3.69-3.03-7.61-7.82-11.77-14.37-5.06-7.92-9.24-16.95-12.53-27.1-3.29-10.15-4.94-19.86-4.94-29.13 0-11.22 2.82-20.47 8.46-27.76 5.64-7.29 12.76-11.05 21.37-11.28 4.69 0 10.02 1.37 15.98 4.11 5.96 2.74 9.79 4.14 11.48 4.2 1.35 0 5.56-1.63 12.64-4.88 7.08-3.25 13.06-4.63 17.93-4.14 13.45 1.08 23.56 6.36 30.33 15.84-12.01 7.29-17.92 17.34-17.73 30.15.17 10.07 3.93 18.44 11.28 25.12 4.86 4.46 10.56 7.36 17.1 8.71-1.39 4.41-2.97 8.66-4.74 12.75zM119.22 31.01c0 7.98-2.92 15.42-8.76 22.31-7.04 8.21-15.56 12.95-24.81 12.2-.15-.98-.23-2.04-.23-3.18 0-7.66 3.32-15.84 9.21-22.52 2.94-3.37 6.68-6.17 11.22-8.4 4.53-2.22 8.83-3.45 12.9-3.69.31 1.13.47 2.22.47 3.28z" />
                  </svg>
                  <span>Pay</span>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default FooterSection;