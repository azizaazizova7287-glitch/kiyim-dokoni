import { useState, useEffect } from 'react';
import { INITIAL_PRODUCTS, INITIAL_ORDERS } from './data/initialData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import AdminPanel from './components/AdminPanel';
import './App.css';

export default function App() {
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

  const handleToggleLike = (productId) => {
    const product = products.find((p) => p.id === productId);
    setLikedIds((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        if (product) showToast(`"${product.name}" sevimlilardan olib tashlandi`);
        return prev.filter((id) => id !== productId);
      } else {
        if (product) showToast(`"${product.name}" sevimlilarga qo'shildi ♥`);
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
    showToast(`"${product.name}" (${size}) savatchaga qo'shildi`);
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
    showToast('Buyurtmangiz muvaffaqiyatli qabul qilindi!');
  };

  const handleSaveProduct = (productData) => {
    setProducts((prev) => {
      const exists = prev.some((p) => p.id === productData.id);
      if (exists) {
        showToast('Mahsulot yangilandi');
        return prev.map((p) => (p.id === productData.id ? productData : p));
      }
      showToast("Yangi mahsulot qo'shildi");
      return [productData, ...prev];
    });
  };

  const handleDeleteProduct = (id) => {
    if (!window.confirm("Ushbu mahsulotni o'chirishni tasdiqlaysizmi?")) return;
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setLikedIds((prev) => prev.filter((item) => item !== id));
    showToast("Mahsulot o'chirildi");
  };

  const handleChangeOrderStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
    showToast(`Buyurtma holati "${newStatus}" ga o'zgartirildi`);
  };

  // Rassortirovan: Kategoriya + Sevimlilar + Qidiruv + O'lcham + Narx/Yangi saralash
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
      />

      {!isAdmin ? (
        <main>
          <Hero category={category} />
          <section className="catalog-section container" id="catalogSection">
            <div className="catalog-header">
              <div>
                <h2 className="section-title">
                  {search.trim()
                    ? `"${search}" bo'yicha qidiruv natijalari`
                    : category === 'Barchasi'
                    ? 'Barcha mahsulotlar'
                    : category === 'Sevimlilar'
                    ? 'Sevimli mahsulotlar'
                    : `${category} kolleksiyasi`}
                </h2>
                <p className="product-count">{filteredProducts.length} ta mahsulot ko'rsatilmoqda</p>
              </div>

              <div className="filters">
                <div className="filter-group">
                  <label>O'lcham:</label>
                  <select
                    className="select-input"
                    value={sizeFilter}
                    onChange={(e) => setSizeFilter(e.target.value)}
                  >
                    <option value="Barchasi">Barchasi</option>
                    <option value="S">S</option>
                    <option value="M">M</option>
                    <option value="L">L</option>
                    <option value="XL">XL</option>
                  </select>
                </div>

                <div className="filter-group">
                  <label>Saralash:</label>
                  <select
                    className="select-input"
                    value={sortFilter}
                    onChange={(e) => setSortFilter(e.target.value)}
                  >
                    <option value="default">Standart tartib</option>
                    <option value="new">Avval yangilari</option>
                    <option value="hit">Ommabop (Xit)</option>
                    <option value="price-asc">Narx: Arzondan qimmatga</option>
                    <option value="price-desc">Narx: Qimmatdan arzonga</option>
                  </select>
                </div>
              </div>
            </div>

            {/* TEZKOR BO'LIMLAR (RASSORTIROVKA CHIPS) */}
            <div className="category-chips-bar">
              {quickCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`cat-filter-chip ${category === cat ? 'active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat === 'Sevimlilar' ? `♥ Sevimlilar (${likedIds.length})` : cat}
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
                  Filtrlarni tozalash ×
                </button>
              )}
            </div>

            <div className="product-grid">
              {filteredProducts.length === 0 ? (
                <p style={{ color: '#6e655c', gridColumn: '1/-1', padding: '40px 0' }}>
                  {category === 'Sevimlilar'
                    ? "Hozircha sevimli mahsulotlar yo'q. Kartochkadagi yurakchani bosing."
                    : 'Tanlangan filtrlar bo‘yicha mahsulot topilmadi.'}
                </p>
              ) : (
                filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                    isLiked={likedIds.includes(product.id)}
                    onToggleLike={handleToggleLike}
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
        />
      )}

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onCheckout={handleCheckout}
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
          <p>© 2026 ATELIER Minimalist Fashion Store. Barcha huquqlar himoyalangan.</p>
        </div>
      </footer>
    </>
  );
}