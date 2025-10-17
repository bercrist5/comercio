<!-- frontend/src/components/Header.vue -->
<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
    <div class="container">
      <router-link class="navbar-brand" to="/">E-Commerce</router-link>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav me-auto">
          <li class="nav-item">
            <router-link class="nav-link" to="/products">Productos</router-link>
          </li>
          <li v-if="authStore.isAdmin" class="nav-item">
            <router-link class="nav-link" to="/dashboard">Dashboard</router-link>
          </li>
          <li v-if="authStore.isAuthenticated" class="nav-item">
            <router-link class="nav-link" to="/orders">Mis Órdenes</router-link>
          </li>
        </ul>
        <div class="d-flex align-items-center">
          <!-- ✅ Si está autenticado -->
          <template v-if="authStore.isAuthenticated">
            <router-link to="/cart" class="btn btn-outline-light me-2 position-relative">
              <i class="bi bi-cart"></i>
              <span v-if="cartStore.totalItems > 0"
                class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {{ cartStore.totalItems }}
              </span>
            </router-link>
            <div class="dropdown">
              <button class="btn btn-outline-light dropdown-toggle d-flex align-items-center" type="button"
                data-bs-toggle="dropdown">
                <i class="bi bi-person-circle me-1"></i>
                {{ authStore.user?.name }}
              </button>
              <ul class="dropdown-menu dropdown-menu-end">
                <li class="px-3 py-2 bg-light border-bottom">
                  <div class="fw-bold">{{ authStore.user?.name }}</div>
                  <div class="text-muted small">{{ authStore.user?.email }}</div>
                </li>
                <li>
                  <router-link class="dropdown-item" to="/orders">
                    <i class="bi bi-bag me-2"></i> Mis Órdenes
                  </router-link>
                </li>
                <li>
                  <hr class="dropdown-divider">
                </li>
                <li>
                  <button class="dropdown-item text-danger" @click="logout">
                    <i class="bi bi-box-arrow-right me-2"></i> Cerrar Sesión
                  </button>
                </li>
              </ul>
            </div>
          </template>

          <!-- ✅ Si NO está autenticado -->
          <template v-else>
            <router-link to="/login" class="btn btn-outline-light me-2">Iniciar Sesión</router-link>
            <router-link to="/register" class="btn btn-primary">Registrarse</router-link>
          </template>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const cartStore = useCartStore()
const router = useRouter()

const logout = async () => {
  try {
    await authStore.logout()
    router.push('/')
  } catch (error) {
    console.error('Error during logout:', error)
  }
}

// Cargar carrito al montar el componente
if (authStore.isAuthenticated) {
  cartStore.fetchCart()
}
</script>

<style scoped>
.navbar-brand {
  font-weight: bold;
  font-size: 1.5rem;
}

.dropdown-menu {
  min-width: 250px;
}

.dropdown-item {
  display: flex;
  align-items: center;
}

.dropdown-item i {
  width: 1.5rem;
}
</style>