import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// We use defineStore() to create our store
export const useCartStore = defineStore('cart', () => {
  // --- STATE ---
  // ref() is like the component's data()
  const items = ref([]) // This will be an array of { product, quantity }

  // --- GETTERS ---
  // computed() are like computed properties
  const totalItems = computed(() => {
    // Sum up the quantities of all items in the cart
    return items.value.reduce((total, item) => total + item.quantity, 0)
  })

  const totalPrice = computed(() => {
    // Sum up the (price * quantity) for all items
    return items.value.reduce((total, item) => {
      return total + (item.product.price * item.quantity)
    }, 0).toFixed(2) // .toFixed(2) for currency, e.g., 12.50
  })

  // --- ACTIONS ---
  // functions() are like methods
  function addItem(product) {
    const existingItem = items.value.find(item => item.product.id === product.id)

    if (existingItem) {
      // If item already in cart, just increase quantity
      existingItem.quantity++
    } else {
      // Otherwise, add new item to cart
      items.value.push({ product: product, quantity: 1 })
    }
  }

  function removeItem(productId) {
    const index = items.value.findIndex(item => item.product.id === productId)
    if (index !== -1) {
      items.value.splice(index, 1)
    }
  }

  function clearCart() {
    items.value = []
  }

  // This is what the component will have access to
  return {
    items,
    totalItems,
    totalPrice,
    addItem,
    removeItem,
    clearCart
  }
});
