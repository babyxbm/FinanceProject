<template>
  <div class="tea-page">
    <!-- 头部 -->
    <div class="tea-header">
      <div class="container header-inner">
        <router-link to="/tea-global" class="tea-logo">
          <i>🍃</i>
          <h1>茶之韵全球货盘网</h1>
        </router-link>
        <div class="header-right">
          <div class="search-box">
            <input v-model="searchKeyword" class="form-input" placeholder="搜索商品、SKU…" @input="filterProducts">
            <button class="search-btn">🔍</button>
          </div>
          <div class="header-actions">
            <router-link to="/tea-global/cart" class="cart-btn">
              🛒 <span class="cart-badge" v-if="cartCount > 0">{{ cartCount }}</span>
            </router-link>
            <button class="login-btn">👤 登录</button>
            <button class="mobile-toggle" @click="mobileMenuOpen = !mobileMenuOpen">☰</button>
          </div>
        </div>
      </div>
    </div>

    <!-- 移动端菜单 -->
    <div v-if="mobileMenuOpen" class="mobile-menu-overlay" @click="mobileMenuOpen = false">
      <div class="mobile-menu" @click.stop>
        <div class="mm-header">
          <i>🍃</i>
          <h2>茶之韵全球货盘网</h2>
          <button @click="mobileMenuOpen = false">✕</button>
        </div>
        <input v-model="searchKeyword" class="form-input mm-search" placeholder="搜索茶叶">
        <nav class="mm-nav">
          <router-link to="/tea-global" @click="mobileMenuOpen = false">🏠 首页</router-link>
          <router-link to="/tea-global/cart" @click="mobileMenuOpen = false">🛒 购物车</router-link>
        </nav>
      </div>
    </div>

    <div class="container tea-body">
      <!-- 海外仓展示 -->
      <section class="warehouse-section">
        <div class="section-title">
          <span class="st-icon">🏭</span>
          <h2>我们的海外仓</h2>
          <span class="st-en">OUR OVERSEAS WAREHOUSE</span>
        </div>
        <div class="warehouse-grid">
          <div class="wh-card" v-for="wh in warehouses" :key="wh">{{ wh }}</div>
        </div>
      </section>

      <!-- 筛选区 -->
      <section class="filter-section">
        <div class="filter-group" v-for="fg in filterGroups" :key="fg.title">
          <h3>{{ fg.icon }} {{ fg.title }}</h3>
          <div class="filter-options">
            <span
              v-for="opt in fg.options"
              :key="opt"
              class="filter-tag"
              :class="{ active: fg.active === opt }"
              @click="fg.active = opt; filterProducts()"
            >{{ opt }}</span>
          </div>
        </div>

        <div class="filter-bar">
          <div class="sort-options">
            <span
              v-for="s in sortOptions"
              :key="s.value"
              class="sort-tag"
              :class="{ active: currentSort === s.value }"
              @click="currentSort = s.value; sortProducts()"
            >{{ s.label }}</span>
          </div>
          <button class="clear-btn" @click="clearFilters">🗑️ 清空</button>
        </div>
      </section>

      <!-- 商品列表 -->
      <section class="product-section">
        <div class="product-grid">
          <div class="product-card" v-for="(p, idx) in filteredProducts" :key="p.id" :style="{ animationDelay: idx * 0.05 + 's' }">
            <div class="p-image">
              <span class="p-emoji">{{ p.emoji }}</span>
              <span v-if="p.badge" class="p-badge">{{ p.badge }}</span>
            </div>
            <div class="p-info">
              <p class="p-sku">{{ p.sku }} · {{ p.warehouse }}</p>
              <router-link :to="`/tea-global/detail/${p.id}`" class="p-name">{{ p.name }}</router-link>
              <p class="p-price">¥{{ p.price }} <span class="p-unit">/ {{ p.unit }}</span></p>
              <div class="p-meta">
                <span>📦 {{ p.stock }}</span>
                <span>📈 {{ p.sales }}</span>
              </div>
              <div class="p-certs">
                <span v-for="cert in p.certs" :key="cert" class="cert-tag">✅ {{ cert }}</span>
              </div>
              <div class="p-actions">
                <button class="btn btn-sm btn-outline" @click="addToCart(p)">加入购物车</button>
                <router-link :to="`/tea-global/detail/${p.id}`" class="btn btn-sm btn-primary">立即购买</router-link>
              </div>
            </div>
          </div>
        </div>
        <p v-if="filteredProducts.length === 0" class="empty-products">😕 没有找到匹配的商品</p>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()
