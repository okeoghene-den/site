<template>
  <div class="products-page">
    <h2>Our Products</h2>
    <p>Find your new favorite treat. Search by name or interest.</p>

    <SearchBar v-model="searchTerm" />

    <div class="product-grid">
      <ProductCard
        v-for="product in filteredProducts"
        :key="product.id"
        :product="product"
      />
    </div>

    <div v-if="filteredProducts.length === 0" class="no-results">
      <p>No products found matching "{{ searchTerm }}".</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { allProducts } from '../stores/products' // Our mock data
import ProductCard from '../components/ProductCard.vue'
import SearchBar from '../components/SearchBar.vue'

// This ref holds the text from the search bar
const searchTerm = ref('')

// This computed property is the "search engine"
// It filters 'allProducts' based on 'searchTerm'
const filteredProducts = computed(() => {
  if (!searchTerm.value) {
    return allProducts.value // Show all if search is empty
  }

  const lowerCaseSearch = searchTerm.value.toLowerCase()
  return allProducts.value.filter(product =>
    product.name.toLowerCase().includes(lowerCaseSearch) ||
    product.description.toLowerCase().includes(lowerCaseSearch)
  )
})
</script>

<style scoped>
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 20px;
}
.no-results {
  text-align: center;
  margin-top: 40px;
  color: #777;
}
</style>
