export default function Navbar({
  category,
  setCategory,
  search,
  setSearch,
  isAdmin,
  setIsAdmin,
  cartCount,
  likedCount,
  onOpenCart
}) {
  const categories = ['Barchasi', 'Erkaklar', 'Ayollar', 'Aksessuarlar'];

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a
          href="#"
          className="logo"
          onClick={(e) => {
            e.preventDefault();
            setIsAdmin(false);
            setCategory('Barchasi');
          }}
        >
          <span className="logo-mark">A</span>
          <div className="logo-text-wrap">
            <span className="logo-title">ATELIER</span>
            <span className="logo-sub">FASHION STUDIO</span>
          </div>
        </a>

        <nav className="nav-links">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`nav-link ${!isAdmin && category === cat ? 'active' : ''}`}
              onClick={() => {
                setIsAdmin(false);
                setCategory(cat);
              }}
            >
              {cat}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <div className="search-box">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              type="text"
              placeholder="Qidirish..."
              value={search}
              onChange={(e) => {
                if (isAdmin) setIsAdmin(false);
                setSearch(e.target.value);
              }}
            />
            {search && (
              <button
                type="button"
                className="clear-search-btn"
                onClick={() => setSearch('')}
                title="Tozalash"
              >
                &times;
              </button>
            )}
          </div>

          <button
            type="button"
            className={`circle-icon-btn ${!isAdmin && category === 'Sevimlilar' ? 'active-like' : ''}`}
            onClick={() => {
              setIsAdmin(false);
              setCategory(category === 'Sevimlilar' ? 'Barchasi' : 'Sevimlilar');
            }}
            title="Sevimlilar"
          >
            <span>♥</span>
            {likedCount > 0 && <span className="mini-dot-badge">{likedCount}</span>}
          </button>

          <button
            type="button"
            className={`admin-pill-btn ${isAdmin ? 'active-admin' : ''}`}
            onClick={() => setIsAdmin(!isAdmin)}
            title="Boshqaruv paneli"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="12" r="3"></circle>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
            </svg>
            <span>{isAdmin ? "Do'kon" : 'Boshqaruv'}</span>
          </button>

          <button type="button" className="cart-pill-btn" onClick={onOpenCart}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            <span>Savatcha</span>
            <span className="cart-badge">{cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
}