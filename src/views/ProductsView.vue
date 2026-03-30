<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useShopStore } from '@/stores/shop'
import { useOrderStore } from '@/stores/order'
import { api } from '@/services/api'
import ProductCard from '@/components/ProductCard.vue'

const route = useRoute()
const router = useRouter()
const shopStore = useShopStore()
const orderStore = useOrderStore()

const filter = ref('')
const selectedCategoryId = ref('')

watch(() => route.query.categoryId, (newCategoryId) => {
  selectedCategoryId.value = newCategoryId || ''
}, { immediate: true })

const filteredProducts = computed(() => {
  let products = shopStore.products
  if (selectedCategoryId.value) {
    products = products.filter(p => p.categoryId === parseInt(selectedCategoryId.value))
  }
  return products.filter(p => p.name.toLowerCase().includes(filter.value.toLowerCase()))
})

const selectedCategoryName = computed(() => {
  if (selectedCategoryId.value) {
    const category = shopStore.categories.find(c => c.id === parseInt(selectedCategoryId.value))
    return category ? category.name : ''
  }
  return ''
})

const totalDisplay = computed(() => {
  const count = filteredProducts.value.length
  const amount = filteredProducts.value.reduce((acc, p) => acc + (p.price * p.units), 0)
  return { count, amount }
})

const clearCategoryFilter = () => {
  selectedCategoryId.value = ''
}

const editProduct = (product) => {
  router.push({ path: '/edit-product', query: { id: product.id } })
}

const deleteProduct = async (product) => {
  const confirmed = confirm(`¿Estás seguro de que quieres eliminar el producto "${product.name}"?`)
  if (!confirmed) return

  try {
    await api.deleteProduct(product.id)
    shopStore.removeProduct(product.id)
    alert('Producto eliminado correctamente')
  } catch (error) {
    console.error('Error al eliminar producto', error)
    alert('Error al eliminar el producto')
  }
}
</script>

<template>
  <div>
    <div class="header-actions">
      <h2>Productos de {{ shopStore.selectedStore?.name }}</h2>
      <router-link to="/add-product" class="btn-add">➕ Nuevo Producto</router-link>
    </div>

    <div class="filters">
      <input
        v-model="filter"
        placeholder="Buscar producto por nombre..."
        class="search-input"
      />

      <div v-if="selectedCategoryId" class="category-filter">
        <span>Filtrando por: {{ selectedCategoryName }}</span>
        <button @click="clearCategoryFilter">✕ Limpiar</button>
      </div>

      <div v-if="filteredProducts.length > 0" class="totals">
        <span><strong>{{ totalDisplay.count }}</strong> productos</span>
        <span><strong>{{ totalDisplay.amount.toFixed(2) }}€</strong></span>
      </div>
    </div>

    <div v-if="filteredProducts.length > 0" class="product-grid">
      <ProductCard
        v-for="product in filteredProducts"
        :key="product.id"
        :product="product"
        mode="display"
        @add-to-order="orderStore.addToOrder"
        @edit="editProduct"
        @delete="deleteProduct"
      />
    </div>

    <div v-else class="empty-state">
      <p>No se encontraron productos</p>
      <p style="color: #999; font-size: 0.9rem;">Prueba con otro término de búsqueda o categoría</p>
    </div>
  </div>
</template>

<style scoped>
.header-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

h2 {
  color: #333;
}

.filters {
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  align-items: center;
}

.search-input {
  padding: 0.5rem;
  font-size: 1rem;
  flex: 1;
  max-width: 300px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.category-filter {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: #f0f0f0;
  padding: 0.5rem 1rem;
  border-radius: 4px;
}

.category-filter button {
  background: none;
  border: none;
  cursor: pointer;
  color: #666;
}

.totals {
  display: flex;
  gap: 1.5rem;
  margin-left: auto;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1rem;
}

.empty-state {
  text-align: center;
  padding: 3rem;
  background: #fff;
  border-radius: 8px;
}

.empty-state p {
  color: #666;
}

.btn-add {
  background: #28a745;
  color: #fff;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  text-decoration: none;
}

.btn-add:hover {
  background: #218838;
}
</style>
