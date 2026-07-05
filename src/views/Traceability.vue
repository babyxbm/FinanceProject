<template>
  <div class="trace-page">
    <!-- 页面标题 -->
    <section class="page-hero">
      <div class="container">
        <h1>🍃 茶叶区块链溯源平台</h1>
        <p>基于区块链技术的全链路溯源查询系统 · 扫码追溯 · 防伪验真</p>
      </div>
    </section>

    <div class="container trace-body">
      <!-- 搜索区域 -->
      <div class="search-section">
        <div class="scan-box" @dragover.prevent @drop.prevent="handleDrop">
          <div class="qr-placeholder" :class="{ 'drag-over': dragOver }" @dragenter="dragOver=true" @dragleave="dragOver=false">
            <i class="upload-icon">📷</i>
          </div>
          <p>扫描茶叶包装二维码</p>
          <p class="sub-text">将图像放入方框内，即可自动识别手机拍摄或上传图片</p>
          <button class="btn btn-primary" @click="simulateScan">
            <span>📸</span> 开始扫描
          </button>
        </div>

        <div class="input-box">
          <h2>手动输入溯源码</h2>
          <p class="hint-text">如果无法扫描二维码，你可以在此输入手动输入溯源码进行查询</p>
          <div class="search-input-group">
            <input
              v-model="searchCode"
              class="form-input"
              placeholder="请输入溯源码，如 TC20250618001"
              @keyup.enter="searchTrace"
            />
            <button class="btn btn-primary" @click="searchTrace">
              <span>🔍</span> 查询
            </button>
          </div>
          <div class="status-indicators">
            <div class="status-item" v-for="s in statusItems" :key="s.title">
              <div class="icon-circle" :class="s.color">
                <i :class="s.icon"></i>
              </div>
              <div class="status-text">
                <h3>{{ s.title }}</h3>
                <p>{{ s.desc }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 搜索结果 -->
      <div v-if="currentTea" class="result-section fade-in">
        <div class="result-header">
          <h2>{{ currentTea.name }}</h2>
          <span class="trace-code">溯源编号：{{ currentTea.id }}</span>
        </div>
        <div class="info-grid">
          <div class="info-item">
            <label>生产日期</label>
            <span>{{ currentTea.productDate }}</span>
          </div>
          <div class="info-item">
            <label>保质期</label>
            <span>{{ currentTea.shelfLife }}</span>
          </div>
          <div class="info-item">
            <label>质量等级</label>
            <span class="grade-badge">{{ currentTea.qualityGrade }}</span>
          </div>
        </div>

        <!-- 溯源时间轴 -->
        <h3 class="section-subtitle">📜 溯源记录</h3>
        <div class="timeline">
          <div class="timeline-item" v-for="(item, idx) in currentTea.trace" :key="idx">
            <div class="tl-dot" :style="{ background: stageColors[item.stage] || '#165DFF' }">
              {{ stageIcons[item.stage] || '📌' }}
            </div>
            <div class="tl-content">
              <h4>{{ item.stage }}</h4>
              <p class="tl-date">{{ item.date }}{{ item.endDate ? ` - ${item.endDate}` : '' }}</p>
              <p class="tl-detail">{{ item.details }}</p>
              <p v-if="item.location" class="tl-location">📍 {{ item.location }}</p>
              <p v-if="item.coordinates" class="tl-location">🗺️ {{ item.coordinates }}</p>
              <p v-if="item.code" class="tl-shipping">🚚 运单号：{{ item.code }}</p>
            </div>
          </div>
        </div>

        <!-- 质量认证 -->
        <h3 class="section-subtitle">🏆 质量认证</h3>
        <div class="cert-grid">
          <div class="cert-item" v-for="cert in certifications" :key="cert.name">
            <div class="cert-img">{{ cert.emoji }}</div>
            <div class="cert-info">
              <p>{{ cert.name }}</p>
              <span>{{ cert.org }}</span>
            </div>
          </div>
        </div>

        <!-- 最近查询记录 -->
        <h3 class="section-subtitle">📋 最近查询记录</h3>
        <div class="recent-table-wrap">
          <table class="recent-table" v-if="recentQueries.length">
            <thead>
              <tr>
                <th>批次编号</th>
                <th>茶叶名称</th>
                <th>查询时间</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="q in recentQueries" :key="q.id + q.time">
                <td>{{ q.id }}</td>
                <td>{{ q.name }}</td>
                <td>{{ q.time }}</td>
                <td>
                  <button class="btn btn-sm btn-outline" @click="searchByCode(q.id)">查看详情</button>
                </td>
              </tr>
            </tbody>
          </table>
          <p v-else class="empty-text">暂无查询记录</p>
        </div>
      </div>

      <!-- 未找到提示 -->
      <div v-if="showNotFound" class="result-section fade-in">
        <div class="not-found">
          <span class="nf-icon">😕</span>
          <h3>未找到相关溯源信息</h3>
          <p>请检查输入的溯源码是否正确，或尝试重新扫描二维码</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const searchCode = ref('')
const currentTea = ref(null)
const showNotFound = ref(false)
const dragOver = ref(false)
const recentQueries = ref([])

const statusItems = [
  { title: '正品查询', desc: '区块链防伪查询系统', icon: '🛡️', color: 'green' },
  { title: '全程追溯', desc: '从种植到销售全程可追溯', icon: '🔄', color: 'blue' },
  { title: '品质认证', desc: '权威机构质量认证保证', icon: '📜', color: 'orange' }
]

const stageColors = {
  '种植与采摘': '#22C55E',
  '加工处理': '#3B82F6',
  '质量检测': '#F59E0B',
  '物流运输': '#8B5CF6'
}

const stageIcons = {
  '种植与采摘': '🌱',
  '加工处理': '⚙️',
  '质量检测': '✅',
  '物流运输': '🚚'
}

const certifications = [
  { emoji: '🌿', name: '有机产品认证', org: '中国有机产品认证中心' },
  { emoji: '📋', name: '质量管理体系认证', org: 'ISO 9001:2015' },
  { emoji: '🔬', name: '食品安全认证', org: 'HACCP认证' }
]

const teaData = [
  {
    id: 'TC20250618001', name: '铁观音', productDate: '2025-05-10', shelfLife: '18个月', qualityGrade: '特级',
    trace: [
      { stage: '种植与采摘', date: '2025.04.25', location: '安溪铁观音种植基地', details: '海拔800米高山茶园，有机种植，手工采摘一芽一叶', coordinates: '北纬25°03\' 东经118°10\'' },
      { stage: '加工处理', date: '2025.04.28', location: '安溪茶叶加工厂', details: '传统工艺制作：晾青→摇青→炒青→揉捻→烘焙' },
      { stage: '质量检测', date: '2025.04.30', location: '福建省茶叶质量检测中心', details: '3B项目标准检测合格，符合GB/T 19598-2006标准' },
      { stage: '物流运输', date: '2025.05.15', endDate: '2025.06.20', type: '海运', details: '全程冷链运输，温度保持在20℃，湿度60%', code: '30021090' }
    ]
  },
  {
    id: 'TC20250618002', name: '大红袍', productDate: '2025-05-12', shelfLife: '24个月', qualityGrade: '一级',
    trace: [
      { stage: '种植与采摘', date: '2025.04.27', location: '武夷山茶叶基地', details: '海拔1200米岩茶园，传统种植，手工精选', coordinates: '北纬27°42\' 东经117°41\'' },
      { stage: '加工处理', date: '2025.04.30', location: '武夷山制茶工坊', details: '岩茶工艺：萎凋→摇青→做青→烘焙→炭焙' },
      { stage: '质量检测', date: '2025.05.02', location: '福建茶叶质量监督站', details: '符合国家标准GB/T 19598-2006，重金属含量达标' },
      { stage: '物流运输', date: '2025.05.18', endDate: '2025.06.25', type: '空运', details: '恒温物流，温度18-22℃，湿度50-60%', code: '30021091' }
    ]
  },
  {
    id: 'TC20250618003', name: '龙井', productDate: '2025-05-15', shelfLife: '12个月', qualityGrade: '明前特级',
    trace: [
      { stage: '种植与采摘', date: '2025.04.28', location: '西湖龙井茶园', details: '明前采摘，单芽单叶，纯手工采摘', coordinates: '北纬30°10\' 东经120°05\'' },
      { stage: '加工处理', date: '2025.04.29', location: '杭州龙井茶厂', details: '传统炒制工艺：杀青→揉捻→炒青→整形' },
      { stage: '质量检测', date: '2025.05.01', location: '浙江省农产品质检中心', details: '农残检测合格，感官品质特级标准' },
      { stage: '物流运输', date: '2025.05.20', endDate: '2025.06.10', type: '陆运', details: '冷链运输，全程监控，温度15-20℃', code: '30021092' }
    ]
  },
  {
    id: 'TC20250618004', name: '普洱', productDate: '2025-05-18', shelfLife: '50年', qualityGrade: '特级',
    trace: [
      { stage: '种植与采摘', date: '2025.04.30', location: '云南勐海古树茶园', details: '百年古树茶，纯手工采摘，自然生长', coordinates: '北纬21°33\' 东经100°27\'' },
      { stage: '加工处理', date: '2025.05.02', location: '勐海茶厂', details: '传统工艺：晒青→渥堆→蒸压→陈化' },
      { stage: '质量检测', date: '2025.05.05', location: '云南省茶叶检测中心', details: '微生物指标达标，理化指标合格' },
      { stage: '物流运输', date: '2025.05.25', endDate: '2025.06.30', type: '陆运', details: '恒温恒湿运输', code: '30021093' }
    ]
  },
  {
    id: 'TC20250618005', name: '白茶', productDate: '2025-05-20', shelfLife: '5年', qualityGrade: '一级',
    trace: [
      { stage: '种植与采摘', date: '2025.05.01', location: '福鼎白茶基地', details: '早春芽尖，一芽一叶，自然农法', coordinates: '北纬27°20\' 东经120°12\'' },
      { stage: '加工处理', date: '2025.05.03', location: '福鼎白茶工艺坊', details: '传统工艺：萎凋→自然晾晒→烘干' },
      { stage: '质量检测', date: '2025.05.06', location: '福建农产品检测中心', details: '符合白茶国标，无农残超标' },
      { stage: '物流运输', date: '2025.05.28', endDate: '2025.06.15', type: '空运', details: '低温运输', code: '30021094' }
    ]
  }
]

function searchTrace() {
  const code = searchCode.value.trim()
  if (!code) { alert('请输入溯源码'); return }
  searchByCode(code)
}

function searchByCode(code) {
  const found = teaData.find(t => t.id === code)
  currentTea.value = found || null
  showNotFound.value = !found
  if (found) addQueryRecord(found)
}

function simulateScan() {
  const random = teaData[Math.floor(Math.random() * teaData.length)]
  searchCode.value = random.id
  searchByCode(random.id)
}

function handleDrop(e) {
  dragOver.value = false
  simulateScan()
}

function addQueryRecord(tea) {
  const newQuery = {
    id: tea.id,
    name: tea.name,
    time: new Date().toLocaleString('zh-CN', { hour12: false })
  }
  const idx = recentQueries.value.findIndex(q => q.id === newQuery.id)
  if (idx !== -1) recentQueries.value.splice(idx, 1)
  recentQueries.value.unshift(newQuery)
  if (recentQueries.value.length > 10) recentQueries.value.pop()
  localStorage.setItem('traceRecentQueries', JSON.stringify(recentQueries.value))
}

onMounted(() => {
  try {
    const saved = localStorage.getItem('traceRecentQueries')
    if (saved) recentQueries.value = JSON.parse(saved)
  } catch(e) {}
})
</script>

<style scoped>
.trace-page { min-height: 100vh; background: #fff; }
.page-hero {
  background: linear-gradient(135deg, #0F172A, #1E293B);
  color: #fff;
  padding: 60px 0 48px;
  text-align: center;
}
.page-hero h1 { font-size: 2rem; margin-bottom: 8px; }
.page-hero p { color: var(--gray-400); font-size: 15px; }

.trace-body { padding: 40px 0; }

.search-section {
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 32px;
  margin-bottom: 48px;
}
.scan-box {
  background: var(--gray-50);
  border: 2px dashed var(--gray-200);
  border-radius: var(--radius-xl);
  padding: 40px;
  text-align: center;
  transition: var(--transition);
}
.qr-placeholder {
  width: 120px;
  height: 120px;
  border: 2px dashed var(--gray-300);
  border-radius: var(--radius);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
  transition: var(--transition);
}
.qr-placeholder.drag-over, .scan-box:hover .qr-placeholder {
  border-color: var(--primary);
  background: var(--primary-light);
}
.upload-icon { font-size: 40px; }
.scan-box p { color: var(--gray-600); margin-bottom: 4px; }
.sub-text { font-size: 12px; color: var(--gray-400); margin-bottom: 20px !important; }

.input-box h2 { font-size: 18px; margin-bottom: 8px; }
.hint-text { font-size: 13px; color: var(--gray-500); margin-bottom: 16px; }
.search-input-group { display: flex; gap: 12px; margin-bottom: 24px; }
.search-input-group .form-input { flex: 1; }

.status-indicators { display: grid; gap: 12px; }
.status-item { display: flex; align-items: center; gap: 12px; }
.icon-circle {
  width: 40px; height: 40px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 18px; flex-shrink: 0;
}
.icon-circle.green { background: #DCFCE7; }
.icon-circle.blue { background: #DBEAFE; }
.icon-circle.orange { background: #FFEDD5; }
.status-text h3 { font-size: 14px; font-weight: 600; }
.status-text p { font-size: 12px; color: var(--gray-500); }

/* Result */
.result-section { max-width: 800px; margin: 0 auto; }
.result-header { margin-bottom: 24px; }
.result-header h2 { font-size: 24px; font-weight: 700; }
.trace-code { color: var(--gray-500); font-size: 14px; }

.info-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  background: var(--gray-50);
  padding: 20px;
  border-radius: var(--radius-lg);
  margin-bottom: 32px;
}
.info-item label { display: block; font-size: 12px; color: var(--gray-500); margin-bottom: 4px; }
.info-item span { font-size: 16px; font-weight: 600; }
.grade-badge {
  display: inline-block;
  background: linear-gradient(135deg, #F59E0B, #D97706);
  color: #fff;
  padding: 2px 12px;
  border-radius: 20px;
  font-size: 14px !important;
}

/* Timeline */
.section-subtitle { font-size: 18px; font-weight: 700; margin: 32px 0 20px; }
.timeline { position: relative; padding-left: 40px; }
.timeline::before {
  content: '';
  position: absolute;
  left: 20px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: var(--gray-200);
}
.timeline-item {
  position: relative;
  margin-bottom: 28px;
  animation: slideIn 0.5s ease-out forwards;
}
.tl-dot {
  position: absolute;
  left: -28px;
  width: 36px; height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  color: #fff;
  z-index: 1;
}
.tl-content {
  background: var(--gray-50);
  padding: 16px 20px;
  border-radius: var(--radius-lg);
  border-left: 3px solid var(--primary);
}
.tl-content h4 { font-size: 15px; font-weight: 600; margin-bottom: 4px; }
.tl-date { font-size: 13px; color: var(--gray-500); margin-bottom: 6px; }
.tl-detail { font-size: 14px; line-height: 1.6; }
.tl-location, .tl-shipping { font-size: 13px; color: var(--gray-500); margin-top: 4px; }

/* Cert */
.cert-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.cert-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: var(--gray-50);
  border-radius: var(--radius-lg);
}
.cert-img { font-size: 32px; }
.cert-info p { font-weight: 600; font-size: 14px; }
.cert-info span { font-size: 12px; color: var(--gray-500); }

/* Table */
.recent-table-wrap { overflow-x: auto; }
.recent-table { width: 100%; border-collapse: collapse; }
.recent-table th, .recent-table td {
  padding: 10px 16px;
  text-align: left;
  border-bottom: 1px solid var(--border-color);
  font-size: 14px;
}
.recent-table th { background: var(--gray-50); font-weight: 600; color: var(--gray-600); }
.recent-table tr:hover td { background: var(--gray-50); }

/* Not found */
.not-found { text-align: center; padding: 60px 0; }
.nf-icon { font-size: 48px; display: block; margin-bottom: 16px; }
.not-found h3 { font-size: 18px; margin-bottom: 8px; }
.not-found p { color: var(--gray-500); }

.empty-text { text-align: center; color: var(--gray-400); padding: 20px; }

@keyframes slideIn {
  from { opacity: 0; transform: translateX(-20px); }
  to { opacity: 1; transform: translateX(0); }
}

@media (max-width: 768px) {
  .search-section { grid-template-columns: 1fr; }
  .info-grid { grid-template-columns: 1fr; }
  .cert-grid { grid-template-columns: 1fr; }
}
</style>
