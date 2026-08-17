<script setup>
import { onMounted, ref } from 'vue'

const products = ref([])
const loading = ref(true)
const errorMessage = ref('')

function stockLabel(product) {
  if (product.status === 'OFF_SHELF') {
    return '已下架'
  }
  return product.stock > 0 ? `有货（${product.stock} 件）` : '缺货'
}

function stockClass(product) {
  if (product.status === 'OFF_SHELF' || product.stock <= 0) {
    return 'stock-out'
  }
  return 'stock-in'
}

async function loadProducts() {
  try {
    const response = await fetch('/api/products')
    if (!response.ok) {
      throw new Error(`请求失败: ${response.status}`)
    }
    products.value = await response.json()
  } catch (error) {
    errorMessage.value = `加载商品列表失败: ${error.message}`

  } finally {
    loading.value = false
  }
}

onMounted(loadProducts)
</script>

<template>
  <section class="product-list">
    <h2>商品列表</h2>
    <p v-if="loading">加载中...</p>
    <p v-else-if="errorMessage" class="error">{{ errorMessage }}</p>
    <p v-else-if="products.length === 0">暂无商品</p>
    <div v-else class="product-grid">
      <div v-for="product in products" :key="product.id" class="product-card">
        <img class="product-image" :src="product.imageUrl" :alt="product.name" />
        <div class="product-info">
          <div class="product-name">{{ product.name }}</div>
          <div class="product-price">￥{{ Number(product.price).toFixed(2) }}</div>
          <div class="product-stock" :class="stockClass(product)">
            {{ stockLabel(product) }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
