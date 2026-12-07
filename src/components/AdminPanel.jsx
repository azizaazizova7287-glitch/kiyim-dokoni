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
  const [activeTab, setActiveTab] = useState('products');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);

  return (
    <main className="admin-section container">
      <div className="admin-header">
        <div>
          <h1 className="section-title">Boshqaruv Paneli</h1>
          <p className="muted-text">Mahsulotlar va mijozlar buyurtmalarini boshqarish</p>
        </div>
        <button
          className="btn-primary"
          onClick={() => {
            setEditingProduct(null);
            setModalOpen(true);
          }}
        >
          + Yangi mahsulot qo'shish
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Jami tushum</span>
          <strong className="stat-value">{formatPrice(totalRevenue)}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Buyurtmalar soni</span>
          <strong className="stat-value">{orders.length} ta</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Mahsulotlar soni</span>
          <strong className="stat-value">{products.length} ta</strong>
        </div>
      </div>

      <div className="admin-tabs">
        <button
          className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
          onClick={() => setActiveTab('products')}
        >
          Mahsulotlar ro'yxati
        </button>
        <button
          className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          Buyurtmalar
        </button>
      </div>

      {activeTab === 'products' ? (
        <div className="table-wrapper">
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
                  <td>{p.category}</td>
                  <td>{p.sizes.join(', ')}</td>
                  <td>{formatPrice(p.price)}</td>
                  <td>
                    <div className="action-btns">
                      <button
                        className="btn-sm"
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
        <div className="table-wrapper">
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
                    {o.customerName}<br />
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