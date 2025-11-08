// import React, { useEffect, useState } from 'react';
// import CartItemCard from '../components/CartItemCard';
// import { getCartItems, removeFromCart, checkout } from '../services/cartService';
// import '../App.css';

// const Cart = () => {
//     const [cartItems, setCartItems] = useState([]);
//     const [name, setName] = useState('');
//     const [email, setEmail] = useState('');

//     useEffect(() => {
//         fetchCart();
//     }, []);

//     const fetchCart = async () => {
//         const data = await getCartItems();
//         setCartItems(data);
//     };

//     const handleRemove = async (id) => {
//         await removeFromCart(id);
//         fetchCart();
//     };

//     const handleCheckout = async () => {
//         const receipt = await checkout(name, email);
//         alert(`Checkout successful! Total: $${receipt.total}`);
//         fetchCart();
//     };

//     return (
//         <div className="p-4">
//             <h1>Your Cart</h1>
//             {cartItems.map(item => (
//                 <CartItemCard key={item.id} item={item} onRemove={handleRemove} />
//             ))}

//             <div className="cart-form">
//                 <input
//                     type="text"
//                     placeholder="Name"
//                     value={name}
//                     onChange={(e) => setName(e.target.value)}
//                 />
//                 <input
//                     type="email"
//                     placeholder="Email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                 />
//                 <button onClick={handleCheckout}>Checkout</button>
//             </div>
//         </div>
//     );
// };

// export default Cart;

// src/pages/Cart.jsx
import React, { useEffect, useState } from 'react';
import CartItemCard from '../components/CartItemCard';
import { getCartItems, removeFromCart, checkout, addToCart } from '../services/cartService';
import '../App.css';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    const data = await getCartItems();
    setCartItems(data);
  };

  const handleRemove = async (id) => {
    await removeFromCart(id);
    fetchCart();
  };

  const handleUpdateQuantity = async (cartItemId, newQuantity) => {
    // Find the cart item
    const item = cartItems.find(i => i.id === cartItemId);
    if (!item) return;

    // Remove old, add new with updated quantity
    await removeFromCart(cartItemId);
    await addToCart(item.product.id, newQuantity);
    fetchCart();
  };

  const handleCheckout = async () => {
    if (!name.trim() || !email.trim()) {
      alert("Name और Email भरें!");
      return;
    }
    const receipt = await checkout(name, email);
    alert(`Checkout successful! Total: ₹${receipt.total}`);
    setName('');
    setEmail('');
    fetchCart();
  };

  // Calculate total
  const totalAmount = cartItems.reduce((sum, item) => sum + item.totalPrice, 0);

  return (
    <div className="cart-container">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>

      {cartItems.length === 0 ? (
        <p className="text-gray-600 text-center py-8">Your cart is empty</p>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map(item => (
              <CartItemCard
                key={item.id}
                item={item}
                onRemove={handleRemove}
                onUpdateQuantity={handleUpdateQuantity}
              />
            ))}
          </div>

          <div className="cart-summary">
            <div className="total-amount">
              <span className="font-bold text-lg">Total:</span>
              <span className="font-bold text-xl text-green-600"> ₹{totalAmount}</span>
            </div>

            <div className="checkout-form mt-4">
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-field"
              />
              <input
                type="email"
                placeholder="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
              />
              <button onClick={handleCheckout} className="checkout-btn">
                Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;