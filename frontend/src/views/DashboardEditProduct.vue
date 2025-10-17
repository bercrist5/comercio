<template>
  <div class="container my-4">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>Editar Producto</h2>
      <router-link to="/dashboard" class="btn btn-secondary">
        <i class="bi bi-arrow-left"></i> Volver
      </router-link>
    </div>

    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
      <p class="mt-3">Cargando producto...</p>
    </div>

    <div v-else-if="error" class="alert alert-danger" role="alert">
      {{ error }}
    </div>

    <div v-else-if="product" class="card">
      <div class="card-body">
        <form @submit.prevent="updateProduct">
          <div class="row">
            <div class="col-md-6">
              <div class="mb-3">
                <label for="name" class="form-label">Nombre del Producto</label>
                <input id="name" v-model="formData.name" type="text" class="form-control" required
                  placeholder="Nombre del producto">
              </div>

              <div class="mb-3">
                <label for="description" class="form-label">Descripción</label>
                <textarea id="description" v-model="formData.description" class="form-control" rows="4"
                  placeholder="Descripción del producto"></textarea>
              </div>

              <div class="mb-3">
                <label for="price" class="form-label">Precio</label>
                <div class="input-group">
                  <span class="input-group-text">$</span>
                  <input id="price" v-model.number="formData.price" type="number" class="form-control" required min="0"
                    step="0.01" placeholder="0.00">
                </div>
              </div>

              <div class="mb-3">
                <label for="stock" class="form-label">Stock</label>
                <input id="stock" v-model.number="formData.stock" type="number" class="form-control" required min="0"
                  placeholder="Cantidad en stock">
              </div>

              <div class="mb-3 form-check">
                <input id="is_active" v-model="formData.is_active" class="form-check-input" type="checkbox">
                <label class="form-check-label" for="is_active">
                  Producto activo (visible en la tienda)
                </label>
              </div>
            </div>

            <div class="col-md-6">
              <div class="mb-3">
                <label for="image" class="form-label">Imagen del Producto</label>
                <input id="image" ref="fileInput" type="file" class="form-control" accept="image/*"
                  @change="handleImageUpload">
                <div v-if="previewImage || existingImage" class="mt-3">
                  <img :src="previewImage || existingImage" class="img-fluid rounded" alt="Preview"
                    style="max-height: 300px; object-fit: cover;">
                </div>
              </div>
            </div>
          </div>

          <div class="d-grid gap-2">
            <button type="submit" class="btn btn-primary" :disabled="loading">
              <span v-if="loading">
                <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                Actualizando producto...
              </span>
              <span v-else>
                <i class="bi bi-save"></i> Guardar Cambios
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, getCurrentInstance } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductStore } from '@/stores/products'
import { useAuthStore } from '@/stores/auth'

// CORRECCIÓN: Obtén la instancia del componente y las propiedades globales aquí
const instance = getCurrentInstance()
const toast = instance?.appContext?.config?.globalProperties?.$toast

const route = useRoute()
const router = useRouter()
const productStore = useProductStore()
const authStore = useAuthStore()

const fileInput = ref(null)
const previewImage = ref(null)
const loading = ref(true)
const error = ref(null)

const product = computed(() => productStore.product)

const existingImage = computed(() => {
  if (product.value?.image) {
    return `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'}/storage/${product.value.image}`
  }
  return null
})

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

    const reader = new FileReader()
    reader.onload = (e) => {
      previewImage.value = e.target.result
    }
    reader.readAsDataURL(file)
  }
}

const updateProduct = async () => {
  if (loading.value) return

  loading.value = true
  error.value = null

  try {
    const productData = new FormData()
    productData.append('name', formData.value.name)
    if (formData.value.description) productData.append('description', formData.value.description)
    productData.append('price', formData.value.price)
    productData.append('stock', formData.value.stock)
    productData.append('is_active', formData.value.is_active ? 1 : 0)
    if (formData.value.image) productData.append('image', formData.value.image)

    productData.append('_method', 'put');

    await productStore.updateProduct(route.params.id, productData)

    // CORRECCIÓN: Usa la variable `toast` que ya definiste
    if (toast) {
      toast.success('Producto actualizado exitosamente')
    }

    router.push('/dashboard')
  } catch (err) {
    console.error('Error updating product:', err)

    error.value = err.response?.data?.message || 'Error desconocido al actualizar el producto'

    if (err.response?.data?.errors) {
      console.log('Errores de validación:', err.response.data.errors)
      error.value += ': ' + JSON.stringify(err.response.data.errors)
    }

    // CORRECCIÓN: Usa la variable `toast` para los errores
    if (toast) {
      toast.error(error.value)
    }
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  if (!authStore.isAdmin) {
    router.push('/')
    return
  }

  try {
    await productStore.fetchProduct(route.params.id)

    if (product.value) {
      formData.value.name = product.value.name
      formData.value.description = product.value.description || ''
      formData.value.price = product.value.price
      formData.value.stock = product.value.stock
      formData.value.is_active = product.value.is_active
    }
  } catch (err) {
    error.value = err.message || 'Error al cargar el producto'
  } finally {
    loading.value = false
  }
})
</script>