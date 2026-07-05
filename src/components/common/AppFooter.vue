<template>
  <footer class="app-footer">
    <div class="footer-inner">
      <div class="footer-main">
        <!-- 左：品牌信息 -->
        <div class="footer-brand">
          <div class="footer-logo">
            <span class="logo-icon">🌐</span>
            <span>跨境贸易综合管理平台</span>
          </div>
          <p class="footer-desc">
            整合区块链溯源、物流智选、智能理财、全球电商、订单预警<br>
            五大核心系统，赋能跨境贸易数字化管理
          </p>
          <div class="contact-info">
            <span>📧 contact@cross-trade.com</span>
            <span>📞 400-888-9999</span>
            <span>📍 中国 · 深圳</span>
          </div>
        </div>

        <!-- 中：链接分组 -->
        <div class="footer-links">
          <div class="link-group" v-for="group in linkGroups" :key="group.title">
            <h4><span class="group-icon">{{ group.icon }}</span> {{ group.title }}</h4>
            <router-link v-for="link in group.links" :key="link.label" :to="link.path">
              <span class="link-arrow">›</span> {{ link.label }}
            </router-link>
          </div>
        </div>

      </div>

      <div class="footer-bottom">
        <p>© 2025 跨境贸易综合管理平台 · All Rights Reserved</p>
      </div>
    </div>

    <!-- 返回顶部按钮 -->
    <Teleport to="body">
      <button
        v-show="showTop"
        class="back-to-top"
        @click="scrollToTop"
        :class="{ visible: showTop }"
        aria-label="返回顶部"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M18 15l-6-6-6 6"/>
        </svg>
      </button>
    </Teleport>
  </footer>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const showTop = ref(false)

function onScroll() {
  showTop.value = window.scrollY > 400
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const linkGroups = [
  {
    icon: '⚙️',
    title: '核心系统',
    links: [
      { label: '区块链溯源', path: '/traceability' },
      { label: '物流智选', path: '/logistics' },
      { label: '理财规划', path: '/finance' }
    ]
  },
  {
    icon: '🧩',
    title: '更多功能',
    links: [
      { label: '茶韵全球网', path: '/tea-global' },
      { label: '订单看板预警', path: '/order-dashboard' },
      { label: '预警数据大屏', path: '/order-dashboard/data' }
    ]
  },
  {
    icon: '📖',
    title: '关于项目',
    links: [
      { label: '项目介绍', path: '/' },
      { label: '技术栈', path: '/' },
      { label: 'GitHub 仓库', path: '/' }
    ]
  }
]

onMounted(() => window.addEventListener('scroll', onScroll))
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.app-footer {
  background: linear-gradient(180deg, #0F172A 0%, #0A0F1E 100%);
  color: var(--gray-300);
  padding: 40px 0 0;
  margin-top: 60px;
  border-top: 1px solid rgba(59, 130, 246, 0.1);
}
.footer-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.footer-main {
  display: flex;
  justify-content: center;
  gap: 80px;
  padding-bottom: 28px;
}

/* ===== 左：品牌 ===== */
.footer-brand {
  flex: 0 0 360px;
}
.footer-logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 18px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 10px;
}
.logo-icon { font-size: 24px; }
.footer-desc {
  font-size: 13px;
  line-height: 1.7;
  color: var(--gray-400);
  margin-bottom: 14px;
}

.contact-info {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 16px;
  margin-bottom: 14px;
  font-size: 12px;
  color: var(--gray-500);
}
.contact-info span {
  display: flex;
  align-items: center;
  gap: 4px;
}

/* ===== 中：链接 ===== */
.footer-links {
  display: flex;
  gap: 32px;
  flex-shrink: 0;
  padding-top: 4px;
}

/* ===== 右：社交 ===== */
.footer-social {
  display: flex;
  flex-direction: column;
  gap: 8px;
  justify-content: center;
  padding-left: 20px;
  border-left: 1px solid rgba(255, 255, 255, 0.08);
}
.link-group h4 {
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 6px;
}
.group-icon { font-size: 14px; }
.link-group a {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: var(--gray-400);
  padding: 4px 0;
  transition: all 0.25s ease;
  text-decoration: none;
}
.link-group a:hover {
  color: #60A5FA;
  transform: translateX(4px);
}
.link-arrow {
  font-size: 14px;
  color: var(--gray-600);
  transition: color 0.25s ease;
}
.link-group a:hover .link-arrow {
  color: #60A5FA;
}

/* ===== 底部 ===== */
.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  padding: 16px 0;
  text-align: center;
  font-size: 12px;
  color: var(--gray-600);
}

/* ===== 返回顶部按钮 ===== */
.back-to-top {
  position: fixed;
  bottom: 36px;
  right: 36px;
  z-index: 9999;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: linear-gradient(135deg, #165DFF, #2563EB);
  color: #fff;
  border: none;
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(22, 93, 255, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transform: translateY(16px);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.back-to-top.visible {
  opacity: 1;
  transform: translateY(0);
}
.back-to-top:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 24px rgba(22, 93, 255, 0.5);
}
.back-to-top svg {
  width: 20px;
  height: 20px;
}

@media (max-width: 900px) {
  .footer-main {
    flex-direction: column;
    gap: 28px;
  }
  .footer-brand {
    flex: none;
    max-width: 100%;
  }
  .footer-links {
    flex-wrap: wrap;
    gap: 24px;
    justify-content: flex-start;
  }
  .back-to-top {
    bottom: 20px;
    right: 20px;
    width: 40px;
    height: 40px;
  }
}
</style>