const cartCount = computed(() => cartStore.totalCount)

const searchKeyword = ref('')
const mobileMenuOpen = ref(false)
const currentSort = ref('default')

const warehouses = ['马来西亚', '菲律宾', '美国仓', '澳洲仓', '印尼仓', '泰国仓']

const filterGroups = ref([
  { icon: '🌍', title: '发货区域', options: ['全部', '马来西亚', '美国', '泰国', '英国', '澳大利亚', '加拿大', '日本', '菲律宾'], active: '全部' },
  { icon: '📦', title: '商品类别', options: ['全部', '绿茶', '红茶', '白茶', '黄茶', '黑茶', '乌龙茶', '普洱茶'], active: '全部' },
  { icon: '📜', title: '资质证书', options: ['全部', 'EU889/2008', 'JAS', 'ECOCERT', 'CLIMATE', 'SC'], active: '全部' }
])

const sortOptions = [
  { label: '📊 综合排序', value: 'default' },
  { label: '📈 销量', value: 'sales' },
  { label: '⏰ 最新', value: 'newest' },
  { label: '↑ 价格升序', value: 'price-asc' },
  { label: '↓ 价格降序', value: 'price-desc' }
]

const products = ref([
  { id: 1, name: '蒙顶黄芽 · 传统闷黄工艺', sku: 'TE-2025-001', emoji: '🟡', price: 168, unit: '500g', stock: '库存 326 件', sales: '已售 2.1k', warehouse: '马来西亚', badge: 'HOT', certs: ['EU889', 'JAS'], category: '黄茶' },
  { id: 2, name: '君山银针 · 黄茶之冠', sku: 'TE-2025-002', emoji: '🌾', price: 268, unit: '250g', stock: '库存 189 件', sales: '已售 1.5k', warehouse: '美国仓', badge: '', certs: ['EU889'], category: '黄茶' },
  { id: 3, name: '平阳黄汤 · 非遗传承', sku: 'TE-2025-003', emoji: '🫘', price: 198, unit: '500g', stock: '库存 245 件', sales: '已售 890', warehouse: '菲律宾', badge: 'NEW', certs: ['JAS', 'ECOCERT'], category: '黄茶' },
  { id: 4, name: '白毫银针 · 茶中美人', sku: 'TE-2025-004', emoji: '⬜', price: 388, unit: '200g', stock: '库存 156 件', sales: '已售 3.2k', warehouse: '澳洲仓', badge: 'TOP', certs: ['EU889', 'JAS', 'SC'], category: '白茶' },
  { id: 5, name: '白牡丹 · 花香馥郁', sku: 'TE-2025-005', emoji: '🌸', price: 258, unit: '300g', stock: '库存 210 件', sales: '已售 1.8k', warehouse: '泰国仓', badge: '', certs: ['ECOCERT'], category: '白茶' },
  { id: 6, name: '寿眉 · 陈香醇厚', sku: 'TE-2025-006', emoji: '🍂', price: 128, unit: '500g', stock: '库存 450 件', sales: '已售 5.6k', warehouse: '印尼仓', badge: 'HOT', certs: ['EU889', 'CLIMATE'], category: '白茶' },
  { id: 7, name: '六堡茶 · 越陈越香', sku: 'TE-2025-007', emoji: '🫖', price: 228, unit: '500g', stock: '库存 178 件', sales: '已售 1.2k', warehouse: '马来西亚', badge: '', certs: ['SC'], category: '黑茶' },
  { id: 8, name: '西湖龙井 · 明前特级', sku: 'TE-2025-008', emoji: '🌿', price: 588, unit: '250g', stock: '库存 89 件', sales: '已售 4.5k', warehouse: '美国仓', badge: 'TOP', certs: ['EU889', 'JAS', 'ECOCERT'], category: '绿茶' },
  { id: 9, name: '武夷岩茶 · 岩骨花香', sku: 'TE-2025-009', emoji: '🪨', price: 328, unit: '300g', stock: '库存 134 件', sales: '已售 2.3k', warehouse: '澳洲仓', badge: '', certs: ['EU889', 'CLIMATE'], category: '乌龙茶' },
  { id: 10, name: '铁观音 · 七泡有余香', sku: 'TE-2025-010', emoji: '🍵', price: 188, unit: '500g', stock: '库存 267 件', sales: '已售 6.8k', warehouse: '菲律宾', badge: 'HOT', certs: ['EU889', 'JAS', 'SC'], category: '乌龙茶' },
  { id: 11, name: '正山小种 · 松烟香韵', sku: 'TE-2025-011', emoji: '🔥', price: 298, unit: '300g', stock: '库存 198 件', sales: '已售 3.1k', warehouse: '泰国仓', badge: '', certs: ['ECOCERT'], category: '红茶' },
  { id: 12, name: '普洱茶 · 古树熟茶', sku: 'TE-2025-012', emoji: '🟤', price: 458, unit: '357g', stock: '库存 112 件', sales: '已售 1.9k', warehouse: '印尼仓', badge: '', certs: ['JAS', 'SC'], category: '黑茶' }
])

