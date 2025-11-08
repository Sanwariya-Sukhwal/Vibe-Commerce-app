package com.vibecommerce.controller;

import com.vibecommerce.model.ApiResponse;
import com.vibecommerce.model.CartItem;
import com.vibecommerce.model.CheckoutRequest;
import com.vibecommerce.model.Receipt;
import com.vibecommerce.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class CartController {

    private final CartService cartService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<CartItem>>> getCartItems() {
        List<CartItem> cart = cartService.getCartItems();
        ApiResponse<List<CartItem>> response = ApiResponse.<List<CartItem>>builder()
                .status(HttpStatus.OK.value())
                .message("Cart fetched successfully")
                .data(cart)
                .build();
        return ResponseEntity.ok(response);
    }

    @PostMapping
    public ResponseEntity<ApiResponse<CartItem>> addToCart(@RequestBody CartItem cartItem) {
        CartItem added = cartService.addToCart(cartItem);
        ApiResponse<CartItem> response = ApiResponse.<CartItem>builder()
                .status(HttpStatus.CREATED.value())
                .message("Item added to cart")
                .data(added)
                .build();
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> removeFromCart(@PathVariable Long id) {
        cartService.removeFromCart(id);
        ApiResponse<Void> response = ApiResponse.<Void>builder()
                .status(HttpStatus.OK.value())
                .message("Item removed from cart")
                .data(null)
                .build();
        return ResponseEntity.ok(response);
    }

    @PostMapping("/checkout")
    public ResponseEntity<ApiResponse<Receipt>> checkout(@RequestBody CheckoutRequest request) {
        Receipt receipt = cartService.checkout(request);
        ApiResponse<Receipt> response = ApiResponse.<Receipt>builder()
                .status(HttpStatus.OK.value())
                .message("Checkout successful")
                .data(receipt)
                .build();
        return ResponseEntity.ok(response);
    }
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<CartItem>> updateCartItemQuantity(
            @PathVariable Long id,
            @RequestParam int quantity) {

        CartItem updatedItem = cartService.updateCartItemQuantity(id, quantity);
        ApiResponse<CartItem> response = ApiResponse.<CartItem>builder()
                .status(HttpStatus.OK.value())
                .message("Cart item quantity updated")
                .data(updatedItem)
                .build();
        return ResponseEntity.ok(response);
    }

}
