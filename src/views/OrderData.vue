<template>
  <div class="data-screen" ref="screenRef">
    <!-- 粒子背景 -->
    <canvas ref="particleCanvas" class="particle-canvas"></canvas>

    <!-- 加载状态 -->
    <div v-if="loading" class="loading-overlay">
      <div class="loadbox">
        <div class="spinner"></div>
        <p>⏳ 数据加载中...</p>
      </div>
    </div>

    <!-- 主内容 -->
    <div v-show="!loading" class="screen-content fade-in">
      <!-- 顶部导航 -->
      <div class="top-bar">
        <router-link to="/order-dashboard" class="back-home">← 返回上传页</router-link>
        <h1>供应链管理预警分析界面</h1>
        <div class="clock">{{ currentTime }}</div>
      </div>

      <!-- 看板主体 -->
      <div class="dashboard">
        <!-- 左侧：库存图表 + 供应商地图 -->
        <div class="d-col">
          <div class="panel" style="height: 45%">
            <div class="panel-title">📦 期末库存数量</div>
            <div ref="inventoryChart" class="panel-chart"></div>
          </div>
          <div class="panel" style="height: 45%">
            <div class="panel-title">🗺️ 全国供应商分布</div>
            <div ref="supplierChart" class="panel-chart"></div>
          </div>
        </div>

        <!-- 中间：预警列表 -->
        <div class="d-col d-col-wide">
          <div class="panel" style="height: 92%">
            <div class="panel-title">⚠️ 库存分析预警列表</div>
            <div class="warning-list" ref="warningList">
              <div class="wl-header">
                <span>商品名称</span><span>期初库存</span><span>入库</span><span>出库</span>
                <span>期末库存</span><span>去年需求</span><span>安全库存</span><span>期望库存</span>
                <span>库存比</span><span>预警</span><span>措施</span>
              </div>
              <div class="wl-row" v-for="(item, idx) in warningData" :key="item.name" :style="{ animationDelay: idx * 0.05 + 's' }">
                <span>{{ item.name }}</span>
                <span>{{ item.startStock }}</span>
                <span>{{ item.inStock }}</span>
                <span>{{ item.outStock }}</span>
                <span>{{ item.endStock }}</span>
                <span>{{ item.lastDemand }}</span>
                <span>{{ item.safeStock }}</span>
                <span>{{ item.expectStock }}</span>
                <span>{{ item.ratio }}</span>
                <span :style="{ color: item.warningColor }">{{ item.warning }}</span>
                <span :style="{ color: item.warningColor }">{{ item.action }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 右侧：销售额 + 库存周转率 -->
        <div class="d-col">
          <div class="panel" style="height: 45%">
            <div class="panel-title">📈 销售额趋势分析</div>
            <div ref="salesChart" class="panel-chart"></div>
          </div>
          <div class="panel" style="height: 45%">
            <div class="panel-title">🔄 库存周转率趋势分析</div>
            <div ref="turnoverChart" class="panel-chart"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import * as echarts from 'echarts'

const loading = ref(true)
const currentTime = ref('')
const particleCanvas = ref(null)
const inventoryChart = ref(null)
const supplierChart = ref(null)
const salesChart = ref(null)
const turnoverChart = ref(null)

let clockTimer = null
let charts = []
let particles = null

const warningData = ref([])

// 生成模拟预警数据
function generateWarningData() {
  const products = ['龙井绿茶', '铁观音', '正山小种', '白毫银针', '普洱茶', '大红袍', '碧螺春', '黄山毛峰', '祁门红茶', '武夷岩茶', '六堡茶', '白牡丹', '君山银针', '凤凰单枞', '安吉白茶']
  return products.map((name, i) => {
    const startStock = Math.floor(Math.random() * 500 + 100)
    const inStock = Math.floor(Math.random() * 300 + 50)
    const outStock = Math.floor(Math.random() * 400 + 30)
    const endStock = startStock + inStock - outStock
    const lastDemand = Math.floor(Math.random() * 400 + 100)
    const safeStock = Math.floor(lastDemand * 0.4)
    const expectStock = Math.floor(lastDemand * 0.6)
    const ratio = (endStock / (lastDemand || 1)).toFixed(2)
    let warning, warningColor
    if (endStock < safeStock * 0.5) {
      warning = '红色预警'; warningColor = '#f47985'
    } else if (endStock < safeStock) {
      warning = '橙色预警'; warningColor = '#FF8C00'
    } else {
      warning = '正常'; warningColor = '#27ff6b'
    }
    return {
      name, startStock, inStock, outStock, endStock, lastDemand, safeStock, expectStock,
      ratio: parseFloat(ratio),
      warning, warningColor,
      action: warning === '正常' ? '维持' : '紧急补货'
    }
  })
}

// 初始化 ECharts
function initCharts() {
  // 库存柱状图
  const data = warningData.value.slice(0, 8)
  const invChart = echarts.init(inventoryChart.value)
  invChart.setOption({
    tooltip: { trigger: 'axis' },
    grid: { left: '10%', right: '5%', top: '12%', bottom: '15%' },
    xAxis: { type: 'category', data: data.map(d => d.name), axisLabel: { color: '#a0aec0', fontSize: 10, rotate: 30 } },
    yAxis: { type: 'value', splitLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } }, axisLabel: { color: '#a0aec0' } },
    series: [{
      type: 'bar',
      data: data.map(d => d.endStock),
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#3B82F6' }, { offset: 1, color: '#1E40AF' }
        ]),
        borderRadius: [4, 4, 0, 0]
      }
    }]
  })
  charts.push(invChart)

  // 供应商地图（散点图模拟）
  const supChart = echarts.init(supplierChart.value)
  const cities = ['福建', '浙江', '云南', '安徽', '湖南', '四川', '广东', '江苏']
  const cityData = cities.map(c => ({ name: c, value: Math.floor(Math.random() * 50 + 10) }))
  supChart.setOption({
    tooltip: { trigger: 'item', formatter: '{b}: {c} 家供应商' },
    grid: { left: '5%', right: '5%', top: '10%', bottom: '10%' },
    xAxis: { type: 'category', data: cities, axisLabel: { color: '#a0aec0', fontSize: 11 } },
    yAxis: { show: false },
    series: [{
      type: 'scatter', symbolSize: val => Math.sqrt(val[2]) * 8,
      data: cityData.map(c => [c.name, Math.random() * 100, c.value]),
      itemStyle: { color: '#10B981' }
    }, {
      type: 'effectScatter', symbolSize: 20,
      data: [cityData[0]],
      itemStyle: { color: '#F59E0B' }
    }]
  })
  charts.push(supChart)

  // 销售额折线图
  const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
  const salesData = months.map(() => Math.floor(Math.random() * 200 + 100))
  const slChart = echarts.init(salesChart.value)
  slChart.setOption({
    tooltip: { trigger: 'axis' },
    grid: { left: '10%', right: '5%', top: '12%', bottom: '12%' },
    xAxis: { type: 'category', data: months, axisLabel: { color: '#a0aec0', fontSize: 10 } },
    yAxis: { type: 'value', splitLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } }, axisLabel: { color: '#a0aec0' } },
    series: [{
      type: 'line', smooth: true, data: salesData,
      lineStyle: { color: '#3B82F6', width: 2 },
      areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        { offset: 0, color: 'rgba(59,130,246,0.3)' }, { offset: 1, color: 'rgba(59,130,246,0.02)' }
      ])},
      itemStyle: { color: '#3B82F6' }
    }]
  })
  charts.push(slChart)

  // 库存周转率
  const turnData = months.map(() => Math.random() * 3 + 1)
  const trChart = echarts.init(turnoverChart.value)
  trChart.setOption({
    tooltip: { trigger: 'axis' },
    grid: { left: '10%', right: '5%', top: '12%', bottom: '12%' },
    xAxis: { type: 'category', data: months, axisLabel: { color: '#a0aec0', fontSize: 10 } },
    yAxis: { type: 'value', splitLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } }, axisLabel: { color: '#a0aec0' } },
    series: [{
      type: 'bar', data: turnData,
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#10B981' }, { offset: 1, color: '#065F46' }
        ]),
        borderRadius: [4, 4, 0, 0]
      }
    }]
  })
  charts.push(trChart)
}

