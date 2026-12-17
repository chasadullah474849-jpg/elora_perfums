import React, { useEffect, useState } from 'react';

const LuxuryAnimations = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [loaderVisible, setLoaderVisible] = useState(true);
  const [loaderFading, setLoaderFading] = useState(false);

  const catalogProducts = [
    { name: 'Amber Essence', notes: 'Warm • Woody • Sensual', price: 89, theme: 'amber' },
    { name: 'Flora Bloom', notes: 'Floral • Fresh • Elegant', price: 75, theme: 'pink' },
    { name: 'Noir Intense', notes: 'Dark • Spicy • Bold', price: 99, theme: 'noir' },
    { name: 'Rose Élixir', notes: 'Rose • Musk • Soft', price: 85, theme: 'pink' },
    { name: 'Velvet Oud', notes: 'Smoked Agarwood • Saffron', price: 110, theme: 'amber' },
  ];

  // Detect fragrance color theme (Black/Noir, Pink/Rose, or Yellow/Amber)
  const detectScentTheme = (text = '', index = 0) => {
    const t = text.toLowerCase();
    if (t.includes('noir') || t.includes('for him') || t.includes('dark') || t.includes('oud')) {
      return 'noir';
    }
    if (t.includes('flora') || t.includes('rose') || t.includes('for her') || t.includes('pink')) {
      return 'pink';
    }
    if (t.includes('amber') || t.includes('yellow') || t.includes('gold') || t.includes('stay close')) {
      return 'amber';
    }
    const cycle = ['amber', 'pink', 'noir', 'pink'];
    return cycle[index % cycle.length];
  };

  // Luxury Perfume Logo Preloader lifecycle
  useEffect(() => {
    const fadeTimer = setTimeout(() => setLoaderFading(true), 1750);
    const hideTimer = setTimeout(() => setLoaderVisible(false), 2350);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  // Find the real cart icon/button inside the existing Navbar
  const findNavbarCartElement = () => {
    const nav = document.querySelector('nav, .navbar, header');
    if (!nav) return null;

    const explicit = nav.querySelector(
      '[aria-label*="cart" i], [aria-label*="bag" i], [class*="cart" i], [class*="bag" i]'
    );
    if (explicit) return explicit;

    const iconBtns = Array.from(nav.querySelectorAll('button, a'));
    return (
      iconBtns.find((el) => {
        const hasSvg = el.querySelector('svg');
        const txt = el.textContent.trim();
        return hasSvg && (/^\d+$/.test(txt) || txt === '');
      }) || iconBtns[iconBtns.length - 1]
    );
  };

  // Airplane 3D Flight directly into the Navbar Cart Icon
  const triggerAirplaneFly = (cardEl) => {
    const imgEl = cardEl.querySelector('img');
    const sourceRect = (imgEl || cardEl).getBoundingClientRect();

    const navCartTarget = findNavbarCartElement();
    const targetRect = navCartTarget
      ? navCartTarget.getBoundingClientRect()
      : { left: window.innerWidth - 90, top: 24, width: 36, height: 36 };

    const flyer = document.createElement('div');
    flyer.className = 'lux-airplane-flyer';
    flyer.style.left = `${sourceRect.left + sourceRect.width / 2 - 34}px`;
    flyer.style.top = `${sourceRect.top + sourceRect.height / 2 - 34}px`;

    if (imgEl && imgEl.src) {
      flyer.innerHTML = `<img src="${imgEl.src}" alt="" /><span class="lux-jet-trail">✈</span>`;
    } else {
      flyer.innerHTML = `<span class="lux-jet-icon">✈</span>`;
    }

    document.body.appendChild(flyer);

    const deltaX =
      targetRect.left + targetRect.width / 2 - (sourceRect.left + sourceRect.width / 2);
    const deltaY =
      targetRect.top + targetRect.height / 2 - (sourceRect.top + sourceRect.height / 2);

    const anim = flyer.animate(
      [
        {
          transform: 'translate3d(0px, 0px, 0) scale(1) rotate(0deg) rotateY(0deg)',
          opacity: 1,
        },
        {
          transform: `translate3d(${deltaX * 0.25}px, -100px, 0) scale(1.2) rotate(-22deg) rotateY(180deg)`,
          opacity: 1,
          offset: 0.34,
        },
        {
          transform: `translate3d(${deltaX * 0.7}px, ${deltaY * 0.52 - 55}px, 0) scale(0.72) rotate(16deg) rotateY(360deg)`,
          opacity: 0.95,
          offset: 0.72,
        },
        {
          transform: `translate3d(${deltaX}px, ${deltaY}px, 0) scale(0.16) rotate(32deg) rotateY(540deg)`,
          opacity: 0.1,
        },
      ],
      {
        duration: 980,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        fill: 'forwards',
      }
    );

    anim.onfinish = () => {
      flyer.remove();
      if (navCartTarget) {
        navCartTarget.classList.remove('lux-cart-bounce');
        void navCartTarget.offsetWidth;
        navCartTarget.classList.add('lux-cart-bounce');

        const nativeBtn = cardEl.querySelector('button:not(.lux-add-to-cart-btn)');
        if (nativeBtn) {
          nativeBtn.click();
        }
      }
    };
  };

  useEffect(() => {
    const rootApp = document.querySelector('.app-wrapper') || document.body;
    const eventCleanups = [];

    // =========================================================
    // 1. ANIMATE NAVBAR & HERO SECTION (DESKTOP + MOBILE)
    // =========================================================
    const navContainers = rootApp.querySelectorAll('nav, .navbar, header nav');
    navContainers.forEach((nav) => {
      nav.classList.add('lux-nav-live');
      nav.style.overflow = 'visible';

      const navItems = Array.from(nav.querySelectorAll('a, button, svg'));
      navItems.forEach((item, idx) => {
        if (!item.closest('.lux-dropdown-menu')) {
          item.classList.add('lux-nav-item-animated');
          item.style.setProperty('--nav-idx', String(idx));
        }
      });
    });

    const heroSection = rootApp.querySelector('#home, .hero-wrapper, header');
    if (heroSection) {
      heroSection.classList.add('lux-hero-animated-stage');

      const heroImgs = Array.from(heroSection.querySelectorAll('img'));
      heroImgs.forEach((img, idx) => {
        const isFullBg =
          img.classList.contains('hero-bg-image') ||
          img.offsetWidth > window.innerWidth * 0.65;
        if (isFullBg) {
          img.classList.add('lux-hero-bg-360-motion');
        } else {
          img.classList.add('lux-upright-pause-360-spin');
          img.style.animationDelay = `${idx * 0.4}s`;
        }
      });

      heroSection
        .querySelectorAll('button, a[class*="btn"], .hero-buttons > *')
        .forEach((btn, idx) => {
          btn.classList.add('lux-hero-cta-pulse');
          btn.style.animationDelay = `${idx * 0.45}s`;
        });
    }

    // =========================================================
    // 2. ENHANCE EXISTING CART DRAWER ("Your Bag") Z-INDEX & LIVE UI
    // =========================================================
    const enhanceCartDrawers = () => {
      const potentialDrawers = Array.from(
        document.querySelectorAll('[class*="cart" i], [class*="bag" i], [class*="drawer" i]')
      );

      potentialDrawers.forEach((el) => {
        const txt = el.textContent || '';
        if (
          (txt.includes('Your Bag') || txt.includes('Subtotal') || txt.includes('Proceed to Checkout')) &&
          el.offsetHeight > 280
        ) {
          el.classList.add('lux-pro-cart-drawer');
          if (el.parentElement && el.parentElement !== document.body && el.parentElement !== rootApp) {
            const pStyle = window.getComputedStyle(el.parentElement);
            if (pStyle.position === 'fixed') {
              el.parentElement.classList.add('lux-pro-cart-overlay');
            }
          }
        }
      });
    };

    enhanceCartDrawers();
    const cartObserver = new MutationObserver(() => enhanceCartDrawers());
    cartObserver.observe(document.body, { childList: true, subtree: true });

    // =========================================================
    // 3. PRODUCT CARDS + COLLECTION CARDS + COLOR AURA EFFECTS
    // =========================================================
    const injectedCartButtons = [];
    const allDivs = Array.from(rootApp.querySelectorAll('section div'));

    allDivs.forEach((card, idx) => {
      if (card.closest('nav, .navbar, footer, .lux-flip-search-modal, .lux-pro-cart-drawer')) {
        return;
      }

      const text = card.textContent || '';
      const hasPrice = /\$\d+/.test(text);
      const hasHeading = card.querySelector('h2, h3, h4, strong, p');
      const hasImg = card.querySelector('img');
      const isCollectionBanner =
        (text.includes('For Him') || text.includes('For Her')) &&
        hasImg &&
        card.offsetWidth > 260 &&
        card.offsetWidth < 720;

      if (
        hasPrice &&
        hasHeading &&
        hasImg &&
        card.children.length >= 2 &&
        card.children.length <= 7 &&
        card.offsetWidth > 160 &&
        card.offsetWidth < 480 &&
        !card.querySelector('.lux-add-to-cart-btn')
      ) {
        const theme = detectScentTheme(text, idx);
        card.classList.add('lux-product-card-enhanced', 'lux-tilted-perfume-card', `lux-aura-${theme}`);
        card.style.setProperty('--tilt-side', idx % 2 === 0 ? '1' : '-1');
        card.style.setProperty('--card-delay', `${(idx % 4) * 0.35}s`);

        const handleCardClick = () => {
          card.classList.remove('lux-aura-burst-active');
          void card.offsetWidth;
          card.classList.add('lux-aura-burst-active');
        };
        card.addEventListener('click', handleCardClick);
        eventCleanups.push(() => card.removeEventListener('click', handleCardClick));

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'lux-add-to-cart-btn';
        btn.innerHTML = `<span class="lux-atc-icon">✦</span><span>Add to Cart</span>`;

        const onClick = (e) => {
          e.preventDefault();
          e.stopPropagation();
          handleCardClick();
          btn.classList.add('added');
          btn.innerHTML = `<span>✓</span><span>Added</span>`;
          setTimeout(() => {
            btn.classList.remove('added');
            btn.innerHTML = `<span class="lux-atc-icon">✦</span><span>Add to Cart</span>`;
          }, 1100);
          triggerAirplaneFly(card);
        };

        btn.addEventListener('click', onClick);
        card.appendChild(btn);
        injectedCartButtons.push({ btn, onClick });
      }

      if (isCollectionBanner && !card.classList.contains('lux-collection-tilted-card')) {
        const theme = detectScentTheme(text, idx);
        card.classList.add('lux-collection-tilted-card', `lux-aura-${theme}`);
        card.style.setProperty('--tilt-side', text.includes('For Him') ? '-1' : '1');

        const handleColClick = () => {
          card.classList.remove('lux-aura-burst-active');
          void card.offsetWidth;
          card.classList.add('lux-aura-burst-active');
        };
        card.addEventListener('click', handleColClick);
        eventCleanups.push(() => card.removeEventListener('click', handleColClick));
      }
    });

    // =========================================================
    // 4. UPRIGHT PAUSE -> 360° TURNTABLE ROTATION -> UPRIGHT ON IMAGES
    // =========================================================
    const sections = Array.from(rootApp.querySelectorAll('section, footer'));
    sections.forEach((sec, secIdx) => {
      const secText = sec.textContent || '';
      if (secText.includes('Stay Close to the Scent') || sec.querySelector('input[type="email"]')) {
        sec.classList.add('lux-newsletter-animated-sec', 'lux-aura-amber');
        sec.querySelectorAll('img').forEach((bgImg) => {
          bgImg.classList.add('lux-newsletter-bg-zoom-360');
        });
      }

      sec.querySelectorAll('img').forEach((img, imgIdx) => {
        const isNewsletterImg = sec.classList.contains('lux-newsletter-animated-sec');
        const isHeroBg = img.classList.contains('hero-bg-image');
        const isCollectionCardImg =
          img.closest('.lux-collection-tilted-card') &&
          window.getComputedStyle(img).position === 'absolute';

        if (isCollectionCardImg) {
          img.classList.add('lux-collection-bottle-zoom-orbit');
        } else if (!isHeroBg && !isNewsletterImg && !img.classList.contains('lux-upright-pause-360-spin')) {
          img.classList.add('lux-upright-pause-360-spin');
          img.style.animationDelay = `${(imgIdx + secIdx) * 0.45}s`;
        }
      });
    });

    // =========================================================
    // 5. HOOK EXISTING NAVBAR SEARCH ICON TO 3D FLIP SEARCH STUDIO
    // =========================================================
    const searchTriggers = [];

    navContainers.forEach((nav) => {
      const candidates = Array.from(nav.querySelectorAll('button, a, input, [class*="search"]'));
      candidates.forEach((el) => {
        const label = (
          el.getAttribute('aria-label') ||
          el.getAttribute('placeholder') ||
          el.className ||
          el.textContent ||
          ''
        ).toLowerCase();

        const isSearchSvg =
          el.querySelector('svg circle') &&
          el.textContent.trim() === '' &&
          !label.includes('cart') &&
          !label.includes('bag') &&
          !label.includes('user') &&
          !label.includes('account');

        if ((label.includes('search') || isSearchSvg) && !el.closest('.lux-flip-search-modal')) {
          const handleTrigger = (e) => {
            e.preventDefault();
            e.stopPropagation();
            setSearchOpen(true);
          };
          el.addEventListener('click', handleTrigger);
          searchTriggers.push({ el, handleTrigger });
        }
      });
    });

    // =========================================================
    // 6. NAVBAR CATEGORY DROPDOWNS
    // =========================================================
    const dropdownCatalog = {
      collections: [
        { title: 'For Her — Floral & Silk', sub: 'Rose Étoile, Blanc de Lumière', href: '#collections' },
        { title: 'For Him — Oud & Spice', sub: 'Noir Intense, Cedar Royale', href: '#collections' },
        { title: 'Unisex Atelier', sub: 'Amber Essence, Santal Mystique', href: '#collections' },
      ],
      signature: [
        { title: 'Amber Essence (EDP)', sub: 'Warm • Woody • Sensual — $89', href: '#signature' },
        { title: 'Flora Bloom (EDP)', sub: 'Floral • Fresh • Elegant — $75', href: '#signature' },
        { title: 'Noir Intense (EDP)', sub: 'Dark • Spicy • Bold — $99', href: '#signature' },
        { title: 'Rose Élixir (EDP)', sub: 'Rose • Musk • Soft — $85', href: '#signature' },
      ],
      story: [
        { title: 'Our Philosophy', sub: 'Beyond fragrance, an expression', href: '#philosophy' },
        { title: 'Master Perfumers', sub: 'Crafted in Grasse, France', href: '#philosophy' },
      ],
    };

    const injectedDropdowns = [];

    navContainers.forEach((nav) => {
      const navLinks = Array.from(nav.querySelectorAll('a')).filter(
        (el) =>
          !el.closest('.lux-dropdown-menu') &&
          !el.className.toLowerCase().includes('btn') &&
          el.textContent.trim().length > 1 &&
          el.textContent.trim().length < 24
      );

      navLinks.forEach((link) => {
        const textKey = link.textContent.trim().toLowerCase();
        if (
          textKey.includes('élora') ||
          textKey.includes('elora') ||
          textKey === 'home' ||
          textKey.includes('shop now') ||
          textKey.includes('contact')
        ) {
          return;
        }

        let matchedItems = null;
        for (const key of Object.keys(dropdownCatalog)) {
          if (textKey.includes(key)) {
            matchedItems = dropdownCatalog[key];
            break;
          }
        }
        if (!matchedItems) return;

        if (link.parentElement?.classList.contains('lux-nav-dd-wrap')) return;

        const wrapper = document.createElement('div');
        wrapper.className = 'lux-nav-dd-wrap';
        link.parentNode.insertBefore(wrapper, link);
        wrapper.appendChild(link);

        const menu = document.createElement('div');
        menu.className = 'lux-dropdown-menu';
        menu.innerHTML = `
          <div class="lux-dd-header">ÉLORA ATELIER</div>
          ${matchedItems
            .map(
              (item) => `
            <a href="${item.href}" class="lux-dd-item">
              <span class="lux-dd-title">${item.title}</span>
              <span class="lux-dd-sub">${item.sub}</span>
            </a>
          `
            )
            .join('')}
        `;

        wrapper.appendChild(menu);
        injectedDropdowns.push({ wrapper, link, menu });
      });
    });

    // =========================================================
    // 7. 100% STRAIGHT LUXURY TEXT ANIMATIONS + 2-3 LINE PHILOSOPHY LAYOUT
    // =========================================================
    const allHeadings = rootApp.querySelectorAll('h1, h2, h3');
    const originalHeadingHTML = new Map();

    allHeadings.forEach((h) => {
      if (
        h.dataset.luxSplit === 'true' ||
        h.closest('.lux-pro-cart-drawer, .search-overlay-panel, .lux-flip-search-modal, .lux-preloader-screen')
      ) {
        return;
      }
      originalHeadingHTML.set(h, h.innerHTML);
      h.dataset.luxSplit = 'true';
      h.classList.add('lux-split-heading', 'lux-animated-text-shimmer', 'lux-strict-straight-el');

      const normalizedText = h.textContent.replace(/\s+/g, ' ').trim();
      if (normalizedText.toLowerCase().includes('beyond fragrance')) {
        h.classList.add('lux-philosophy-fixed');
        if (h.parentElement) {
          h.parentElement.classList.add('lux-philosophy-card-box', 'lux-strict-straight-el');
        }
        // Clean 2-line layout with compact font size
        h.innerHTML = `Beyond Fragrance.<br/>An Expression of You.`;
      }

      const walk = (node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          const text = node.textContent;
          if (!text.trim()) return;
          const frag = document.createDocumentFragment();
          text.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(' '));
            } else {
              const mask = document.createElement('span');
              mask.className = 'lux-word-mask';
              const inner = document.createElement('span');
              inner.className = 'lux-word-inner';
              inner.textContent = part;
              mask.appendChild(inner);
              frag.appendChild(mask);
            }
          });
          node.parentNode.replaceChild(frag, node);
        } else if (node.nodeType === Node.ELEMENT_NODE && node.tagName !== 'BR') {
          Array.from(node.childNodes).forEach(walk);
        }
      };

      Array.from(h.childNodes).forEach(walk);

      const words = h.querySelectorAll('.lux-word-inner');
      words.forEach((w, idx) => {
        w.style.transitionDelay = `${idx * 0.06}s`;
        w.style.setProperty('--word-idx', String(idx));
      });
    });

    const allTextNodes = rootApp.querySelectorAll(
      'p, span.eyebrow, .section-eyebrow, .collections-eyebrow, blockquote, li, label'
    );
    const animatedSet = new Set(allHeadings);

    allTextNodes.forEach((txtEl, idx) => {
      if (
        txtEl.closest('nav, .navbar, .lux-pro-cart-drawer, .lux-flip-search-modal, .lux-dropdown-menu, .lux-preloader-screen') ||
        txtEl.classList.contains('lux-word-mask') ||
        txtEl.classList.contains('lux-word-inner')
      ) {
        return;
      }
      txtEl.classList.add('lux-live-paragraph-anim', 'lux-strict-straight-el');
      txtEl.style.setProperty('--txt-delay', `${(idx % 6) * 0.12}s`);
      animatedSet.add(txtEl);
    });

    const animatedElements = Array.from(animatedSet);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('lux-in-view');
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -10px 0px' }
    );

    animatedElements.forEach((el) => observer.observe(el));

    const heroTimer = setTimeout(() => {
      rootApp
        .querySelectorAll(
          '.hero-wrapper .lux-split-heading, .hero-wrapper .lux-live-paragraph-anim, header .lux-split-heading, #home .lux-split-heading, #home .lux-live-paragraph-anim'
        )
        .forEach((el) => el.classList.add('lux-in-view'));
    }, 150);

    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      clearTimeout(heroTimer);
      cartObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
      eventCleanups.forEach((fn) => fn());
      injectedCartButtons.forEach(({ btn, onClick }) => {
        btn.removeEventListener('click', onClick);
        btn.remove();
      });
      searchTriggers.forEach(({ el, handleTrigger }) => {
        el.removeEventListener('click', handleTrigger);
      });
      injectedDropdowns.forEach(({ wrapper, link, menu }) => {
        menu.remove();
        if (wrapper.parentNode) {
          wrapper.parentNode.insertBefore(link, wrapper);
          wrapper.remove();
        }
      });
      originalHeadingHTML.forEach((html, el) => {
        el.innerHTML = html;
        delete el.dataset.luxSplit;
      });
    };
  }, []);

  const filteredCatalog = catalogProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.notes.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <style>{`
        html {
          scroll-behavior: smooth;
        }

        /* ================= 0. LUXURY PERFUME LOGO PRELOADER / RELOADER ================= */
        .lux-preloader-screen {
          position: fixed;
          inset: 0;
          z-index: 99999;
          background: radial-gradient(circle at center, #26140d 0%, #0d0603 100%);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          transition: opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1), transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .lux-preloader-screen.fading {
          opacity: 0;
          transform: translateY(-24px) scale(1.03);
          pointer-events: none;
        }

        .lux-loader-emblem-box {
          position: relative;
          width: 150px;
          height: 150px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 22px;
        }

        .lux-loader-ring-outer {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          border: 1.5px dashed rgba(226, 133, 118, 0.65);
          animation: luxSpinClockwise 6s linear infinite;
        }

        .lux-loader-ring-inner {
          position: absolute;
          inset: 14px;
          border-radius: 50%;
          border: 2px solid transparent;
          border-top-color: #f3b5a9;
          border-bottom-color: #d4a36a;
          animation: luxSpinCounter 2.2s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
        }

        @keyframes luxSpinClockwise {
          to { transform: rotate(360deg); }
        }

        @keyframes luxSpinCounter {
          to { transform: rotate(-360deg); }
        }

        .lux-loader-perfume-svg {
          width: 68px;
          height: 68px;
          filter: drop-shadow(0 0 18px rgba(226, 133, 118, 0.7));
          animation: luxBottle3DFlipPulse 2.4s ease-in-out infinite alternate;
        }

        @keyframes luxBottle3DFlipPulse {
          0% { transform: perspective(600px) rotateY(-25deg) scale(0.95); }
          100% { transform: perspective(600px) rotateY(25deg) scale(1.08); }
        }

        .lux-loader-brand {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 28px;
          font-weight: 700;
          letter-spacing: 8px;
          color: #ffffff;
          margin-bottom: 6px;
          animation: luxBrandFadePulse 1.5s ease-in-out infinite alternate;
        }

        .lux-loader-sub {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 10.5px;
          letter-spacing: 4px;
          color: #e28576;
          text-transform: uppercase;
        }

        @keyframes luxBrandFadePulse {
          from { opacity: 0.75; text-shadow: 0 0 8px rgba(226, 133, 118, 0.2); }
          to { opacity: 1; text-shadow: 0 0 22px rgba(243, 181, 169, 0.85); }
        }

        /* ================= 1. UPRIGHT IMAGES: PAUSE STRAIGHT -> 360° TURNTABLE -> STRAIGHT AGAIN ================= */
        .lux-upright-pause-360-spin {
          position: relative;
          z-index: 2;
          transform-style: preserve-3d;
          transform-origin: center center;
          animation: luxUprightPauseTurntable360 4.8s cubic-bezier(0.25, 1, 0.35, 1) infinite !important;
          will-change: transform;
          transition: filter 0.35s ease;
        }

        @keyframes luxUprightPauseTurntable360 {
          0%, 35% {
            transform: perspective(1100px) rotateY(0deg) rotateZ(0deg) scale(1) translateY(0px);
          }
          72% {
            transform: perspective(1100px) rotateY(360deg) rotateZ(0deg) scale(1.06) translateY(-5px);
          }
          100% {
            transform: perspective(1100px) rotateY(360deg) rotateZ(0deg) scale(1) translateY(0px);
          }
        }

        .lux-tilted-perfume-card:hover .lux-upright-pause-360-spin {
          transform: perspective(1100px) rotateY(0deg) scale(1.1) translateY(-5px) !important;
          filter: drop-shadow(0 16px 26px rgba(0, 0, 0, 0.22));
        }

        /* ================= 2. TILTED CARDS (ONE SIDE DOWN, ONE SIDE UP) + COLOR AURA EFFECTS ================= */
        .lux-tilted-perfume-card {
          position: relative;
          overflow: hidden !important;
          border-radius: 18px !important;
          animation: luxCardSeesawTilt 5.5s ease-in-out infinite alternate !important;
          animation-delay: var(--card-delay, 0s) !important;
          transition: box-shadow 0.4s ease, border-color 0.4s ease !important;
          cursor: pointer;
        }

        @keyframes luxCardSeesawTilt {
          0% {
            transform: perspective(1000px) rotateZ(calc(var(--tilt-side, 1) * -2.2deg)) translateY(5px);
          }
          100% {
            transform: perspective(1000px) rotateZ(calc(var(--tilt-side, 1) * 2.2deg)) translateY(-8px);
          }
        }

        .lux-collection-tilted-card {
          position: relative;
          overflow: hidden !important;
          border-radius: 22px !important;
          animation: luxCollectionCardTilt 6s ease-in-out infinite alternate !important;
          cursor: pointer;
        }

        @keyframes luxCollectionCardTilt {
          0% {
            transform: perspective(1100px) rotateY(calc(var(--tilt-side, 1) * -3deg)) rotateZ(calc(var(--tilt-side, 1) * -1.8deg)) translateY(4px);
          }
          100% {
            transform: perspective(1100px) rotateY(calc(var(--tilt-side, 1) * 3deg)) rotateZ(calc(var(--tilt-side, 1) * 1.8deg)) translateY(-8px);
          }
        }

        .lux-collection-bottle-zoom-orbit {
          animation: luxColBgZoomSway 8s ease-in-out infinite alternate !important;
          transform-origin: center center;
        }

        @keyframes luxColBgZoomSway {
          0% { transform: scale(1) translateX(0px); }
          50% { transform: scale(1.07) translateX(-5px); }
          100% { transform: scale(1.04) translateX(5px); }
        }

        .lux-newsletter-animated-sec {
          position: relative;
          overflow: hidden !important;
        }

        .lux-newsletter-bg-zoom-360 {
          animation: luxNewsletterZoomWave 11s ease-in-out infinite alternate !important;
          transform-origin: 75% center;
        }

        @keyframes luxNewsletterZoomWave {
          0% { transform: perspective(1200px) scale(1) translateY(0px); }
          50% { transform: perspective(1200px) scale(1.06) translateY(-5px); }
          100% { transform: perspective(1200px) scale(1.03) translateY(3px); }
        }

        /* ================= 3. SCENT-MATCHED BACKGROUND AURA EFFECTS (BLACK / PINK / YELLOW) ================= */
        .lux-aura-noir::before,
        .lux-aura-pink::before,
        .lux-aura-amber::before {
          content: '';
          position: absolute;
          inset: -25%;
          border-radius: 50%;
          opacity: 0;
          pointer-events: none;
          z-index: 0;
          transition: opacity 0.45s ease, transform 0.6s ease;
          transform: scale(0.75);
        }

        .lux-aura-noir::before {
          background: radial-gradient(circle, rgba(18, 14, 16, 0.85) 0%, rgba(55, 45, 50, 0.45) 45%, transparent 72%);
        }
        .lux-aura-noir:hover::before,
        .lux-aura-noir.lux-aura-burst-active::before {
          opacity: 1;
          transform: scale(1.25);
          animation: luxAuraPulseWave 2.4s ease-in-out infinite alternate;
        }
        .lux-aura-noir:hover,
        .lux-aura-noir.lux-aura-burst-active {
          box-shadow: 0 22px 48px rgba(15, 12, 14, 0.42), inset 0 0 32px rgba(20, 16, 18, 0.25) !important;
        }

        .lux-aura-pink::before {
          background: radial-gradient(circle, rgba(255, 105, 155, 0.48) 0%, rgba(244, 154, 182, 0.3) 48%, transparent 74%);
        }
        .lux-aura-pink:hover::before,
        .lux-aura-pink.lux-aura-burst-active::before {
          opacity: 1;
          transform: scale(1.25);
          animation: luxAuraPulseWave 2.4s ease-in-out infinite alternate;
        }
        .lux-aura-pink:hover,
        .lux-aura-pink.lux-aura-burst-active {
          box-shadow: 0 22px 48px rgba(236, 96, 145, 0.35), inset 0 0 32px rgba(255, 130, 175, 0.28) !important;
        }

        .lux-aura-amber::before {
          background: radial-gradient(circle, rgba(245, 185, 66, 0.5) 0%, rgba(235, 158, 52, 0.28) 48%, transparent 74%);
        }
        .lux-aura-amber:hover::before,
        .lux-aura-amber.lux-aura-burst-active::before {
          opacity: 1;
          transform: scale(1.25);
          animation: luxAuraPulseWave 2.4s ease-in-out infinite alternate;
        }
        .lux-aura-amber:hover,
        .lux-aura-amber.lux-aura-burst-active {
          box-shadow: 0 22px 48px rgba(230, 165, 45, 0.35), inset 0 0 32px rgba(248, 195, 75, 0.28) !important;
        }

        @keyframes luxAuraPulseWave {
          0% { transform: scale(1.1); opacity: 0.85; }
          100% { transform: scale(1.35); opacity: 1; }
        }

        /* ================= 4. NAVBAR & HERO SECTION COMPLETE ANIMATIONS ================= */
        .lux-nav-live {
          position: relative;
          z-index: 999 !important;
          animation: luxNavSlideDown 0.9s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        @keyframes luxNavSlideDown {
          from { opacity: 0; transform: translateY(-22px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .lux-nav-live::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: -60%;
          width: 55%;
          height: 1.5px;
          background: linear-gradient(90deg, transparent, rgba(226, 133, 118, 0.95), transparent);
          animation: luxNavGoldSweep 4.2s ease-in-out infinite;
          pointer-events: none;
        }

        @keyframes luxNavGoldSweep {
          0% { left: -60%; }
          100% { left: 125%; }
        }

        .lux-nav-item-animated {
          animation: luxNavItemFloat 4s ease-in-out infinite alternate;
          animation-delay: calc(var(--nav-idx, 0) * 0.25s);
        }

        @keyframes luxNavItemFloat {
          0% { transform: translateY(0px); }
          100% { transform: translateY(-2.5px); }
        }

        .lux-hero-bg-360-motion {
          animation: luxHeroBgDynamicOrbit 16s ease-in-out infinite alternate !important;
          transform-origin: center center;
        }

        @keyframes luxHeroBgDynamicOrbit {
          0% { transform: perspective(1200px) scale(1.03) translate3d(0, 0, 0); }
          50% { transform: perspective(1200px) scale(1.1) translate3d(-1.5%, -1%, 0); }
          100% { transform: perspective(1200px) scale(1.06) translate3d(1.2%, -0.8%, 0); }
        }

        /* ================= 5. TOP GOLD PROGRESS BAR & CART DRAWER FIX ================= */
        .lux-progress-bar {
          position: fixed;
          top: 0;
          left: 0;
          height: 3px;
          background: linear-gradient(90deg, #b8834a, #f3b5a9, #e28576);
          z-index: 10002;
          box-shadow: 0 0 14px rgba(226, 133, 118, 0.9);
          pointer-events: none;
        }

        .lux-pro-cart-overlay {
          z-index: 10009 !important;
          backdrop-filter: blur(8px) !important;
          background: rgba(10, 5, 3, 0.62) !important;
        }

        .lux-pro-cart-drawer {
          z-index: 10010 !important;
          background: linear-gradient(165deg, #1b0f0a 0%, #120805 100%) !important;
          border-left: 1px solid rgba(226, 133, 118, 0.38) !important;
          box-shadow: -24px 0 65px rgba(0, 0, 0, 0.72) !important;
        }

        .lux-pro-cart-drawer button[aria-label*="close" i],
        .lux-pro-cart-drawer > div:first-child button:last-child {
          width: 36px !important;
          height: 36px !important;
          border-radius: 50% !important;
          background: rgba(255, 255, 255, 0.08) !important;
          border: 1px solid rgba(226, 133, 118, 0.4) !important;
          color: #ffffff !important;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          cursor: pointer !important;
          position: relative !important;
          z-index: 10012 !important;
          transition: transform 0.3s ease, background-color 0.3s ease !important;
        }

        .lux-pro-cart-drawer button[aria-label*="close" i]:hover,
        .lux-pro-cart-drawer > div:first-child button:last-child:hover {
          background: #e28576 !important;
          transform: rotate(90deg) scale(1.08) !important;
        }

        /* ================= 6. 100% STRAIGHT LUXURY TEXT + COMPACT 2-3 LINE PHILOSOPHY FIX ================= */
        .lux-strict-straight-el {
          skew: 0deg !important;
        }

        .lux-philosophy-card-box {
          transform: none !important;
          animation: none !important;
          max-width: 560px !important;
          width: 100% !important;
          padding: 36px 38px 42px !important;
          display: flex !important;
          flex-direction: column !important;
          justify-content: center !important;
          gap: 12px !important;
        }

        .lux-philosophy-card-box p {
          font-size: 14.5px !important;
          line-height: 1.55 !important;
          margin: 0 !important;
          max-width: 500px !important;
        }

        .lux-philosophy-card-box .btn-coral,
        .lux-philosophy-card-box button,
        .lux-philosophy-card-box a {
          margin-top: 10px !important;
          align-self: flex-start !important;
          padding: 13px 28px !important;
        }

        /* Forces "Beyond Fragrance. / An Expression of You." into 2 crisp lines with reduced font size */
        .lux-philosophy-fixed {
          font-size: clamp(1.55rem, 2.05vw, 1.95rem) !important;
          line-height: 1.24 !important;
          letter-spacing: -0.2px !important;
          max-width: 100% !important;
          width: 100% !important;
          display: block !important;
          margin: 2px 0 6px !important;
          white-space: normal !important;
        }

        .lux-philosophy-fixed span,
        .lux-philosophy-fixed .lux-word-mask,
        .lux-philosophy-fixed .lux-word-inner {
          display: inline-block !important;
          width: auto !important;
          vertical-align: baseline !important;
        }

        .lux-word-mask {
          display: inline-block;
          overflow: hidden;
          vertical-align: bottom;
          padding-bottom: 3px;
        }

        .lux-word-inner {
          display: inline-block;
          transform: translateY(115%);
          opacity: 0;
          transition: transform 0.85s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.75s ease;
        }

        .lux-split-heading.lux-in-view .lux-word-inner {
          transform: translateY(0);
          opacity: 1;
          animation: luxWordStraightFloat 3.6s ease-in-out infinite alternate;
          animation-delay: calc(var(--word-idx, 0) * 0.14s + 0.75s);
        }

        @keyframes luxWordStraightFloat {
          0% { transform: translateY(0px); filter: brightness(1); }
          100% { transform: translateY(-2.5px); filter: brightness(1.12); }
        }

        .lux-animated-text-shimmer {
          animation: luxHeadingAmbientGlow 3.8s ease-in-out infinite alternate;
        }

        @keyframes luxHeadingAmbientGlow {
          0% { text-shadow: 0 2px 10px rgba(226, 133, 118, 0.08); }
          100% { text-shadow: 0 6px 22px rgba(226, 133, 118, 0.32); }
        }

        .lux-live-paragraph-anim {
          opacity: 0;
          transform: translateY(14px);
          transition:
            opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) var(--txt-delay, 0s),
            transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) var(--txt-delay, 0s);
        }

        .lux-live-paragraph-anim.lux-in-view {
          opacity: 1;
          transform: translateY(0);
          animation: luxParagraphStraightPulse 4.4s ease-in-out infinite alternate;
          animation-delay: calc(var(--txt-delay, 0s) + 0.85s);
        }

        @keyframes luxParagraphStraightPulse {
          0% { transform: translateY(0px); opacity: 0.9; }
          100% { transform: translateY(-2px); opacity: 1; }
        }

        /* ================= 7. ADD TO CART BUTTON, AIRPLANE FLY & SEARCH MODAL ================= */
        .lux-product-card-enhanced {
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          padding-bottom: 24px !important;
        }

        .lux-add-to-cart-btn {
          margin-top: 14px;
          padding: 10px 22px;
          border-radius: 999px;
          border: 1px solid rgba(226, 133, 118, 0.55);
          background: linear-gradient(135deg, #1b0f0a 0%, #2e1911 100%);
          color: #f9dcd4;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.8px;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          box-shadow: 0 8px 20px rgba(20, 11, 7, 0.16);
          transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), background 0.3s ease;
          z-index: 6;
        }

        .lux-add-to-cart-btn::after {
          content: '';
          position: absolute;
          top: 0;
          left: -130%;
          width: 70%;
          height: 100%;
          background: linear-gradient(115deg, transparent, rgba(255, 255, 255, 0.45), transparent);
          transform: skewX(-24deg);
          animation: luxAtcShimmer 3.2s ease-in-out infinite;
        }

        @keyframes luxAtcShimmer {
          0%, 50% { left: -130%; }
          100% { left: 145%; }
        }

        .lux-add-to-cart-btn:hover {
          transform: translateY(-3px) scale(1.04);
          background: linear-gradient(135deg, #e28576 0%, #cf6d5d 100%);
          color: #ffffff;
        }

        .lux-add-to-cart-btn.added {
          background: linear-gradient(135deg, #2d7a53 0%, #1f5c3d 100%);
          border-color: #46a876;
          color: #ffffff;
        }

        .lux-airplane-flyer {
          position: fixed;
          width: 68px;
          height: 68px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.95);
          border: 2px solid #e28576;
          box-shadow: 0 14px 32px rgba(226, 133, 118, 0.65);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10015;
          pointer-events: none;
        }

        .lux-airplane-flyer img {
          width: 52px;
          height: 52px;
          object-fit: contain;
          border-radius: 50%;
        }

        .lux-jet-trail {
          position: absolute;
          top: -8px;
          right: -8px;
          font-size: 16px;
          color: #e28576;
        }

        .lux-cart-bounce {
          animation: luxCartPop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) !important;
        }

        @keyframes luxCartPop {
          0% { transform: scale(1); }
          45% { transform: scale(1.38) rotate(-10deg); }
          100% { transform: scale(1) rotate(0deg); }
        }

        .lux-search-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(12, 6, 4, 0.68);
          backdrop-filter: blur(12px);
          z-index: 10008;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding-top: 96px;
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.35s ease, visibility 0.35s ease;
        }

        .lux-search-backdrop.open {
          opacity: 1;
          visibility: visible;
        }

        .lux-flip-search-modal {
          width: min(580px, calc(100vw - 32px));
          background: linear-gradient(155deg, rgba(28, 15, 10, 0.97), rgba(16, 8, 5, 0.99));
          border: 1px solid rgba(226, 133, 118, 0.5);
          border-radius: 24px;
          padding: 28px;
          box-shadow: 0 32px 75px rgba(0, 0, 0, 0.7);
          transform-origin: top center;
          transform: perspective(1200px) rotateX(-68deg) translateY(-30px) scale(0.88);
          opacity: 0;
          transition: transform 0.55s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease;
        }

        .lux-search-backdrop.open .lux-flip-search-modal {
          transform: perspective(1200px) rotateX(0deg) translateY(0px) scale(1);
          opacity: 1;
        }

        .lux-search-modal-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }

        .lux-search-modal-eyebrow {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 3px;
          color: #e28576;
        }

        .lux-search-modal-close {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.16);
          background: rgba(255, 255, 255, 0.06);
          color: #ffffff;
          cursor: pointer;
        }

        .lux-search-modal-input {
          width: 100%;
          padding: 15px 18px;
          border-radius: 14px;
          border: 1px solid rgba(226, 133, 118, 0.45);
          background: rgba(255, 255, 255, 0.07);
          color: #ffffff;
          font-size: 15px;
          outline: none;
          margin-bottom: 16px;
        }

        .lux-search-results-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
          max-height: 260px;
          overflow-y: auto;
        }

        .lux-search-result-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 15px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.04);
        }

        .lux-sr-name { font-size: 15.5px; font-weight: 600; color: #ffffff; }
        .lux-sr-notes { font-size: 12px; color: #f3c6b8; }
        .lux-sr-btn {
          background: #e28576;
          color: #ffffff;
          border: none;
          border-radius: 999px;
          padding: 7px 15px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
        }

        /* ================= 8. NAVBAR DROPDOWNS & BACKGROUND AMBIENT EFFECTS ================= */
        .lux-nav-dd-wrap { position: relative; display: inline-flex; align-items: center; }

        .lux-dropdown-menu {
          position: absolute;
          top: calc(100% + 14px);
          left: 50%;
          transform: translateX(-50%) translateY(12px) scale(0.96);
          min-width: 265px;
          background: rgba(20, 11, 7, 0.94);
          backdrop-filter: blur(18px);
          border: 1px solid rgba(226, 133, 118, 0.35);
          border-radius: 16px;
          padding: 12px;
          box-shadow: 0 22px 48px rgba(0, 0, 0, 0.45);
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transition: opacity 0.3s ease, transform 0.3s ease, visibility 0.3s ease;
          z-index: 9999;
          text-align: left;
        }

        .lux-dropdown-menu::before { content: ''; position: absolute; top: -16px; left: 0; right: 0; height: 16px; }
        .lux-nav-dd-wrap:hover .lux-dropdown-menu {
          opacity: 1;
          visibility: visible;
          pointer-events: auto;
          transform: translateX(-50%) translateY(0) scale(1);
        }

        .lux-dd-header {
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 2.5px;
          color: #e28576;
          padding: 4px 10px 8px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          margin-bottom: 6px;
        }

        .lux-dd-item {
          display: flex !important;
          flex-direction: column !important;
          align-items: flex-start !important;
          gap: 2px;
          padding: 9px 11px !important;
          border-radius: 10px;
          text-decoration: none !important;
          transition: background 0.25s ease, transform 0.25s ease !important;
        }

        .lux-dd-item:hover { background: rgba(226, 133, 118, 0.18) !important; transform: translateX(4px); }
        .lux-dd-title { font-size: 13px; font-weight: 600; color: #ffffff !important; }
        .lux-dd-sub { font-size: 11px; color: rgba(243, 198, 184, 0.78) !important; }

        .lux-bg-effect-canvas {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 1;
          overflow: hidden;
        }

        .lux-bg-shimmer-grid {
          position: absolute;
          inset: -20%;
          background-image: radial-gradient(rgba(226, 133, 118, 0.16) 1px, transparent 1px);
          background-size: 46px 46px;
          animation: luxGridSlowPan 26s linear infinite;
          opacity: 0.55;
        }

        @keyframes luxGridSlowPan {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(46px, 46px, 0); }
        }

        .lux-light-beam {
          position: absolute;
          top: -30%;
          width: 38%;
          height: 160%;
          background: linear-gradient(
            180deg,
            transparent 0%,
            rgba(226, 133, 118, 0.12) 45%,
            rgba(218, 165, 105, 0.14) 55%,
            transparent 100%
          );
          filter: blur(45px);
          transform: rotate(24deg);
          animation: luxBeamSweep 14s ease-in-out infinite alternate;
        }

        .lux-beam-1 { left: 10%; animation-duration: 13s; }
        .lux-beam-2 { right: 12%; animation-duration: 17s; animation-delay: -5s; }

        @keyframes luxBeamSweep {
          0% { transform: rotate(20deg) translateX(-90px); opacity: 0.5; }
          100% { transform: rotate(28deg) translateX(110px); opacity: 0.95; }
        }

        .lux-aurora-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(68px);
          opacity: 0.36;
        }

        .lux-orb-1 {
          width: 420px;
          height: 420px;
          top: 6%;
          left: -6%;
          background: radial-gradient(circle, rgba(226, 133, 118, 0.55), transparent 70%);
          animation: luxOrbDriftOne 13s ease-in-out infinite alternate;
        }

        .lux-orb-2 {
          width: 460px;
          height: 460px;
          bottom: 4%;
          right: -8%;
          background: radial-gradient(circle, rgba(212, 163, 106, 0.5), transparent 70%);
          animation: luxOrbDriftTwo 16s ease-in-out infinite alternate;
        }

        @keyframes luxOrbDriftOne {
          0% { transform: translate3d(0, 0, 0) scale(1); }
          100% { transform: translate3d(140px, 100px, 0) scale(1.22); }
        }

        @keyframes luxOrbDriftTwo {
          0% { transform: translate3d(0, 0, 0) scale(1.08); }
          100% { transform: translate3d(-140px, -110px, 0) scale(0.92); }
        }

        .lux-gold-spark {
          position: absolute;
          bottom: -16px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(235, 175, 130, 0.95) 0%, transparent 72%);
          box-shadow: 0 0 10px rgba(235, 175, 130, 0.7);
          animation: luxContinuousRise linear infinite;
        }

        @keyframes luxContinuousRise {
          0% { transform: translate3d(0, 0, 0) scale(0.65); opacity: 0; }
          18% { opacity: 0.85; }
          82% { opacity: 0.65; }
          100% { transform: translate3d(45px, -108vh, 0) scale(1.3); opacity: 0; }
        }

        /* ================= 9. FULL MOBILE RESPONSIVE ANIMATIONS ================= */
        @media (max-width: 768px) {
          .lux-philosophy-card-box {
            padding: 26px 20px 32px !important;
            gap: 10px !important;
          }

          .lux-philosophy-fixed {
            font-size: 1.45rem !important;
          }

          .lux-search-backdrop {
            padding-top: 72px;
          }

          .lux-flip-search-modal {
            padding: 20px;
            border-radius: 20px;
          }

          .lux-aurora-orb {
            width: 240px;
            height: 240px;
          }
        }
      `}</style>

      {/* Luxury Perfume Bottle & Brand Crest Preloader / Reloader */}
      {loaderVisible && (
        <div
          className={`lux-preloader-screen ${loaderFading ? 'fading' : ''}`}
          aria-hidden="true"
        >
          <div className="lux-loader-emblem-box">
            <div className="lux-loader-ring-outer" />
            <div className="lux-loader-ring-inner" />
            <svg
              className="lux-loader-perfume-svg"
              viewBox="0 0 80 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="31" y="8" width="18" height="11" rx="3" stroke="#F3B5A9" strokeWidth="2.2" fill="rgba(243,181,169,0.18)" />
              <rect x="34" y="19" width="12" height="6" rx="1.5" fill="#D4A36A" />
              <rect x="20" y="25" width="40" height="44" rx="9" stroke="#E28576" strokeWidth="2.4" fill="rgba(226,133,118,0.12)" />
              <rect x="24" y="33" width="32" height="32" rx="6" fill="url(#perfumeGoldGrad)" />
              <text x="40" y="53" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontFamily="Georgia, serif" fontWeight="bold">
                É
              </text>
              <defs>
                <linearGradient id="perfumeGoldGrad" x1="24" y1="33" x2="56" y2="65" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#E28576" stopOpacity="0.65" />
                  <stop offset="1" stopColor="#B8834A" stopOpacity="0.85" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="lux-loader-brand">ÉLORA</div>
          <div className="lux-loader-sub">Haute Parfumerie • Paris</div>
        </div>
      )}

      {/* Top Gold Progress Line */}
      <div
        className="lux-progress-bar"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {/* Professional 3D Flip-Open Search Studio */}
      <div
        className={`lux-search-backdrop ${searchOpen ? 'open' : ''}`}
        onClick={() => setSearchOpen(false)}
      >
        <div
          className="lux-flip-search-modal"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="lux-search-modal-head">
            <span className="lux-search-modal-eyebrow">ÉLORA ATELIER SEARCH</span>
            <button
              type="button"
              className="lux-search-modal-close"
              onClick={() => setSearchOpen(false)}
              aria-label="Close Search"
            >
              ✕
            </button>
          </div>

          <input
            type="text"
            className="lux-search-modal-input"
            placeholder="Search fragrances by name or notes (Amber, Floral, Oud)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus={searchOpen}
          />

          <div className="lux-search-results-list">
            {filteredCatalog.map((item) => (
              <div key={item.name} className="lux-search-result-row">
                <div>
                  <div className="lux-sr-name">
                    {item.name} — ${item.price}
                  </div>
                  <div className="lux-sr-notes">{item.notes}</div>
                </div>
                <button
                  type="button"
                  className="lux-sr-btn"
                  onClick={(e) => {
                    triggerAirplaneFly(e.currentTarget.parentElement);
                    setSearchOpen(false);
                  }}
                >
                  + Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Full-Website Continuous Background Effects */}
      <div className="lux-bg-effect-canvas" aria-hidden="true">
        <div className="lux-bg-shimmer-grid" />
        <div className="lux-light-beam lux-beam-1" />
        <div className="lux-light-beam lux-beam-2" />
        <div className="lux-aurora-orb lux-orb-1" />
        <div className="lux-aurora-orb lux-orb-2" />

        {[
          { left: '6%', size: '5px', dur: '12s', delay: '0s' },
          { left: '18%', size: '4px', dur: '16s', delay: '1.8s' },
          { left: '31%', size: '6px', dur: '14s', delay: '3.5s' },
          { left: '46%', size: '4px', dur: '18s', delay: '0.8s' },
          { left: '60%', size: '5px', dur: '13s', delay: '2.9s' },
          { left: '74%', size: '4px', dur: '15s', delay: '4.6s' },
          { left: '88%', size: '6px', dur: '17s', delay: '1.4s' },
        ].map((p, idx) => (
          <span
            key={idx}
            className="lux-gold-spark"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDuration: p.dur,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>
    </>
  );
};

export default LuxuryAnimations;