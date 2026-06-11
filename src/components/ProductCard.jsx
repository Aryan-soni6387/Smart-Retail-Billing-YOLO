import React from 'react';

export default function ProductCard({ product, onAdd }) {
  return (
    <div className="product-card">
      <img src={product.image || ''} alt={product.name} />
      <div className="pc-body">
        <h4>{product.name}</h4>
        <div>₹{product.price}</div>
        <button className="mini" onClick={() => onAdd(product.sku)}>Add</button>
      </div>
    </div>
  );
}
