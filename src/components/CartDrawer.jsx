import { useState } from 'react';
import { formatPrice } from '../data/initialData';

export default function CartDrawer({ isOpen, onClose, cart, onUpdateQty, onCheckout }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    onCheckout({ customerName: name, phone, address, total });
    setName('');
    setPhone('');
    setAddress('');
  };

  return (
    <>
      {isOpen && <div className="overlay" onClick={onClose} />}
      <aside className={`cart-drawer ${isOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <h3>Savatcha</h3>
          <button className="icon-close" onClick={onClose}>&times;</button>
        </div>

        <div className="drawer-body">
          {cart.length === 0 ? (
            <p style={{ color: '#666', textAlign: 'center', marginTop: '40px' }}>
              Savatchangiz hozircha bo'sh.
            </p>
          ) : (
            cart.map((item, idx) => (
              <div className="cart-item" key={`${item.productId}-${item.size}`}>
                <img src={item.image} alt={item.name} />
                <div className="cart-item-details">
                  <div className="cart-item-title">{item.name}</div>
                  <div className="cart-item-meta">
                    O'lcham: {item.size} | {formatPrice(item.price)}
                  </div>
                  <div className="qty-controls">
                    <button className="qty-btn" onClick={() => onUpdateQty(idx, -1)}>-</button>
                    <span>{item.qty}</span>
                    <button className="qty-btn" onClick={() => onUpdateQty(idx, 1)}>+</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="drawer-footer">
            <div className="cart-total-row">
              <span>Jami summa:</span>
              <strong>{formatPrice(total)}</strong>
            </div>

            <form className="checkout-form" onSubmit={handleSubmit}>
              <h4>Buyurtma ma'lumotlari</h4>
              <input
                type="text"
                placeholder="Ismingiz"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <input
                type="tel"
                placeholder="Telefon raqamingiz (+998...)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Yetkazib berish manzili"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
              <button type="submit" className="btn-primary full-width">
                Buyurtmani rasmiylashtirish
              </button>
            </form>
          </div>
        )}
      </aside>
    </>
  );
}