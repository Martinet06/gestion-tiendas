import axios from 'axios'

const apiClient = axios.create({
  baseURL: 'http://localhost:3000',
  headers: { 'Content-type': 'application/json' },
})

export const api = {
  getStores: () => apiClient.get('/stores'),
  getCategories: (storeId) => apiClient.get(`/categories?storeId=${storeId}`),
  getProducts: (storeId, categoryId = null) => {
    let url = `/products?storeId=${storeId}`
    if (categoryId) url += `&categoryId=${categoryId}`
    return apiClient.get(url)
  },
  createCategory: (data) => apiClient.post('/categories', data),
  createProduct: (data) => apiClient.post('/products', data),
  updateProduct: (id, data) => apiClient.put(`/products/${id}`, data),
  updateCategory: (id, data) => apiClient.put(`/categories/${id}`, data),
  deleteProduct: (id) => apiClient.delete(`/products/${id}`),
  deleteCategory: (id) => apiClient.delete(`/categories/${id}`),
}
