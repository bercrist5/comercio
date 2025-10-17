<template>
  <div class="col-md-4 mb-4">
    <div class="card h-100 shadow-sm">
      <div class="position-relative" style="height: 200px; overflow: hidden;">
        <img 
          :src="productImage" 
          class="card-img-top" 
          :alt="product.name"
          style="object-fit: cover; width: 100%; height: 100%;"
        >
        <div v-if="!product.is_active" class="position-absolute top-0 start-0 bg-warning text-dark px-2 py-1">
          Inactivo
        </div>
      </div>
      <div class="card-body d-flex flex-column">
        <h5 class="card-title">{{ product.name }}</h5>
        <p class="card-text flex-grow-1">{{ product.description ? product.description.substring(0, 100) + '...' : 'Sin descripción' }}</p>
        <div class="d-flex justify-content-between align-items-center mt-auto">
          <div>
            <strong class="text-primary">${{ Number(product.price).toFixed(2) }}</strong>
            <span v-if="product.stock > 0" class="text-success ms-2">({{ product.stock }} en stock)</span>
            <span v-else class="text-danger ms-2">(Agotado)</span>
          </div>
          <button 
            class="btn btn-primary btn-sm" 
            :disabled="product.stock <= 0"
            @click="$emit('add-to-cart', product.id)"
          >
            <i class="bi bi-cart-plus"></i> Añadir
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'
import { computed } from 'vue'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['add-to-cart'])

const productImage = computed(() => {
  if (props.product.image) {
    return `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'}/storage/${props.product.image}`
  }
  return 'https://via.placeholder.com/300x200?text=Sin+Imagen'
})
</script>

<style scoped>
.card {
  transition: transform 0.3s, box-shadow 0.3s;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.1);
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>