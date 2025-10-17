<!-- frontend/src/views/OrderDetailView.vue -->
<template>
  <div class="container my-4">
    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
      <p class="mt-3">Cargando orden...</p>
    </div>
    
    <div v-else-if="error" class="alert alert-danger" role="alert">
      {{ error }}
    </div>
    
    <div v-else-if="order" class="row">
      <div class="col-12">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2>Detalles de la Orden #{{ order.order_number }}</h2>
          <router-link to="/orders" class="btn btn-secondary">
            <i class="bi bi-arrow-left"></i> Volver al historial
          </router-link>
        </div>
        
        <div class="card mb-4">
          <div class="card-header bg-light">
            <h5 class="mb-0">Información de la Orden</h5>
          </div>
          <div class="card-body">
            <div class="row">
              <div class="col-md-6">
                <div class="mb-3">
                  <strong>Estado:</strong>
                  <span 
                    :class="{
                      'badge': true,
                      'ms-2': true,
                      'bg-warning': order.status === 'pending',
                      'bg-success': order.status === 'paid',
                      'bg-info': order.status === 'shipped',
                      'bg-primary': order.status === 'delivered',
                      'bg-danger': order.status === 'cancelled'
                    }"
                  >
                    {{ getStatusText(order.status) }}
                  </span>
                </div>
                <div class="mb-3">
                  <strong>Fecha:</strong> {{ formatDate(order.created_at) }}
                </div>
                <div class="mb-3">
                  <strong>Método de Pago:</strong> {{ getPaymentMethodText(order.payment_method) }}
                </div>
              </div>
              <div class="col-md-6">
                <div class="mb-3">
                  <strong>Total:</strong> <span class="h5 text-primary">${{ Number(order.total_amount).toFixed(2) }}</span>
                </div>
                <div class="mb-3">
                  <strong>Dirección de Envío:</strong>
                  <p class="mb-0">{{ order.shipping_address }}</p>
                </div>
                <div v-if="order.billing_address && order.billing_address !== order.shipping_address" class="mb-3">
                  <strong>Dirección de Facturación:</strong>
                  <p class="mb-0">{{ order.billing_address }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="card">
          <div class="card-header bg-light">
            <h5 class="mb-0">Productos en la Orden</h5>
          </div>
          <div class="card-body">
            <div v-for="item in order.items" :key="item.id" class="row border-bottom py-3">
              <div class="col-md-2">
                <img 
                  :src="getProductImage(item.product)" 
                  class="img-fluid rounded" 
                  :alt="item.product.name"
                  style="max-height: 100px; object-fit: cover;"
                >
              </div>
              <div class="col-md-7">
                <h6>{{ item.product.name }}</h6>
                <p class="mb-1 text-muted">Precio unitario: ${{ Number(item.price).toFixed(2) }}</p>
                <p class="mb-0 text-muted">Cantidad: {{ item.quantity }}</p>
              </div>
              <div class="col-md-3 d-flex align-items-center">
                <strong>${{ (item.price * item.quantity).toFixed(2) }}</strong>
              </div>
            </div>
            
            <div class="row mt-4">
              <div class="col-md-6 offset-md-6">
                <div class="d-flex justify-content-between mb-2">
                  <span>Subtotal</span>
                  <strong>${{ Number(order.total_amount).toFixed(2) }}</strong>
                </div>
                <div class="d-flex justify-content-between mb-2">
                  <span>Envío</span>
                  <strong>Gratis</strong>
                </div>
                <hr>
                <div class="d-flex justify-content-between">
                  <h5>Total</h5>
                  <h5 class="text-primary">${{ Number(order.total_amount).toFixed(2) }}</h5>  
                </div>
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
import { useRoute } from 'vue-router'
import { useOrderStore } from '@/stores/orders'

const route = useRoute()
const orderStore = useOrderStore()

const loading = ref(true)
const error = ref(null)

const order = computed(() => orderStore.order)

const getProductImage = (product) => {
  if (product.image) {
    return `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'}/storage/${product.image}`
  }
  return 'https://via.placeholder.com/100x100?text=Sin+Imagen'
}

const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return new Intl.DateTimeFormat('es-ES', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date)
}

const getStatusText = (status) => {
  const statusMap = {
    'pending': 'Pendiente',
    'paid': 'Pagado',
    'shipped': 'Enviado',
    'delivered': 'Entregado',
    'cancelled': 'Cancelado'
  }
  return statusMap[status] || status
}

const getPaymentMethodText = (method) => {
  const methodMap = {
    'credit_card': 'Tarjeta de Crédito',
    'paypal': 'PayPal',
    'bank_transfer': 'Transferencia Bancaria'
  }
  return methodMap[method] || method
}

onMounted(async () => {
  try {
    await orderStore.fetchOrder(route.params.id)
  } catch (err) {
    error.value = err.message || 'Error al cargar la orden'
  } finally {
    loading.value = false
  }
})
</script>