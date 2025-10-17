<template>
  <div class="container my-4">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>Dashboard de Administración</h2>
      <router-link to="/dashboard/create" class="btn btn-success">
        <i class="bi bi-plus-circle"></i> Añadir Producto
      </router-link>
    </div>
    
    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
      <p class="mt-3">Cargando productos...</p>
    </div>
    
    <div v-else-if="error" class="alert alert-danger" role="alert">
      {{ error }}
    </div>
    
    <div v-else>
      <div v-if="products.length === 0" class="alert alert-info" role="alert">
        No hay productos registrados.
      </div>
      
      <div class="row">
        <div class="col-12">
          <div class="table-responsive">
            <table class="table table-striped table-hover">
              <thead class="table-dark">
                <tr>
                  <th>Imagen</th>
                  <th>Nombre</th>
                  <th>Precio</th>
                  <th>Stock</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="product in products" :key="product.id">
                  <td>
                    <img 
                      :src="getProductImage(product)" 
                      alt="Product image"
                      style="max-height: 50px; object-fit: cover;"
                      class="rounded"
                    >
                  </td>
                  <td>{{ product.name }}</td>
                  <td>${{ Number(product.price).toFixed(2) }}</td>
                  <td>{{ product.stock }}</td>
                  <td>
                    <span v-if="product.is_active" class="badge bg-success">Activo</span>
                    <span v-else class="badge bg-secondary">Inactivo</span>
                  </td>
                  <td>
                    <div class="btn-group" role="group">
                      <router-link 
                        :to="`/dashboard/edit/${product.id}`" 
                        class="btn btn-sm btn-warning"
                      >
                        <i class="bi bi-pencil"></i>
                      </router-link>
                      <button 
                        class="btn btn-sm btn-danger" 
                        @click="deleteProduct(product.id)"
                      >
                        <i class="bi bi-trash"></i>
                      </button>
                    </div>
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
import { useProductStore } from '@/stores/products'
import { useAuthStore } from '@/stores/auth'

const productStore = useProductStore()
const authStore = useAuthStore()

const loading = ref(true)
const error = ref(null)

const products = computed(() => productStore.products)
const pagination = computed(() => productStore.pagination)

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

const getProductImage = (product) => {
  if (product.image) {
    return `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'}/storage/${product.image}`
  }
  return 'https://via.placeholder.com/50x50?text=Sin+Imagen'
}

const deleteProduct = async (productId) => {
  if (!confirm('¿Estás seguro de que deseas eliminar este producto?')) {
    return
  }
  
  try {
    await productStore.deleteProduct(productId)
  } catch (err) {
    console.error('Error deleting product:', err)
  }
}

const changePage = (page) => {
  if (typeof page === 'number' && page >= 1 && page <= pagination.value.last_page) {
    loadProducts(page)
  }
}

const loadProducts = async (page = 1) => {
  loading.value = true
  error.value = null
  
  try {
    await productStore.fetchProducts(page)
  } catch (err) {
    error.value = err.message || 'Error al cargar productos'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  // Verificar si el usuario es admin
  if (!authStore.isAdmin) {
    // Redirigir a la página principal si no es admin
    window.location.href = '/'
    return
  }
  
  loadProducts()
})
</script>