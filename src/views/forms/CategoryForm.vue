<script setup>
import { useForm, Field, ErrorMessage } from 'vee-validate'
import { categorySchema } from '@/schemas/validation'
import { api } from '@/services/api'
import { useShopStore } from '@/stores/shop'
import { useRouter, useRoute } from 'vue-router'
import { computed, onMounted, ref } from 'vue'

const router = useRouter()
const route = useRoute()
const shopStore = useShopStore()

const isEditMode = computed(() => !!route.query.id)
const category = ref(null)
const formLoaded = ref(false)

const initialValues = computed(() => {
  if (isEditMode.value && formLoaded.value && category.value) {
    return {
      storeId: category.value.storeId,
      name: category.value.name,
      description: category.value.description
    }
  }
  return {
    storeId: shopStore.selectedStore?.id || '',
    name: '',
    description: ''
  }
})

const { handleSubmit, resetForm, setValues } = useForm({
  validationSchema: categorySchema,
  initialValues: initialValues.value
})

onMounted(async () => {
  if (isEditMode.value) {
    const categoryId = route.query.id
    category.value = shopStore.categories.find(c => c.id == categoryId)
    if (!category.value) {
      alert('Categoría no encontrada')
      router.push('/categories')
      return
    }
    setValues({
      storeId: category.value.storeId,
      name: category.value.name,
      description: category.value.description
    })
    formLoaded.value = true
  }
})

const onSubmit = handleSubmit(async (values) => {
  try {
    if (isEditMode.value) {
      const response = await api.updateCategory(category.value.id, values)
      const index = shopStore.categories.findIndex(c => c.id === category.value.id)
      if (index !== -1) {
        shopStore.categories[index] = response.data
      }
      alert('Categoría actualizada correctamente')
    } else {
      const response = await api.createCategory(values)
      shopStore.categories.push(response.data)
      alert('Categoría creada correctamente')
    }
    resetForm()
    router.push('/categories')
  } catch (error) {
    console.error('Error al guardar categoría', error)
    alert('Error al guardar la categoría')
  }
})
</script>

<template>
  <div class="form-container">
    <h2>{{ isEditMode ? 'Editar Categoría' : 'Nueva Categoría' }}</h2>

    <form @submit="onSubmit">
      <div class="form-group">
        <label>Nombre:</label>
        <Field name="name" type="text" class="input" placeholder="Ej: Electrónica" />
        <ErrorMessage name="name" class="error" />
      </div>

      <div class="form-group">
        <label>Descripción:</label>
        <Field name="description" type="text" class="input" placeholder="Describe la categoría..." />
        <ErrorMessage name="description" class="error" />
      </div>

      <Field name="storeId" type="hidden" :value="isEditMode ? category?.storeId : shopStore.selectedStore?.id" />

      <div class="form-actions">
        <button type="submit" class="btn-submit">
          {{ isEditMode ? 'Actualizar' : 'Guardar' }} Categoría
        </button>
        <button type="button" @click="router.push('/categories')" class="btn-cancel">Cancelar</button>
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

.error {
  color: #dc3545;
  font-size: 0.85rem;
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
