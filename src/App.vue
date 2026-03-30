<script setup>
import { computed, onMounted } from 'vue'
import { useShopStore } from '@/stores/shop'
import { useOrderStore } from '@/stores/order'
import NavBar from '@/components/NavBar.vue'
import StoreSelector from '@/components/StoreSelector.vue'

const shopStore = useShopStore()
const orderStore = useOrderStore()

onMounted(() => {
  shopStore.loadStores()
  orderStore.initOrder()
})

const appTitle = computed(() => shopStore.selectedStore ? shopStore.selectedStore.name : 'Gestión de tiendas')
const hasStore = computed(() => !!shopStore.selectedStore)
</script>

<template>
  <div class="app">
    <header>
      <div class="header-content">
        <h1>{{ appTitle }}</h1>
        <StoreSelector v-if="!hasStore" />
      </div>
      <NavBar />
    </header>
    <main>
      <router-view />
    </main>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #f5f5f5;
  min-height: 100vh;
}

.app {
  min-height: 100vh;
}

header {
  background: #333;
  color: #fff;
  padding: 1rem 2rem;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

h1 {
  font-size: 1.5rem;
}

main {
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}
</style>
