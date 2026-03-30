<script setup>
import { useOrderStore } from '@/stores/order'
import ProductCard from '@/components/ProductCard.vue'

const order = useOrderStore()

const checkout = () => {
  console.log('Pedido a realizar: ', order.orderItems)
  alert('Pedido realizado correctamente')
  order.clearOrder()
}
</script>

<template>
  <div>
    <h2>Pedido en Curso</h2>

    <div v-if="order.orderItems.length === 0" class="empty-state">
      <p>No hay productos en el pedido</p>
      <p style="color: #999; margin-bottom: 1rem;">Ve a la sección de Productos y añade los que necesites pedir</p>
      <router-link to="/products" class="btn-add">📦 Ir a Productos</router-link>
    </div>

    <div v-else>
      <div class="product-grid">
        <ProductCard
          v-for="item in order.orderItems"
          :key="item.id"
          :product="item"
          mode="order"
          @update-units="order.updateUnits"
          @remove-from-order="order.removeFromOrder"
        />
      </div>

      <div class="order-summary">
        <div class="summary-details">
          <span>Total unidades: <strong>{{ order.totalItems }}</strong></span>
          <span>Importe total: <strong>{{ order.totalPrice.toFixed(2) }}€</strong></span>
        </div>
        <button @click="checkout" class="btn-checkout">Realizar Pedido</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
h2 {
  margin-bottom: 1.5rem;
  color: #333;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.order-summary {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.summary-details {
  display: flex;
  gap: 2rem;
}

.summary-details span {
  font-size: 1.1rem;
}

.btn-checkout {
  background: #28a745;
  color: #fff;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
}

.btn-checkout:hover {
  background: #218838;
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
  background: #007bff;
  color: #fff;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  text-decoration: none;
  display: inline-block;
}

.btn-add:hover {
  background: #0056b3;
}
</style>
