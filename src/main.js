import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router' // We will create this file next

// Import global styles if you have them
// import './assets/main.css'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)  // Use Pinia
app.use(router) // Use Vue Router

app.mount('#app')
