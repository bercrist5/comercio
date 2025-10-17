// frontend/src/components/__tests__/Header.spec.js
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { useAuthStore } from '@/stores/auth'
import Header from '@/components/Header.vue'

// Mock del router
vi.mock('vue-router', () => ({
  useRoute: () => ({}),
  useRouter: () => ({
    push: vi.fn()
  })
}))

describe('Header', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('renders properly', () => {
    const wrapper = mount(Header)
    expect(wrapper.exists()).toBe(true)
  })

  it('shows login and register buttons when not authenticated', () => {
    const authStore = useAuthStore()
    authStore.isAuthenticated = false
    
    const wrapper = mount(Header)
    expect(wrapper.find('a[href="/login"]').exists()).toBe(true)
    expect(wrapper.find('a[href="/register"]').exists()).toBe(true)
  })

  it('shows user dropdown and cart when authenticated', () => {
    const authStore = useAuthStore()
    authStore.isAuthenticated = true
    authStore.user = { name: 'Test User' }
    
    const wrapper = mount(Header)
    expect(wrapper.find('.dropdown').exists()).toBe(true)
    expect(wrapper.find('a[href="/cart"]').exists()).toBe(true)
  })

  it('calls logout when logout button is clicked', async () => {
    const authStore = useAuthStore()
    authStore.isAuthenticated = true
    authStore.user = { name: 'Test User' }
    authStore.logout = vi.fn()
    
    const wrapper = mount(Header)
    await wrapper.find('.dropdown-item').trigger('click')
    
    expect(authStore.logout).toHaveBeenCalled()
  })
})