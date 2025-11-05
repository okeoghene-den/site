import { ref } from 'vue'

// In a real app, you'd fetch this from a backend/CMS
// We'll just define it here for now.
export const allProducts = ref([
  {
    id: 1,
    name: 'Classic Croissant',
    price: 3.50,
    description: 'A light, flaky, and buttery classic, perfect for any morning.',
    image: 'https://via.placeholder.com/300x200.png?text=Croissant' // Replace with your image
  },
  {
    id: 2,
    name: 'Sourdough Loaf',
    price: 7.00,
    description: 'Crusty, tangy, and delicious. Made with a 100-year-old starter.',
    image: 'https://via.placeholder.com/300x200.png?text=Sourdough'
  },
  {
    id: 3,
    name: 'Chocolate Chip Cookie',
    price: 2.00,
    description: 'The perfect balance of sweet, salty, and chocolate.',
    image: 'https://via.placeholder.com/300x200.png?text=Cookie'
  },
  {
    id: 4,
    name: 'Blueberry Muffin',
    price: 3.00,
    description: 'Bursting with fresh blueberries and a sweet crumble topping.',
    image: 'https://via.placeholder.com/300x200.png?text=Muffin'
  }
])
