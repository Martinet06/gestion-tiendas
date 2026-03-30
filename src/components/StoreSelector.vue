<script setup>
import { useShopStore } from '@/stores/shop'

const shopStore = useShopStore()

const onSelectChange = (event) => {
  const selectedValue = event.target.value
  if (selectedValue) {
    shopStore.selectStore(JSON.parse(selectedValue))
  }
}
</script>

<template>
  <div class="store-selector">
    <label for="store-select">Tienda:</label>
    <select id="store-select" @change="onSelectChange">
      <option disabled value="">--- Seleccione ---</option>
      <option
        v-for="store in shopStore.stores"
        :key="store.id"
        :value="JSON.stringify(store)"
        :selected="shopStore.selectedStore?.id === store.id"
      >
        {{ store.name }}
      </option>
    </select>
  </div>
</template>

<style scoped>
.store-selector {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

label {
  color: #fff;
}

select {
  padding: 0.5rem;
  font-size: 1rem;
  border-radius: 4px;
  border: none;
}
</style>