// 粒子动画
function initParticles() {
  const canvas = particleCanvas.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  canvas.width = window.innerWidth
  canvas.height = document.documentElement.scrollHeight

  const particles_arr = []
  const count = 80

  for (let i = 0; i < count; i++) {
    particles_arr.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 1.5,
      vy: (Math.random() - 0.5) * 1.5,
      r: Math.random() * 2 + 1,
      opacity: Math.random() * 0.5 + 0.2
    })
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    particles_arr.forEach(p => {
      p.x += p.vx
      p.y += p.vy
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`
      ctx.fill()
    })
    // 连线
    for (let i = 0; i < particles_arr.length; i++) {
      for (let j = i + 1; j < particles_arr.length; j++) {
        const dx = particles_arr[i].x - particles_arr[j].x
        const dy = particles_arr[i].y - particles_arr[j].y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 150) {
          ctx.beginPath()
          ctx.moveTo(particles_arr[i].x, particles_arr[i].y)
          ctx.lineTo(particles_arr[j].x, particles_arr[j].y)
          ctx.strokeStyle = `rgba(255, 255, 255, ${0.15 * (1 - dist / 150)})`
          ctx.lineWidth = 0.5
          ctx.stroke()
        }
      }
    }
    requestAnimationFrame(animate)
  }
  animate()
  particles = { particles_arr, canvas }
}

// 时钟
function updateClock() {
  const now = new Date()
  const y = now.getFullYear()
  const mt = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  const h = String(now.getHours()).padStart(2, '0')
  const m = String(now.getMinutes()).padStart(2, '0')
  const s = String(now.getSeconds()).padStart(2, '0')
  currentTime.value = `${y}/${mt}/${d} ${h}:${m}:${s}`
}

// 窗口 resize
function handleResize() {
  charts.forEach(c => c?.resize())
}

onMounted(() => {
  warningData.value = generateWarningData()

  setTimeout(() => {
    loading.value = false
    initCharts()
    initParticles()
  }, 1000)

  updateClock()
  clockTimer = setInterval(updateClock, 1000)
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  clearInterval(clockTimer)
  window.removeEventListener('resize', handleResize)
  charts.forEach(c => c?.dispose())
})
</script>

<style>
/* 全局覆盖 — 大屏深色主题 */
.data-screen {
  position: fixed !important;
  inset: 0 !important;
  z-index: 2000 !important;
  background: #0a1628;
  color: #fff;
  font-family: 'Inter', system-ui, sans-serif;
  margin: 0 !important;
  overflow: hidden;
}
.particle-canvas {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}
.loading-overlay {
  position: fixed; inset: 0;
  display: flex; align-items: center; justify-content: center;
  z-index: 10;
}
.loadbox { text-align: center; }
.spinner {
  width: 40px; height: 40px;
  border: 4px solid rgba(255,255,255,0.1);
  border-left-color: #3B82F6;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 16px;
}
@keyframes spin { to { transform: rotate(360deg); } }

.screen-content {
  position: relative;
  z-index: 1;
  height: 100vh;
  display: flex;
  flex-direction: column;
  padding: 16px;
}

.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 20px 16px;
  flex-shrink: 0;
}
.top-bar h1 {
  font-size: clamp(1.2rem, 2.5vw, 1.8rem);
  font-weight: 700;
  background: linear-gradient(90deg, #3B82F6, #10B981);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.back-home {
  color: var(--gray-400);
  font-size: 14px;
  text-decoration: none;
}
.back-home:hover { color: #fff; }
.clock {
  font-family: 'Courier New', monospace;
  font-size: 18px;
  color: #3B82F6;
  letter-spacing: 2px;
}

.dashboard {
  flex: 1;
  display: grid;
  grid-template-columns: 1.2fr 2fr 1.2fr;
  gap: 12px;
  min-height: 0;
}
.d-col { display: flex; flex-direction: column; gap: 12px; }
.d-col-wide { }

.panel {
  background: rgba(15, 23, 42, 0.8);
  border: 1px solid rgba(59, 130, 246, 0.2);
  border-radius: 8px;
  padding: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.panel-title {
  font-size: 14px;
  font-weight: 600;
  color: #a0aec0;
  margin-bottom: 8px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(255,255,255,0.05);
  flex-shrink: 0;
}
.panel-chart {
  flex: 1;
  min-height: 0;
}

/* 预警列表 */
.warning-list {
  flex: 1;
  overflow-y: auto;
  min-height: 0;
}
.warning-list::-webkit-scrollbar { width: 4px; }
.warning-list::-webkit-scrollbar-thumb { background: rgba(59,130,246,0.3); border-radius: 2px; }

.wl-header, .wl-row {
  display: grid;
  grid-template-columns: 80px 50px 40px 40px 60px 60px 60px 60px 50px 70px 70px;
  gap: 4px;
  font-size: 11px;
  padding: 6px 4px;
  border-bottom: 1px solid rgba(255,255,255,0.05);
  align-items: center;
}
.wl-header {
  color: #3B82F6;
  font-weight: 600;
  position: sticky;
  top: 0;
  background: rgba(15, 23, 42, 0.95);
}
.wl-row {
  color: #cbd5e1;
  animation: rowFade 0.3s ease forwards;
  opacity: 0;
}
.wl-row:hover {
  background: rgba(59, 130, 246, 0.08);
}
@keyframes rowFade {
  from { opacity: 0; transform: translateX(-10px); }
  to { opacity: 1; transform: translateX(0); }
}
.wl-row span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

@media (max-width: 1200px) {
  .dashboard { grid-template-columns: 1fr 1fr; }
  .d-col-wide { grid-column: 1 / -1; }
}
</style>
