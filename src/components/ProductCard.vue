<template>
  <!-- <img src="../assets/meat pie.webp" alt="" srcset=""> -->
  <div class="product-card">
    <img :src="product.image" :alt="product.name" class="product-image" />
    <h3>{{ product.name }}</h3>
    <p class="product-price">${{ product.price.toFixed(2) }}</p>
    <p class="product-desc">{{ product.description.substring(0, 50) }}...</p>

    <router-link :to="'/product/' + product.id" class="btn">
      View Details
    </router-link>
  </div>
</template>

<script setup>
defineProps({
  product: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.product-card {
  border: 1px solid #f0eada;
  border-radius: 8px;
  padding: 16px;
  text-align: center;
  background: #fff;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}
.product-image {
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 5px;
}
.product-price {
  font-size: 18px;
  font-weight: bold;
  color: #8B4513;
}
.product-desc {
  font-size: 14px;
  color: #777;
}
</style>
