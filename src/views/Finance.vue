<template>
  <div class="finance-page">
    <!-- Hero -->
    <section class="page-hero">
      <div class="container">
        <h1>💰 跨境电商智能理财规划平台</h1>
        <p>专为跨境电商打造的智能理财规划工具，提供汇率管理、现金流优化、跨境投资一站式方案</p>
      </div>
    </section>

    <!-- 功能卡 -->
    <section class="features-bar">
      <div class="container">
        <div class="features-grid">
          <div class="feature-card" v-for="f in features" :key="f.title">
            <div class="f-icon">{{ f.icon }}</div>
            <h3>{{ f.title }}</h3>
            <p>{{ f.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 理财规划表单 -->
    <section class="planner-section">
      <div class="container">
        <div class="planner-card">
          <div class="planner-tabs">
            <button
              v-for="(tab, idx) in tabs"
              :key="tab.key"
              class="tab-btn"
              :class="{ active: currentTab === idx }"
              @click="currentTab = idx"
            >
              <span class="tab-num">{{ idx + 1 }}</span>
              {{ tab.label }}
            </button>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" :style="{ width: progressPercent + '%' }"></div>
          </div>

          <div class="tab-content">
            <!-- Tab 1: 基础信息 -->
            <div v-if="currentTab === 0" class="tab-panel fade-in">
              <h3>企业基本信息</h3>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">企业类型</label>
                  <select v-model="financeForm.companyType" class="form-select">
                    <option value="">请选择...</option>
                    <option value="b2b">B2B跨境电商</option>
                    <option value="b2c">B2C跨境电商</option>
                    <option value="independent">独立站</option>
                    <option value="hybrid">混合模式</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">总资产（万/人民币）</label>
                  <input v-model.number="financeForm.totalAssets" type="number" class="form-input" placeholder="例如：600">
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">主要出口市场（可多选）</label>
                  <div class="check-grid">
                    <label v-for="m in markets" :key="m.value" class="checkbox-label">
                      <input type="checkbox" v-model="financeForm.markets" :value="m.value">
                      <span>{{ m.label }}</span>
                    </label>
                  </div>
                </div>
                <div class="form-group">
                  <label class="form-label">主要出口模式</label>
                  <select v-model="financeForm.exportModel" class="form-select">
                    <option value="">请选择...</option>
                    <option value="9710">9710（跨境电商B2B直接出口）</option>
                    <option value="9810">9810（跨境电商出口海外仓）</option>
                    <option value="1210">1210（保税跨境贸易电子商务）</option>
                    <option value="0110">0110（一般贸易）</option>
                  </select>
                </div>
              </div>
              <div class="form-actions">
                <button class="btn btn-primary" @click="currentTab = 1">下一步 →</button>
              </div>
            </div>

            <!-- Tab 2: 财务数据 -->
            <div v-if="currentTab === 1" class="tab-panel fade-in">
              <h3>财务数据</h3>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">预计股份额度（万/人民币）</label>
                  <input v-model.number="financeForm.stockQuota" type="number" class="form-input" placeholder="例如：50">
                </div>
                <div class="form-group">
                  <label class="form-label">预计债券额度（万/人民币）</label>
                  <input v-model.number="financeForm.bondQuota" type="number" class="form-input" placeholder="例如：20">
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">是否有融资需求</label>
                  <select v-model="financeForm.hasFinancing" class="form-select">
                    <option value="">请选择...</option>
                    <option value="yes">是</option>
                    <option value="no">否</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">月均闲置资金规模（万/人民币）</label>
                  <input v-model.number="financeForm.idleFunds" type="number" class="form-input" placeholder="例如：10">
                </div>
              </div>
              <div v-if="financeForm.hasFinancing === 'yes'" class="form-group">
                <label class="form-label">预计融资额度（万/人民币）</label>
                <input v-model.number="financeForm.financingAmount" type="number" class="form-input" placeholder="例如：10">
              </div>
              <div class="form-actions between">
                <button class="btn btn-outline" @click="currentTab = 0">← 上一步</button>
                <button class="btn btn-primary" @click="currentTab = 2">下一步 →</button>
              </div>
            </div>

            <!-- Tab 3: 风险偏好 -->
            <div v-if="currentTab === 2" class="tab-panel fade-in">
              <h3>风险偏好与理财目标</h3>
              <div class="form-group">
                <label class="form-label">汇率波动容忍度</label>
                <div class="radio-group">
                  <label v-for="r in riskLevels" :key="r.value" class="radio-label" :class="{ active: financeForm.exchangeRisk === r.value }">
                    <input type="radio" v-model="financeForm.exchangeRisk" :value="r.value" class="hidden-radio">
                    <span>{{ r.label }}</span>
                  </label>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">投资风险偏好</label>
                <div class="risk-grid">
                  <div
                    v-for="(r, idx) in investRisk"
                    :key="r.label"
                    class="risk-option"
                    :class="{ active: financeForm.investRisk === idx }"
                    @click="financeForm.investRisk = idx"
                  >
                    <div class="risk-icon">{{ r.icon }}</div>
                    <p class="risk-name">{{ r.label }}</p>
                    <p class="risk-desc">{{ r.desc }}</p>
                  </div>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">理财主要目标</label>
                <div class="check-grid">
                  <label v-for="g in goals" :key="g.value" class="checkbox-label">
                    <input type="checkbox" v-model="financeForm.goals" :value="g.value">
                    <span>{{ g.label }}</span>
                  </label>
                </div>
              </div>
              <div class="form-actions between">
                <button class="btn btn-outline" @click="currentTab = 1">← 上一步</button>
                <router-link to="/finance/product" class="btn btn-primary btn-lg" @click="saveFinanceData">
                  ✨ 生成规划方案 →
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 成功案例 -->
    <section class="cases-section">
      <div class="container">
        <h2 class="section-title">客户成功案例</h2>
        <p class="section-desc">看看其他跨境电商企业如何通过理财规划实现资金高效管理</p>
        <div class="cases-grid">
          <div class="case-card" v-for="(c, idx) in cases" :key="idx">
            <div class="case-img" :style="{ background: c.bg }">{{ c.emoji }}</div>
            <div class="case-body">
              <h4>{{ c.name }}</h4>
              <p class="case-sales">{{ c.sales }}</p>
              <p class="case-desc">{{ c.desc }}</p>
              <router-link :to="`/finance/introduce?id=${idx + 1}`" class="btn btn-sm btn-outline">查看详情 →</router-link>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const currentTab = ref(0)

const tabs = [
  { key: 'business', label: '基础信息' },
  { key: 'finance', label: '财务数据' },
  { key: 'risk', label: '风险偏好' }
]

const progressPercent = computed(() => {
  return [33, 66, 100][currentTab.value]
})

const features = [
  { icon: '💱', title: '汇率风险管理', desc: '实时监测汇率波动，智能推荐远期合约、外汇期权等对冲工具' },
  { icon: '💰', title: '现金流优化', desc: '应收账款融资、供应链金融解决方案，缩短资金回笼周期' },
  { icon: '🌍', title: '跨境投资', desc: '合规境外投资渠道，个性化资产配置方案' },
  { icon: '📋', title: '税务优化', desc: '利用国际税收协定，优化税务结构，合法降低企业税负' },
  { icon: '🛡️', title: '风险防控', desc: '全方位风险评估与管理，保障企业资产安全' },
  { icon: '📊', title: '数据可视化', desc: '多维度数据分析与可视化报告，直观展示财务状况' }
]

const markets = [
  { value: 'north-america', label: '北美' },
  { value: 'europe', label: '欧洲' },
  { value: 'southeast-asia', label: '东南亚' },
  { value: 'east-asia', label: '东亚' },
  { value: 'middle-east', label: '中东' }
]

const riskLevels = [
  { value: 'low', label: '极低（±1%以内）' },
  { value: 'medium-low', label: '低（±2%以内）' },
  { value: 'medium', label: '中（±3%以内）' },
  { value: 'medium-high', label: '高（±5%以内）' },
  { value: 'high', label: '极高（±5%以上）' }
]

const investRisk = [
  { icon: '🛡️', label: '保守型', desc: '低风险低收益' },
  { icon: '⚖️', label: '稳健型', desc: '中低风险中收益' },
  { icon: '🎯', label: '平衡型', desc: '中风险中高收益' },
  { icon: '📈', label: '成长型', desc: '中高风险高收益' },
  { icon: '🚀', label: '进取型', desc: '高风险高收益' }
]

const goals = [
  { value: 'exchange-risk-control', label: '控制汇率风险' },
  { value: 'cash-flow-improvement', label: '改善现金流' },
  { value: 'tax-optimization', label: '税务优化' },
  { value: 'idle-funds-investment', label: '闲置资金增值' },
  { value: 'risk-prevention', label: '风险防控' }
]

const financeForm = reactive({
  companyType: '',
  totalAssets: '',
  markets: [],
  exportModel: '',
  stockQuota: '',
  bondQuota: '',
  hasFinancing: '',
  financingAmount: '',
  idleFunds: '',
  exchangeRisk: 'medium',
  investRisk: 2,
  goals: []
})

const cases = [
  { name: '江苏某3C跨境电商', sales: '年销售额：800万元', desc: '通过汇率对冲策略，降低汇率波动损失3.2%；资金回笼周期缩短25天', bg: '#E8F0FF', emoji: '📱' },
  { name: '深圳某服饰独立站', sales: '年销售额：400万元', desc: '供应链金融方案，应付账款周期延长至60天，整体税负下降12%', bg: '#E0F7F0', emoji: '👗' },
  { name: '厦门某家居跨境企业', sales: '年销售额：300万元', desc: '建立多币种资金池，资金使用效率提升18%，年化收益率达7.8%', bg: '#FFF3E8', emoji: '🏠' }
]

function saveFinanceData() {
  localStorage.setItem('financeFormData', JSON.stringify({ ...financeForm }))
}
</script>

<style scoped>
.finance-page { background: var(--gray-50); }
.page-hero {
  background: linear-gradient(135deg, #0F172A, #1E293B);
  color: #fff;
  padding: 60px 0 48px;
  text-align: center;
}
.page-hero h1 { font-size: 2rem; margin-bottom: 8px; }
.page-hero p { color: var(--gray-400); font-size: 15px; }

.features-bar { padding: 48px 0; }
.features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; }
.feature-card {
  background: #fff;
  border-radius: var(--radius-lg);
  padding: 24px;
  text-align: center;
  border: 1px solid var(--border-color);
  transition: var(--transition);
}
.feature-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-lg); }
.f-icon { font-size: 32px; margin-bottom: 12px; }
.feature-card h3 { font-size: 15px; font-weight: 600; margin-bottom: 6px; }
.feature-card p { font-size: 13px; color: var(--gray-500); line-height: 1.6; }

