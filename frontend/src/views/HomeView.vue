<template>
  <div class="container my-5">
    <div class="row">
      <div class="col-12 text-center mb-5">
        <h1 class="display-4 fw-bold">Bienvenido a Nuestro E-Commerce</h1>
        <p class="lead">Descubre nuestros productos de alta calidad con los mejores precios</p>
        <router-link to="/products" class="btn btn-primary btn-lg mt-3">
          Ver Productos
        </router-link>
      </div>
    </div>
    
    <div class="row">
      <div class="col-md-6 mb-4">
        <div class="card h-100">
          <img src="https://via.placeholder.com/600x400?text=Envíos+Rápidos" class="card-img-top" alt="Envíos Rápidos">
          <div class="card-body">
            <h5 class="card-title">Envíos Rápidos</h5>
            <p class="card-text">Recibe tus productos en la puerta de tu casa en tiempo récord. Trabajamos con las mejores empresas de logística para garantizar entregas puntuales.</p>
          </div>
        </div>
      </div>
      
      <div class="col-md-6 mb-4">
        <div class="card h-100">
          <img src="https://via.placeholder.com/600x400?text=Pagos+Seguros" class="card-img-top" alt="Pagos Seguros">
          <div class="card-body">
            <h5 class="card-title">Pagos Seguros</h5>
            <p class="card-text">Realiza tus compras con total tranquilidad. Aceptamos múltiples métodos de pago y garantizamos la seguridad de tus datos personales y financieros.</p>
          </div>
        </div>
      </div>
    </div>
    
    <div class="row mt-5">
      <div class="col-12">
        <h2 class="text-center mb-4">Productos Destacados</h2>
        <div v-if="loading" class="text-center">
          <div class="spinner-border text-primary" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
        </div>
        <div v-else-if="error" class="alert alert-danger" role="alert">
          {{ error }}
        </div>
        <div v-else class="row">
          <ProductCard 
            v-for="product in featuredProducts" 
            :key="product.id" 
            :product="product"
            @add-to-cart="addToCart"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useProductStore } from '@/stores/products'
import { useCartStore } from '@/stores/cart'
import ProductCard from '@/components/ProductCard.vue'

const productStore = useProductStore()
const cartStore = useCartStore()

const loading = ref(true)
const error = ref(null)
const featuredProducts = ref([])

const addToCart = async (productId) => {
  try {
    await cartStore.addToCart(productId)
  } catch (err) {
    console.error('Error adding to cart:', err)
  }
}

onMounted(async () => {
  try {
    // Obtener productos (limitado a 6 para la sección destacados)
    await productStore.fetchProducts(1)
    featuredProducts.value = productStore.products.slice(0, 6)
  } catch (err) {
    error.value = err.message || 'Error al cargar productos destacados'
  } finally {
    loading.value = false
  }
})
</script>