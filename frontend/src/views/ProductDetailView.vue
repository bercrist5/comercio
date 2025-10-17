<template>
  <div class="container my-4">
    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
      <p class="mt-3">Cargando producto...</p>
    </div>
    
    <div v-else-if="error" class="alert alert-danger" role="alert">
      {{ error }}
    </div>
    
    <div v-else-if="product" class="row">
      <div class="col-md-6">
        <img 
          :src="productImage" 
          class="img-fluid rounded" 
          :alt="product.name"
          style="max-height: 500px; object-fit: cover;"
        >
      </div>
      
      <div class="col-md-6">
        <div class="d-flex justify-content-between align-items-start">
          <h2>{{ product.name }}</h2>
          <span v-if="!product.is_active && authStore.isAdmin" class="badge bg-warning">Inactivo</span>
        </div>
        
        <div class="mb-3">
          <strong class="h4 text-primary">${{ Number(product.price).toFixed(2) }}</strong>
          <span v-if="product.stock > 0" class="text-success ms-3">({{ product.stock }} en stock)</span>
          <span v-else class="text-danger ms-3">Agotado</span>
        </div>
        
        <div class="mb-4">
          <h5>Descripción</h5>
          <p>{{ product.description || 'Sin descripción disponible' }}</p>
        </div>
        
        <div class="mb-4">
          <label for="quantity" class="form-label">Cantidad</label>
          <div class="input-group">
            <button 
              class="btn btn-outline-secondary" 
              type="button"
              :disabled="quantity <= 1 || product.stock <= 0"
              @click="quantity--"
            >
              -
            </button>
            <input 
              id="quantity"
              v-model.number="quantity" 
              type="number" 
              class="form-control text-center" 
              min="1"
              :max="product.stock"
              @input="validateQuantity"
            >
            <button 
              class="btn btn-outline-secondary" 
              type="button"
              :disabled="quantity >= product.stock || product.stock <= 0"
              @click="quantity++"
            >
              +
            </button>
          </div>
        </div>
        
        <div class="d-grid gap-2">
          <button 
            class="btn btn-primary btn-lg" 
            :disabled="product.stock <= 0"
            @click="addToCart"
          >
            <i class="bi bi-cart-plus"></i> Añadir al Carrito
          </button>
          
          <router-link to="/cart" class="btn btn-outline-primary btn-lg">
            <i class="bi bi-cart"></i> Ver Carrito
          </router-link>
        </div>
        
        <div v-if="authStore.isAdmin" class="mt-4">
          <hr>
          <div class="d-flex gap-2">
            <router-link :to="`/dashboard/edit/${product.id}`" class="btn btn-warning">
              <i class="bi bi-pencil"></i> Editar Producto
            </router-link>
            <button class="btn btn-danger" @click="deleteProduct">
              <i class="bi bi-trash"></i> Eliminar Producto
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductStore } from '@/stores/products'
import { useCartStore } from '@/stores/cart'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const router = useRouter()
const productStore = useProductStore()
const cartStore = useCartStore()
const authStore = useAuthStore()

const loading = ref(true)
const error = ref(null)
const quantity = ref(1)

const product = computed(() => productStore.product)

const productImage = computed(() => {
  if (product.value?.image) {
    return `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'}/storage/${product.value.image}`
  }
  return 'https://via.placeholder.com/500x500?text=Sin+Imagen'
})

const validateQuantity = () => {
  if (quantity.value < 1) {
    quantity.value = 1
  }
  if (product.value && quantity.value > product.value.stock) {
    quantity.value = product.value.stock
  }
}

const addToCart = async () => {
  if (!product.value) return
  
  try {
    await cartStore.addToCart(product.value.id, quantity.value)
    // Resetear cantidad a 1 después de añadir
    quantity.value = 1
  } catch (err) {
    console.error('Error adding to cart:', err)
  }
}

const deleteProduct = async () => {
  if (!product.value) return
  
  if (!confirm('¿Estás seguro de que deseas eliminar este producto?')) {
    return
  }
  
  try {
    await productStore.deleteProduct(product.value.id)
    router.push('/dashboard')
  } catch (err) {
    console.error('Error deleting product:', err)
  }
}

onMounted(async () => {
  try {
    await productStore.fetchProduct(route.params.id)
  } catch (err) {
    error.value = err.message || 'Error al cargar el producto'
  } finally {
    loading.value = false
  }
})
</script>