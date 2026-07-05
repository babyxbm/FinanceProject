import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const items = ref([])

  // 从 localStorage 恢复
  const saved = localStorage.getItem('teaCartItems')
  if (saved) {
    try { items.value = JSON.parse(saved) } catch(e) {}
  }

  const totalCount = computed(() => items.value.reduce((sum, i) => sum + i.quantity, 0))
  const totalPrice = computed(() => items.value.reduce((sum, i) => sum + i.price * i.quantity, 0))

  function addItem(product) {
    const existing = items.value.find(i => i.id === product.id)
    if (existing) {
      existing.quantity++
    } else {
      items.value.push({ ...product, quantity: 1 })
    }
    save()
  }

  function removeItem(id) {
    items.value = items.value.filter(i => i.id !== id)
    save()
  }

  function updateQuantity(id, qty) {
    const item = items.value.find(i => i.id === id)
    if (item) {
      item.quantity = Math.max(1, qty)
      save()
    }
  }

  function clearCart() {
    items.value = []
    save()
  }

  function save() {
    localStorage.setItem('teaCartItems', JSON.stringify(items.value))
  }

  return { items, totalCount, totalPrice, addItem, removeItem, updateQuantity, clearCart }
})
