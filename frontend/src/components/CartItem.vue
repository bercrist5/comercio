<template>
  <div class="row border-bottom py-3">
    <div class="col-md-2">
      <img 
        :src="productImage" 
        class="img-fluid rounded" 
        alt="Product image"
        style="max-height: 100px; object-fit: cover;"
      >
    </div>
    <div class="col-md-5">
      <h6>{{ cartItem.product.name }}</h6>
      <p class="mb-1 text-muted">Precio unitario: ${{ Number(cartItem.price).toFixed(2) }}</p>
      <p class="mb-0 text-muted">Subtotal: ${{ subtotal.toFixed(2) }}</p>
    </div>
    <div class="col-md-3 d-flex align-items-center">
      <div class="input-group input-group-sm">
        <button 
          class="btn btn-outline-secondary" 
          type="button"
          :disabled="cartItem.quantity <= 1"
          @click="updateQuantity(cartItem.quantity - 1)"
        >
          -
        </button>
        <input 
          type="text" 
          class="form-control text-center" 
          :value="cartItem.quantity"
          readonly
          style="max-width: 60px;"
        >
        <button 
          class="btn btn-outline-secondary" 
          type="button"
          @click="updateQuantity(cartItem.quantity + 1)"
        >
          +
        </button>
      </div>
    </div>
    <div class="col-md-2 d-flex align-items-center">
      <button 
        class="btn btn-danger btn-sm ms-auto" 
        @click="$emit('remove-item', cartItem.id)"
      >
        <i class="bi bi-trash"></i>
      </button>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits, computed } from 'vue'

const props = defineProps({
  cartItem: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['remove-item', 'update-quantity'])

const subtotal = computed(() => {
  return props.cartItem.price * props.cartItem.quantity
})

const productImage = computed(() => {
  if (props.cartItem.product.image) {
    return `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'}/storage/${props.cartItem.product.image}`
  }
  return 'https://via.placeholder.com/100x100?text=Sin+Imagen'
})

const updateQuantity = async (quantity) => {
  if (quantity < 1) return
  
  try {
    emit('update-quantity', props.cartItem.id, quantity)
  } catch (error) {
    console.error('Error updating quantity:', error)
  }
}
</script>