<template>
  <nav class="navbar">
    <router-link to="/" class="nav-brand">My Bakery</router-link>
    <div class="nav-links">
      <router-link to="/">Home</router-link>
      <router-link to="/products">Products</router-link>
      <router-link to="/contact">Contact</router-link>
      <router-link to="/order-history">My Orders</router-link>
      <router-link to="/cart" class="cart-link">
        🛒 Cart ({{ cart.totalItems }})
      </router-link>
    </div>
  </nav>
</template>

<script setup>
import { useCartStore } from '../stores/cart'
// This is how we access our Pinia store in a component!
const cart = useCartStore()
</script>

<style scoped>
/* Scoped styles apply only to this component */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 30px;
  background-color: #fff;
  border-bottom: 2px solid #f0eada;
  box-shadow: 0 2px 5px rgba(0,0,0,0.05);
}
.nav-brand {
  font-size: 24px;
  font-weight: bold;
  color: #8B4513; /* Brown */
  text-decoration: none;
}
.nav-links a {
  margin-left: 20px;
  text-decoration: none;
  color: #555;
  font-weight: 500;
}
.nav-links a.router-link-active {
  color: #8B4513;
  font-weight: bold;
}
.cart-link {
  background-color: #f0eada;
  padding: 8px 12px;
  border-radius: 20px;
}
</style>
