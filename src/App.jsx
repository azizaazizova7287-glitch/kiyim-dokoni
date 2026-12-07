const [lang, setLang] = useState(() => localStorage.getItem('atelier_lang') || 'uz');
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('atelier_dark') === 'true');

  useEffect(() => {
    localStorage.setItem('atelier_dark', String(darkMode));
    const styleId = 'atelier-dark-theme-style';
    let styleEl = document.getElementById(styleId);

    if (darkMode) {
      if (!styleEl) {
        styleEl = document.createElement('style');
        styleEl.id = styleId;
        document.head.appendChild(styleEl);
      }
      styleEl.innerHTML = `
        html, body, #root, main {
          background-color: #121110 !important;
          color: #f3efe8 !important;
        }
        header, .navbar, footer, .footer {
          background-color: #181715 !important;
          border-color: #2c2925 !important;
          color: #f3efe8 !important;
        }
        h1, h2, h3, h4, strong, .logo-title, .section-title, .product-title {
          color: #f5f1ea !important;
        }
        p, span, label, small, .logo-sub, .product-count, .muted-text {
          color: #b5ada2 !important;
        }
        .logo-mark {
          background: #f3efe8 !important;
          color: #121110 !important;
        }
        .nav-links {
          background: #22201d !important;
          border-color: #332f2a !important;
        }
        .nav-link.active {
          background: #f3efe8 !important;
          color: #121110 !important;
        }
        .search-box, .select-input, .circle-icon-btn, .cat-filter-chip, .admin-pill-btn {
          background: #22201d !important;
          border-color: #36322d !important;
          color: #f3efe8 !important;
        }
        .search-box input {
          color: #f3efe8 !important;
        }
        .cat-filter-chip.active {
          background: #f3efe8 !important;
          color: #121110 !important;
        }
        section, .hero, .hero-section, .product-card, .stat-card, .table-wrapper, .admin-header, .cart-drawer, .modal-content {
          background: #1a1917 !important;
          border-color: #2e2b27 !important;
          color: #f3efe8 !important;
        }
        .data-table th, .data-table td {
          border-color: #2e2b27 !important;
          color: #e8e2d8 !important;
        }
      `;
    } else if (styleEl) {
      styleEl.remove();
    }
  }, [darkMode]);