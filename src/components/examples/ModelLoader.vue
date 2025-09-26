<template>
  <div class="model-loader">
    <div class="loader-controls">
      <h4>模型加载器</h4>
      <div class="model-selection">
        <label>选择模型:</label>
        <select v-model="selectedModel" @change="loadSelectedModel">
          <option value="">请选择模型</option>
          <option value="duplex">Duplex House</option>
          <option value="office">Office Building</option>
          <option value="warehouse">Warehouse</option>
        </select>
      </div>
      
      <div class="loading-status" v-if="loading">
        <p>正在加载模型...</p>
        <div class="progress-bar">
          <div class="progress-fill" :style="{ width: progress + '%' }"></div>
        </div>
      </div>
    </div>
    
    <div class="viewer-container" ref="viewerContainer">
      <div v-if="!viewer" class="loading-placeholder">
        <p>查看器未初始化</p>
      </div>
    </div>
    
    <div class="model-info" v-if="modelInfo">
      <h4>模型信息</h4>
      <div class="info-grid">
        <div class="info-item">
          <strong>名称:</strong> {{ modelInfo.name }}
        </div>
        <div class="info-item">
          <strong>对象数:</strong> {{ modelInfo.objectCount }}
        </div>
        <div class="info-item">
          <strong>材质数:</strong> {{ modelInfo.materialCount }}
        </div>
        <div class="info-item">
          <strong>纹理数:</strong> {{ modelInfo.textureCount }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { Viewer, XKTLoaderPlugin } from '@xeokit/xeokit-sdk'

const viewerContainer = ref<HTMLElement>()
const viewer = ref<Viewer | null>(null)
const selectedModel = ref('')
const loading = ref(false)
const progress = ref(0)
const modelInfo = ref<any>(null)

const modelConfigs = {
  duplex: {
    name: 'Duplex House',
    url: 'https://xeokit.io/xeokit-sdk/examples/models/xkt/duplex/duplex.xkt'
  },
  office: {
    name: 'Office Building',
    url: 'https://xeokit.io/xeokit-sdk/examples/models/xkt/office/office.xkt'
  },
  warehouse: {
    name: 'Warehouse',
    url: 'https://xeokit.io/xeokit-sdk/examples/models/xkt/warehouse/warehouse.xkt'
  }
}

const initViewer = () => {
  if (!viewerContainer.value) return

  viewer.value = new Viewer({
    canvasId: 'modelLoaderCanvas',
    transparent: true
  })
}

const loadSelectedModel = async () => {
  if (!viewer.value || !selectedModel.value) return

  const config = modelConfigs[selectedModel.value as keyof typeof modelConfigs]
  if (!config) return

  loading.value = true
  progress.value = 0

  try {
    // 清除现有模型
    viewer.value.scene.clear()
    
    // 创建加载器
    const xktLoader = new XKTLoaderPlugin(viewer.value)
    
    // 监听加载进度
    xktLoader.on('loadProgress', (event: any) => {
      progress.value = Math.round((event.loaded / event.total) * 100)
    })
    
    // 监听加载完成
    xktLoader.on('modelLoaded', (event: any) => {
      console.log('模型加载完成:', event)
      updateModelInfo(event.model)
      loading.value = false
    })
    
    // 开始加载
    await xktLoader.load({
      id: selectedModel.value,
      src: config.url
    })
    
  } catch (error) {
    console.error('模型加载失败:', error)
    loading.value = false
  }
}

const updateModelInfo = (model: any) => {
  if (!model) return

  modelInfo.value = {
    name: modelConfigs[selectedModel.value as keyof typeof modelConfigs]?.name || 'Unknown',
    objectCount: model.objects ? Object.keys(model.objects).length : 0,
    materialCount: model.materials ? Object.keys(model.materials).length : 0,
    textureCount: model.textures ? Object.keys(model.textures).length : 0
  }
}

onMounted(() => {
  initViewer()
})

onUnmounted(() => {
  if (viewer.value) {
    viewer.value.destroy()
  }
})
</script>

<style scoped>
.model-loader {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.loader-controls {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 8px;
}

.loader-controls h4 {
  margin: 0 0 1rem 0;
  color: #2c3e50;
}

.model-selection {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.model-selection label {
  font-weight: 600;
  color: #2c3e50;
}

.model-selection select {
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
}

.loading-status {
  margin-top: 1rem;
}

.progress-bar {
  width: 100%;
  height: 8px;
  background-color: #ecf0f1;
  border-radius: 4px;
  overflow: hidden;
  margin-top: 0.5rem;
}

.progress-fill {
  height: 100%;
  background-color: #3498db;
  transition: width 0.3s ease;
}

.viewer-container {
  width: 100%;
  height: 400px;
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
  background-color: #f8f9fa;
}

.loading-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #666;
}

.model-info {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 8px;
}

.model-info h4 {
  margin: 0 0 1rem 0;
  color: #2c3e50;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 0.5rem;
}

.info-item {
  padding: 0.5rem;
  background: white;
  border-radius: 4px;
  font-size: 0.9rem;
}
</style>

