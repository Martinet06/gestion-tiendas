<script setup>
import { useShopStore } from '@/stores/shop'
import { useRouter } from 'vue-router'
import { api } from '@/services/api'

const shopStore = useShopStore()
const router = useRouter()

const editCategory = (category) => {
  router.push({ path: '/edit-category', query: { id: category.id } })
}

const showProductsByCategory = (categoryId) => {
  router.push({ path: '/products', query: { categoryId } })
}

const deleteCategory = async (category) => {
  const confirmed = confirm(`¿Estás seguro de que quieres eliminar la categoría "${category.name}"?`)
  if (!confirmed) return
  
  try {
    await api.deleteCategory(category.id)
    shopStore.removeCategory(category.id)
    alert('Categoría eliminada correctamente')
  } catch (error) {
    console.error('Error al eliminar categoría', error)
    alert('Error al eliminar la categoría')
  }
}
</script>

<template>
  <div>
    <div class="header-actions">
      <h2>Categorías de {{ shopStore.selectedStore?.name }}</h2>
      <router-link to="/add-category" class="btn-add">➕ Nueva Categoría</router-link>
    </div>

    <div v-if="shopStore.categories.length > 0" class="table-container">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Descripción</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="category in shopStore.categories" :key="category.id">
            <td>#{{ category.id }}</td>
            <td>{{ category.name }}</td>
            <td>{{ category.description }}</td>
            <td class="actions">
              <button @click="editCategory(category)">Editar</button>
              <button @click="showProductsByCategory(category.id)">Ver Productos</button>
              <button class="btn-delete" @click="deleteCategory(category)">Eliminar</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-else class="empty-state">
      <p>No hay categorías disponibles para esta tienda</p>
      <router-link to="/add-category" class="btn-add">➕ Añadir primera categoría</router-link>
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

.table-container {
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  padding: 1rem;
  text-align: left;
  border-bottom: 1px solid #eee;
}

th {
  background: #f8f9fa;
  font-weight: 600;
}

tr:hover {
  background: #f8f9fa;
}

.actions {
  display: flex;
  gap: 0.5rem;
}

.actions button {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  background: #007bff;
  color: #fff;
}

.actions button:hover {
  background: #0056b3;
}

.btn-delete {
  background: #dc3545 !important;
}

.btn-delete:hover {
  background: #c82333 !important;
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

.empty-state {
  text-align: center;
  padding: 3rem;
  background: #fff;
  border-radius: 8px;
}

.empty-state p {
  margin-bottom: 1rem;
  color: #666;
}
</style>
