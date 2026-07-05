<template>
  <div class="logistics-page">
    <section class="page-hero">
      <div class="container">
        <h1>🚚 茶路通物流智选系统</h1>
        <p>智能匹配全球茶叶运输最优方案 · 多维度参数分析 · 精准推荐</p>
      </div>
    </section>

    <div class="container logistics-body">
      <div class="form-card">
        <div class="form-header">
          <span class="form-badge">📋</span>
          <h2>运输参数设置</h2>
          <p>填写货物信息，系统将自动匹配最佳物流方案</p>
        </div>

        <form @submit.prevent="matchLogistics" class="logistics-form">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">📦 货物重量 (kg)</label>
              <input v-model.number="form.weight" type="number" min="0.1" step="0.1" required class="form-input" placeholder="例如：50">
            </div>
            <div class="form-group">
              <label class="form-label">📐 货物体积 (m³)</label>
              <input v-model.number="form.volume" type="number" min="0.01" step="0.01" required class="form-input" placeholder="例如：2.5">
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label">⏱️ 期望时效 (天)</label>
              <input v-model.number="form.time" type="number" min="1" required class="form-input" placeholder="例如：7">
            </div>
            <div class="form-group">
              <label class="form-label">💰 运输预算 (万元)</label>
              <input v-model.number="form.budget" type="number" min="0.1" step="0.1" required class="form-input" placeholder="例如：3">
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">🍃 茶叶品类</label>
            <select v-model="form.teaType" required class="form-select">
              <option value="">选择茶叶类型...</option>
              <optgroup label="绿茶">
                <option>西湖龙井</option><option>碧螺春</option><option>黄山毛峰</option>
                <option>安吉白茶</option><option>太平猴魁</option><option>信阳毛尖</option>
              </optgroup>
              <optgroup label="红茶">
                <option>正山小种</option><option>祁门红茶</option><option>滇红工夫</option><option>英德红茶</option>
              </optgroup>
              <optgroup label="乌龙茶">
                <option>武夷岩茶</option><option>铁观音</option><option>凤凰单枞</option><option>大红袍</option>
              </optgroup>
              <optgroup label="黑茶">
                <option>普洱茶</option><option>六堡茶</option><option>茯茶</option>
              </optgroup>
              <optgroup label="白茶">
                <option>白毫银针</option><option>白牡丹</option><option>贡眉</option>
              </optgroup>
            </select>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label">🌍 目的地</label>
              <select v-model="form.destination" class="form-select">
                <option value="global">全球其他地区</option>
                <option value="southeast_asia">东南亚</option>
                <option value="middle_east">中东</option>
                <option value="europe_america">欧美澳新</option>
                <option value="africa">非洲</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">⚠️ 特殊需求</label>
              <div class="checkbox-group">
                <label class="checkbox-label">
                  <input type="checkbox" v-model="form.special" value="coldChain">
                  <span>❄️ 冷链运输</span>
                </label>
                <label class="checkbox-label">
                  <input type="checkbox" v-model="form.special" value="fragile">
                  <span>📦 易碎品</span>
                </label>
              </div>
            </div>
          </div>

          <button type="submit" class="btn btn-primary btn-lg submit-btn" :disabled="loading">
            <span v-if="loading">⏳ 正在匹配最佳方案...</span>
            <span v-else>🚀 智能匹配最优方案</span>
          </button>
        </form>
      </div>

      <!-- 推荐结果 -->
      <div v-if="recommendation" class="result-card fade-in">
        <div class="result-header">
          <h2>📦 推荐物流方案</h2>
          <span class="result-tag">{{ recommendation.name }}方案</span>
        </div>

        <div class="result-meta">
          <div class="meta-item">
            <span class="meta-label">预估时效</span>
            <span class="meta-value">{{ getTimeRange(recommendation.name) }} 天</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">价格区间</span>
            <span class="meta-value">¥{{ getPriceRange(recommendation.name) }} 万</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">适用重量</span>
            <span class="meta-value">{{ getWeightRange(recommendation.name) }} kg</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">物流评分</span>
            <span class="meta-value stars">{{ getStars(recommendation.name) }}</span>
          </div>
        </div>

        <div class="result-details">
          <div class="detail-col">
            <h4>✅ 方案优势</h4>
            <ul>
              <li v-for="(adv, i) in recommendation.advantages" :key="i">{{ adv }}</li>
            </ul>
          </div>
          <div class="detail-col warn">
            <h4>⚠️ 特别注意</h4>
            <ul>
              <li v-for="(note, i) in recommendation.notes" :key="i">{{ note }}</li>
            </ul>
          </div>
        </div>

        <div class="result-actions">
          <button class="btn btn-success">📄 生成报价单</button>
          <button class="btn btn-primary">🎧 在线咨询</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const loading = ref(false)
