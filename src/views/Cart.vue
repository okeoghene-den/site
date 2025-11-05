<template>
  <div class="cart-page">
    <h2>Your Cart</h2>

    <div v-if="cart.totalItems === 0" class="empty-cart">
      <p>Your cart is empty!</p>
      <router-link to="/products" class="btn">Start Shopping</router-link>
    </div>

    <div v-else>
      <div class="cart-items">
        <div v-for="item in cart.items" :key="item.product.id" class="cart-item">
          <img :src="item.product.image" :alt="item.product.name" class="item-image" />
          <div class="item-info">
            <h3>{{ item.product.name }}</h3>
            <p>Price: ${{ item.product.price.toFixed(2) }}</p>
            <p>Quantity: {{ item.quantity }}</p>
            <p>Subtotal: ${{ (item.product.price * item.quantity).toFixed(2) }}</p>
          </div>
          <button @click="cart.removeItem(item.product.id)" class="remove-btn">
            Remove
          </button>
        </div>
      </div>

      <div class="cart-summary">
        <h3>Order Summary</h3>
        <p>Total Items: {{ cart.totalItems }}</p>
        <p class="total-price">Total Price: ${{ cart.totalPrice }}</p>
        <button @click="checkout" class="btn checkout-btn">
          Proceed to Checkout
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'
const cart = useCartStore()
const router = useRouter()

// This simulates an order and directs to the confirmation page
function checkout() {
  // In a real app, this is where you would
  // send the cart data to a backend and process payment.

  // For now, we'll just clear the cart and go to a confirmation page.
  cart.clearCart()
  router.push('/confirmation')
}
</script>

<style scoped>
.empty-cart {
  text-align: center;
  padding: 40px;
}
.cart-item {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #eee;
}
.item-image {
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 5px;
}
.item-info {
  flex-grow: 1;
}
.item-info h3 {
  margin: 0 0 5px 0;
}
.remove-btn {
  background: none;
  border: 1px solid #cc0000;
  color: #cc0000;
  border-radius: 5px;
  padding: 5px 10px;
  cursor: pointer;
}
.cart-summary {
  margin-top: 30px;
  padding: 20px;
  background: #fff;
  border: 1px solid #f0eada;
  border-radius: 8px;
  text-align: right;
}
.total-price {
  font-size: 22px;
  font-weight: bold;
  color: #8B4513;
}
.checkout-btn {
  font-size: 18px;
  padding: 12px 20px;
}
</style>
