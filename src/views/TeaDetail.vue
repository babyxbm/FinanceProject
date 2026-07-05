<template>
  <div class="detail-page">
    <div class="container">
      <div class="page-nav">
        <router-link to="/tea-global" class="back-link">← 返回商品列表</router-link>
      </div>

      <div v-if="product" class="detail-content">
        <div class="detail-gallery">
          <div class="dg-main">
            <span class="dg-emoji">{{ product.emoji }}</span>
          </div>
        </div>

        <div class="detail-info">
          <h1 class="di-name">{{ product.name }}</h1>
          <p class="di-sku">SKU：{{ product.sku }}</p>
          <p class="di-price">¥{{ product.price }} <span class="di-unit">/ {{ product.unit }}</span></p>

          <div class="di-meta">
            <div class="di-meta-item">
              <span class="dmi-label">发货仓库</span>
              <span class="dmi-value">{{ product.warehouse }}</span>
            </div>
            <div class="di-meta-item">
              <span class="dmi-label">库存状态</span>
              <span class="dmi-value">{{ product.stock }}</span>
            </div>
            <div class="di-meta-item">
              <span class="dmi-label">销量</span>
              <span class="dmi-value">{{ product.sales }}</span>
            </div>
          </div>

          <div class="di-certs">
            <h3>资质认证</h3>
            <div class="cert-list">
              <span v-for="cert in product.certs" :key="cert" class="cert-badge">✅ {{ cert }}</span>
            </div>
          </div>

          <div class="di-actions">
            <div class="qty-selector">
              <button @click="qty = Math.max(1, qty - 1)">−</button>
              <input v-model.number="qty" type="number" min="1" class="qty-input">
              <button @click="qty++">+</button>
            </div>
            <button class="btn btn-outline btn-lg" @click="addToCart">🛒 加入购物车</button>
            <button class="btn btn-primary btn-lg" @click="buyNow">⚡ 立即购买</button>
          </div>

          <div class="di-description">
            <h3>商品描述</h3>
            <p>{{ product.description || '来自优质产区的精选茶叶，传统工艺制作，品质保证。海外仓直发，全球配送。' }}</p>
          </div>
        </div>
      </div>

      <div v-else class="not-found">
        <p>😕 商品不存在</p>
        <router-link to="/tea-global" class="btn btn-primary">返回商品列表</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useCartStore } from '@/stores/cart'

const route = useRoute()
const cart = useCartStore()
const product = ref(null)
const qty = ref(1)

const allProducts = [
  { id: 1, name: '蒙顶黄芽 · 传统闷黄工艺', sku: 'TE-2025-001', emoji: '🟡', price: 168, unit: '500g', stock: '库存 326 件', sales: '已售 2.1k', warehouse: '马来西亚', certs: ['EU889', 'JAS'], description: '蒙顶黄芽产于四川蒙顶山，是中国传统黄茶的代表。采用传统闷黄工艺，汤色黄亮，滋味甘醇，带有独特的花果香气。' },
  { id: 2, name: '君山银针 · 黄茶之冠', sku: 'TE-2025-002', emoji: '🌾', price: 268, unit: '250g', stock: '库存 189 件', sales: '已售 1.5k', warehouse: '美国仓', certs: ['EU889'], description: '君山银针产于湖南岳阳君山岛，是中国十大名茶之一。外形如针，白毫密布，汤色杏黄明亮，滋味甘醇鲜爽。' },
  { id: 3, name: '平阳黄汤 · 非遗传承', sku: 'TE-2025-003', emoji: '🫘', price: 198, unit: '500g', stock: '库存 245 件', sales: '已售 890', warehouse: '菲律宾', certs: ['JAS', 'ECOCERT'], description: '平阳黄汤是浙江平阳的传统名茶，国家级非物质文化遗产。独特的闷黄工艺使其汤色金黄明亮，滋味醇厚回甘。' },
  { id: 4, name: '白毫银针 · 茶中美人', sku: 'TE-2025-004', emoji: '⬜', price: 388, unit: '200g', stock: '库存 156 件', sales: '已售 3.2k', warehouse: '澳洲仓', certs: ['EU889', 'JAS', 'SC'], description: '白毫银针产于福建福鼎，以满披白毫、色白如银而得名。采用纯芽制作，汤色浅杏黄，滋味清鲜爽口，毫香浓郁。' },
  { id: 5, name: '白牡丹 · 花香馥郁', sku: 'TE-2025-005', emoji: '🌸', price: 258, unit: '300g', stock: '库存 210 件', sales: '已售 1.8k', warehouse: '泰国仓', certs: ['ECOCERT'], description: '白牡丹是福建白茶中的上品，采用一芽一二叶制作。花香味馥郁，汤色杏黄明亮，滋味醇厚甘甜，回甘持久。' },
  { id: 8, name: '西湖龙井 · 明前特级', sku: 'TE-2025-008', emoji: '🌿', price: 588, unit: '250g', stock: '库存 89 件', sales: '已售 4.5k', warehouse: '美国仓', certs: ['EU889', 'JAS', 'ECOCERT'], description: '西湖龙井产于浙江杭州西湖风景区，是中国十大名茶之首。明前采摘，一芽一叶，外形扁平光滑，汤色碧绿明亮，滋味甘醇鲜爽。' },
  { id: 10, name: '铁观音 · 七泡有余香', sku: 'TE-2025-010', emoji: '🍵', price: 188, unit: '500g', stock: '库存 267 件', sales: '已售 6.8k', warehouse: '菲律宾', certs: ['EU889', 'JAS', 'SC'], description: '铁观音产于福建安溪，是中国乌龙茶的代表。独特的兰花香和"观音韵"使其闻名遐迩，素有"七泡有余香"之美誉。' },
  { id: 11, name: '正山小种 · 松烟香韵', sku: 'TE-2025-011', emoji: '🔥', price: 298, unit: '300g', stock: '库存 198 件', sales: '已售 3.1k', warehouse: '泰国仓', certs: ['ECOCERT'], description: '正山小种产于福建武夷山，是世界红茶的始祖。独特的松烟熏制工艺赋予其独特的桂圆汤香和松烟香，滋味醇厚甘甜。' },
  { id: 12, name: '普洱茶 · 古树熟茶', sku: 'TE-2025-012', emoji: '🟤', price: 458, unit: '357g', stock: '库存 112 件', sales: '已售 1.9k', warehouse: '印尼仓', certs: ['JAS', 'SC'], description: '精选云南勐海古树茶原料，采用传统渥堆发酵工艺制作。汤色红浓明亮，滋味醇厚顺滑，陈香浓郁，越陈越香。' }
]