const recommendation = ref(null)

const form = reactive({
  weight: '',
  volume: '',
  time: '',
  budget: '',
  teaType: '',
  destination: 'global',
  special: []
})

const logisticsRules = [
  {
    name: '国际快递',
    match: (i) => i.weight < 30 && i.time <= 7 && i.budget >= 1.5 && (!i.special.includes('coldChain') || i.destination === 'europe_america'),
    getDetails: (i) => {
      const adv = ['🚀 极速时效：3-7天直达目的地', '📦 专业包装：防震防潮标准化处理', '🌍 全球覆盖：200+国家地区直达']
      const notes = [i.special.includes('fragile') ? '⚠️ 强制要求使用加固包装（+15%费用）' : '建议购买运输保险', '偏远地区附加费：$5/kg起']
      if (i.special.includes('coldChain')) { adv.push('❄️ 提供冷链运输服务'); notes.push('⚠️ 冷链运输额外收费（+20%费用）') }
      return { advantages: adv, notes }
    }
  },
  {
    name: '东南亚专线',
    match: (i) => i.weight >= 30 && i.weight < 500 && i.time <= 12 && i.budget >= 1.2 && i.destination === 'southeast_asia',
    getDetails: (i) => {
      const adv = ['🚚 快速送达：5-12天到达东南亚', '💰 性价比高：价格实惠适合批量运输', '📋 清关便捷：熟悉当地政策流程']
      const notes = [i.special.includes('fragile') ? '⚠️ 需额外加固包装（+10%费用）' : '建议使用泡沫填充包装', '部分国家可能有进口限制']
      if (i.special.includes('coldChain')) { adv.push('❄️ 提供冷链运输服务'); notes.push('⚠️ 冷链运输额外收费（+15%费用）') }
      return { advantages: adv, notes }
    }
  },
  {
    name: '欧美专线',
    match: (i) => i.weight >= 20 && i.weight < 300 && i.time <= 20 && i.budget >= 2.5 && i.destination === 'europe_america',
    getDetails: (i) => {
      const adv = ['🌟 优质服务：提供门到门一站式服务', '⏱️ 合理时效：10-20天送达欧美澳新', '📄 完善文件：协助准备各类运输文件']
      const notes = [i.special.includes('fragile') ? '⚠️ 强制加固包装（+18%费用）' : '建议购买全额保险', '欧盟国家可能有严格的食品进口标准']
      if (i.special.includes('coldChain')) { adv.push('❄️ 提供冷链运输服务'); notes.push('⚠️ 冷链运输额外收费（+22%费用）') }
      return { advantages: adv, notes }
    }
  },
  {
    name: '邮政小包',
    match: (i) => i.weight < 2 && i.time >= 15 && i.budget < 1.0,
    getDetails: () => ({ advantages: ['📫 经济实惠：价格低廉适合小件货物', '🌍 全球可达：覆盖众多国家和地区'], notes: ['运输时间较长，适合对时效要求不高的货物', '不提供跟踪信息，货物丢失风险相对较高'] })
  },
  {
    name: '海运',
    match: (i) => i.weight >= 500 && i.time >= 25 && i.budget >= 0.5,
    getDetails: (i) => {
      const adv = ['🚢 大容量运输：适合大批量货物运输', '💸 成本较低：运输费用相对较低']
      const notes = ['运输时间长，不适合对时效要求高的货物', '需提前安排装柜和清关手续']
      if (i.special.includes('coldChain')) { adv.push('❄️ 提供冷链运输服务'); notes.push('⚠️ 冷链运输额外收费（+15%费用）') }
      if (i.special.includes('fragile')) notes.push('⚠️ 需使用专业易碎品包装（+12%费用）')
      return { advantages: adv, notes }
    }
  },
  {
    name: '定制方案',
    match: () => true,
    getDetails: () => ({ advantages: ['需要专业货代定制方案'], notes: ['请致电 400-800-1234 或在线咨询'] })
  }
]

function matchLogistics() {
  loading.value = true
  const inputs = { ...form, special: [...form.special] }

  setTimeout(() => {
    const matched = logisticsRules.find(r => r.match(inputs)) || logisticsRules[logisticsRules.length - 1]
    const details = matched.getDetails(inputs)
    recommendation.value = { name: matched.name, ...details }
    loading.value = false
  }, 600)
}

