// frontend/src/components/__tests__/ProductCard.spec.js
import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import ProductCard from '@/components/ProductCard.vue'

describe('ProductCard', () => {
  const product = {
    id: 1,
    name: 'Test Product',
    description: 'This is a test product',
    price: 99.99,
    stock: 10,
    is_active: true,
    image: null
  }

  it('renders product information correctly', () => {
    const wrapper = mount(ProductCard, {
      props: {
        product
      }
    })
    
    expect(wrapper.text()).toContain('Test Product')
    expect(wrapper.text()).toContain('$99.99')
    expect(wrapper.text()).toContain('(10 en stock)')
  })

  it('emits add-to-cart event when button is clicked', async () => {
    const wrapper = mount(ProductCard, {
      props: {
        product
      }
    })
    
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('add-to-cart')).toBeTruthy()
    expect(wrapper.emitted('add-to-cart')[0]).toEqual([1])
  })

  it('disables button when stock is 0', () => {
    const outOfStockProduct = { ...product, stock: 0 }
    const wrapper = mount(ProductCard, {
      props: {
        product: outOfStockProduct
      }
    })
    
    expect(wrapper.find('button').attributes('disabled')).toBeDefined()
  })
})