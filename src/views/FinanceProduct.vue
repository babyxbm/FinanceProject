<template>
  <div class="product-page">
    <div class="container">
      <div class="page-nav">
        <router-link to="/finance" class="back-link">← 返回理财规划</router-link>
      </div>

      <div class="result-hero">
        <h1>🌟 您的专属理财规划方案</h1>
        <p>基于您提供的企业信息和风险偏好，我们为您定制了以下规划建议</p>
      </div>

      <div class="report-card">
        <div class="report-header">
          <div class="rh-left">
            <h2>📋 理财规划报告</h2>
            <p class="report-date">生成时间：{{ currentDate }}</p>
          </div>
          <span class="report-badge">风险评估：{{ riskLabel }}</span>
        </div>

        <div class="overview-chart">
          <div class="chart-placeholder">
            <div class="chart-bars">
              <div v-for="(item, ix) in chartData" :key="ix" class="bar-item">
                <div class="bar" :style="{ height: item.value + '%', background: item.color }"></div>
                <span class="bar-label">{{ item.label }}</span>
                <span class="bar-value">{{ item.value }}%</span>
              </div>
            </div>
          </div>
        </div>

        <div class="plan-grid">
          <div class="plan-card" v-for="p in plans" :key="p.title">
            <div class="pc-icon">{{ p.icon }}</div>
            <h3>{{ p.title }}</h3>
            <p>{{ p.desc }}</p>
            <div class="pc-meta">
              <span class="pc-tag">{{ p.tag }}</span>
              <span class="pc-percent">{{ p.percent }}</span>
            </div>
          </div>
        </div>

        <div class="disclaimer">
          <p>⚠️ 本报告基于您填写的信息自动生成，仅供参考。具体投资决策请咨询专业理财顾问。</p>
        </div>

        <div class="report-actions">
          <button class="btn btn-primary" @click="downloadReport">📥 下载报告</button>
          <router-link to="/finance" class="btn btn-outline">重新规划</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const riskLabels = ['保守型', '稳健型', '平衡型', '成长型', '进取型']
const riskLabel = computed(() => {
  try {
    const data = JSON.parse(localStorage.getItem('financeFormData') || '{}')
    return riskLabels[data.investRisk] || '平衡型'
  } catch { return '平衡型' }
})

const currentDate = new Date().toLocaleString('zh-CN', { hour12: false })

const chartData = [
  { label: '固收类', value: 40, color: '#165DFF' },
  { label: '权益类', value: 25, color: '#36D399' },
  { label: '现金类', value: 20, color: '#F59E0B' },
  { label: '跨境类', value: 15, color: '#8B5CF6' }
]

const plans = [
  { icon: '💱', title: '汇率对冲方案', desc: '建议采用远期结汇+期权组合策略，锁定80%以上应收账款的汇率风险', tag: '推荐', percent: '预计降低风险 80%' },
  { icon: '💰', title: '现金流优化', desc: '引入应收账款保理融资，缩短资金回笼周期；建立动态现金池提高资金效率', tag: '核心', percent: '周期缩短 25天' },
  { icon: '📈', title: '资产配置建议', desc: '固收40% + 权益25% + 现金20% + 跨境投资15%，分散风险获得稳健收益', tag: '均衡', percent: '预期年化 5-8%' },
  { icon: '🛡️', title: '保险保障方案', desc: '建议配置货运险+信用险+责任险三位一体保障，覆盖全链路风险', tag: '保障', percent: '风险覆盖 90%' }
]

function downloadReport() {
  alert('报告下载功能将在正式部署后启用')
}
</script>

<style scoped>
.product-page { padding: 40px 0; }
.page-nav { margin-bottom: 24px; }
.back-link { color: var(--primary); font-weight: 500; font-size: 14px; }
.result-hero { text-align: center; margin-bottom: 40px; }
.result-hero h1 { font-size: 1.8rem; font-weight: 700; margin-bottom: 8px; }
.result-hero p { color: var(--gray-500); }

.report-card {
  background: #fff;
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-xl);
  padding: 40px;
  max-width: 800px;
  margin: 0 auto;
}
.report-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 32px; flex-wrap: wrap; gap: 12px; }
.report-header h2 { font-size: 22px; }
.report-date { font-size: 13px; color: var(--gray-500); margin-top: 4px; }
.report-badge {
  background: var(--primary-light);
  color: var(--primary);
  padding: 6px 16px;
  border-radius: 20px;
  font-weight: 600;
  font-size: 14px;
}

.overview-chart { margin-bottom: 32px; }
.chart-placeholder {
  background: var(--gray-50);
  border-radius: var(--radius-lg);
  padding: 24px;
}
.chart-bars { display: flex; justify-content: space-around; align-items: flex-end; height: 200px; gap: 20px; }
.bar-item { display: flex; flex-direction: column; align-items: center; flex: 1; }
.bar {
  width: 100%;
  max-width: 60px;
  border-radius: 6px 6px 0 0;
  transition: height 0.6s ease;
  min-height: 20px;
}
.bar-label { font-size: 12px; color: var(--gray-500); margin-top: 8px; }
.bar-value { font-size: 13px; font-weight: 600; }

.plan-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px; }
.plan-card {
  padding: 20px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  transition: var(--transition);
}
.plan-card:hover { box-shadow: var(--shadow-md); }
.pc-icon { font-size: 28px; margin-bottom: 8px; }
.plan-card h3 { font-size: 15px; font-weight: 600; margin-bottom: 6px; }
.plan-card p { font-size: 13px; color: var(--gray-500); line-height: 1.6; margin-bottom: 12px; }
.pc-meta { display: flex; justify-content: space-between; align-items: center; }
.pc-tag {
  font-size: 12px; padding: 2px 10px; border-radius: 12px;
  background: var(--primary-light); color: var(--primary); font-weight: 500;
}
.pc-percent { font-size: 13px; font-weight: 600; color: var(--secondary); }

.disclaimer {
  background: #FFF8E1;
  border-radius: var(--radius);
  padding: 12px 16px;
  margin-bottom: 24px;
}
.disclaimer p { font-size: 13px; color: #92400E; }
.report-actions { display: flex; gap: 12px; justify-content: center; }

@media (max-width: 768px) {
  .plan-grid { grid-template-columns: 1fr; }
  .report-card { padding: 24px; }
}
</style>
