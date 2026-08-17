package com.example.mall.repository;

import com.example.mall.model.Product;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Repository
public class ProductRepository {

    private final List<Product> products = new ArrayList<>();

    public ProductRepository() {
        products.add(new Product(1L, "无线蓝牙耳机", new BigDecimal("199.00"),
                "/images/earbuds.jpg", 120, "ON_SALE"));
        products.add(new Product(2L, "机械键盘", new BigDecimal("349.50"),
                "/images/keyboard.jpg", 45, "ON_SALE"));
        products.add(new Product(3L, "便携充电宝", new BigDecimal("89.90"),
                "/images/powerbank.jpg", 0, "OFF_SHELF"));
        products.add(new Product(4L, "智能手表", new BigDecimal("899.00"),
                "/images/smartwatch.jpg", 8, "ON_SALE"));
        products.add(new Product(5L, "运动水壶", new BigDecimal("39.00"),
                "/images/bottle.jpg", 300, "ON_SALE"));
    }

    public List<Product> findAll() {
        return List.copyOf(products);
    }
}
