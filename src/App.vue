<template>
  <div id="app-wrapper">
    <Navbar />

    <main class="main-content">
      <router-view></router-view>
    </main>

    <footer class="footer">
      © 2025 {{ bakeryName }}
    </footer>
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue'
const bakeryName = "Your Bakery Name"
</script>

<style>
/* Add some simple global styles */
body {
  font-family: Arial, sans-serif;
  margin: 0;
  background-color: #fcf9f6; /* Light bakery color */
}
.main-content {
  max-width: 1200px;
  margin: 20px auto;
  padding: 20px;
}
.footer {
  text-align: center;
  padding: 20px;
  margin-top: 40px;
  background-color: #eee;
  color: #777;
}
/* A simple button style */
.btn {
  display: inline-block;
  padding: 10px 18px;
  background-color: #8B4513; /* Brown */
  color: white;
  text-decoration: none;
  border-radius: 5px;
  border: none;
  cursor: pointer;
  font-size: 16px;
}
.btn:hover {
  background-color: #a05a2c; /* Lighter brown */
}
</style>
