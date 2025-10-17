<template>
  <div class="container">
    <div class="row justify-content-center">
      <div class="col-md-6">
        <div class="card mt-5">
          <div class="card-header bg-primary text-white">
            <h3 class="mb-0">Iniciar Sesión</h3>
          </div>
          <div class="card-body">
            <form @submit.prevent="login">
              <div class="mb-3">
                <label for="email" class="form-label">Correo Electrónico</label>
                <input 
                  id="email"
                  v-model="formData.email"
                  type="email" 
                  class="form-control" 
                  required
                  placeholder="tu@correo.com"
                >
              </div>
              
              <div class="mb-3">
                <label for="password" class="form-label">Contraseña</label>
                <input 
                  id="password"
                  v-model="formData.password"
                  type="password" 
                  class="form-control" 
                  required
                  placeholder="••••••••"
                >
              </div>
              
              <div class="d-grid gap-2">
                <button 
                  type="submit" 
                  class="btn btn-primary"
                  :disabled="loading"
                >
                  <span v-if="loading">
                    <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                    Iniciando sesión...
                  </span>
                  <span v-else>Iniciar Sesión</span>
                </button>
              </div>
            </form>
            
            <div class="text-center mt-3">
              <p class="mb-0">¿No tienes una cuenta?</p>
              <router-link to="/register" class="btn btn-link">Registrarse</router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const formData = ref({
  email: '',
  password: ''
})

const loading = ref(false)

const login = async () => {
  loading.value = true
  
  try {
    await authStore.login(formData.value)
    router.push('/')
  } catch (error) {
    console.error('Login error:', error)
  } finally {
    loading.value = false
  }
}
</script>