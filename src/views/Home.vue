<template>
  <div class="home-page">
    <!-- Hero 区域 -->
    <section class="hero">
      <div class="hero-bg"></div>
      <div class="container hero-content">
        <h1 class="hero-title">跨境贸易综合管理平台</h1>
        <p class="hero-subtitle">
          整合五大核心系统，以数字化手段赋能跨境贸易全链路管理
        </p>
        <div class="hero-actions">
          <a href="#modules" class="btn btn-primary btn-lg">探索系统功能</a>
        </div>
        <div class="hero-stats">
          <div class="stat-item" v-for="s in stats" :key="s.label">
            <span class="stat-num">{{ s.num }}</span>
            <span class="stat-label">{{ s.label }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 五大系统卡片 -->
    <section id="modules" class="modules-section">
      <div class="container">
        <h2 class="section-title">五大核心系统</h2>
        <p class="section-desc">覆盖跨境贸易全链路，从源头到终端一站式数字化管理</p>
        <div class="modules-grid">
          <router-link
            v-for="mod in modules"
            :key="mod.path"
            :to="mod.path"
            class="module-card hover-card"
          >
            <div class="card-icon" :style="{ background: mod.bg }">{{ mod.icon }}</div>
            <h3>{{ mod.name }}</h3>
            <p>{{ mod.desc }}</p>
            <div class="card-tags">
              <span v-for="tag in mod.tags" :key="tag" class="tag">{{ tag }}</span>
            </div>
            <span class="card-link">进入系统 →</span>
          </router-link>
        </div>
      </div>
    </section>

    <!-- 系统特点 -->
    <section class="features-section">
      <div class="container">
        <h2 class="section-title">平台特点</h2>
        <div class="features-grid">
          <div class="feature-item" v-for="f in features" :key="f.title">
            <div class="feature-icon">{{ f.icon }}</div>
            <h4>{{ f.title }}</h4>
            <p>{{ f.desc }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const stats = [
  { num: '5', label: '核心系统' },
  { num: '12+', label: '功能模块' },
  { num: '100%', label: '数据可视化' },
  { num: '7×24', label: '智能监控' }
]

const modules = [
  {
    path: '/traceability',
    icon: '🔍',
    name: '区块链溯源平台',
    desc: '基于区块链技术的茶叶全链路溯源查询系统，支持扫码追溯、生产信息查询',
    bg: 'linear-gradient(135deg, #E8F0FF, #D6E4FF)',
    tags: ['区块链', '溯源', '防伪']
  },
  {
    path: '/logistics',
    icon: '🚚',
    name: '物流智选系统',
    desc: '智能匹配全球茶叶运输最优方案，多维度参数分析推荐最佳物流路径',
    bg: 'linear-gradient(135deg, #E0F7F0, #D1FAE5)',
    tags: ['物流', '智能匹配', '跨境']
  },
  {
    path: '/finance',
    icon: '💰',
    name: '理财规划平台',
    desc: '专为跨境电商打造的智能理财规划工具，汇率管理、现金流优化、跨境投资',
    bg: 'linear-gradient(135deg, #FFF3E8, #FFE4D6)',
    tags: ['理财', '汇率', '投资']
  },
  {
    path: '/tea-global',
    icon: '🍃',
    name: '茶韵全球货盘网',
    desc: '汇聚全球高品质茶叶的B2B电商平台，支持海外仓直发、多维度筛选',
    bg: 'linear-gradient(135deg, #E8F5E9, #C8E6C9)',
    tags: ['电商', '茶叶', '海外仓']
  },
  {
    path: '/order-dashboard',
    icon: '📊',
    name: '订单看板预警系统',
    desc: 'Excel订单数据上传整合，ECharts可视化大屏展示，智能库存预警分析',
    bg: 'linear-gradient(135deg, #F3E8FF, #EDE4FF)',
    tags: ['数据大屏', '预警', '可视化']
  }
]

const features = [
  {
    icon: '🔗',
    title: '全链路数字化',
    desc: '从生产溯源到终端销售，打通跨境贸易各个环节的数据孤岛'
  },
  {
    icon: '🤖',
    title: '智能决策支持',
    desc: '基于多维度数据分析，提供物流方案匹配、库存预警等智能建议'
  },
  {
    icon: '📈',
    title: '数据可视化',
    desc: 'ECharts + Chart.js 双引擎驱动，将业务数据转化为直观的可视化看板'
  },
  {
    icon: '🌍',
    title: '跨境全场景覆盖',
    desc: '涵盖跨境贸易的物流、金融、电商、合规等核心业务场景'
  }
]
</script>

<style scoped>
/* ===== Hero ===== */
.hero {
  position: relative;
  min-height: 70vh;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #0F172A 100%);
}
.hero-bg {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at 20% 50%, rgba(22,93,255,0.15) 0%, transparent 50%),
    radial-gradient(ellipse at 80% 50%, rgba(54,211,153,0.1) 0%, transparent 50%);
}
.hero-content {
  position: relative;
  z-index: 1;
  text-align: center;
  padding: 80px 0;
}
.hero-title {
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 800;
  color: #fff;
  margin-bottom: 20px;
  line-height: 1.2;
}
.hero-subtitle {
  font-size: clamp(1rem, 2vw, 1.25rem);
  color: var(--gray-400);
  max-width: 600px;
  margin: 0 auto 36px;
  line-height: 1.8;
}
.hero-actions {
  margin-bottom: 60px;
}
.hero-stats {
  display: flex;
  justify-content: center;
  gap: 60px;
  flex-wrap: wrap;
}
.stat-item {
  text-align: center;
}
.stat-num {
  display: block;
  font-size: 32px;
  font-weight: 800;
  color: var(--primary);
  line-height: 1;
  margin-bottom: 4px;
}
.stat-label {
  font-size: 14px;
  color: var(--gray-400);
}

/* ===== Section ===== */
.section-title {
  text-align: center;
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 700;
  margin-bottom: 12px;
  color: var(--gray-800);
}
.section-desc {
  text-align: center;
  color: var(--gray-500);
  margin-bottom: 48px;
  font-size: 16px;
}

/* ===== Modules ===== */
.modules-section {
  padding: 80px 0;
}
.modules-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
}
.module-card {
  background: #fff;
  border-radius: var(--radius-xl);
  padding: 32px;
  border: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
}
.module-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--primary), var(--secondary));
  opacity: 0;
  transition: var(--transition);
}
.module-card:hover::before {
  opacity: 1;
}
.card-icon {
  width: 56px;
  height: 56px;
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  margin-bottom: 20px;
}
.module-card h3 {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 8px;
  color: var(--gray-800);
}
.module-card p {
  font-size: 14px;
  color: var(--gray-500);
  line-height: 1.7;
  flex: 1;
  margin-bottom: 16px;
}
.card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 16px;
}
.tag {
  padding: 2px 10px;
  border-radius: 20px;
  font-size: 12px;
  background: var(--gray-100);
  color: var(--gray-600);
}
.card-link {
  font-size: 14px;
  font-weight: 600;
  color: var(--primary);
  transition: var(--transition);
}
.module-card:hover .card-link {
  gap: 8px;
}

/* ===== Features ===== */
.features-section {
  padding: 80px 0;
  background: #fff;
}
.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 32px;
  margin-top: 16px;
}
.feature-item {
  text-align: center;
  padding: 24px;
}
.feature-icon {
  font-size: 40px;
  margin-bottom: 16px;
}
.feature-item h4 {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 8px;
  color: var(--gray-800);
}
.feature-item p {
  font-size: 14px;
  color: var(--gray-500);
  line-height: 1.7;
}

@media (max-width: 768px) {
  .hero { min-height: 60vh; }
  .hero-stats { gap: 32px; }
  .modules-grid { grid-template-columns: 1fr; }
}
</style>
