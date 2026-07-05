<template>
  <div class="introduce-page">
    <div class="container">
      <div class="page-nav">
        <router-link to="/finance" class="back-link">← 返回理财规划</router-link>
      </div>

      <div class="case-detail" v-if="caseData">
        <div class="cd-hero">
          <div class="cd-icon">{{ caseData.emoji }}</div>
          <h1>{{ caseData.name }} —— 成功案例</h1>
        </div>

        <div class="cd-stats">
          <div class="cd-stat" v-for="s in caseData.stats" :key="s.label">
            <span class="cd-stat-value">{{ s.value }}</span>
            <span class="cd-stat-label">{{ s.label }}</span>
          </div>
        </div>

        <div class="cd-section">
          <h3>📌 企业背景</h3>
          <p>{{ caseData.background }}</p>
        </div>

        <div class="cd-section">
          <h3>🎯 核心挑战</h3>
          <ul>
            <li v-for="(c, i) in caseData.challenges" :key="i">{{ c }}</li>
          </ul>
        </div>

        <div class="cd-section">
          <h3>💡 解决方案</h3>
          <div class="solution-card" v-for="(s, i) in caseData.solutions" :key="i">
            <h4>{{ s.title }}</h4>
            <p>{{ s.desc }}</p>
          </div>
        </div>

        <div class="cd-section">
          <h3>📈 实施效果</h3>
          <div class="results-grid">
            <div class="result-item" v-for="(r, i) in caseData.results" :key="i">
              <span class="r-icon">{{ r.icon }}</span>
              <span class="r-value">{{ r.value }}</span>
              <span class="r-label">{{ r.label }}</span>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="not-found">
        <p>😕 未找到该案例</p>
        <router-link to="/finance" class="btn btn-primary">返回案例列表</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const caseData = ref(null)

const allCases = [
  {
    id: 1, name: '江苏某3C跨境电商', emoji: '📱',
    stats: [
      { value: '800万', label: '年销售额' },
      { value: '3.2%', label: '降低汇率损失' },
      { value: '25天', label: '资金回笼缩短' },
      { value: '5.3%', label: '闲置资金收益' }
    ],
    background: '江苏某3C电子产品跨境电商企业，年销售额800万元，主要面向欧美市场销售智能配件产品。企业面临汇率波动大、资金回笼慢、闲置资金效率低等典型跨境金融问题。',
    challenges: ['美元与欧元汇率波动频繁，年汇兑损失达3%以上', '应收账款账期长达60-90天，资金周转压力大', '月均闲置资金50万元，仅享受活期存款利率0.3%'],
    solutions: [
      { title: '远期结汇锁汇方案', desc: '针对3个月内应收款项，采用远期结汇工具锁定汇率，覆盖80%的外汇敞口，大幅降低汇率不确定性' },
      { title: '应收账款保理融资', desc: '将优质应收账款转让给保理商，提前回笼资金，账期从75天缩短至10天' },
      { title: '闲置资金分层管理', desc: '将闲置资金按流动性需求分为三档，配置不同期限的保本型理财产品和货币基金' }
    ],
    results: [
      { icon: '📉', value: '3.2%', label: '降低汇率损失' },
      { icon: '⏱️', value: '25天', label: '资金回笼缩短' },
      { icon: '💰', value: '5.3%', label: '闲置资金收益' },
      { icon: '✅', value: '92%', label: '客户满意度' }
    ]
  },
  {
    id: 2, name: '深圳某服饰独立站', emoji: '👗',
    stats: [
      { value: '400万', label: '年销售额' },
      { value: '12%', label: '降低整体税负' },
      { value: '60天', label: '应付账款周期' },
      { value: '2%', label: '供应商融资成本降低' }
    ],
    background: '深圳某服饰跨境电商独立站，年销售额400万元，面向全球销售原创服饰设计。面临供应链资金紧张、税务结构复杂、跨境收款成本高等挑战。',
    challenges: ['供应商付款周期短（30天），但客户回款周期长（60天），资金缺口大', '多国销售导致税务申报复杂，整体税负偏高', '跨境收款手续费高达2.5%，侵蚀利润'],
    solutions: [
      { title: '供应链金融优化', desc: '与金融机构合作，基于订单数据为供应商提供低息融资，应付账款周期延长至60天' },
      { title: '税务结构重组', desc: '利用香港低税率优势设立离岸控股公司，通过转移定价优化整体税务结构' },
      { title: '跨境收款方案优化', desc: '接入多家跨境收款平台比价，选择费率最低方案，综合费率降低至1.2%' }
    ],
    results: [
      { icon: '📊', value: '12%', label: '整体税负降低' },
      { icon: '🔄', value: '60天', label: '应付账款周期' },
      { icon: '💸', value: '2%', label: '融资成本降低' },
      { icon: '📈', value: '18%', label: '利润率提升' }
    ]
  },
  {
    id: 3, name: '厦门某家居跨境企业', emoji: '🏠',
    stats: [
      { value: '300万', label: '年销售额' },
      { value: '18%', label: '资金效率提升' },
      { value: '7.8%', label: '年化收益率' },
      { value: '3', label: '市场覆盖数' }
    ],
    background: '厦门某家居用品跨境电商企业，年销售额300万元，产品销往北美、欧洲、东南亚三个市场。企业面临多币种管理复杂、资金分散效率低、海外投资渠道有限等问题。',
    challenges: ['三个市场三种货币，汇率转换损失累计达2.5%', '各市场资金分散管理，无法统一调配，闲置资金多', '缺乏合规的海外投资渠道，资金利用效率低下'],
    solutions: [
      { title: '多币种资金池建设', desc: '建立跨境双向资金池，实现多币种资金的统一管理和集中调配' },
      { title: 'QDLP境外投资', desc: '通过QDLP额度投资海外债券和REITs市场，年化收益率达7.8%' },
      { title: '自动化汇率管理', desc: '部署智能汇率管理系统，自动选择最优结汇时机，年均降低汇损1.5%' }
    ],
    results: [
      { icon: '🌐', value: '18%', label: '资金效率提升' },
      { icon: '📈', value: '7.8%', label: '年化收益率' },
      { icon: '💱', value: '1.5%', label: '降低汇损' },
      { icon: '🏦', value: '3个', label: '市场覆盖' }
    ]
  }
]

