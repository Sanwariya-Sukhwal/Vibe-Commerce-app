package com.vibecommerce.service;

import com.vibecommerce.exception.ResourceNotFoundException;
import com.vibecommerce.model.CartItem;
import com.vibecommerce.model.CheckoutRequest;
import com.vibecommerce.model.Receipt;
import com.vibecommerce.model.Product;
import com.vibecommerce.repository.CartItemRepository;
import com.vibecommerce.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CartService {

    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;

    // ✅ Get all items in the cart
    public List<CartItem> getCartItems() {
        return cartItemRepository.findAll();
    }

    // ✅ Add a product to cart
    public CartItem addToCart(CartItem item) {
        Product product = productRepository.findById(item.getProduct().getId())
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        item.setProduct(product);
        item.setTotalPrice(product.getPrice() * item.getQuantity());
        return cartItemRepository.save(item);
    }

    // ✅ Remove a product from cart
    public void removeFromCart(Long id) {
        if (!cartItemRepository.existsById(id)) {
            throw new ResourceNotFoundException("Cart item not found");
        }
        cartItemRepository.deleteById(id);
    }

    // ✅ Mock checkout method
    public Receipt checkout(CheckoutRequest request) {
        List<CartItem> items = cartItemRepository.findAll();

        double total = items.stream()
                .mapToDouble(CartItem::getTotalPrice)
                .sum();

        Receipt receipt = Receipt.builder()
                .customerName(request.getName())
                .customerEmail(request.getEmail())
                .total(total)
                .timestamp(LocalDateTime.now())
                .build();

        // clear cart after checkout (mock)
        cartItemRepository.deleteAll();

        return receipt;
    }

    public CartItem updateCartItemQuantity(Long cartItemId, int quantity) {
        CartItem item = cartItemRepository.findById(cartItemId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));

        item.setQuantity(quantity);
        item.setTotalPrice(item.getProduct().getPrice() * quantity);
        return cartItemRepository.save(item);
    }

}
