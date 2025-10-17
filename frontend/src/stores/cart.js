import { defineStore } from 'pinia'
import api from '@/services/api'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [],
    loading: false,
    error: null
  }),

  getters: {
    totalItems: (state) => {
      return state.items.reduce((total, item) => total + item.quantity, 0)
    },
    totalPrice: (state) => {
      return state.items.reduce((total, item) => total + (item.price * item.quantity), 0)
    },
    isEmpty: (state) => {
      return state.items.length === 0
    }
  },

  actions: {
    async fetchCart() {
      this.loading = true
      this.error = null
      
      try {
        const response = await api.get('/cart')
        this.items = response.data.items || []
      } catch (error) {
        this.error = error.response?.data?.message || 'Error al cargar el carrito'
        console.error('Error fetching cart:', error)
      } finally {
        this.loading = false
      }
    },

    async addToCart(productId, quantity = 1) {
      this.loading = true
      this.error = null
      
      try {
        const response = await api.post('/cart/add', {
          product_id: productId,
          quantity: quantity
        })
        
        this.items = response.data.items || []
        
        // Mostrar notificación de éxito
        const toast = this.$toast
        if (toast) {
          toast.success('Producto añadido al carrito')
        }
        
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Error al añadir al carrito'
        
        // Mostrar notificación de error
        const toast = this.$toast
        if (toast) {
          toast.error(this.error)
        }
        
        throw error
      } finally {
        this.loading = false
      }
    },

    async updateCartItem(itemId, quantity) {
      this.loading = true
      this.error = null
      
      try {
        const response = await api.put(`/cart/${itemId}`, {
          quantity: quantity
        })
        
        this.items = response.data.items || []
        
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Error al actualizar el carrito'
        
        // Mostrar notificación de error
        const toast = this.$toast
        if (toast) {
          toast.error(this.error)
        }
        
        throw error
      } finally {
        this.loading = false
      }
    },

    async removeFromCart(itemId) {
      this.loading = true
      this.error = null
      
      try {
        const response = await api.delete(`/cart/${itemId}`)
        
        this.items = response.data.items || []
        
        // Mostrar notificación de éxito
        const toast = this.$toast
        if (toast) {
          toast.success('Producto eliminado del carrito')
        }
        
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Error al eliminar del carrito'
        
        // Mostrar notificación de error
        const toast = this.$toast
        if (toast) {
          toast.error(this.error)
        }
        
        throw error
      } finally {
        this.loading = false
      }
    },

    async clearCart() {
      this.loading = true
      this.error = null
      
      try {
        await api.delete('/cart/clear')
        this.items = []
        
        // Mostrar notificación de éxito
        const toast = this.$toast
        if (toast) {
          toast.success('Carrito vaciado')
        }
      } catch (error) {
        this.error = error.response?.data?.message || 'Error al vaciar el carrito'
        
        // Mostrar notificación de error
        const toast = this.$toast
        if (toast) {
          toast.error(this.error)
        }
        
        throw error
      } finally {
        this.loading = false
      }
    }
  }
})