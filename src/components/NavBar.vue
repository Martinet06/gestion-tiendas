<script setup>
import { computed } from 'vue'
import { useShopStore } from '@/stores/shop'

const shopStore = useShopStore()
const hasStore = computed(() => !!shopStore.selectedStore)
</script>

<template>
  <nav v-if="hasStore">
    <router-link to="/">Home</router-link>
    <router-link to="/categories">Categorías</router-link>
    <router-link to="/products">Productos</router-link>
    <router-link to="/add-category">Añadir categoría</router-link>
    <router-link to="/add-product">Añadir producto</router-link>
    <router-link to="/orders">Pedido</router-link>
  </nav>
  <nav v-else>
    <router-link to="/">Home</router-link>
  </nav>
</template>

<style scoped>
nav {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

nav a {
  text-decoration: none;
  color: #fff;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.1);
}

nav a:hover {
  background: rgba(255, 255, 255, 0.2);
}

nav a.router-link-active {
  background: #fff;
  color: #333;
}
</style>