onMounted(() => {
  const id = parseInt(route.params.id)
  product.value = allProducts.find(p => p.id === id) || null
})

function addToCart() {
  if (product.value) {
    for (let i = 0; i < qty.value; i++) {
      cart.addItem(product.value)
    }
    alert('✅ 已添加到购物车！')
  }
}

function buyNow() {
  addToCart()
}
</script>

<style scoped>
.detail-page { padding: 40px 0; }
.page-nav { margin-bottom: 24px; }
.back-link { color: var(--primary); font-weight: 500; font-size: 14px; text-decoration: none; }

.detail-content { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; }

.detail-gallery {}
.dg-main {
  background: var(--gray-50);
  border-radius: var(--radius-xl);
  height: 400px;
  display: flex; align-items: center; justify-content: center;
}
.dg-emoji { font-size: 100px; }

.di-name { font-size: 24px; font-weight: 700; margin-bottom: 8px; }
.di-sku { font-size: 14px; color: var(--gray-400); margin-bottom: 12px; }
.di-price { font-size: 32px; font-weight: 800; color: var(--primary); margin-bottom: 24px; }
.di-unit { font-size: 16px; color: var(--gray-400); font-weight: 400; }

.di-meta { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 24px; }
.di-meta-item { background: var(--gray-50); padding: 12px; border-radius: var(--radius); text-align: center; }
.dmi-label { display: block; font-size: 12px; color: var(--gray-500); margin-bottom: 4px; }
.dmi-value { font-weight: 600; font-size: 14px; }

.di-certs { margin-bottom: 24px; }
.di-certs h3 { font-size: 14px; font-weight: 600; margin-bottom: 8px; }
.cert-list { display: flex; gap: 8px; flex-wrap: wrap; }
.cert-badge { font-size: 13px; padding: 4px 10px; background: var(--gray-50); border-radius: var(--radius); }

.di-actions { display: flex; gap: 12px; align-items: center; margin-bottom: 32px; flex-wrap: wrap; }
.qty-selector {
  display: flex; align-items: center; border: 1px solid var(--border-color); border-radius: var(--radius);
}
.qty-selector button {
  width: 36px; height: 36px;
  background: none; border: none;
  font-size: 18px; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
}
.qty-selector button:hover { background: var(--gray-50); }
.qty-input {
  width: 48px; height: 36px;
  text-align: center; border: none;
  border-left: 1px solid var(--border-color);
  border-right: 1px solid var(--border-color);
  font-size: 16px; font-weight: 600;
  outline: none;
}

.di-description { border-top: 1px solid var(--border-color); padding-top: 20px; }
.di-description h3 { font-size: 16px; font-weight: 600; margin-bottom: 8px; color: var(--gray-800); }
.di-description p { font-size: 14px; color: var(--gray-600); line-height: 1.8; }

.not-found { text-align: center; padding: 80px 0; }
.not-found p { font-size: 18px; margin-bottom: 16px; }

@media (max-width: 768px) {
  .detail-content { grid-template-columns: 1fr; gap: 24px; }
  .dg-main { height: 250px; }
  .dg-emoji { font-size: 64px; }
  .di-meta { grid-template-columns: repeat(3, 1fr); }
}
</style>
