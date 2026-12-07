import { useState } from 'react';
import { formatPrice } from '../data/initialData';
import ProductModal from './ProductModal';

export default function AdminPanel({
  products,
  orders,
  onSaveProduct,
  onDeleteProduct,
  onChangeOrderStatus
}) {
  // Parol holati
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem('atelier_admin') === 'true'
  );
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(false);

  // Admin panel holatlari
  const [activeTab, setActiveTab] = useState('products');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'user000') {
      sessionStorage.setItem('atelier_admin', 'true');
      setIsAuthenticated(true);
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('atelier_admin');
    setIsAuthenticated(false);
    setPassword('');
  };

  // Agar parol kiritilmagan bo'lsa, Login oynasini ko'rsatish
  if (!isAuthenticated) {
    return (
      <div className="admin-login-wrapper">
        <form className="admin-login-card" onSubmit={handleLogin}>
          <span className="admin-badge">ATELIER ADMIN</span>
          <h2>Boshqaruvga kirish</h2>
          <p>Davom etish uchun admin parolini kiriting</p>

          <input
            type="password"
            className="admin-pass-input"
            placeholder="Parolni kiriting..."
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setLoginError(false);
            }}
            autoFocus
          />

          {loginError && (
            <div className="admin-login-error">
              Parol noto‘g‘ri! Qaytadan urinib ko‘ring.
            </div>
          )}

          <button type="submit" className="btn-primary admin-login-btn">
            Kirish
          </button>
        </form>
      </div>
    );
  }

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);

  return (
    <main className="admin-section container">
      {/* Yuqori sarlavha qismi */}
      <div className="admin-header premium-header">
        <div>
          <span className="admin-subtitle">ATELIER BOSHQARUV TIZIMI</span>
          <h1 className="section-title">Boshqaruv Paneli</h1>
          <p className="muted-text">Mahsulotlar va mijozlar buyurtmalarini boshqarish</p>
        </div>

        <div className="admin-header-actions">
          <button
            className="btn-primary"
            onClick={() => {
              setEditingProduct(null);
              setModalOpen(true);
            }}
          >
            + Yangi mahsulot qo'shish
          </button>
          <button className="btn-logout" onClick={handleLogout}>
            Chiqish
          </button>
        </div>
      </div>

      {/* Statistika kartochkalari */}
      <div className="stats-grid">
        <div className="stat-card revenue-card">
          <div className="stat-top">
            <span className="stat-label">Jami tushum</span>
            <span className="stat-icon">💰</span>
          </div>
          <strong className="stat-value">{formatPrice(totalRevenue)}</strong>
          <span className="stat-hint">Barcha buyurtmalar bo‘yicha</span>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span className="stat-label">Buyurtmalar soni</span>
            <span className="stat-icon">🛍️</span>
          </div>
          <strong className="stat-value">{orders.length} ta</strong>
          <span className="stat-hint">Faol va yakunlangan</span>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span className="stat-label">Mahsulotlar soni</span>
            <span className="stat-icon">🧥</span>
          </div>
          <strong className="stat-value">{products.length} ta</strong>
          <span className="stat-hint">Katalogdagi jami kiyimlar</span>
        </div>
      </div>

      {/* Bo'limlar (Tabs) */}
      <div className="admin-tabs">
        <button
          className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
          onClick={() => setActiveTab('products')}
        >
          Mahsulotlar ro'yxati ({products.length})
        </button>
        <button
          className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          Buyurtmalar ({orders.length})
        </button>
      </div>

      {/* Jadval qismi */}
      {activeTab === 'products' ? (
        <div className="table-wrapper premium-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Rasm</th>
                <th>Mahsulot nomi</th>
                <th>Kategoriya</th>
                <th>O'lchamlar</th>
                <th>Narxi</th>
                <th>Amallar</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id}>
                  <td>
                    <img src={p.image} className="table-thumb" alt={p.name} />
                  </td>
                  <td>
                    <strong>{p.name}</strong>
                  </td>
                  <td>
                    <span className="category-pill">{p.category}</span>
                  </td>
                  <td>
                    <div className="size-badges">
                      {p.sizes.map((s) => (
                        <span key={s} className="size-tag">{s}</span>
                      ))}
                    </div>
                  </td>
                  <td>
                    <strong className="price-text">{formatPrice(p.price)}</strong>
                  </td>
                  <td>
                    <div className="action-btns">
                      <button
                        className="btn-sm btn-edit"
                        onClick={() => {
                          setEditingProduct(p);
                          setModalOpen(true);
                        }}
                      >
                        Tahrirlash
                      </button>
                      <button
                        className="btn-sm btn-danger"
                        onClick={() => onDeleteProduct(p.id)}
                      >
                        O'chirish
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="table-wrapper premium-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID / Sana</th>
                <th>Mijoz</th>
                <th>Manzil</th>
                <th>Mahsulotlar</th>
                <th>Jami summa</th>
                <th>Holati</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>
                    <strong>{o.id}</strong>
                    <br />
                    <small style={{ color: '#7a756d' }}>{o.date}</small>
                  </td>
                  <td>
                    <strong>{o.customerName}</strong>
                    <br />
                    <small style={{ color: '#7a756d' }}>{o.phone}</small>
                  </td>
                  <td>{o.address}</td>
                  <td>
                    {o.items.map((i, idx) => (
                      <div key={idx} className="order-item-line">
                        {i.name} <span>({i.size})</span> × {i.qty}
                      </div>
                    ))}
                  </td>
                  <td>
                    <strong className="price-text">{formatPrice(o.total)}</strong>
                  </td>
                  <td>
                    <select
                      className={`select-input status-${o.status}`}
                      value={o.status}
                      onChange={(e) => onChangeOrderStatus(o.id, e.target.value)}
                    >
                      <option value="Yangi">Yangi</option>
                      <option value="Yetkazilmoqda">Yetkazilmoqda</option>
                      <option value="Yakunlandi">Yakunlandi</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ProductModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        editingProduct={editingProduct}
        onSave={onSaveProduct}
      />
    </main>
  );
}