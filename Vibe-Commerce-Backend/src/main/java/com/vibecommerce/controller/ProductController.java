package com.vibecommerce.controller;

import com.vibecommerce.model.ApiResponse;
import com.vibecommerce.model.Product;
import com.vibecommerce.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ProductController {

    private final ProductService productService;

    // ✅ Get all products
    @GetMapping
    public ResponseEntity<ApiResponse<List<Product>>> getAllProducts() {
        List<Product> products = productService.getAllProducts();
        ApiResponse<List<Product>> response = ApiResponse.<List<Product>>builder()
                .status(HttpStatus.OK.value())
                .message("Products fetched successfully")
                .data(products)
                .build();
        return ResponseEntity.ok(response);
    }

    // ✅ Add new product
    @PostMapping
    public ResponseEntity<ApiResponse<Product>> addProduct(@RequestBody Product product) {
        Product savedProduct = productService.saveProduct(product);
        ApiResponse<Product> response = ApiResponse.<Product>builder()
                .status(HttpStatus.CREATED.value())
                .message("Product added successfully")
                .data(savedProduct)
                .build();
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Product>> getProductById(@PathVariable Long id) {
        Product product = productService.getProductById(id);
        ApiResponse<Product> response = ApiResponse.<Product>builder()
                .status(HttpStatus.OK.value())
                .message("Product fetched successfully")
                .data(product)
                .build();
        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Product>> updateProduct(
            @PathVariable Long id,
            @RequestBody Product updatedProduct) {

        Product product = productService.updateProduct(id, updatedProduct);
        ApiResponse<Product> response = ApiResponse.<Product>builder()
                .status(HttpStatus.OK.value())
                .message("Product updated successfully")
                .data(product)
                .build();
        return ResponseEntity.ok(response);
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
        ApiResponse<Void> response = ApiResponse.<Void>builder()
                .status(HttpStatus.OK.value())
                .message("Product deleted successfully")
                .data(null)
                .build();
        return ResponseEntity.ok(response);
    }


}
