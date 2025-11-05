import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Products from '../views/Products.vue'
import ProductDetail from '../views/ProductDetail.vue'
import Cart from '../views/Cart.vue'
import Contact from '../views/Contact.vue'
import OrderConfirmation from '../views/OrderConfirmation.vue'
import OrderHistory from '../views/OrderHistory.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/products', name: 'Products', component: Products },
  {
    path: '/product/:id', // This is a dynamic path, e.g., /product/1
    name: 'ProductDetail',
    component: ProductDetail
  },
  { path: '/cart', name: 'Cart', component: Cart },
  { path: '/contact', name: 'Contact', component: Contact },
  { path: '/confirmation', name: 'OrderConfirmation', component: OrderConfirmation },
  { path: '/order-history', name: 'OrderHistory', component: OrderHistory },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router




