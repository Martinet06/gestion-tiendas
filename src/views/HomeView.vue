<script setup>
import StoreSelector from '@/components/StoreSelector.vue'
</script>

<template>
  <div class="home-view">
    <div class="welcome-card">
      <h2>Bienvenido a Gestión de Tiendas</h2>
      <p>Selecciona una tienda para comenzar a gestionar tu inventario</p>
      <StoreSelector />
      <div class="features">
        <div class="feature-item">📁 Gestiona categorías</div>
        <div class="feature-item">📦 Controla productos</div>
        <div class="feature-item">📋 Realiza pedidos</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home-view {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 50vh;
}

.welcome-card {
  background: #fff;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  text-align: center;
  max-width: 500px;
}

h2 {
  margin-bottom: 1rem;
  color: #333;
}

p {
  color: #666;
  margin-bottom: 1.5rem;
}

.features {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 1.5rem;
  flex-wrap: wrap;
}

.feature-item {
  padding: 0.75rem 1rem;
  background: #f0f0f0;
  border-radius: 4px;
}
</style>
