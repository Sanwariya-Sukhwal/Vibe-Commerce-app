// import React from 'react';
// import '../App.css';

// const ProductCard = ({ product, onAddToCart }) => {
//     return (
//         <div className="product-card">
//             <img src={product.imageUrl || 'https://via.placeholder.com/150'} alt={product.name} />
//             <h2>{product.name}</h2>
//             <p>{product.description}</p>
//             <p>${product.price}</p>
//             <button onClick={() => onAddToCart(product.id)}>Add to Cart</button>
//         </div>
//     );
// };

// export default ProductCard;

import React from 'react';
import '../App.css';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="product-card">
      {/* इमेज दिखाओ अगर imageUrl है, वरना placeholder */}
      {product.imageUrl ? (
        <img
          src={product.imageUrl}
          alt={product.name}
          className="product-image"
          onError={(e) => {
            e.target.src = 'https://placehold.co/150x150?text=No+Image';
          }}
        />
      ) : (
        <div className="product-image-placeholder">
          No Image
        </div>
      )}

      <h2 className="text-lg font-semibold">{product.name}</h2>
      <p className="text-sm text-gray-600">{product.description || 'No description'}</p>
      <p className="text-lg font-bold text-green-600">₹{product.price}</p>
      <button
        onClick={() => onAddToCart(product.id)}
        className="mt-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;