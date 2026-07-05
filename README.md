# 🌐 跨境贸易综合管理平台

> 一个整合五大核心系统的跨境贸易数字化管理平台，适合作为简历项目展示

## 📋 项目简介

本项目将 **5 个独立的静态业务系统** 整合重构为统一的 **Vue 3 单页应用**，覆盖跨境贸易全链路管理场景。支持响应式布局、路由导航、数据可视化展示。

## 🏗️ 技术栈

| 技术 | 用途 |
|------|------|
| **Vue 3** (Composition API) | 前端框架 |
| **Vite 6** | 构建工具 |
| **Vue Router 4** (Hash 模式) | 路由管理 |
| **Pinia** | 状态管理 |
| **ECharts 5** | 数据可视化大屏 |
| **Chart.js** (通过 CDN) | 理财概览图表 |

## 🚀 五大系统

| # | 系统名称 | 说明 |
|---|---------|------|
| 🔍 | **茶叶区块链溯源平台** | 溯源码查询、全链路时间轴展示、质量认证、查询记录 |
| 🚚 | **茶路通物流智选系统** | 多维度参数输入、智能匹配物流方案、方案对比推荐 |
| 💰 | **跨境电商智能理财规划平台** | 三步式理财规划表单、汇率/投资/税务优化方案、成功案例 |
| 🍃 | **茶韵全球货盘网** | 海外仓商品展示、多维度筛选排序、购物车管理、商品详情 |
| 📊 | **订单整合看板预警系统** | Excel 文件拖拽上传、ECharts 数据大屏、库存预警分析 |

## 🛠️ 本地运行

```bash
# 克隆项目
cd financeProject

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览构建结果
npm run preview
```

## 🌍 部署到 GitHub Pages

1. 在 GitHub 创建仓库并推送代码
2. 项目已配置 `base: './'`，支持子路径部署
3. 或使用命令：`npm run deploy`

## 📁 项目结构

```
financeProject/
├── public/
├── src/
│   ├── assets/styles/     # 全局样式
│   ├── components/common/ # AppHeader, AppFooter
│   ├── router/            # 路由配置（11个路由）
│   ├── stores/            # Pinia 状态管理（购物车）
│   ├── views/             # 页面视图
│   │   ├── Home.vue               # 首页门户
│   │   ├── Traceability.vue       # 溯源平台
│   │   ├── Logistics.vue          # 物流智选
│   │   ├── Finance.vue            # 理财规划
│   │   ├── FinanceProduct.vue     # 理财方案
│   │   ├── FinanceIntroduce.vue   # 成功案例
│   │   ├── TeaGlobal.vue          # 茶韵全球网
│   │   ├── TeaCart.vue            # 购物车
│   │   ├── TeaDetail.vue          # 商品详情
│   │   ├── OrderDashboard.vue     # 订单看板
│   │   └── OrderData.vue          # 数据大屏
│   ├── App.vue            # 根组件
│   └── main.js            # 入口文件
├── index.html
├── vite.config.js
└── package.json
```

## ✨ 特色亮点

- **响应式设计**：完美适配桌面端和移动端
- **页面过渡动画**：Vue Transition 驱动的流畅页面切换
- **统一导航**：顶部导航栏 + 页脚，任意页面间跳转
- **数据持久化**：localStorage 存储购物车、查询记录、表单数据
- **大屏可视化**：ECharts 深色主题数据看板，粒子动画背景
- **交互反馈**：加载状态、表单验证、成功/错误提示

## 📝 竞赛说明

本项目为 [填写竞赛名称] 参赛作品，展示了跨境贸易领域的全链路数字化解决方案。
