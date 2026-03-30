<script setup>
import { computed } from 'vue'
import { useOrderStore } from '@/stores/order'

const props = defineProps({
  product: Object,
  mode: { type: String, default: 'display' }
})
const emit = defineEmits(['add-to-order', 'update-units', 'remove-from-order', 'edit', 'delete'])
const order = useOrderStore()

const isInOrder = computed(() => order.isInOrder(props.product.id))
const orderItem = computed(() => order.orderItems.find(i => i.id === props.product.id))
const stockReached = computed(() => orderItem?.orderUnits >= props.product.units)
</script>

<template>
  <div class="card">
    <h3>{{ product.name }}</h3>
    <p>Precio: {{ product.price }}€</p>
    <p>Stock: {{ product.units }} uds.</p>
    <div v-if="orderItem" class="info-row">
      <span>En pedido:</span>
      <span>{{ orderItem.orderUnits }} uds.</span>
    </div>

    <div v-if="mode === 'order'" class="actions">
      <button @click="emit('update-units', product.id, -1)">-</button>
      <span>{{ orderItem?.orderUnits || 0 }}</span>
      <button 
        @click="emit('update-units', product.id, 1)"
        :disabled="orderItem?.orderUnits >= product.units"
      >+</button>
      <button @click="emit('remove-from-order', product.id)">Eliminar</button>
    </div>

    <div v-else class="actions">
      <button @click="emit('edit', product)">Editar</button>
      <button
        @click="emit('add-to-order', product)"
        :disabled="isInOrder && stockReached"
      >
        {{ stockReached ? 'Stock máximo' : (isInOrder ? '✓ En pedido' : 'Añadir al pedido') }}
      </button>
      <button @click="emit('delete', product)">Eliminar</button>
    </div>
  </div>
</template>

<style scoped>
.card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 1rem;
  background: #fff;
}

.card h3 {
  margin-bottom: 0.5rem;
  font-size: 1.1rem;
}

.card p {
  margin-bottom: 0.25rem;
  color: #666;
}

.info-row {
  display: flex;
  justify-content: space-between;
  margin: 0.5rem 0;
  padding: 0.25rem 0;
  border-top: 1px solid #eee;
  border-bottom: 1px solid #eee;
}

.actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
  flex-wrap: wrap;
}

.actions button {
  padding: 0.5rem 0.75rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  background: #007bff;
  color: #fff;
}

.actions button:hover:not(:disabled) {
  background: #0056b3;
}

.actions button:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.actions button:last-child {
  background: #dc3545;
  margin-left: auto;
}

.actions button:last-child:hover {
  background: #c82333;
}
</style>
