<template>
  <div class="confirmation-page">
    <h2>🎉 Thank You For Your Order!</h2>
    <p>Your order has been placed successfully.</p>
    <p>We are now preparing your items with care.</p>

    <div class="order-status">
      <h3>Your Order Status</h3>

      <p><strong>Order ID:</strong> #12345-ABC</p>
      <p><strong>Current Status:</strong> <strong>Confirmed</strong></p>
      <p>We will send you an email and text message with delivery updates.</p>
    </div>

    <router-link to="/products" class="btn">Continue Shopping</router-link>
  </div>
</template>

<script setup>
// No script logic needed for this mock-up
</script>

<style scoped>
.confirmation-page {
  text-align: center;
  padding: 40px;
  background: #fff;
  border-radius: 8px;
}
.order-status {
  margin: 30px auto;
  padding: 20px;
  border: 2px solid #25D366; /* Green for success */
  border-radius: 8px;
  max-width: 400px;
  background: #f6fff9;
}
</style>
