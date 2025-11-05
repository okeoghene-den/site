<template>
  <div class="home">
    <h1>Welcome to Our Bakery!</h1>
    <p>Freshly baked goods, made with love, just for you.</p>
    <img src="https://via.placeholder.com/800x300.png?text=Welcome+to+our+Bakery" alt="Bakery storefront" class="hero-image">

    <div class="call-to-action">
      <h2>See What's Baking</h2>
      <p>Explore our selection of breads, pastries, and cookies.</p>
      <router-link to="/products" class="btn">Shop All Products</router-link>
    </div>
  </div>
</template>

<script setup>
// This page is simple, so no script logic is needed.
</script>

<style scoped>
.home {
  text-align: center;
}
.hero-image {
  width: 100%;
  max-width: 800px;
  border-radius: 8px;
  margin: 20px 0;
}
.call-to-action {
  margin-top: 40px;
  padding: 30px;
  background: #fff;
  border-radius: 8px;
}
</style>
