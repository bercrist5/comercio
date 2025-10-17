<template>
  <div class="container my-4">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>Añadir Nuevo Producto</h2>
      <router-link to="/dashboard" class="btn btn-secondary">
        <i class="bi bi-arrow-left"></i> Volver
      </router-link>
    </div>
    
    <div class="card">
      <div class="card-body">
        <form @submit.prevent="createProduct">
          <div class="row">
            <div class="col-md-6">
              <div class="mb-3">
                <label for="name" class="form-label">Nombre del Producto</label>
                <input 
                  id="name"
                  v-model="formData.name"
                  type="text" 
                  class="form-control" 
                  required
                  placeholder="Nombre del producto"
                >
              </div>
              
              <div class="mb-3">
                <label for="description" class="form-label">Descripción</label>
                <textarea 
                  id="description"
                  v-model="formData.description"
                  class="form-control" 
                  rows="4"
                  placeholder="Descripción del producto"
                ></textarea>
              </div>
              
              <div class="mb-3">
                <label for="price" class="form-label">Precio</label>
                <div class="input-group">
                  <span class="input-group-text">$</span>
                  <input 
                    id="price"
                    v-model.number="formData.price"
                    type="number" 
                    class="form-control" 
                    required
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                  >
                </div>
              </div>
              
              <div class="mb-3">
                <label for="stock" class="form-label">Stock</label>
                <input 
                  id="stock"
                  v-model.number="formData.stock"
                  type="number" 
                  class="form-control" 
                  required
                  min="0"
                  placeholder="Cantidad en stock"
                >
              </div>
              
              <div class="mb-3 form-check">
                <input 
                  id="is_active"
                  v-model="formData.is_active"
                  class="form-check-input" 
                  type="checkbox"
                >
                <label class="form-check-label" for="is_active">
                  Producto activo (visible en la tienda)
                </label>
              </div>
            </div>
            
            <div class="col-md-6">
              <div class="mb-3">
                <label for="image" class="form-label">Imagen del Producto</label>
                <input 
                  id="image"
                  ref="fileInput"
                  type="file" 
                  class="form-control" 
                  accept="image/*"
                  @change="handleImageUpload"
                >
                <div v-if="previewImage" class="mt-3">
                  <img 
                    :src="previewImage" 
                    class="img-fluid rounded" 
                    alt="Preview"
                    style="max-height: 300px; object-fit: cover;"
                  >
                </div>
              </div>
            </div>
          </div>
          
          <div class="d-grid gap-2">
            <button 
              type="submit" 
              class="btn btn-success"
              :disabled="loading"
            >
              <span v-if="loading">
                <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                Creando producto...
              </span>
              <span v-else>
                <i class="bi bi-plus-circle"></i> Crear Producto
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useProductStore } from '@/stores/products'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const productStore = useProductStore()
const authStore = useAuthStore()

const fileInput = ref(null)
const previewImage = ref(null)
const loading = ref(false)

const formData = ref({
  name: '',
  description: '',
  price: 0,
  stock: 0,
  is_active: true,
  image: null
})

const handleImageUpload = (event) => {
  const file = event.target.files[0]
  if (file) {
    formData.value.image = file
    
    // Crear preview
    const reader = new FileReader()
    reader.onload = (e) => {
      previewImage.value = e.target.result
    }
    reader.readAsDataURL(file)
  }
}

const createProduct = async () => {
  if (loading.value) return
  
  loading.value = true
  
  try {
    const productData = new FormData()
    productData.append('name', formData.value.name)
    if (formData.value.description) productData.append('description', formData.value.description)
    productData.append('price', formData.value.price)
    productData.append('stock', formData.value.stock)
    productData.append('is_active', formData.value.is_active ? 1 : 0)
    if (formData.value.image) productData.append('image', formData.value.image)
    
    await productStore.createProduct(productData)
    
    // Resetear formulario
    formData.value = {
      name: '',
      description: '',
      price: 0,
      stock: 0,
      is_active: true,
      image: null
    }
    previewImage.value = null
    if (fileInput.value) {
      fileInput.value.value = ''
    }
    
    // Redirigir al dashboard
    router.push('/dashboard')
  } catch (error) {
    console.error('Error creating product:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  // Verificar si el usuario es admin
  if (!authStore.isAdmin) {
    // Redirigir a la página principal si no es admin
    router.push('/')
  }
})
</script>