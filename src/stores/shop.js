import { defineStore } from 'pinia'
import { ref } from 'vue'
import { api } from '@/services/api'

export const useShopStore = defineStore('shop', () => {
  const selectedStore = ref(null)
  const stores = ref([])
  const categories = ref([])
  const products = ref([])
  const loading = ref(false)

  const loadStores = async () => {
    loading.value = true
    try {
      const response = await api.getStores()
      stores.value = response.data
    } catch (error) {
      console.error('Error cargando las tiendas: ', error)
    } finally {
      loading.value = false
    }
  }

  const selectStore = async (store) => {
    selectedStore.value = store
    loading.value = true
    try {
      const [catRes, prodRes] = await Promise.all([api.getCategories(store.id), api.getProducts(store.id)])
      categories.value = catRes.data
      products.value = prodRes.data
    } catch (error) {
      console.error('Error cargando datos de la tienda: ', error)
    } finally {
      loading.value = false
    }
  }

  const clearSelection = () => {
    selectedStore.value = null
    categories.value = []
    products.value = []
  }

  const addCategory = (category) => {
    categories.value.push(category)
  }

  const addProduct = (product) => {
    products.value.push(product)
  }

  const removeCategory = (categoryId) => {
    categories.value = categories.value.filter((c) => c.id !== categoryId)
  }

  const removeProduct = (productId) => {
    products.value = products.value.filter((p) => p.id !== productId)
  }

  return {
    selectedStore,
    stores,
    categories,
    products,
    loading,
    loadStores,
    selectStore,
    clearSelection,
    addCategory,
    addProduct,
    removeCategory,
    removeProduct,
  }
})
