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
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem('atelier_admin') === 'true'
  );
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(false);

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

  // PAROL OYNASI (O'rtada va chiroyli dizaynda)
  if (!isAuthenticated) {
    return (
      <div style={{
        minHeight: '72vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px',
        backgroundColor: '#f7f5f0'
      }}>
        <form
          onSubmit={handleLogin}
          style={{
            background: '#ffffff',
            border: '1px solid #e6e1d8',
            borderRadius: '24px',
            padding: '44px 36px',
            width: '100%',
            maxWidth: '410px',
            textAlign: 'center',
            boxShadow: '0 20px 50px rgba(28, 27, 24, 0.07)'
          }}
        >
          <span style={{
            display: 'inline-block',
            fontSize: '11px',
            letterSpacing: '2.5px',
            fontWeight: '600',
            color: '#8c857b',
            background: '#f5f2ec',
            padding: '6px 14px',
            borderRadius: '999px',
            marginBottom: '16px'
          }}>
            ATELIER ADMIN
          </span>

          <h2 style={{
            margin: '0 0 8px',
            fontSize: '26px',
            fontWeight: '600',
            color: '#1c1b18'
          }}>
            Boshqaruvga kirish
          </h2>

          <p style={{
            margin: '0 0 26px',
            fontSize: '14px',
            color: '#6e6a63'
          }}>
            Davom etish uchun admin parolini kiriting
          </p>

          <input
            type="password"
            placeholder="Parolni kiriting..."
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setLoginError(false);
            }}
            autoFocus
            style={{
              width: '100%',
              padding: '14px 16px',
              borderRadius: '14px',
              border: '1px solid #dcd6cb',
              background: '#faf9f6',
              fontSize: '15px',
              outline: 'none',
              marginBottom: '14px',
              boxSizing: 'border-box'
            }}
          />

          {loginError && (
            <div style={{
              color: '#c92a2a',
              background: '#fff5f5',
              border: '1px solid #ffc9c9',
              padding: '10px',
              borderRadius: '10px',
              fontSize: '13px',
              marginBottom: '14px'
            }}>
              Parol noto‘g‘ri! Qaytadan urinib ko‘ring.
            </div>
          )}

          <button
            type="submit"
            style={{
              width: '100%',
              padding: '14px',
              borderRadius: '14px',
              background: '#1c1b18',
              color: '#ffffff',
              border: 'none',
              fontSize: '15px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            Kirish
          </button>
        </form>
      </div>
    );
  }

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);

  return (
    <main className="admin-section container" style={{ paddingTop: '30px', paddingBottom: '50px' }}>
      {/* Yuqori sarlavha qismi */}
      <div className="admin-header" style={{
        background: '#ffffff',
        padding: '24px 28px',
        borderRadius: '20px',
        border: '1px solid #eae5dc',
        boxShadow: '0 6px 20px rgba(0, 0, 0, 0.03)',
        marginBottom: '24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div>
          <span style={{
            fontSize: '11px',
            letterSpacing: '2px',
            color: '#8c857b',
            fontWeight: '600'
          }}>
            ATELIER BOSHQARUV TIZIMI
          </span>
          <h1 className="section-title" style={{ margin: '4px 0' }}>Boshqaruv Paneli</h1>
          <p className="muted-text" style={{ margin: 0 }}>Mahsulotlar va mijozlar buyurtmalarini boshqarish</p>
        </div>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <button
            className="btn-primary"
            onClick={() => {
              setEditingProduct(null);
              setModalOpen(true);
            }}
          >
            + Yangi mahsulot qo'shish
          </button>
          <button
            onClick={handleLogout}
            style={{
              background: '#f5f2ec',
              color: '#1c1b18',
              border: '1px solid #e0dad0',
              padding: '12px 18px',
              borderRadius: '999px',
              fontWeight: '500',
              cursor: 'pointer'
            }}
          >
            Chiqish
          </button>
        </div>
      </div>

      {/* Statistika kartochkalari */}
      <div className="stats-grid" style={{ marginBottom: '26px' }}>
        <div className="stat-card" style={{
          background: 'linear-gradient(135deg, #1c1b18 0%, #33302a 100%)',
          color: '#ffffff',
          borderRadius: '20px',
          padding: '22px 24px',
          border: 'none'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ color: '#cfc9be', fontSize: '14px' }}>Jami tushum</span>
            <span>💰</span>
          </div>
          <strong style={{ fontSize: '26px', display: 'block' }}>{formatPrice(totalRevenue)}</strong>
          <small style={{ color: '#a8a296', marginTop: '6px', display: 'block' }}>Barcha buyurtmalar bo‘yicha</small>
        </div>

        <div className="stat-card" style={{
          background: '#ffffff',
          border: '1px solid #eae5dc',
          borderRadius: '20px',
          padding: '22px 24px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span className="stat-label">Buyurtmalar soni</span>
            <span>🛍️</span>
          </div>
          <strong className="stat-value">{orders.length} ta</strong>
          <small style={{ color: '#8c857b', marginTop: '6px', display: 'block' }}>Faol va yakunlangan</small>
        </div>

        <div className="stat-card" style={{
          background: '#ffffff',
          border: '1px solid #eae5dc',
          borderRadius: '20px',
          padding: '22px 24px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span className="stat-label">Mahsulotlar soni</span>
            <span>🧥</span>
          </div>
          <strong className="stat-value">{products.length} ta</strong>
          <small style={{ color: '#8c857b', marginTop: '6px', display: 'block' }}>Katalogdagi jami kiyimlar</small>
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
        <div className="table-wrapper" style={{
          background: '#ffffff',
          border: '1px solid #eae5dc',
          borderRadius: '20px',
          padding: '8px',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.03)'
        }}>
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
                  <td><img src={p.image} className="table-thumb" alt={p.name} /></td>
                  <td><strong>{p.name}</strong></td>
                  <td>
                    <span style={{
                      background: '#f4f1ea',
                      color: '#4a463f',
                      padding: '5px 12px',
                      borderRadius: '999px',
                      fontSize: '13px',
                      fontWeight: '500'
                    }}>
                      {p.category}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                      {p.sizes.map((s) => (
                        <span key={s} style={{
                          background: '#faf8f5',
                          border: '1px solid #e2ddd3',
                          padding: '3px 8px',
                          borderRadius: '6px',
                          fontSize: '12px',
                          fontWeight: '600'
                        }}>
                          {s}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td><strong>{formatPrice(p.price)}</strong></td>
                  <td>
                    <div className="action-btns">
                      <button
                        className="btn-sm"
                        style={{ background: '#f5f2ec', border: '1px solid #dfd9ce' }}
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
        <div className="table-wrapper" style={{
          background: '#ffffff',
          border: '1px solid #eae5dc',
          borderRadius: '20px',
          padding: '8px',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.03)'
        }}>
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
                    <strong>{o.id}</strong><br />
                    <small style={{ color: '#666' }}>{o.date}</small>
                  </td>
                  <td>
                    <strong>{o.customerName}</strong><br />
                    <small style={{ color: '#666' }}>{o.phone}</small>
                  </td>
                  <td>{o.address}</td>
                  <td>
                    {o.items.map((i, idx) => (
                      <div key={idx}>{i.name} ({i.size}) x{i.qty}</div>
                    ))}
                  </td>
                  <td><strong>{formatPrice(o.total)}</strong></td>
                  <td>
                    <select
                      className="select-input"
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