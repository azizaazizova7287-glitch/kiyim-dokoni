import { useState, useEffect } from 'react';
import { INITIAL_PRODUCTS, INITIAL_ORDERS } from './data/initialData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import AdminPanel from './components/AdminPanel';
import './App.css';

const TRANSLATIONS = {
  uz: {
    allProducts: 'Barcha mahsulotlar',
    likedProducts: 'Sevimli mahsulotlar',
    collectionSuffix: 'kolleksiyasi',
    searchResults: (q) => `"${q}" bo'yicha qidiruv natijalari`,
    showingCount: (n) => `${n} ta mahsulot ko'rsatilmoqda`,
    sizeLabel: "O'lcham:",
    sortLabel: 'Saralash:',
    allOption: 'Barchasi',
    sortDefault: 'Standart tartib',
    sortNew: 'Avval yangilari',
    sortHit: 'Ommabop (Xit)',
    sortPriceAsc: 'Narx: Arzondan qimmatga',
    sortPriceDesc: 'Narx: Qimmatdan arzonga',
    catAll: 'Barchasi',
    catMen: 'Erkaklar',
    catWomen: 'Ayollar',
    catAcc: 'Aksessuarlar',
    catLiked: 'Sevimlilar',
    resetFilters: 'Filtrlarni tozalash ×',
    noLiked: "Hozircha sevimli mahsulotlar yo'q. Kartochkadagi yurakchani bosing.",
    noFound: 'Tanlangan filtrlar bo‘yicha mahsulot topilmadi.',
    toastRemovedLike: (name) => `"${name}" sevimlilardan olib tashlandi`,
    toastAddedLike: (name) => `"${name}" sevimlilarga qo'shildi ♥`,
    toastAddedCart: (name, size) => `"${name}" (${size}) savatchaga qo'shildi`,
    toastOrderSuccess: 'Buyurtmangiz muvaffaqiyatli qabul qilindi!',
    toastProdUpdated: 'Mahsulot yangilandi',
    toastProdAdded: "Yangi mahsulot qo'shildi",
    confirmDelete: "Ushbu mahsulotni o'chirishni tasdiqlaysizmi?",
    toastProdDeleted: "Mahsulot o'chirildi",
    toastStatusChanged: (st) => `Buyurtma holati "${st}" ga o'zgartirildi`,
    footerRights: '© 2026 ATELIER Minimalist Fashion Store. Barcha huquqlar himoyalangan.'
  },
  ru: {
    allProducts: 'Все товары',
    likedProducts: 'Избранные товары',
    collectionSuffix: '— коллекция',
    searchResults: (q) => `Результаты поиска по "${q}"`,
    showingCount: (n) => `Показано товаров: ${n}`,
    sizeLabel: 'Размер:',
    sortLabel: 'Сортировка:',
    allOption: 'Все',
    sortDefault: 'По умолчанию',
    sortNew: 'Сначала новинки',
    sortHit: 'Популярные (Хит)',
    sortPriceAsc: 'Цена: по возрастанию',
    sortPriceDesc: 'Цена: по убыванию',
    catAll: 'Все',
    catMen: 'Мужчинам',
    catWomen: 'Женщинам',
    catAcc: 'Аксессуары',
    catLiked: 'Избранное',
    resetFilters: 'Сбросить фильтры ×',
    noLiked: 'Пока нет избранных товаров. Нажмите на сердечко на карточке.',
    noFound: 'По выбранным фильтрам ничего не найдено.',
    toastRemovedLike: (name) => `"${name}" удалено из избранного`,
    toastAddedLike: (name) => `"${name}" добавлено в избранное ♥`,
    toastAddedCart: (name, size) => `"${name}" (${size}) добавлено в корзину`,
    toastOrderSuccess: 'Ваш заказ успешно принят!',
    toastProdUpdated: 'Товар обновлён',
    toastProdAdded: 'Новый товар добавлен',
    confirmDelete: 'Вы подтверждаете удаление этого товара?',
    toastProdDeleted: 'Товар удалён',
    toastStatusChanged: (st) => `Статус заказа изменён на "${st}"`,
    footerRights: '© 2026 ATELIER Minimalist Fashion Store. Все права защищены.'
  },
  en: {
    allProducts: 'All Products',
    likedProducts: 'Wishlist',
    collectionSuffix: 'Collection',
    searchResults: (q) => `Search results for "${q}"`,
    showingCount: (n) => `Showing ${n} items`,
    sizeLabel: 'Size:',
    sortLabel: 'Sort by:',
    allOption: 'All',
    sortDefault: 'Default',
    sortNew: 'Newest first',
    sortHit: 'Popular (Hit)',
    sortPriceAsc: 'Price: Low to High',
    sortPriceDesc: 'Price: High to Low',
    catAll: 'All',
    catMen: 'Men',
    catWomen: 'Women',
    catAcc: 'Accessories',
    catLiked: 'Wishlist',
    resetFilters: 'Clear filters ×',
    noLiked: 'No liked items yet. Click the heart icon on any product.',
    noFound: 'No products found matching your filters.',
    toastRemovedLike: (name) => `"${name}" removed from wishlist`,
    toastAddedLike: (name) => `"${name}" added to wishlist ♥`,
    toastAddedCart: (name, size) => `"${name}" (${size}) added to cart`,
    toastOrderSuccess: 'Your order has been placed successfully!',
    toastProdUpdated: 'Product updated',
    toastProdAdded: 'New product added',
    confirmDelete: 'Are you sure you want to delete this product?',
    toastProdDeleted: 'Product deleted',
    toastStatusChanged: (st) => `Order status changed to "${st}"`,
    footerRights: '© 2026 ATELIER Minimalist Fashion Store. All rights reserved.'
  }
};

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('atelier_lang') || 'uz');
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('atelier_dark') === 'true');

  const t = TRANSLATIONS[lang] || TRANSLATIONS.uz;

  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem('atelier_products_v2');
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('atelier_orders_v2');
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('atelier_cart_v2');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [likedIds, setLikedIds] = useState(() => {
    try {
      const saved = localStorage.getItem('atelier_likes_v2');
      return saved ? JSON.parse(saved) : ['prod-1', 'prod-7'];
    } catch {
      return ['prod-1', 'prod-7'];
    }
  });

  const [category, setCategory] = useState('Barchasi');
  const [sizeFilter, setSizeFilter] = useState('Barchasi');
  const [sortFilter, setSortFilter] = useState('default');
  const [search, setSearch] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    localStorage.setItem('atelier_lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('atelier_dark', darkMode);
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('atelier_products_v2', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('atelier_orders_v2', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('atelier_cart_v2', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('atelier_likes_v2', JSON.stringify(likedIds));
  }, [likedIds]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const getCategoryLabel = (catKey) => {
    if (catKey === 'Barchasi') return t.catAll;
    if (catKey === 'Erkaklar') return t.catMen;
    if (catKey === 'Ayollar') return t.catWomen;
    if (catKey === 'Aksessuarlar') return t.catAcc;
    if (catKey === 'Sevimlilar') return t.catLiked;
    return catKey;
  };

  const handleToggleLike = (productId) => {
    const product = products.find((p) => p.id === productId);
    setLikedIds((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        if (product) showToast(t.toastRemovedLike(product.name));
        return prev.filter((id) => id !== productId);
      } else {
        if (product) showToast(t.toastAddedLike(product.name));
        return [...prev, productId];
      }
    });
  };

  const handleAddToCart = (product, size) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === product.id && i.size === size);
      if (existing) {
        return prev.map((i) =>
          i.productId === product.id && i.size === size ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          size,
          qty: 1
        }
      ];
    });
    showToast(t.toastAddedCart(product.name, size));
  };

  const handleUpdateQty = (index, delta) => {
    setCart((prev) =>
      prev
        .map((item, i) => (i === index ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleCheckout = ({ customerName, phone, address, total }) => {
    const today = new Date();
    const dateStr = `${String(today.getDate()).padStart(2, '0')}.${String(
      today.getMonth() + 1
    ).padStart(2, '0')}.${today.getFullYear()}`;

    const newOrder = {
      id: 'ORD-' + Math.floor(1000 + Math.random() * 9000),
      date: dateStr,
      customerName,
      phone,
      address,
      items: cart.map((c) => ({ name: c.name, size: c.size, qty: c.qty, price: c.price })),
      total,
      status: 'Yangi'
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setCartOpen(false);
    showToast(t.toastOrderSuccess);
  };

  const handleSaveProduct = (productData) => {
    setProducts((prev) => {
      const exists = prev.some((p) => p.id === productData.id);
      if (exists) {
        showToast(t.toastProdUpdated);
        return prev.map((p) => (p.id === productData.id ? productData : p));
      }
      showToast(t.toastProdAdded);
      return [productData, ...prev];
    });
  };

  const handleDeleteProduct = (id) => {
    if (!window.confirm(t.confirmDelete)) return;
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setLikedIds((prev) => prev.filter((item) => item !== id));
    showToast(t.toastProdDeleted);
  };

  const handleChangeOrderStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
    showToast(t.toastStatusChanged(newStatus));
  };

  const filteredProducts = products
    .filter((p) => {
      const matchCat =
        category === 'Barchasi'
          ? true
          : category === 'Sevimlilar'
          ? likedIds.includes(p.id)
          : p.category === category;
      const matchSize = sizeFilter === 'Barchasi' || p.sizes.includes(sizeFilter);
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.color && p.color.toLowerCase().includes(q));
      return matchCat && matchSize && matchSearch;
    })
    .sort((a, b) => {
      if (sortFilter === 'price-asc') return a.price - b.price;
      if (sortFilter === 'price-desc') return b.price - a.price;
      if (sortFilter === 'new') return (b.badge === 'Yangi') - (a.badge === 'Yangi');
      if (sortFilter === 'hit') return (b.badge === 'Xit') - (a.badge === 'Xit');
      return 0;
    });

  const totalCartItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const quickCategories = ['Barchasi', 'Erkaklar', 'Ayollar', 'Aksessuarlar', 'Sevimlilar'];

  return (
    <>
      <Navbar
        category={category}
        setCategory={setCategory}
        search={search}
        setSearch={setSearch}
        isAdmin={isAdmin}
        setIsAdmin={setIsAdmin}
        cartCount={totalCartItems}
        likedCount={likedIds.length}
        onOpenCart={() => setCartOpen(true)}
        lang={lang}
        setLang={setLang}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {!isAdmin ? (
        <main>
          <Hero category={category} lang={lang} />
          <section className="catalog-section container" id="catalogSection">
            <div className="catalog-header">
              <div>
                <h2 className="section-title">
                  {search.trim()
                    ? t.searchResults(search)
                    : category === 'Barchasi'
                    ? t.allProducts
                    : category === 'Sevimlilar'
                    ? t.likedProducts
                    : `${getCategoryLabel(category)} ${t.collectionSuffix}`}
                </h2>
                <p className="product-count">{t.showingCount(filteredProducts.length)}</p>
              </div>

              <div className="filters">
                <div className="filter-group">
                  <label>{t.sizeLabel}</label>
                  <select
                    className="select-input"
                    value={sizeFilter}
                    onChange={(e) => setSizeFilter(e.target.value)}
                  >
                    <option value="Barchasi">{t.allOption}</option>
                    <option value="S">S</option>
                    <option value="M">M</option>
                    <option value="L">L</option>
                    <option value="XL">XL</option>
                  </select>
                </div>

                <div className="filter-group">
                  <label>{t.sortLabel}</label>
                  <select
                    className="select-input"
                    value={sortFilter}
                    onChange={(e) => setSortFilter(e.target.value)}
                  >
                    <option value="default">{t.sortDefault}</option>
                    <option value="new">{t.sortNew}</option>
                    <option value="hit">{t.sortHit}</option>
                    <option value="price-asc">{t.sortPriceAsc}</option>
                    <option value="price-desc">{t.sortPriceDesc}</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="category-chips-bar">
              {quickCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`cat-filter-chip ${category === cat ? 'active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat === 'Sevimlilar'
                    ? `♥ ${t.catLiked} (${likedIds.length})`
                    : getCategoryLabel(cat)}
                </button>
              ))}
              {(sizeFilter !== 'Barchasi' || sortFilter !== 'default' || search) && (
                <button
                  type="button"
                  className="reset-filters-btn"
                  onClick={() => {
                    setSizeFilter('Barchasi');
                    setSortFilter('default');
                    setSearch('');
                  }}
                >
                  {t.resetFilters}
                </button>
              )}
            </div>

            <div className="product-grid">
              {filteredProducts.length === 0 ? (
                <p style={{ color: '#8a8279', gridColumn: '1/-1', padding: '40px 0' }}>
                  {category === 'Sevimlilar' ? t.noLiked : t.noFound}
                </p>
              ) : (
                filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                    isLiked={likedIds.includes(product.id)}
                    onToggleLike={handleToggleLike}
                    lang={lang}
                  />
                ))
              )}
            </div>
          </section>
        </main>
      ) : (
        <AdminPanel
          products={products}
          orders={orders}
          onSaveProduct={handleSaveProduct}
          onDeleteProduct={handleDeleteProduct}
          onChangeOrderStatus={handleChangeOrderStatus}
          lang={lang}
        />
      )}

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onCheckout={handleCheckout}
        lang={lang}
      />

      {toast && <div className="toast">{toast}</div>}

      <footer className="footer">
        <div className="container footer-inner">
          <div className="logo">
            <span className="logo-mark">A</span>
            <div className="logo-text-wrap">
              <span className="logo-title">ATELIER</span>
              <span className="logo-sub">FASHION STUDIO</span>
            </div>
          </div>
          <p>{t.footerRights}</p>
        </div>
      </footer>
    </>
  );
}