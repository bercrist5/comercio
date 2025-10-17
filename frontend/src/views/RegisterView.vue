<template>
  <div class="container">
    <div class="row justify-content-center">
      <div class="col-md-6">
        <div class="card mt-5">
          <div class="card-header bg-primary text-white">
            <h3 class="mb-0">Crear Cuenta</h3>
          </div>
          <div class="card-body">
            <form @submit.prevent="register">
              <div class="mb-3">
                <label for="name" class="form-label">Nombre Completo</label>
                <input 
                  id="name"
                  v-model="formData.name"
                  type="text" 
                  class="form-control" 
                  required
                  placeholder="Tu nombre completo"
                >
              </div>
              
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
                  minlength="8"
                >
              </div>
              
              <div class="mb-3">
                <label for="password_confirmation" class="form-label">Confirmar Contraseña</label>
                <input 
                  id="password_confirmation"
                  v-model="formData.password_confirmation"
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
                    Registrando...
                  </span>
                  <span v-else>Crear Cuenta</span>
                </button>
              </div>
            </form>
            
            <div class="text-center mt-3">
              <p class="mb-0">¿Ya tienes una cuenta?</p>
              <router-link to="/login" class="btn btn-link">Iniciar Sesión</router-link>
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
  name: '',
  email: '',
  password: '',
  password_confirmation: ''
})

const loading = ref(false)

const register = async () => {
  loading.value = true
  
  try {
    await authStore.register(formData.value)
    router.push('/')
  } catch (error) {
    console.error('Registration error:', error)
  } finally {
    loading.value = false
  }
}
</script>