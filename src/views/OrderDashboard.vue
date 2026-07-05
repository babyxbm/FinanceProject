<template>
  <div class="order-page">
    <!-- Hero -->
    <section class="page-hero">
      <div class="container">
        <h1>📊 订单整合看板预警系统</h1>
        <p>上传Excel订单数据，自动整合生成可视化预警看板，实时监控库存状态</p>
      </div>
    </section>

    <div class="container order-body">
      <!-- 上传区域 -->
      <section class="upload-card">
        <h2>📤 上传订单文件</h2>
        <p class="upload-hint">支持 .xlsx / .xls 格式，可多选，最大 20MB</p>

        <div
          class="drop-area"
          :class="{ 'drag-over': isDragOver }"
          @dragover.prevent="isDragOver = true"
          @dragleave.prevent="isDragOver = false"
          @drop.prevent="handleDrop"
        >
          <div class="drop-icon">☁️</div>
          <p class="drop-text">拖放文件到此处上传</p>
          <p class="drop-or">或</p>
          <button class="btn btn-primary" @click="$refs.fileInput.click()">选择文件</button>
          <input ref="fileInput" type="file" multiple accept=".xlsx,.xls" @change="handleFiles" class="hidden-input">
        </div>

        <!-- 进度条 -->
        <div v-if="uploading" class="progress-section">
          <div class="progress-info">
            <span>上传进度</span>
            <span class="progress-pct">{{ uploadProgress }}%</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" :style="{ width: uploadProgress + '%' }"></div>
          </div>
        </div>

        <!-- 文件列表 -->
        <div v-if="selectedFiles.length" class="file-list">
          <h4>已选择文件：</h4>
          <div class="file-item" v-for="(f, i) in selectedFiles" :key="f.name + f.size">
            <span>📄 {{ f.name }}</span>
            <span class="file-size">{{ formatSize(f.size) }}</span>
            <button class="file-remove" @click="removeFile(i)">✕</button>
          </div>
        </div>

        <!-- 操作按钮 -->
        <div class="upload-actions">
          <button class="btn btn-success btn-lg" :disabled="!selectedFiles.length" @click="processFiles">
            ⚙️ 处理并生成预警表
          </button>
          <router-link
            to="/order-dashboard/data"
            class="btn btn-primary btn-lg"
            :class="{ disabled: !processed }"
            @click.prevent="processed ? undefined : undefined"
            :onclick="processed ? undefined : 'return false'"
          >
            📺 跳转到数据大屏
          </router-link>
        </div>
      </section>

      <!-- 功能介绍 -->
      <section class="features-row">
        <div class="feature-box">
          <div class="fb-icon">📁</div>
          <h3>多文件整合</h3>
          <p>支持上传多个Excel订单文件，自动合并相同商品的订单数据</p>
        </div>
        <div class="feature-box">
          <div class="fb-icon">📈</div>
          <h3>数据可视化</h3>
          <p>通过ECharts看板展示库存状态、安全库存、预警级别</p>
        </div>
        <div class="feature-box">
          <div class="fb-icon">🔔</div>
          <h3>智能预警</h3>
          <p>基于历史数据自动计算安全库存，低于阈值时发出预警</p>
        </div>
      </section>

      <!-- 结果模态框 -->
      <Teleport to="body">
        <div v-if="showModal" class="modal-overlay" @click="showModal = false">
          <div class="modal-box" @click.stop>
            <div class="modal-icon" :class="modalSuccess ? 'success' : 'error'">
              {{ modalSuccess ? '✅' : '❌' }}
            </div>
            <h3>{{ modalTitle }}</h3>
            <p>{{ modalMessage }}</p>
            <div class="modal-actions">
              <button v-if="modalSuccess" class="btn btn-primary" @click="downloadResult">📥 下载预警表</button>
              <button class="btn btn-outline" @click="showModal = false">关闭</button>
            </div>
          </div>
        </div>
      </Teleport>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const isDragOver = ref(false)
const selectedFiles = ref([])
const uploading = ref(false)
const uploadProgress = ref(0)
const processed = ref(false)
const showModal = ref(false)
const modalSuccess = ref(false)
const modalTitle = ref('')
const modalMessage = ref('')

function handleFiles(e) {
  const files = e.target.files || e.dataTransfer?.files
  if (!files) return
  const excelFiles = Array.from(files).filter(f => f.name.endsWith('.xlsx') || f.name.endsWith('.xls'))
  if (!excelFiles.length) {
    showModalMessage(false, '格式错误', '请选择有效的Excel文件（.xlsx或.xls格式）')
    return
  }
  excelFiles.forEach(f => {
    const key = f.name + f.size
    if (!selectedFiles.value.some(s => s.name + s.size === key)) {
      selectedFiles.value.push(f)
    }
  })
}

function handleDrop(e) {
  isDragOver.value = false
  handleFiles({ target: { files: e.dataTransfer.files } })
}

function removeFile(index) {
  selectedFiles.value.splice(index, 1)
}