const ranges = { '国际快递': '3-7', '东南亚专线': '5-12', '邮政小包': '15-45', '海运': '25-60', '中东专线': '7-15', '欧美专线': '10-20', '非洲专线': '15-30', '冷链国际快递': '4-8', '冷链海运': '30-70', '定制方案': '需确认' }
const prices = { '国际快递': '2.0-5.0', '东南亚专线': '1.2-3.5', '邮政小包': '0.3-1.0', '海运': '0.5-1.5', '中东专线': '1.5-4.0', '欧美专线': '2.5-6.0', '非洲专线': '2.0-5.0', '冷链国际快递': '3.0-7.0', '冷链海运': '1.0-2.5', '定制方案': '需询价' }
const weights = { '国际快递': '<30', '东南亚专线': '30-500', '邮政小包': '<2', '海运': '≥500', '中东专线': '20-300', '欧美专线': '20-300', '非洲专线': '20-300', '冷链国际快递': '<30', '冷链海运': '≥500', '定制方案': '不限' }
const ratings = { '国际快递': 5, '东南亚专线': 4, '邮政小包': 3, '海运': 4, '中东专线': 4, '欧美专线': 4, '非洲专线': 3, '冷链国际快递': 4, '冷链海运': 3, '定制方案': 4 }

function getTimeRange(n) { return ranges[n] || '-' }
function getPriceRange(n) { return prices[n] || '-' }
function getWeightRange(n) { return weights[n] || '-' }
function getStars(n) { return '⭐'.repeat(ratings[n] || 0) }
</script>

<style scoped>
.logistics-page { min-height: 100vh; background: linear-gradient(135deg, #f0f9ff, #ebf8ff); }
.page-hero {
  background: linear-gradient(135deg, #0F172A, #1E293B);
  color: #fff;
  padding: 60px 0 48px;
  text-align: center;
}
.page-hero h1 { font-size: 2rem; margin-bottom: 8px; }
.page-hero p { color: var(--gray-400); font-size: 15px; }

.logistics-body { padding: 40px 0; max-width: 800px; margin: 0 auto; }

.form-card {
  background: rgba(255,255,255,0.95);
  backdrop-filter: blur(10px);
  border-radius: var(--radius-xl);
  padding: 40px;
  box-shadow: var(--shadow-xl);
  margin-bottom: 32px;
}
.form-header { margin-bottom: 32px; }
.form-badge { font-size: 32px; display: block; margin-bottom: 8px; }
.form-header h2 { font-size: 22px; font-weight: 700; margin-bottom: 4px; }
.form-header p { color: var(--gray-500); font-size: 14px; }

.logistics-form { display: flex; flex-direction: column; gap: 20px; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.form-group { display: flex; flex-direction: column; gap: 6px; }

.checkbox-group { display: flex; gap: 12px; flex-wrap: wrap; }
.checkbox-label {
  display: flex; align-items: center; gap: 6px;
  padding: 8px 14px;
  border: 1.5px solid var(--gray-200);
  border-radius: var(--radius);
  cursor: pointer;
  transition: var(--transition);
  font-size: 14px;
}
.checkbox-label:hover { border-color: var(--primary); }
.checkbox-label input { accent-color: var(--primary); }

.submit-btn {
  width: 100%;
  justify-content: center;
  margin-top: 8px;
  font-size: 16px;
  padding: 16px;
}

/* Result */
.result-card {
  background: #fff;
  border-radius: var(--radius-xl);
  padding: 32px;
  box-shadow: var(--shadow-xl);
}
.result-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}
.result-header h2 { font-size: 22px; font-weight: 700; }
.result-tag {
  background: var(--primary-light);
  color: var(--primary);
  padding: 6px 16px;
  border-radius: 20px;
  font-weight: 600;
  font-size: 14px;
}
.result-meta {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  background: var(--gray-50);
  padding: 20px;
  border-radius: var(--radius-lg);
  margin-bottom: 24px;
}
.meta-item { text-align: center; }
.meta-label { display: block; font-size: 13px; color: var(--gray-500); margin-bottom: 4px; }
.meta-value { font-size: 18px; font-weight: 700; color: var(--gray-800); }
.stars { font-size: 16px; }

.result-details {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  margin-bottom: 24px;
}
.detail-col h4 { font-size: 16px; margin-bottom: 12px; }
.detail-col ul { display: flex; flex-direction: column; gap: 8px; }
.detail-col li {
  font-size: 14px;
  padding: 8px 12px;
  background: var(--gray-50);
  border-radius: var(--radius);
  line-height: 1.5;
}
.detail-col.warn li { border-left: 3px solid var(--warning); }
.detail-col:not(.warn) li { border-left: 3px solid var(--success); }

.result-actions { display: flex; gap: 16px; }
.result-actions .btn { flex: 1; justify-content: center; padding: 14px; }

@media (max-width: 768px) {
  .form-row { grid-template-columns: 1fr; }
  .result-meta { grid-template-columns: repeat(2, 1fr); }
  .result-details { grid-template-columns: 1fr; }
  .result-actions { flex-direction: column; }
}
</style>