onMounted(() => {
  const id = parseInt(route.query.id) || 1
  caseData.value = allCases.find(c => c.id === id) || null
})
</script>

<style scoped>
.introduce-page { padding: 40px 0; }
.page-nav { margin-bottom: 24px; }
.back-link { color: var(--primary); font-weight: 500; font-size: 14px; }

.case-detail { max-width: 800px; margin: 0 auto; }
.cd-hero { text-align: center; margin-bottom: 32px; }
.cd-icon { font-size: 48px; margin-bottom: 12px; }
.cd-hero h1 { font-size: 1.8rem; font-weight: 700; }

.cd-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 40px; }
.cd-stat { text-align: center; padding: 20px; background: var(--gray-50); border-radius: var(--radius-lg); }
.cd-stat-value { display: block; font-size: 24px; font-weight: 800; color: var(--primary); }
.cd-stat-label { font-size: 13px; color: var(--gray-500); }

.cd-section { margin-bottom: 32px; }
.cd-section h3 { font-size: 18px; font-weight: 700; margin-bottom: 12px; }
.cd-section p { font-size: 15px; color: var(--gray-600); line-height: 1.8; }
.cd-section ul { display: flex; flex-direction: column; gap: 8px; }
.cd-section li {
  font-size: 14px;
  padding: 10px 16px;
  background: var(--gray-50);
  border-radius: var(--radius);
  border-left: 3px solid var(--warning);
}

.solution-card {
  background: var(--gray-50);
  border-radius: var(--radius-lg);
  padding: 20px;
  margin-bottom: 12px;
}
.solution-card h4 { font-size: 15px; font-weight: 600; margin-bottom: 6px; color: var(--primary); }
.solution-card p { font-size: 14px; color: var(--gray-600); line-height: 1.7; }

.results-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.result-item { text-align: center; padding: 20px; background: var(--gray-50); border-radius: var(--radius-lg); }
.r-icon { display: block; font-size: 28px; margin-bottom: 8px; }
.r-value { display: block; font-size: 22px; font-weight: 800; color: var(--secondary); }
.r-label { font-size: 13px; color: var(--gray-500); }

.not-found { text-align: center; padding: 80px 0; }
.not-found p { font-size: 18px; margin-bottom: 16px; }

@media (max-width: 768px) {
  .cd-stats, .results-grid { grid-template-columns: repeat(2, 1fr); }
}
</style>
