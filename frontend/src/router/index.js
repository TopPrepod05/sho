import AddProductView from '@/views/AddProductView.vue'
import CartView from '@/views/CartView.vue'
import HomeView from '@/views/HomeView.vue'
import ProductsView from '@/views/ProductsView.vue'
import ProductView from '@/views/ProductView.vue'
import SigninView from '@/views/SigninView.vue'
import SignupView from '@/views/SignupView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: HomeView,
      name: 'home'
    },
    {
      path: '/products',
      component: ProductsView,
      name: 'products'
    },
    {
      path: '/products/:id',
      component: ProductView
    },
    {
      path: '/signin',
      component: SigninView,
      name: 'signin'
    },
    {
      path: '/signup',
      component: SignupView,
      name: 'signup'
    },
    {
      path: '/cart',
      component: CartView,
      name: 'cart'
    },
    {path: '/add', component: AddProductView}
  ],
})

export default router
