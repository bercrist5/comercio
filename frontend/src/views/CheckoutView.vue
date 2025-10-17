<template>
  <div class="container my-4">
    <h2 class="mb-4">Proceso de Pago</h2>
    
    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
      <p class="mt-3">Cargando información...</p>
    </div>
    
    <div v-else-if="error" class="alert alert-danger" role="alert">
      {{ error }}
    </div>
    
    <div v-else>
      <div class="row">
        <div class="col-lg-8">
          <div class="card mb-4">
            <div class="card-header bg-light">
              <h5 class="mb-0">Información de Envío</h5>
            </div>
            <div class="card-body">
              <form @submit.prevent="checkout">
                <div class="mb-3">
                  <label for="shippingAddress" class="form-label">Dirección de Envío</label>
                  <textarea 
                    id="shippingAddress"
                    v-model="formData.shippingAddress"
                    class="form-control"
                    rows="3"
                    required
                    placeholder="Calle, número, colonia, ciudad, estado, código postal"
                  ></textarea>
                </div>
                
                <div class="form-check mb-3">
                  <input 
                    id="sameAsShipping"
                    v-model="sameAsShipping"
                    class="form-check-input" 
                    type="checkbox"
                  >
                  <label class="form-check-label" for="sameAsShipping">
                    Usar la misma dirección para facturación
                  </label>
                </div>
                
                <div v-if="!sameAsShipping" class="mb-3">
                  <label for="billingAddress" class="form-label">Dirección de Facturación</label>
                  <textarea 
                    id="billingAddress"
                    v-model="formData.billingAddress"
                    class="form-control"
                    rows="3"
                    placeholder="Calle, número, colonia, ciudad, estado, código postal"
                  ></textarea>
                </div>
                
                <div class="mb-3">
                  <label class="form-label">Método de Pago</label>
                  <div class="row">
                    <div class="col-md-4" v-for="method in paymentMethods" :key="method.value">
                      <div class="form-check">
                        <input
                          :id="method.value"
                          v-model="formData.paymentMethod"
                          class="form-check-input"
                          type="radio"
                          :value="method.value"
                          required
                        >
                        <label class="form-check-label" :for="method.value">
                          <i :class="method.icon"></i> {{ method.label }}
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
                
                <button 
                  type="submit" 
                  class="btn btn-success w-100"
                  :disabled="isProcessing"
                >
                  <span v-if="isProcessing">
                    <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                    Procesando...
                  </span>
                  <span v-else>
                    <i class="bi bi-credit-card"></i> Completar Compra
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
        
        <div class="col-lg-4">
          <div class="card">
            <div class="card-header bg-light">
              <h5 class="mb-0">Resumen de la compra</h5>
            </div>
            <div class="card-body">
              <div v-for="item in cartStore.items" :key="item.id" class="d-flex justify-content-between mb-2">
                <div>
                  <div>{{ item.product.name }}</div>
                  <small class="text-muted">{{ item.quantity }} x ${{ Number(item.price).toFixed(2) }}</small>
                </div>
                <div>${{ (item.price * item.quantity).toFixed(2) }}</div>
              </div>
              <hr>
              <div class="d-flex justify-content-between mb-2">
                <span>Subtotal</span>
                <strong>${{ cartStore.totalPrice.toFixed(2) }}</strong>
              </div>
              <div class="d-flex justify-content-between mb-2">
                <span>Envío</span>
                <strong>Gratis</strong>
              </div>
              <hr>
              <div class="d-flex justify-content-between">
                <h5>Total</h5>
                <h5 class="text-primary">${{ cartStore.totalPrice.toFixed(2) }}</h5>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useOrderStore } from '@/stores/orders'

const router = useRouter()
const cartStore = useCartStore()
const orderStore = useOrderStore()

const loading = ref(true)
const error = ref(null)
const isProcessing = ref(false)
const sameAsShipping = ref(true)

const formData = ref({
  shippingAddress: '',
  billingAddress: '',
  paymentMethod: ''
})

const paymentMethods = ref([
  { value: 'credit_card', label: 'Tarjeta de Crédito', icon: 'bi bi-credit-card' },
  { value: 'paypal', label: 'PayPal', icon: 'bi bi-paypal' },
  { value: 'bank_transfer', label: 'Transferencia Bancaria', icon: 'bi bi-bank' }
])

onMounted(async () => {
  try {
    await cartStore.fetchCart()
    
    if (cartStore.isEmpty) {
      router.push('/cart')
      return
    }
  } catch (err) {
    error.value = err.message || 'Error al cargar el carrito'
  } finally {
    loading.value = false
  }
})

const checkout = async () => {
  if (isProcessing.value) return
  
  isProcessing.value = true
  error.value = null
  
  try {
    const checkoutData = {
      shipping_address: formData.value.shippingAddress,
      billing_address: sameAsShipping.value ? formData.value.shippingAddress : formData.value.billingAddress,
      payment_method: formData.value.paymentMethod
    }
    
    const response = await orderStore.checkout(checkoutData)
    
    // Redirigir a la página de detalle de la orden
    router.push(`/orders/${response.order.id}`)
  } catch (err) {
    error.value = err.message || 'Error al procesar el pago'
  } finally {
    isProcessing.value = false
  }
}
</script>