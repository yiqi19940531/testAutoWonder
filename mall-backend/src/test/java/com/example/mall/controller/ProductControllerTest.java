package com.example.mall.controller;

import com.example.mall.model.Product;
import com.example.mall.service.ProductService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.util.List;

import static org.hamcrest.Matchers.hasSize;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(ProductController.class)
class ProductControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private ProductService productService;

    @Test
    void listProductsReturnsData() throws Exception {
        Product product = new Product(1L, "无线蓝牙耳机", new BigDecimal("199.00"),
                "/images/earbuds.jpg", 120, "ON_SALE");
        when(productService.listProducts()).thenReturn(List.of(product));

        mockMvc.perform(get("/api/products"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].id").value(1))
                .andExpect(jsonPath("$[0].name").value("无线蓝牙耳机"))
                .andExpect(jsonPath("$[0].price").value(199.00))
                .andExpect(jsonPath("$[0].imageUrl").value("/images/earbuds.jpg"))
                .andExpect(jsonPath("$[0].stock").value(120))
                .andExpect(jsonPath("$[0].status").value("ON_SALE"));
    }
}
