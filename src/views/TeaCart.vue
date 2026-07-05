<template>
  <div class="cart-page">
    <div class="container">
      <div class="page-nav">
        <router-link to="/tea-global" class="back-link">← 继续购物</router-link>
      </div>

      <h1 class="cart-title">🛒 购物车</h1>

      <div v-if="cart.items.length" class="cart-content">
        <div class="cart-items">
          <div class="cart-item" v-for="item in cart.items" :key="item.id">
            <div class="ci-emoji">{{ item.emoji }}</div>
            <div class="ci-info">
              <router-link :to="`/tea-global/detail/${item.id}`" class="ci-name">{{ item.name }}</router-link>
              <p class="ci-sku">{{ item.sku }}</p>
              <p class="ci-price">¥{{ item.price }}</p>
            </div>
            <div class="ci-qty">
              <button class="qty-btn" @click="cart.updateQuantity(item.id, item.quantity - 1)">−</button>
              <span class="qty-num">{{ item.quantity }}</span>
              <button class="qty-btn" @click="cart.updateQuantity(item.id, item.quantity + 1)">+</button>
            </div>
            <div class="ci-total">¥{{ (item.price * item.quantity).toFixed(2) }}</div>
            <button class="ci-remove" @click="cart.removeItem(item.id)">✕</button>
          </div>
        </div>

        <div class="cart-summary">
          <div class="cs-row">
            <span>商品数量</span>
            <span>{{ cart.totalCount }} 件</span>
          </div>
          <div class="cs-row total">
            <span>合计金额</span>
            <span>¥{{ cart.totalPrice.toFixed(2) }}</span>
          </div>
          <button class="btn btn-primary btn-lg checkout-btn" @click="checkout">🧾 结算</button>
          <button class="btn btn-outline clear-btn" @click="cart.clearCart()">清空购物车</button>
        </div>
      </div>

      <div v-else class="empty-cart">
        <p class="empty-icon">🛒</p>
        <h3>购物车是空的</h3>
        <p>快去挑选心仪的茶叶吧！</p>
        <router-link to="/tea-global" class="btn btn-primary">去逛逛</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '@/stores/cart'

const cart = useCartStore()

function checkout() {
  alert('结算功能开发中，敬请期待！')
}
</script>

<style scoped>
.cart-page { padding: 40px 0; min-height: 60vh; }
.page-nav { margin-bottom: 24px; }
.back-link { color: var(--primary); font-weight: 500; font-size: 14px; text-decoration: none; }
.cart-title { font-size: 1.8rem; font-weight: 700; margin-bottom: 32px; }

.cart-content { display: grid; grid-template-columns: 1fr 320px; gap: 32px; align-items: start; }

.cart-item {
  display: flex; align-items: center; gap: 16px;
  padding: 16px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  margin-bottom: 12px;
  transition: var(--transition);
}
.cart-item:hover { box-shadow: var(--shadow-md); }
.ci-emoji { font-size: 36px; width: 60px; text-align: center; }
.ci-info { flex: 1; }
.ci-name { font-weight: 600; font-size: 15px; color: var(--gray-800); text-decoration: none; }
.ci-name:hover { color: var(--primary); }
.ci-sku { font-size: 12px; color: var(--gray-400); }
.ci-price { font-size: 16px; font-weight: 700; color: var(--primary); margin-top: 4px; }

.ci-qty { display: flex; align-items: center; gap: 8px; }
.qty-btn {
  width: 28px; height: 28px;
  border-radius: 50%;
  border: 1px solid var(--border-color);
  background: #fff;
  cursor: pointer;
  font-size: 16px;
  display: flex; align-items: center; justify-content: center;
  transition: var(--transition);
}
.qty-btn:hover { border-color: var(--primary); }
.qty-num { font-size: 16px; font-weight: 600; min-width: 24px; text-align: center; }
.ci-total { font-size: 18px; font-weight: 700; min-width: 80px; text-align: right; }
.ci-remove {
  background: none; border: none; font-size: 18px;
  color: var(--gray-400); cursor: pointer; padding: 4px;
}
.ci-remove:hover { color: var(--danger); }

.cart-summary {
  background: var(--gray-50);
  border-radius: var(--radius-xl);
  padding: 24px;
  position: sticky; top: 140px;
}
.cs-row { display: flex; justify-content: space-between; padding: 12px 0; font-size: 15px; border-bottom: 1px solid var(--border-color); }
.cs-row.total { font-size: 20px; font-weight: 700; border-bottom: none; color: var(--primary); }
.checkout-btn { width: 100%; justify-content: center; margin-top: 16px; }
.clear-btn { width: 100%; justify-content: center; margin-top: 8px; }

.empty-cart { text-align: center; padding: 80px 0; }
.empty-icon { font-size: 64px; margin-bottom: 16px; }
.empty-cart h3 { font-size: 20px; margin-bottom: 8px; }
.empty-cart p { color: var(--gray-500); margin-bottom: 24px; }

@media (max-width: 768px) {
  .cart-content { grid-template-columns: 1fr; }
  .cart-item { flex-wrap: wrap; }
  .ci-total { min-width: auto; }
}
</style>
