package com.example.mall.service;

import com.example.mall.repository.ProductRepository;
import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;

class ProductServiceTest {

    private final ProductService productService = new ProductService(new ProductRepository());

    @Test
    void listProductsReturnsInitializedData() {
        assertThat(productService.listProducts())
                .isNotEmpty()
                .allSatisfy(product -> {
                    assertThat(product.getId()).isNotNull();
                    assertThat(product.getName()).isNotBlank();
                    assertThat(product.getPrice()).isNotNull();
                    assertThat(product.getImageUrl()).isNotBlank();
                    assertThat(product.getStock()).isNotNull();
                    assertThat(product.getStatus()).isNotBlank();
                });
    }
}
