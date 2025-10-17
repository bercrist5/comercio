import { defineStore } from 'pinia'
import api from '@/services/api'

export const useOrderStore = defineStore('orders', {
  state: () => ({
    orders: [],
    order: null,
    loading: false,
    error: null,
    pagination: {
      current_page: 1,
      last_page: 1,
      per_page: 10,
      total: 0
    }
  }),

  actions: {
    async fetchOrders(page = 1) {
      this.loading = true
      this.error = null
      
      try {
        const response = await api.get('/orders', {
          params: { page, per_page: this.pagination.per_page }
        })
        
        this.orders = response.data.data || []
        this.pagination = {
          current_page: response.data.current_page,
          last_page: response.data.last_page,
          per_page: response.data.per_page,
          total: response.data.total
        }
        
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Error al cargar órdenes'
        console.error('Error fetching orders:', error)
        throw error
      } finally {
        this.loading = false
      }
    },

    async fetchOrder(id) {
      this.loading = true
      this.error = null
      
      try {
        const response = await api.get(`/orders/${id}`)
        this.order = response.data
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Error al cargar la orden'
        console.error('Error fetching order:', error)
        throw error
      } finally {
        this.loading = false
      }
    },

    async checkout(checkoutData) {
      this.loading = true
      this.error = null
      
      try {
        const response = await api.post('/checkout', checkoutData)
        
        // Mostrar notificación de éxito
        const toast = this.$toast
        if (toast) {
          toast.success('Orden creada exitosamente')
        }
        
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Error al procesar el pago'
        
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