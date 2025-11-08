import axios from 'axios';

const CART_URL = 'http://localhost:8080/api/cart';

export const getCartItems = async () => {
    const response = await axios.get(CART_URL);
    return response.data.data;
};

export const addToCart = async (productId, quantity) => {
    const response = await axios.post(CART_URL, {
        product: { id: productId },
        quantity: quantity
    });
    return response.data.data;
};

export const removeFromCart = async (id) => {
    const response = await axios.delete(`${CART_URL}/${id}`);
    return response.data;
};

export const checkout = async (name, email) => {
    const response = await axios.post(`${CART_URL}/checkout`, { name, email });
    return response.data.data;
};
