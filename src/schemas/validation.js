import * as yup from 'yup'

export const categorySchema = yup.object({
  name: yup.string().required('El nombre es obligatorio').min(5, 'Mínimo 5 caracteres').max(25, 'Máximo 25 caracteres'),
  description: yup.string().required('La descripción es obligatoria').max(125, 'Máximo 125 caracteres'),
  storeId: yup
    .mixed()
    .required('La tienda es obligatoria')
    .test('is-positive', 'La tienda es obligatoria', (value) => {
      if (value === '' || value === null || value === undefined) return false
      const num = parseInt(value)
      return !isNaN(num) && num > 0
    }),
})

export const productSchema = yup.object({
  name: yup.string().required('El nombre es obligatorio').min(5, 'Mínimo 5 caracteres').max(25, 'Máximo 25 caracteres'),
  price: yup
    .mixed()
    .required('El precio es obligatorio')
    .test('is-positive-number', 'El precio debe ser positivo', (value) => {
      if (value === '' || value === null || value === undefined) return false
      const num = parseFloat(value)
      return !isNaN(num) && num > 0
    })
    .test('digits', 'El precio debe tener máximo 2 decimales', (value) => {
      if (!value) return false
      const parts = value.toString().split('.')
      return parts.length === 1 || parts[1].length <= 2
    }),
  units: yup
    .mixed()
    .required('Las unidades son obligatorias')
    .test('is-positive-integer', 'Las unidades deben ser enteras positivas', (value) => {
      if (value === '' || value === null || value === undefined) return false
      const num = parseInt(value)
      return !isNaN(num) && Number.isInteger(num) && num > 0
    }),
  categoryId: yup
    .mixed()
    .required('La categoría es obligatoria')
    .test('is-positive', 'Debe seleccionar una categoría válida', (value) => {
      if (value === '' || value === null || value === undefined) return false
      const num = parseInt(value)
      return !isNaN(num) && num > 0
    }),
  storeId: yup
    .mixed()
    .required('La tienda es obligatoria')
    .test('is-positive', 'La tienda es obligatoria', (value) => {
      if (value === '' || value === null || value === undefined) return false
      const num = parseInt(value)
      return !isNaN(num) && num > 0
    }),
})
