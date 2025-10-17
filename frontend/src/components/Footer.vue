<template>
  <footer class="bg-dark text-light py-4 mt-5">
    <div class="container">
      <div class="row">
        <div class="col-md-4">
          <h5>E-Commerce</h5>
          <p>Tu tienda en línea de confianza. Productos de calidad con entrega rápida.</p>
        </div>
        <div class="col-md-4">
          <h5>Enlaces Rápidos</h5>
          <ul class="list-unstyled">
            <li><router-link to="/products" class="text-light">Productos</router-link></li>
            <li><router-link to="/cart" class="text-light">Carrito</router-link></li>
            <li v-if="authStore.isAuthenticated"><router-link to="/orders" class="text-light">Mis Órdenes</router-link></li>
          </ul>
        </div>
        <div class="col-md-4">
          <h5>Contacto</h5>
          <p>
            <i class="bi bi-envelope"></i> info@ecommerce.com<br>
            <i class="bi bi-telephone"></i> +1 (555) 123-4567<br>
            <i class="bi bi-geo-alt"></i> Calle Ficticia 123, Ciudad
          </p>
        </div>
      </div>
      <hr class="my-4">
      <div class="text-center">
        <p class="mb-0">&copy; {{ currentYear }} E-Commerce. Todos los derechos reservados.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { useAuthStore } from '@/stores/auth'
import { ref, onMounted } from 'vue'

const authStore = useAuthStore()
const currentYear = ref(new Date().getFullYear())
</script>

<style scoped>
footer {
  margin-top: auto;
}

.list-unstyled li {
  margin-bottom: 0.5rem;
}

.list-unstyled a {
  text-decoration: none;
  transition: color 0.3s;
}

.list-unstyled a:hover {
  color: #ccc;
}
</style>