const filteredProducts = ref([...products.value])

function filterProducts() {
  let result = [...products.value]

  // Search
  if (searchKeyword.value.trim()) {
    const kw = searchKeyword.value.trim().toLowerCase()
    result = result.filter(p => p.name.toLowerCase().includes(kw) || p.sku.toLowerCase().includes(kw))
  }

  // Category filter
  const activeCat = filterGroups.value[1].active
  if (activeCat !== '全部') {
    result = result.filter(p => p.category === activeCat)
  }

  // Warehouse filter
  const activeWh = filterGroups.value[0].active
  if (activeWh !== '全部') {
    result = result.filter(p => p.warehouse.includes(activeWh))
  }

  filteredProducts.value = result
  sortProducts()
}

function sortProducts() {
  const arr = [...filteredProducts.value]
  switch (currentSort.value) {
    case 'sales': arr.sort((a, b) => parseFloat(b.sales.replace(/[已售k,]/g, '')) - parseFloat(a.sales.replace(/[已售k,]/g, ''))); break
    case 'price-asc': arr.sort((a, b) => a.price - b.price); break
    case 'price-desc': arr.sort((a, b) => b.price - a.price); break
    case 'newest': arr.sort((a, b) => b.id - a.id); break
    default: arr.sort((a, b) => a.id - b.id)
  }
  filteredProducts.value = arr
}

function clearFilters() {
  filterGroups.value.forEach(g => g.active = '全部')
  currentSort.value = 'default'
  searchKeyword.value = ''
  filterProducts()
}

function addToCart(product) {
  cartStore.addItem(product)
}

onMounted(() => {
  filterProducts()
})
</script>

<style scoped>
.tea-page { background: #fff; min-height: 100vh; }

/* Header */
.tea-header {
  position: sticky; top: 64px; z-index: 100;
  background: #fff;
  border-bottom: 1px solid var(--border-color);
  box-shadow: var(--shadow-sm);
}
.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 0;
}
.tea-logo { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
.tea-logo i { font-size: 24px; }
.tea-logo h1 { font-size: 18px; font-weight: 700; color: var(--gray-800); }

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}
.search-box { display: flex; max-width: 320px; }
.search-box .form-input { border-radius: var(--radius) 0 0 var(--radius); }
.search-btn {
  padding: 10px 16px;
  background: var(--primary);
  color: #fff;
  border: none;
  border-radius: 0 var(--radius) var(--radius) 0;
  cursor: pointer;
}
.header-actions {
  display: flex; align-items: center; gap: 16px;
  flex-shrink: 0;
}
.cart-btn { position: relative; font-size: 22px; text-decoration: none; }
.cart-badge {
  position: absolute; top: -8px; right: -10px;
  background: var(--danger); color: #fff;
  font-size: 12px; min-width: 18px; height: 18px;
  display: flex; align-items: center; justify-content: center;
  border-radius: 9px; padding: 0 4px;
}
.login-btn { font-size: 14px; padding: 6px 14px; border: 1px solid var(--border-color); border-radius: var(--radius); background: none; }
.mobile-toggle { display: none; font-size: 24px; background: none; border: none; }

/* Mobile Menu */
.mobile-menu-overlay {
  position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 2000;
}
.mobile-menu {
  position: absolute; top: 0; left: 0; bottom: 0; width: 300px;
  background: #fff; padding: 20px;
}
.mm-header { display: flex; align-items: center; gap: 12px; margin-bottom: 20px; }
.mm-header i { font-size: 24px; }
.mm-header h2 { flex: 1; font-size: 16px; font-weight: 600; }
.mm-header button { font-size: 20px; background: none; border: none; }
.mm-search { margin-bottom: 16px; }
.mm-nav { display: flex; flex-direction: column; gap: 8px; }
.mm-nav a { padding: 12px; border-radius: var(--radius); transition: var(--transition); }
.mm-nav a:hover { background: var(--gray-50); }

