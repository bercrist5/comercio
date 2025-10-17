<template>
  <div class="container my-4">
    <h2 class="mb-4">Carrito de Compras</h2>
    
    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
      <p class="mt-3">Cargando carrito...</p>
    </div>
    
    <div v-else-if="error" class="alert alert-danger" role="alert">
      {{ error }}
    </div>
    
    <div v-else>
      <div v-if="cartStore.isEmpty" class="alert alert-info" role="alert">
        <i class="bi bi-cart-x me-2"></i> Tu carrito está vacío.
        <router-link to="/products" class="alert-link ms-2">¡Comienza a comprar!</router-link>
      </div>
      
      <div v-else>
        <div class="row">
          <div class="col-lg-8">
            <div class="card">
              <div class="card-header bg-light">
                <div class="d-flex justify-content-between align-items-center">
                  <h5 class="mb-0">Productos en el carrito</h5>
                  <button class="btn btn-sm btn-outline-danger" @click="clearCart">
                    <i class="bi bi-trash"></i> Vaciar carrito
                  </button>
                </div>
              </div>
              <div class="card-body">
                <CartItem 
                  v-for="item in cartStore.items" 
                  :key="item.id" 
                  :cart-item="item"
                  @remove-item="removeFromCart"
                  @update-quantity="updateQuantity"
                />
              </div>
            </div>
          </div>
          
          <div class="col-lg-4">
            <div class="card">
              <div class="card-header bg-light">
                <h5 class="mb-0">Resumen de la compra</h5>
              </div>
              <div class="card-body">
                <div class="d-flex justify-content-between mb-2">
                  <span>Subtotal ({{ cartStore.totalItems }} {{ cartStore.totalItems === 1 ? 'producto' : 'productos' }})</span>
                  <strong>${{ cartStore.totalPrice.toFixed(2) }}</strong>
                </div>
                <div class="d-flex justify-content-between mb-2">
                  <span>Envío</span>
                  <strong>Gratis</strong>
                </div>
                <hr>
                <div class="d-flex justify-content-between mb-4">
                  <h5>Total</h5>
                  <h5 class="text-primary">${{ cartStore.totalPrice.toFixed(2) }}</h5>
                </div>
                
                <router-link 
                  v-if="!authStore.isAuthenticated" 
                  to="/login" 
                  class="btn btn-primary w-100 mb-2"
                >
                  Iniciar sesión para continuar
                </router-link>
                
                <router-link 
                  v-else 
                  to="/checkout" 
                  class="btn btn-success w-100"
                  :class="{ disabled: cartStore.isEmpty }"
                >
                  <i class="bi bi-credit-card"></i> Proceder al pago
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useCartStore } from '@/stores/cart'
import { useAuthStore } from '@/stores/auth'
import CartItem from '@/components/CartItem.vue'

const cartStore = useCartStore()
const authStore = useAuthStore()

const loading = ref(true)
const error = ref(null)

const removeFromCart = async (itemId) => {
  try {
    await cartStore.removeFromCart(itemId)
  } catch (err) {
    console.error('Error removing from cart:', err)
  }
}

const updateQuantity = async (itemId, quantity) => {
  try {
    await cartStore.updateCartItem(itemId, quantity)
  } catch (err) {
    console.error('Error updating quantity:', err)
  }
}

const clearCart = async () => {
  if (!confirm('¿Estás seguro de que deseas vaciar el carrito?')) {
    return
  }
  
  try {
    await cartStore.clearCart()
  } catch (err) {
    console.error('Error clearing cart:', err)
  }
}

onMounted(async () => {
  try {
    await cartStore.fetchCart()
  } catch (err) {
    error.value = err.message || 'Error al cargar el carrito'
  } finally {
    loading.value = false
  }
})
</script>