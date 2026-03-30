import { createRouter, createWebHistory } from 'vue-router'
import { useShopStore } from '@/stores/shop'
import HomeView from '@/views/HomeView.vue'
import CategoriesView from '@/views/CategoriesView.vue'
import ProductsView from '@/views/ProductsView.vue'
import OrdersView from '@/views/OrdersView.vue'
//? Vistas formularios
import CategoryForm from '@/views/forms/CategoryForm.vue'
import ProductForm from '@/views/forms/ProductForm.vue'

const routes = [
  { path: '/', name: 'Home', component: HomeView },
  { path: '/categories', name: 'Categories', component: CategoriesView },
  { path: '/products', name: 'Products', component: ProductsView },
  { path: '/orders', name: 'Orders', component: OrdersView },
  // Rutas para formularios
  { path: '/add-category', name: 'AddCategory', component: CategoryForm },
  { path: '/edit-category', name: 'EditCategory', component: CategoryForm },
  { path: '/add-product', name: 'AddProduct', component: ProductForm },
  { path: '/edit-product', name: 'EditProduct', component: ProductForm },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  const shopStore = useShopStore()
  // Rutas protegidas que requieren tienda seleccionada
  const protectedRoutes = ['Categories', 'Products', 'Orders', 'AddCategory', 'AddProduct', 'EditCategory', 'EditProduct']

  if (protectedRoutes.includes(to.name) && !shopStore.selectedStore) {
    next('/')
  } else {
    next()
  }
})

export default router
