import { useState, useEffect } from 'react';

export default function ProductModal({ isOpen, onClose, editingProduct, onSave }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Erkaklar');
  const [sizes, setSizes] = useState(['S', 'M', 'L']);
  const [image, setImage] = useState('');

  useEffect(() => {
    if (editingProduct) {
      setName(editingProduct.name);
      setPrice(editingProduct.price);
      setCategory(editingProduct.category);
      setSizes(editingProduct.sizes);
      setImage(editingProduct.image);
    } else {
      setName('');
      setPrice('');
      setCategory('Erkaklar');
      setSizes(['S', 'M', 'L']);
      setImage('');
    }
  }, [editingProduct, isOpen]);

  if (!isOpen) return null;

  const toggleSize = (sz) => {
    setSizes((prev) =>
      prev.includes(sz) ? prev.filter((s) => s !== sz) : [...prev, sz]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (sizes.length === 0) {
      alert("Kamida bitta o'lcham tanlang!");
      return;
    }
    onSave({
      id: editingProduct ? editingProduct.id : 'prod-' + Date.now(),
      name: name.trim(),
      price: Number(price),
      category,
      sizes,
      image: image.trim()
    });
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-box">
        <div className="modal-header">
          <h3>{editingProduct ? 'Mahsulotni tahrirlash' : "Yangi mahsulot qo'shish"}</h3>
          <button className="icon-close" onClick={onClose}>&times;</button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <label>Mahsulot nomi</label>
          <input
            type="text"
            placeholder="Masalan: Klassik jun palto"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <div className="form-row">
            <div>
              <label>Narxi (so'mda)</label>
              <input
                type="number"
                placeholder="450000"
                min="1000"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />
            </div>
            <div>
              <label>Kategoriya</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="Erkaklar">Erkaklar</option>
                <option value="Ayollar">Ayollar</option>
                <option value="Aksessuarlar">Aksessuarlar</option>
              </select>
            </div>
          </div>

          <label>Mavjud o'lchamlar</label>
          <div className="checkbox-group">
            {['S', 'M', 'L', 'XL'].map((sz) => (
              <label key={sz}>
                <input
                  type="checkbox"
                  checked={sizes.includes(sz)}
                  onChange={() => toggleSize(sz)}
                />{' '}
                {sz}
              </label>
            ))}
          </div>

          <label>Rasm havolasi (URL)</label>
          <input
            type="url"
            placeholder="https://images.unsplash.com/..."
            value={image}
            onChange={(e) => setImage(e.target.value)}
            required
          />

          <button type="submit" className="btn-primary full-width">Saqlash</button>
        </form>
      </div>
    </div>
  );
}