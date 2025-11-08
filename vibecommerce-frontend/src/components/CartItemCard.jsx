// import React from 'react';
// import '../App.css';

// const CartItemCard = ({ item, onRemove }) => {
//     return (
//         <div className="cart-item-card">
//             <div>
//                 <h3>{item.product.name}</h3>
//                 <p>Quantity: {item.quantity}</p>
//                 <p>Total: ${item.totalPrice}</p>
//             </div>
//             <button onClick={() => onRemove(item.id)}>Remove</button>
//         </div>
//     );
// };

// export default CartItemCard;


// src/components/CartItemCard.jsx
import React from 'react';
import '../App.css';

const CartItemCard = ({ item, onRemove, onUpdateQuantity }) => {
  const increaseQty = () => onUpdateQuantity(item.id, item.quantity + 1);
  const decreaseQty = () => {
    if (item.quantity > 1) onUpdateQuantity(item.id, item.quantity - 1);
  };

  return (
    <div className="cart-item-card">
      <div className="flex-1">
        <h3 className="font-semibold">{item.product.name}</h3>
        <p className="text-sm text-gray-600">₹{item.product.price} each</p>
        
        <div className="quantity-controls mt-2">
          <button onClick={decreaseQty} className="qty-btn">-</button>
          <span className="qty-number">{item.quantity}</span>
          <button onClick={increaseQty} className="qty-btn">+</button>
        </div>
      </div>

      <div className="text-right">
        <p className="font-bold text-green-600">₹{item.totalPrice}</p>
        <button
          onClick={() => onRemove(item.id)}
          className="text-red-600 text-sm hover:underline mt-1"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItemCard;