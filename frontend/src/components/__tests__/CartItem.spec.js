// frontend/src/components/__tests__/CartItem.spec.js
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import CartItem from '@/components/CartItem.vue'

describe('CartItem', () => {
  const cartItem = {
    id: 1,
    quantity: 2,
    price: 50.00,
    product: {
      id: 1,
      name: 'Test Product',
      image: null
    }
  }

  it('renders cart item information correctly', () => {
    const wrapper = mount(CartItem, {
      props: {
        cartItem
      }
    })
    
    expect(wrapper.text()).toContain('Test Product')
    expect(wrapper.text()).toContain('$50.00')
    expect(wrapper.text()).toContain('$100.00') // subtotal
  })

  it('emits remove-item event when delete button is clicked', async () => {
    const wrapper = mount(CartItem, {
      props: {
        cartItem
      }
    })
    
    await wrapper.find('.btn-danger').trigger('click')
    expect(wrapper.emitted('remove-item')).toBeTruthy()
    expect(wrapper.emitted('remove-item')[0]).toEqual([1])
  })

  it('emits update-quantity event when quantity is changed', async () => {
    const wrapper = mount(CartItem, {
      props: {
        cartItem
      }
    })
    
    await wrapper.findAll('button')[0].trigger('click') // decrease
    expect(wrapper.emitted('update-quantity')).toBeTruthy()
    expect(wrapper.emitted('update-quantity')[0]).toEqual([1, 1])
  })
})