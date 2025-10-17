import { defineStore } from 'pinia'
import api from '@/services/api'
import { useToast } from 'vue-toastification'

export const useProductStore = defineStore('products', {
    state: () => ({
        products: [],
        product: null,
        loading: false,
        error: null,
        pagination: {
            current_page: 1,
            last_page: 1,
            per_page: 10,
            total: 0,
        },
        filters: {
            search: '',
            min_price: null,
            max_price: null,
        },
    }),

    actions: {
        async fetchProducts(page = 1) {
            this.loading = true
            this.error = null

            try {
                const params = {
                    page: page,
                    per_page: this.pagination.per_page,
                    ...this.filters,
                }

                const response = await api.get('/products', { params })

                this.products = response.data.data || []
                this.pagination = {
                    current_page: response.data.current_page,
                    last_page: response.data.last_page,
                    per_page: response.data.per_page,
                    total: response.data.total,
                }

                return response.data
            } catch (error) {
                this.error = error.response?.data?.message || 'Error al cargar productos'
                console.error('Error fetching products:', error)
                throw error
            } finally {
                this.loading = false
            }
        },

        async fetchProduct(id) {
            this.loading = true
            this.error = null

            try {
                const response = await api.get(`/products/${id}`)
                this.product = response.data
                return response.data
            } catch (error) {
                this.error = error.response?.data?.message || 'Error al cargar el producto'
                console.error('Error fetching product:', error)
                throw error
            } finally {
                this.loading = false
            }
        },

        async createProduct(productData) {
            this.loading = true
            this.error = null

            try {
                const response = await api.post('/products', productData, {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                })

                const toast = this.$toast
                if (toast) {
                    toast.success('Producto creado exitosamente')
                }

                return response.data
            } catch (error) {
                this.error = error.response?.data?.message || 'Error al crear el producto'

                const toast = this.$toast
                if (toast) {
                    toast.error(this.error)
                }

                throw error
            } finally {
                this.loading = false
            }
        },

        async updateProduct(id, productData) {
            this.loading = true
            this.error = null

            try {
                // AÑADIR ESTA LÍNEA
                productData.append('_method', 'put')
                
                const response = await api.post(`/products/${id}`, productData, {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                })
                
                // ... (El resto del código de éxito)
                const toast = useToast()
                if (toast) {
                    toast.success('Producto actualizado exitosamente')
                }

                return response.data
            } catch (error) {
                // ... (El resto del código de error)
                this.error = error.response?.data?.message || 'Error al actualizar el producto'

                if (error.response?.data?.errors) {
                    this.error += ': ' + JSON.stringify(error.response.data.errors)
                }

                const toast = useToast()
                if (toast) {
                    toast.error(this.error)
                }
                
                throw error
            } finally {
                this.loading = false
            }
        },

        async deleteProduct(id) {
            this.loading = true
            this.error = null

            try {
                await api.delete(`/products/${id}`)

                const toast = this.$toast
                if (toast) {
                    toast.success('Producto eliminado exitosamente')
                }

                await this.fetchProducts(this.pagination.current_page)
            } catch (error) {
                this.error = error.response?.data?.message || 'Error al eliminar el producto'

                const toast = this.$toast
                if (toast) {
                    toast.error(this.error)
                }

                throw error
            } finally {
                this.loading = false
            }
        },

        setFilters(filters) {
            this.filters = { ...this.filters, ...filters }
        },

        resetFilters() {
            this.filters = {
                search: '',
                min_price: null,
                max_price: null,
            }
        },
    },
})