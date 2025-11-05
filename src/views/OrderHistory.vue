<template>
  <div class="order-history-page">
    <h2>Your Order History</h2>

    <div class="auth-note">
      <p>
        <strong>Note:</strong> In a real application, this page would only
        be visible if you were logged in.
      </p>
    </div>

    <div v-if="pastOrders.length > 0">
      <div v-for="order in pastOrders" :key="order.id" class="order-card">
        <div class="order-header">
          <h3>Order ID: #{{ order.id }}</h3>
          <p>Placed on: {{ order.date }}</p>
        </div>
        <div class="order-body">
          <p>
            <strong>Status:</strong>
            <span :class="getStatusClass(order.status)">
              {{ order.status }}
            </span>
          </p>
          <ul>
            <li v-for="item in order.items" :key="item.name">
              {{ item.quantity }}x {{ item.name }}
            </li>
          </ul>
        </div>
        <div class="order-footer">
          <strong>Order Total: ${{ order.total.toFixed(2) }}</strong>
        </div>
      </div>
    </div>

    <div v-else class="no-orders">
      <p>You have not placed any orders yet.</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// --- MOCK DATA ---
// In a real app, you would fetch this from your backend
// using the logged-in user's ID.
const pastOrders = ref([
  {
    id: '12345-ABC',
    date: 'October 28, 2025',
    status: 'Delivered',
    total: 10.50,
    items: [
      { name: 'Classic Croissant', quantity: 2 },
      { name: 'Chocolate Chip Cookie', quantity: 1 }
    ]
  },
  {
    id: '12322-XYZ',
    date: 'October 15, 2025',
    status: 'Delivered',
    total: 14.00,
    items: [
      { name: 'Sourdough Loaf', quantity: 2 }
    ]
  },
  {
    id: '12400-DEF',
    date: 'November 4, 2025',
    status: 'Out for Delivery',
    total: 3.00,
    items: [
      { name: 'Blueberry Muffin', quantity: 1 }
    ]
  }
])

// Helper function to color-code the status
function getStatusClass(status) {
  if (status === 'Delivered') return 'status-delivered'
  if (status === 'Out for Delivery') return 'status-delivery'
  return 'status-pending'
}
</script>

<style scoped>
.order-history-page {
  max-width: 900px;
  margin: 0 auto;
}
.auth-note {
  background: #fff8e1; /* Light yellow */
  border: 1px solid #ffecb3;
  padding: 10px 15px;
  border-radius: 5px;
  margin-bottom: 20px;
}
.order-card {
  background: #fff;
  border: 1px solid #eee;
  border-radius: 8px;
  margin-bottom: 20px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}
.order-header {
  display: flex;
  justify-content: space-between;
  padding: 15px 20px;
  background: #fafafa;
  border-bottom: 1px solid #eee;
}
.order-header h3 {
  margin: 0;
}
.order-header p {
  margin: 0;
  color: #777;
}
.order-body {
  padding: 20px;
}
.order-body ul {
  list-style: disc;
  margin-left: 20px;
}
.order-body li {
  margin-bottom: 5px;
}
.order-footer {
  padding: 15px 20px;
  text-align: right;
  font-size: 18px;
  border-top: 1px solid #eee;
}
.status-delivered {
  color: green;
  font-weight: bold;
}
.status-delivery {
  color: #0078FF; /* Blue */
  font-weight: bold;
}
.status-pending {
  color: #ff9800; /* Orange */
  font-weight: bold;
}
</style>