function formatSize(bytes) {
  if (!bytes) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

function processFiles() {
  if (!selectedFiles.value.length) return
  uploading.value = true
  uploadProgress.value = 0

  const interval = setInterval(() => {
    uploadProgress.value += Math.random() * 30 + 5
    if (uploadProgress.value >= 100) {
      uploadProgress.value = 100
      clearInterval(interval)
      setTimeout(() => {
        uploading.value = false
        processed.value = true
        showModalMessage(true, '处理完成', '订单数据已成功整合，看板预警表已生成。')
      }, 500)
    }
  }, 300)
}

function showModalMessage(success, title, msg) {
  modalSuccess.value = success
  modalTitle.value = title
  modalMessage.value = msg
  showModal.value = true
}

function downloadResult() {
  const url = URL.createObjectURL(new Blob(['模拟预警表数据'], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }))
  const a = document.createElement('a')
  a.href = url
  a.download = `看板预警表_${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.xlsx`
  a.click()
  URL.revokeObjectURL(url)
}
</script>

<style scoped>
.order-page { background: var(--gray-50); min-height: 100vh; }
.page-hero {
  background: linear-gradient(135deg, #0F172A, #1E293B);
  color: #fff;
  padding: 60px 0 48px;
  text-align: center;
}
.page-hero h1 { font-size: 2rem; margin-bottom: 8px; }
.page-hero p { color: var(--gray-400); font-size: 15px; }

.order-body { padding: 40px 0; }

.upload-card {
  background: #fff;
  border-radius: var(--radius-xl);
  padding: 40px;
  box-shadow: var(--shadow-lg);
  max-width: 700px;
  margin: 0 auto 32px;
}
.upload-card h2 { font-size: 20px; font-weight: 700; margin-bottom: 4px; }
.upload-hint { font-size: 14px; color: var(--gray-500); margin-bottom: 24px; }

.drop-area {
  border: 2px dashed var(--gray-300);
  border-radius: var(--radius-lg);
  padding: 40px;
  text-align: center;
  transition: var(--transition);
  cursor: pointer;
}
.drop-area:hover, .drop-area.drag-over {
  border-color: var(--primary);
  background: var(--primary-light);
}
.drop-icon { font-size: 48px; margin-bottom: 12px; }
.drop-text { font-size: 16px; font-weight: 500; margin-bottom: 8px; }
.drop-or { font-size: 13px; color: var(--gray-400); margin-bottom: 16px; }
.hidden-input { display: none; }

.progress-section { margin-top: 24px; }
.progress-info { display: flex; justify-content: space-between; font-size: 14px; margin-bottom: 8px; }
.progress-pct { color: var(--primary); font-weight: 600; }
.progress-track { height: 8px; background: var(--gray-200); border-radius: 4px; overflow: hidden; }
.progress-fill { height: 100%; background: linear-gradient(90deg, var(--primary), var(--secondary)); border-radius: 4px; transition: width 0.3s ease; }

.file-list { margin-top: 24px; }
.file-list h4 { font-size: 14px; margin-bottom: 8px; }
.file-item {
  display: flex; align-items: center; gap: 12px;
  padding: 10px 14px;
  background: var(--gray-50);
  border-radius: var(--radius);
  margin-bottom: 6px;
  font-size: 14px;
}
.file-item span:first-child { flex: 1; }
.file-size { font-size: 12px; color: var(--gray-400); }
.file-remove { background: none; border: none; color: var(--gray-400); cursor: pointer; font-size: 16px; }
.file-remove:hover { color: var(--danger); }

.upload-actions { display: flex; gap: 12px; margin-top: 24px; }
.upload-actions .btn { flex: 1; justify-content: center; }

.features-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  max-width: 900px;
  margin: 0 auto;
}
.feature-box {
  background: #fff;
  border-radius: var(--radius-lg);
  padding: 24px;
  text-align: center;
  border: 1px solid var(--border-color);
  transition: var(--transition);
}
.feature-box:hover { transform: translateY(-4px); box-shadow: var(--shadow-lg); }
.fb-icon { font-size: 36px; margin-bottom: 12px; }
.feature-box h3 { font-size: 16px; font-weight: 600; margin-bottom: 8px; }
.feature-box p { font-size: 13px; color: var(--gray-500); line-height: 1.6; }

/* Modal */
.modal-overlay {
  position: fixed; inset: 0; background: rgba(0,0,0,0.5);
  display: flex; align-items: center; justify-content: center;
  z-index: 3000;
}
.modal-box {
  background: #fff; border-radius: var(--radius-xl);
  padding: 40px; max-width: 420px; width: 90%;
  text-align: center;
}
.modal-icon { font-size: 48px; margin-bottom: 16px; }
.modal-box h3 { font-size: 20px; font-weight: 700; margin-bottom: 8px; }
.modal-box p { color: var(--gray-500); margin-bottom: 24px; }
.modal-actions { display: flex; gap: 12px; justify-content: center; }

@media (max-width: 768px) {
  .features-row { grid-template-columns: 1fr; }
  .upload-actions { flex-direction: column; }
}
</style>
