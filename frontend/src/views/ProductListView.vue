<template>
  <div class="container my-4">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>Nuestros Productos</h2>
    </div>

    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Cargando...</span>
      </div>
      <p class="mt-3">Cargando productos...</p>
    </div>

    <div v-else-if="error" class="alert alert-danger" role="alert">
      {{ error }}
    </div>

    <div v-else>
      <div v-if="products.length === 0" class="alert alert-info" role="alert">
        No hay productos disponibles.
      </div>

      <div class="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
        <div v-for="product in products" :key="product.id" class="col">
          <div class="card h-100 shadow-sm">
            <img 
              :src="getProductImage(product)" 
              class="card-img-top" 
              alt="Imagen del producto"
              style="height: 200px; object-fit: cover;"
            >
            <div class="card-body d-flex flex-column">
              <h5 class="card-title">{{ product.name }}</h5>
              <p class="card-text text-muted mb-2">${{ Number(product.price).toFixed(2) }}</p>
              
              <div class="mt-auto d-flex flex-column gap-2">
                <router-link :to="`/products/${product.id}`" class="btn btn-outline-primary">
                  Ver Detalles
                </router-link>

                <div v-if="authStore.isAdmin" class="d-grid gap-2">
                  <router-link :to="`/dashboard/edit/${product.id}`" class="btn btn-warning btn-sm">
                    <i class="bi bi-pencil-fill"></i> Editar
                  </router-link>
                  <button @click="deleteProduct(product.id)" class="btn btn-danger btn-sm">
                    <i class="bi bi-trash-fill"></i> Eliminar
                  </button>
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
import { ref, onMounted, computed } from 'vue';
import { useProductStore } from '@/stores/products';
import { useAuthStore } from '@/stores/auth';

const productStore = useProductStore();
const authStore = useAuthStore();

const loading = ref(true);
const error = ref(null);

const products = computed(() => productStore.products);

const getProductImage = (product) => {
  if (product.image) {
    return `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'}/storage/${product.image}`;
  }
  return 'https://via.placeholder.com/300x200?text=Sin+Imagen';
};

const deleteProduct = async (productId) => {
  if (!confirm('¿Estás seguro de que deseas eliminar este producto?')) {
    return;
  }
  
  try {
    await productStore.deleteProduct(productId);
    // Vuelve a cargar los productos después de eliminar
    await productStore.fetchProducts();
  } catch (err) {
    console.error('Error al eliminar el producto:', err);
    error.value = err.message || 'Error al eliminar el producto.';
  }
};

const loadProducts = async () => {
  loading.value = true;
  error.value = null;
  try {
    await productStore.fetchProducts();
  } catch (err) {
    error.value = err.message || 'Error al cargar los productos.';
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  loadProducts();
});
</script>

<style scoped>
/* Puedes añadir estilos específicos si lo deseas */
.card-img-top {
  border-bottom: 1px solid #eee;
}
</style>