/* Body */
.tea-body { padding: 24px 0; }

.warehouse-section { margin-bottom: 24px; }
.section-title { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
.st-icon { font-size: 24px; }
.section-title h2 { font-size: 18px; font-weight: 700; }
.st-en { font-size: 12px; color: var(--gray-400); }
.warehouse-grid { display: flex; flex-wrap: wrap; gap: 12px; }
.wh-card {
  background: var(--gray-50);
  padding: 12px 20px;
  border-radius: var(--radius);
  font-weight: 500;
  font-size: 14px;
  cursor: pointer;
  transition: var(--transition);
  border: 1px solid var(--border-color);
}
.wh-card:hover { border-color: var(--primary); background: var(--primary-light); }

/* Filter */
.filter-section {
  background: #fff;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 20px;
  margin-bottom: 24px;
}
.filter-group { margin-bottom: 12px; padding-bottom: 12px; border-bottom: 1px solid var(--gray-100); }
.filter-group:last-child { border-bottom: none; margin-bottom: 0; padding-bottom: 0; }
.filter-group h3 { font-size: 14px; font-weight: 600; margin-bottom: 8px; }
.filter-options { display: flex; flex-wrap: wrap; gap: 6px; }
.filter-tag {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 13px;
  cursor: pointer;
  transition: var(--transition);
  border: 1px solid var(--border-color);
  background: #fff;
}
.filter-tag:hover { border-color: var(--primary); }
.filter-tag.active { background: var(--primary); color: #fff; border-color: var(--primary); }

.filter-bar {
  display: flex; justify-content: space-between; align-items: center;
  padding-top: 12px; border-top: 1px solid var(--gray-100);
}
.sort-options { display: flex; gap: 6px; flex-wrap: wrap; }
.sort-tag {
  padding: 4px 10px; border-radius: 20px; font-size: 12px;
  cursor: pointer; transition: var(--transition);
  border: 1px solid var(--border-color);
}
.sort-tag.active { background: var(--primary); color: #fff; }
.clear-btn { font-size: 12px; padding: 4px 12px; border: 1px solid var(--danger); color: var(--danger); border-radius: 20px; background: none; cursor: pointer; }

/* Products */
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}
.product-card {
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: var(--transition);
  animation: fadeIn 0.4s ease forwards;
  opacity: 0;
}
.product-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-xl); }
@keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

.p-image {
  height: 180px;
  display: flex; align-items: center; justify-content: center;
  background: var(--gray-50);
  position: relative;
}
.p-emoji { font-size: 56px; }
.p-badge {
  position: absolute; top: 12px; right: 12px;
  padding: 2px 10px; border-radius: 12px;
  font-size: 12px; font-weight: 600;
  background: var(--danger); color: #fff;
}

.p-info { padding: 16px; }
.p-sku { font-size: 12px; color: var(--gray-400); margin-bottom: 4px; }
.p-name {
  display: block;
  font-size: 15px; font-weight: 600;
  color: var(--gray-800);
  margin-bottom: 6px;
  text-decoration: none;
}
.p-name:hover { color: var(--primary); }
.p-price { font-size: 20px; font-weight: 700; color: var(--primary); margin-bottom: 8px; }
.p-unit { font-size: 13px; color: var(--gray-400); font-weight: 400; }
.p-meta { display: flex; gap: 16px; font-size: 12px; color: var(--gray-500); margin-bottom: 8px; }
.p-certs { display: flex; flex-wrap: wrap; gap: 4px; margin-bottom: 12px; }
.cert-tag { font-size: 11px; color: var(--success); }
.p-actions { display: flex; gap: 8px; }

.empty-products { text-align: center; padding: 60px 0; color: var(--gray-400); font-size: 16px; }

@media (max-width: 768px) {
  .header-inner { flex-wrap: wrap; }
  .header-right { width: 100%; justify-content: flex-end; }
  .search-box { max-width: 100%; flex: 1; }
  .mobile-toggle { display: block; }
  .product-grid { grid-template-columns: 1fr; }
}
</style>
