<script setup>
import { useForm, Field, ErrorMessage } from 'vee-validate'
import { productSchema } from '@/schemas/validation'
import { api } from '@/services/api'
import { useShopStore } from '@/stores/shop'
import { useRouter, useRoute } from 'vue-router'
import { computed, onMounted, ref } from 'vue'

const router = useRouter()
const route = useRoute()
const shopStore = useShopStore()

const isEditMode = computed(() => !!route.query.id)
const product = ref(null)
const formLoaded = ref(false)

onMounted(async () => {
  if (!shopStore.categories.length && shopStore.selectedStore) {
    shopStore.selectStore(shopStore.selectedStore)
  }

  if (isEditMode.value) {
    const productId = route.query.id
    product.value = shopStore.products.find(p => p.id == productId)
    if (!product.value) {
      alert('Producto no encontrado')
      router.push('/products')
      return
    }
    setValues({
      storeId: product.value.storeId,
      categoryId: product.value.categoryId,
      name: product.value.name,
      price: product.value.price,
      units: product.value.units
    })
    formLoaded.value = true
  }
})

const initialValues = computed(() => {
  if (isEditMode.value && formLoaded.value) {
    return {
      storeId: product.value?.storeId,
      categoryId: product.value?.categoryId,
      name: product.value?.name,
      price: product.value?.price,
      units: product.value?.units
    }
  }
  return {
    storeId: shopStore.selectedStore?.id || '',
    categoryId: '',
    name: '',
    price: '',
    units: ''
  }
})

const { handleSubmit, resetForm, setValues } = useForm({
  validationSchema: productSchema,
  initialValues: initialValues.value
})

const onSubmit = handleSubmit(async (values) => {
  try {
    const payload = {
      ...values,
      price: parseFloat(values.price),
      units: parseInt(values.units),
      storeId: parseInt(values.storeId),
      categoryId: parseInt(values.categoryId)
    }

    if (isEditMode.value) {
      const response = await api.updateProduct(product.value.id, payload)
      const index = shopStore.products.findIndex(p => p.id === product.value.id)
      if (index !== -1) {
        shopStore.products[index] = response.data
      }
      alert('Producto actualizado correctamente')
    } else {
      const response = await api.createProduct(payload)
      shopStore.products.push(response.data)
      alert('Producto creado correctamente')
    }
    resetForm()
    router.push('/products')
  } catch (error) {
    console.error('Error al guardar producto', error)
    alert('Error al guardar el producto')
  }
})
</script>

<template>
  <div class="form-container">
    <h2>{{ isEditMode ? 'Editar Producto' : 'Nuevo Producto' }}</h2>

    <form @submit="onSubmit">
      <div class="form-group">
        <label>Nombre:</label>
        <Field name="name" type="text" class="input" placeholder="Ej: Smartphone XYZ" />
        <ErrorMessage name="name" class="error" />
      </div>

      <div class="form-group">
        <label>Categoría:</label>
        <Field name="categoryId" as="select" class="input">
          <option disabled value="">Seleccione una categoría</option>
          <option v-for="cat in shopStore.categories" :key="cat.id" :value="cat.id">
            {{ cat.name }}
          </option>
        </Field>
        <ErrorMessage name="categoryId" class="error" />
      </div>

      <div class="form-row">
        <div class="form-group">
          <label>Precio (€):</label>
          <Field name="price" type="number" step="0.01" class="input" placeholder="0.00" />
          <ErrorMessage name="price" class="error" />
        </div>

        <div class="form-group">
          <label>Unidades:</label>
          <Field name="units" type="number" step="1" class="input" placeholder="0" />
          <ErrorMessage name="units" class="error" />
        </div>
      </div>

      <Field name="storeId" type="hidden" :value="isEditMode ? product?.storeId : shopStore.selectedStore?.id" />

      <div class="form-actions">
        <button type="submit" class="btn-submit">
          {{ isEditMode ? 'Actualizar' : 'Guardar' }} Producto
        </button>
        <button type="button" @click="router.push('/products')" class="btn-cancel">Cancelar</button>
      </div>
    </form>
  </div>
</template>

<style scoped>
.form-container {
  max-width: 500px;
  margin: 0 auto;
  background: #fff;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

h2 {
  text-align: center;
  margin-bottom: 1.5rem;
  color: #333;
}

form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

label {
  font-weight: 600;
  color: #333;
}

.input {
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
}

.input:focus {
  outline: none;
  border-color: #007bff;
}

select.input {
  cursor: pointer;
}

.error {
  color: #dc3545;
  font-size: 0.85rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.form-actions {
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
}

.btn-submit,
.btn-cancel {
  flex: 1;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
}

.btn-submit {
  background: #007bff;
  color: #fff;
}

.btn-submit:hover {
  background: #0056b3;
}

.btn-cancel {
  background: #6c757d;
  color: #fff;
}

.btn-cancel:hover {
  background: #5a6268;
}
</style>
