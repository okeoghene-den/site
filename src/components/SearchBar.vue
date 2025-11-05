<template>
  <div class="search-bar">
    <input
      type="text"
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      placeholder="Search for items (e.g., 'croissant')"
    />
  </div>
</template>

<script setup>
// This setup allows us to use v-model on this component
defineProps(['modelValue'])
defineEmits(['update:modelValue'])
</script>

<style scoped>
.search-bar input {
  width: 100%;
  padding: 12px;
  font-size: 16px;
  border: 1px solid #ddd;
  border-radius: 5px;
  box-sizing: border-box; /* Important for 100% width */
}
</style>
