import React, { useState, useEffect } from 'react';
import heroImg from '../assets/hero55.png';

const FRAGRANCE_CATALOG = [
  { id: 1, name: 'Amber Essence', category: 'Unisex • Eau de Parfum', price: 145 },
  { id: 2, name: 'Noir Intense', category: 'For Him • Woody Spice', price: 160 },
  { id: 3, name: 'Rosé Élixir', category: 'For Her • Floral Musk', price: 155 },
  { id: 4, name: 'Velvet Oud', category: 'Signature • Oriental', price: 185 },
];

const HeroSection = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Amber Essence (100ml)', price: 145, qty: 1 },
    { id: 2, name: 'Noir Intense (50ml)', price: 120, qty: 1 },
  ]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setCartOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const openSearch = () => {
    setCartOpen(false);
    setMenuOpen(false);
    setSearchOpen(true);
  };

  const openCart = () => {
    setSearchOpen(false);
    setMenuOpen(false);
    setCartOpen(true);
  };

  const updateQty = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: Math.max(0, item.qty + delta) } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const addToCartFromSearch = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { id: product.id, name: `${product.name} (100ml)`, price: product.price, qty: 1 }];
    });
    setSearchOpen(false);
    setCartOpen(true);
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const cartSubtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  const filteredProducts = FRAGRANCE_CATALOG.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
          overflow-x: hidden;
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

        /* ================= NAVBAR (DESKTOP UNCHANGED) ================= */
        .navbar {
          position: relative;
          z-index: 30;
          padding: 24px 0;
        }

        .navbar.menu-active {
          z-index: 95;
        }

        .nav-container {
          width: 100%;
          max-width: 1360px;
          margin: 0 auto;
          padding: 0 48px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-sizing: border-box;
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

        .mobile-drawer-header,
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
          position: relative;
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

        .icon-btn:hover,
        .icon-btn.active {
          background: #e28576;
          border-color: #e28576;
        }

        .cart-badge {
          position: absolute;
          top: -4px;
          right: -4px;
          background: #e28576;
          color: #ffffff;
          font-size: 10px;
          font-weight: 700;
          min-width: 17px;
          height: 17px;
          padding: 0 4px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: 1.5px solid #120a06;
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

        /* ================= SHARED BACKDROP (NO BLUR) ================= */
        .overlay-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(10, 5, 3, 0.62);
          z-index: 80;
          animation: fadeIn 0.25s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        /* ================= SEARCH BAR MODAL OVERLAY ================= */
        .search-overlay-panel {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          background: linear-gradient(180deg, #1b100a 0%, #120a06 100%);
          border-bottom: 1px solid rgba(226, 133, 118, 0.28);
          padding: 28px 24px 32px;
          z-index: 100;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.65);
          animation: slideDown 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }

        @keyframes slideDown {
          from { transform: translateY(-100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        .search-panel-inner {
          max-width: 760px;
          margin: 0 auto;
        }

        .search-input-row {
          display: flex;
          align-items: center;
          gap: 12px;
          background: rgba(255, 255, 255, 0.07);
          border: 1px solid rgba(226, 133, 118, 0.45);
          border-radius: 999px;
          padding: 10px 18px;
        }

        .search-input-row input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: #ffffff;
          font-size: 15px;
          font-family: inherit;
          min-width: 0;
        }

        .search-input-row input::placeholder {
          color: rgba(255, 255, 255, 0.5);
        }

        .close-overlay-btn {
          background: rgba(255, 255, 255, 0.1);
          border: none;
          color: #ffffff;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          flex-shrink: 0;
          transition: background 0.2s ease;
        }

        .close-overlay-btn:hover {
          background: #e28576;
        }

        .search-results-list {
          margin-top: 18px;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }

        .search-result-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 12px 16px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          transition: border-color 0.25s ease;
        }

        .search-result-card:hover {
          border-color: rgba(226, 133, 118, 0.45);
        }

        .search-item-info h4 {
          margin: 0 0 3px;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 18px;
          color: #ffffff;
        }

        .search-item-info span {
          font-size: 12px;
          color: rgba(255, 255, 255, 0.62);
        }

        .search-add-btn {
          background: #e28576;
          color: #ffffff;
          border: none;
          border-radius: 999px;
          padding: 7px 14px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
        }

        .search-add-btn:hover {
          background: #d17060;
        }

        /* ================= SLIDE-OUT CART DRAWER ================= */
        .cart-drawer {
          position: fixed;
          top: 0;
          right: 0;
          width: 390px;
          max-width: 100vw;
          height: 100dvh;
          background: #170d08;
          border-left: 1px solid rgba(226, 133, 118, 0.25);
          z-index: 105;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          box-shadow: -18px 0 48px rgba(0, 0, 0, 0.65);
          animation: slideLeft 0.32s cubic-bezier(0.22, 1, 0.36, 1);
          box-sizing: border-box;
        }

        @keyframes slideLeft {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }

        .cart-drawer-header {
          padding: 24px 24px 18px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .cart-drawer-header h3 {
          margin: 0;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 26px;
          color: #ffffff;
        }

        .cart-items-body {
          flex: 1;
          overflow-y: auto;
          padding: 20px 24px;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .cart-item-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 14px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .cart-item-details h4 {
          margin: 0 0 4px;
          font-size: 15px;
          color: #ffffff;
        }

        .cart-item-details p {
          margin: 0;
          font-size: 13px;
          color: #e28576;
          font-weight: 600;
        }

        .cart-qty-controls {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.07);
          border-radius: 999px;
          padding: 4px 10px;
        }

        .qty-btn {
          background: transparent;
          border: none;
          color: #ffffff;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          padding: 0 4px;
        }

        .qty-btn:hover {
          color: #e28576;
        }

        .cart-drawer-footer {
          padding: 20px 24px 26px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          background: #120a06;
        }

        .cart-subtotal-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
          font-size: 15px;
          color: rgba(255, 255, 255, 0.85);
        }

        .cart-subtotal-row strong {
          font-size: 20px;
          color: #ffffff;
        }

        .checkout-full-btn {
          width: 100%;
          border: none;
          cursor: pointer;
          box-sizing: border-box;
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
          box-sizing: border-box;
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
          box-sizing: border-box;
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
          box-sizing: border-box;
        }

        .btn-white:hover {
          background-color: #ffffff;
          transform: translateY(-2px);
        }

        /* =========================================================
           TABLET & MOBILE NAVBAR DRAWER (max-width: 992px ONLY)
           ========================================================= */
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
            width: 280px;
            max-width: 82vw;
            height: 100dvh;
            background: #180e09;
            flex-direction: column;
            align-items: stretch;
            justify-content: flex-start;
            padding: 24px 24px 36px;
            gap: 0;
            transition: right 0.35s cubic-bezier(0.22, 1, 0.36, 1);
            border-left: 1px solid rgba(226, 133, 118, 0.25);
            box-shadow: -16px 0 42px rgba(0, 0, 0, 0.78);
            z-index: 100;
            box-sizing: border-box;
            overflow-y: auto;
          }

          .nav-links.open {
            right: 0;
          }

          .mobile-drawer-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding-bottom: 18px;
            margin-bottom: 12px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          }

          .mobile-drawer-brand {
            font-family: 'Cormorant Garamond', Georgia, serif;
            font-size: 24px;
            font-weight: 700;
            letter-spacing: 2px;
            color: #ffffff;
          }

          .mobile-drawer-close {
            background: rgba(255, 255, 255, 0.08);
            border: 1px solid rgba(255, 255, 255, 0.18);
            color: #ffffff;
            width: 34px;
            height: 34px;
            border-radius: 50%;
            font-size: 14px;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            justify-content: center;
          }

          .mobile-drawer-close:hover {
            background: #e28576;
            border-color: #e28576;
          }

          .nav-links li:not(.mobile-drawer-header):not(.mobile-drawer-cta) a {
            display: block;
            padding: 13px 4px;
            font-size: 15.5px;
            color: #ffffff;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          }

          .nav-links li:not(.mobile-drawer-header):not(.mobile-drawer-cta) a:hover {
            color: #e28576;
            padding-left: 8px;
          }

          .mobile-drawer-cta {
            display: block;
            margin-top: 22px;
            width: 100%;
          }

          .mobile-drawer-cta .btn-coral {
            width: 100%;
            padding: 13px 20px;
            font-size: 14px;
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

          .search-results-list {
            grid-template-columns: 1fr;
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

      {/* Backdrop for Mobile Menu, Search, or Cart */}
      {(menuOpen || searchOpen || cartOpen) && (
        <div
          className="overlay-backdrop"
          onClick={() => {
            setMenuOpen(false);
            setSearchOpen(false);
            setCartOpen(false);
          }}
        />
      )}

      {/* ================= SEARCH BAR OVERLAY ================= */}
      {searchOpen && (
        <div className="search-overlay-panel" role="dialog" aria-label="Search Fragrances">
          <div className="search-panel-inner">
            <div className="search-input-row">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#e28576" strokeWidth="2.3">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search perfumes (e.g., Amber Essence, Noir Intense, Rosé)..."
              />
              <button
                type="button"
                className="close-overlay-btn"
                onClick={() => setSearchOpen(false)}
                aria-label="Close Search"
              >
                ✕
              </button>
            </div>

            <div className="search-results-list">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((item) => (
                  <div key={item.id} className="search-result-card">
                    <div className="search-item-info">
                      <h4>{item.name}</h4>
                      <span>{item.category} • ${item.price}</span>
                    </div>
                    <button
                      type="button"
                      className="search-add-btn"
                      onClick={() => addToCartFromSearch(item)}
                    >
                      + Add
                    </button>
                  </div>
                ))
              ) : (
                <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '14px', margin: '8px 0 0' }}>
                  No fragrances found matching "{searchQuery}".
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================= CART DRAWER OVERLAY ================= */}
      {cartOpen && (
        <aside className="cart-drawer" role="dialog" aria-label="Shopping Cart">
          <div className="cart-drawer-header">
            <h3>Your Bag ({totalCartCount})</h3>
            <button
              type="button"
              className="close-overlay-btn"
              onClick={() => setCartOpen(false)}
              aria-label="Close Cart"
            >
              ✕
            </button>
          </div>

          <div className="cart-items-body">
            {cartItems.length > 0 ? (
              cartItems.map((item) => (
                <div key={item.id} className="cart-item-row">
                  <div className="cart-item-details">
                    <h4>{item.name}</h4>
                    <p>${item.price * item.qty}</p>
                  </div>
                  <div className="cart-qty-controls">
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => updateQty(item.id, -1)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => updateQty(item.id, 1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '14px', textAlign: 'center', marginTop: '40px' }}>
                Your shopping bag is currently empty.
              </p>
            )}
          </div>

          <div className="cart-drawer-footer">
            <div className="cart-subtotal-row">
              <span>Subtotal</span>
              <strong>${cartSubtotal}</strong>
            </div>
            <button
              type="button"
              className="btn-coral checkout-full-btn"
              onClick={() => setCartOpen(false)}
            >
              Proceed to Checkout →
            </button>
          </div>
        </aside>
      )}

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
        <nav className={`navbar ${menuOpen ? 'menu-active' : ''}`}>
          <div className="nav-container">
            <a href="#home" className="brand-logo">
              <span className="logo-main">ÉLORA.</span>
              <span className="logo-sub">PARFUMS</span>
            </a>

            <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
              <li className="mobile-drawer-header">
                <span className="mobile-drawer-brand">ÉLORA.</span>
                <button
                  type="button"
                  className="mobile-drawer-close"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close Menu"
                >
                  ✕
                </button>
              </li>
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
              <button
                type="button"
                className={`icon-btn ${searchOpen ? 'active' : ''}`}
                onClick={openSearch}
                aria-label="Search"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </button>

              <button
                type="button"
                className={`icon-btn ${cartOpen ? 'active' : ''}`}
                onClick={openCart}
                aria-label="Cart"
              >
                <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1.003 1.003 0 0 0 20 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
                </svg>
                {totalCartCount > 0 && (
                  <span className="cart-badge">{totalCartCount}</span>
                )}
              </button>

              <a href="#signature" className="btn-coral nav-shop-btn">Shop Now →</a>

              <button
                type="button"
                className="mobile-menu-toggle"
                onClick={() => setMenuOpen(true)}
                aria-label="Open Menu"
              >
                ☰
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