/* Planner */
.planner-section { padding-bottom: 60px; }
.planner-card {
  background: #fff;
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-xl);
  overflow: hidden;
}
.planner-tabs { display: flex; border-bottom: 1px solid var(--border-color); }
.tab-btn {
  flex: 1;
  padding: 16px;
  font-size: 14px;
  font-weight: 500;
  color: var(--gray-500);
  background: none;
  border: none;
  cursor: pointer;
  transition: var(--transition);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-bottom: 2px solid transparent;
}
.tab-btn:hover { color: var(--primary); background: var(--gray-50); }
.tab-btn.active { color: var(--primary); border-bottom-color: var(--primary); }
.tab-num {
  width: 24px; height: 24px;
  border-radius: 50%;
  background: var(--gray-200);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
}
.tab-btn.active .tab-num { background: var(--primary); color: #fff; }

.progress-bar { height: 4px; background: var(--gray-200); }
.progress-fill { height: 100%; background: linear-gradient(90deg, var(--primary), var(--secondary)); transition: width 0.4s ease; }

.tab-content { padding: 32px; }
.tab-panel h3 { font-size: 20px; font-weight: 700; margin-bottom: 24px; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 16px; }
.form-group { margin-bottom: 16px; }
.form-actions { display: flex; gap: 12px; margin-top: 24px; }
.form-actions.between { justify-content: space-between; }

.check-grid { display: flex; flex-wrap: wrap; gap: 8px; }
.checkbox-label {
  display: flex; align-items: center; gap: 6px;
  padding: 8px 14px;
  border: 1.5px solid var(--gray-200);
  border-radius: var(--radius);
  cursor: pointer;
  font-size: 14px;
  transition: var(--transition);
}
.checkbox-label:hover { border-color: var(--primary); }

.radio-group { display: flex; gap: 8px; flex-wrap: wrap; }
.radio-label {
  padding: 8px 16px;
  border: 1.5px solid var(--gray-200);
  border-radius: var(--radius);
  cursor: pointer;
  font-size: 14px;
  transition: var(--transition);
}
.radio-label.active, .radio-label:hover { border-color: var(--primary); background: var(--primary-light); }
.hidden-radio { display: none; }

.risk-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 12px; }
.risk-option {
  border: 2px solid var(--gray-200);
  border-radius: var(--radius-lg);
  padding: 20px 12px;
  text-align: center;
  cursor: pointer;
  transition: var(--transition);
}
.risk-option:hover { border-color: var(--primary); transform: translateY(-2px); }
.risk-option.active { border-color: var(--primary); background: var(--primary-light); }
.risk-icon { font-size: 28px; margin-bottom: 8px; }
.risk-name { font-weight: 600; font-size: 14px; margin-bottom: 4px; }
.risk-desc { font-size: 12px; color: var(--gray-500); }

/* Cases */
.cases-section { padding: 60px 0; background: #fff; }
.section-title { text-align: center; font-size: 1.8rem; font-weight: 700; margin-bottom: 8px; }
.section-desc { text-align: center; color: var(--gray-500); margin-bottom: 40px; }
.cases-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.case-card {
  border: 1px solid var(--border-color);
  border-radius: var(--radius-xl);
  overflow: hidden;
  transition: var(--transition);
}
.case-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-lg); }
.case-img {
  height: 180px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
}
.case-body { padding: 20px; }
.case-body h4 { font-size: 16px; font-weight: 600; margin-bottom: 4px; }
.case-sales { font-size: 13px; color: var(--gray-500); margin-bottom: 8px; }
.case-desc { font-size: 14px; color: var(--gray-600); line-height: 1.6; margin-bottom: 12px; }

@media (max-width: 768px) {
  .form-row { grid-template-columns: 1fr; }
  .risk-grid { grid-template-columns: repeat(3, 1fr); }
  .cases-grid { grid-template-columns: 1fr; }
  .planner-tabs .tab-btn { font-size: 13px; padding: 12px 8px; }
}
</style>
