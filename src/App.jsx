useEffect(() => {
    localStorage.setItem('atelier_dark', String(darkMode));
    const styleId = 'atelier-dark-theme-style';
    let styleEl = document.getElementById(styleId);

    if (darkMode) {
      document.documentElement.classList.add('dark-mode');
      document.body.classList.add('dark-mode');

      if (!styleEl) {
        styleEl = document.createElement('style');
        styleEl.id = styleId;
        document.head.appendChild(styleEl);
      }

      styleEl.innerHTML = `
        html, body, #root {
          background-color: #121110 !important;
          color: #f3efe8 !important;
        }
        .navbar, .footer {
          background-color: rgba(24, 23, 21, 0.95) !important;
          border-color: #2c2925 !important;
          color: #f3efe8 !important;
        }
        .logo-title, .section-title, h1, h2, h3, h4, strong, .product-title {
          color: #f5f1ea !important;
        }
        .logo-sub, .product-count, .muted-text, .product-category, p {
          color: #a8a096 !important;
        }
        .logo-mark {
          background: #f3efe8 !important;
          color: #121110 !important;
        }
        .nav-links, .lang-switcher {
          background: #1e1c1a !important;
          border-color: #2f2c28 !important;
        }
        .nav-link, .lang-btn {
          color: #c2bbb0 !important;
        }
        .nav-link.active, .lang-btn.active {
          background: #f3efe8 !important;
          color: #121110 !important;
        }
        .search-box, .select-input, .circle-icon-btn, .cat-filter-chip, .admin-pill-btn {
          background: #1e1c1a !important;
          border-color: #322e2a !important;
          color: #f3efe8 !important;
        }
        .search-box input {
          color: #f3efe8 !important;
        }
        .cat-filter-chip.active {
          background: #f3efe8 !important;
          color: #121110 !important;
        }
        .hero, .hero-section, .hero-banner {
          background: #181715 !important;
          border-color: #2c2925 !important;
          color: #f3efe8 !important;
        }
        .product-card, .stat-card, .table-wrapper, .admin-header, .cart-drawer, .modal-content {
          background: #1a1917 !important;
          border-color: #2d2a26 !important;
          color: #f3efe8 !important;
        }
        .size-btn, .size-chip {
          background: #252320 !important;
          border-color: #3a3631 !important;
          color: #f3efe8 !important;
        }
        .size-btn.active, .size-chip.active {
          background: #f3efe8 !important;
          color: #121110 !important;
        }
        .data-table th, .data-table td {
          border-color: #2d2a26 !important;
          color: #e6e0d6 !important;
        }
      `;
    } else {
      document.documentElement.classList.remove('dark-mode');
      document.body.classList.remove('dark-mode');
      if (styleEl) {
        styleEl.remove();
      }
    }
  }, [darkMode]);