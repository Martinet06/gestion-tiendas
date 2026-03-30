import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useOrderStore = defineStore('order', () => {
  const orderItems = ref([])

  const initOrder = () => {
    const stored = localStorage.getItem('currentOrder')
    if (stored) orderItems.value = JSON.parse(stored)
  }

  const saveOrder = () => {
    localStorage.setItem('currentOrder', JSON.stringify(orderItems.value))
  }

  const canAddUnits = (product) => {
    const existingItem = orderItems.value.find((i) => i.id === product.id)
    const currentOrderUnits = existingItem ? existingItem.orderUnits : 0
    return currentOrderUnits < product.units
  }

  const addToOrder = (product) => {
    const existingItem = orderItems.value.find((i) => i.id === product.id)
    const currentOrderUnits = existingItem ? existingItem.orderUnits : 0

    if (currentOrderUnits >= product.units) {
      alert('⚠️ No se pueden añadir más unidades de las disponibles en stock')
      return
    }

    if (!existingItem) {
      orderItems.value.push({ ...product, orderUnits: 1 })
      saveOrder()
    } else {
      existingItem.orderUnits += 1
      saveOrder()
    }
  }

  const updateUnits = (productId, units) => {
    const item = orderItems.value.find((i) => i.id === productId)
    if (item) {
      const newUnits = item.orderUnits + units
      if (newUnits > item.units) {
        alert('⚠️ No se pueden superar las unidades disponibles en stock')
        return
      }
      item.orderUnits = newUnits
      if (item.orderUnits <= 0) {
        removeFromOrder(productId)
      } else {
        saveOrder()
      }
    }
  }

  const removeFromOrder = (productId) => {
    orderItems.value = orderItems.value.filter((i) => i.id !== productId)
    saveOrder()
  }

  const clearOrder = () => {
    orderItems.value = []
    localStorage.removeItem('currentOrder')
  }

  const totalItems = computed(() => orderItems.value.reduce((acc, item) => acc + item.orderUnits, 0))
  const totalPrice = computed(() => orderItems.value.reduce((acc, item) => acc + item.price * item.orderUnits, 0))
  const isInOrder = (productId) => orderItems.value.some((item) => item.id === productId)

  return {
    orderItems,
    initOrder,
    addToOrder,
    updateUnits,
    removeFromOrder,
    clearOrder,
    totalItems,
    totalPrice,
    isInOrder,
  }
})
