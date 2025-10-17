<template>
  <div class="d-flex justify-content-center align-items-center" :style="containerStyle">
    <div class="spinner-border text-primary" role="status">
      <span class="visually-hidden">Loading...</span>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'

const props = defineProps({
  height: {
    type: String,
    default: '100vh'
  }
})

const containerStyle = computed(() => {
  return {
    height: props.height
  }
})
</script>