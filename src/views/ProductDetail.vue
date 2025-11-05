<template>
  <div class="product-detail">
    <div v-if="product">
      <router-link to="/products">&larr; Back to Products</router-link>
      <div class="detail-layout">
        <img :src="product.image" :alt="product.name" class="detail-image" />
        <div class="detail-info">
          <h1>{{ product.name }}</h1>
          <p class="detail-price">${{ product.price.toFixed(2) }}</p>
          <p class="detail-desc">{{ product.description }}</p>
          <button @click="addToCart" class="btn">
            Add to Cart
          </button>
          <p v-if="addedMessage" class="added-message">Added to cart!</p>
        </div>
      </div>
    </div>
    <div v-else>
      <h2>Product not found</h2>
      <p>Sorry, we couldn't find that product.</p>
      <router-link to="/products">Back to Products</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { allProducts } from '../stores/products'
import { useCartStore } from '../stores/cart'

const route = useRoute() // Gets route info, like the ID
const cart = useCartStore()

// Get the product ID from the URL (e.g., /product/1 -> '1')
const productId = parseInt(route.params.id)

// Find the product from our mock data
const product = computed(() => {
  return allProducts.value.find(p => p.id === productId)
})

const addedMessage = ref(false)

function addToCart() {
  if (product.value) {
    cart.addItem(product.value)
    addedMessage.value = true
    setTimeout(() => { addedMessage.value = false }, 2000) // Hide message after 2s
  }
}
</script>

<style scoped>
.detail-layout {
  display: flex;
  gap: 30px;
  margin-top: 20px;
}
.detail-image {
  width: 50%;
  max-width: 500px;
  border-radius: 8px;
  object-fit: cover;
}
.detail-info {
  width: 50%;
}
.detail-price {
  font-size: 24px;
  font-weight: bold;
  color: #8B4513;
  margin: 10px 0;
}
.detail-desc {
  font-size: 16px;
  line-height: 1.6;
}
.btn {
  margin-top: 20px;
  padding: 12px 25px;
  font-size: 18px;
}
.added-message {
  color: green;
  font-weight: bold;
  margin-top: 10px;
}
</style>
