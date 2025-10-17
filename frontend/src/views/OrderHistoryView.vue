<template>
  <div class="container my-4">
    <h2 class="mb-4">Historial de Órdenes</h2>
    
    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
      <p class="mt-3">Cargando órdenes...</p>
    </div>
    
    <div v-else-if="error" class="alert alert-danger" role="alert">
      {{ error }}
    </div>
    
    <div v-else>
      <div v-if="orders.length === 0" class="alert alert-info" role="alert">
        No tienes órdenes registradas.
      </div>
      
      <div v-else class="row">
        <div class="col-12">
          <div class="table-responsive">
            <table class="table table-striped table-hover">
              <thead class="table-dark">
                <tr>
                  <th>Número de Orden</th>
                  <th>Fecha</th>
                  <th>Total</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="order in orders" :key="order.id">
                  <td>{{ order.order_number }}</td>
                  <td>{{ formatDate(order.created_at) }}</td>
                  <td>${{ Number(order.total_amount).toFixed(2) }}</td>
                  <td>
                    <span 
                      :class="{
                        'badge': true,
                        'bg-warning': order.status === 'pending',
                        'bg-success': order.status === 'paid',
                        'bg-info': order.status === 'shipped',
                        'bg-primary': order.status === 'delivered',
                        'bg-danger': order.status === 'cancelled'
                      }"
                    >
                      {{ getStatusText(order.status) }}
                    </span>
                  </td>
                  <td>
                    <router-link 
                      :to="`/orders/${order.id}`" 
                      class="btn btn-sm btn-primary"
                    >
                      Ver Detalles
                    </router-link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <!-- Paginación -->
          <nav v-if="pagination.last_page > 1" aria-label="Page navigation" class="mt-4">
            <ul class="pagination justify-content-center">
              <li class="page-item" :class="{ disabled: pagination.current_page === 1 }">
                <button class="page-link" @click="changePage(pagination.current_page - 1)" :disabled="pagination.current_page === 1">
                  Anterior
                </button>
              </li>
              
              <li 
                v-for="page in displayedPages" 
                :key="page" 
                class="page-item" 
                :class="{ active: page === pagination.current_page }"
              >
                <button class="page-link" @click="changePage(page)">
                  {{ page }}
                </button>
              </li>
              
              <li class="page-item" :class="{ disabled: pagination.current_page === pagination.last_page }">
                <button class="page-link" @click="changePage(pagination.current_page + 1)" :disabled="pagination.current_page === pagination.last_page">
                  Siguiente
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useOrderStore } from '@/stores/orders'

const orderStore = useOrderStore()

const loading = ref(true)
const error = ref(null)

const orders = computed(() => orderStore.orders)
const pagination = computed(() => orderStore.pagination)

const displayedPages = computed(() => {
  const currentPage = pagination.value.current_page
  const lastPage = pagination.value.last_page
  
  if (lastPage <= 5) {
    return Array.from({ length: lastPage }, (_, i) => i + 1)
  }
  
  const pages = []
  
  // Siempre mostrar la primera página
  pages.push(1)
  
  // Mostrar puntos suspensivos si estamos lejos de la primera página
  if (currentPage > 3) {
    pages.push('...')
  }
  
  // Mostrar páginas alrededor de la actual
  for (let i = Math.max(2, currentPage - 1); i <= Math.min(lastPage - 1, currentPage + 1); i++) {
    pages.push(i)
  }
  
  // Mostrar puntos suspensivos si estamos lejos de la última página
  if (currentPage < lastPage - 2) {
    pages.push('...')
  }
  
  // Siempre mostrar la última página
  if (lastPage > 1) {
    pages.push(lastPage)
  }
  
  return pages
})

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

const changePage = (page) => {
  if (typeof page === 'number' && page >= 1 && page <= pagination.value.last_page) {
    loadOrders(page)
  }
}

const loadOrders = async (page = 1) => {
  loading.value = true
  error.value = null
  
  try {
    await orderStore.fetchOrders(page)
  } catch (err) {
    error.value = err.message || 'Error al cargar órdenes'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadOrders()
})
</script>