import { useState } from 'react';
import { formatPrice } from '../data/initialData';

export default function ProductCard({ product, onAddToCart, isLiked, onToggleLike }) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'M');

  return (
    <article className="product-card">
      <div className="product-img-wrap">
        <div className="card-badges-left">
          <span className="product-cat-tag">{product.category}</span>
          {product.badge && (
            <span className={`product-status-tag ${product.badge === 'Xit' ? 'tag-hit' : 'tag-new'}`}>
              {product.badge}
            </span>
          )}
        </div>

        <button
          type="button"
          className={`like-btn ${isLiked ? 'liked' : ''}`}
          onClick={() => onToggleLike(product.id)}
          title={isLiked ? 'Sevimlilardan olish' : "Sevimlilarga qo'shish"}
        >
          {isLiked ? '♥' : '♡'}
        </button>

        <img src={product.image} alt={product.name} loading="lazy" />
      </div>

      <div className="product-info">
        <div>
          <h3 className="product-name">{product.name}</h3>
          {product.color && <span className="product-color">{product.color}</span>}
        </div>
        <span className="product-price">{formatPrice(product.price)}</span>
      </div>

      <div className="size-selector">
        {product.sizes.map((sz) => (
          <button
            key={sz}
            type="button"
            className={`size-chip ${selectedSize === sz ? 'selected' : ''}`}
            onClick={() => setSelectedSize(sz)}
          >
            {sz}
          </button>
        ))}
      </div>

      <button
        type="button"
        className="add-to-cart-btn"
        onClick={() => onAddToCart(product, selectedSize)}
      >
        Savatga qo'shish
      </button>
    </article>
  );
}