<template>
  <div class="viewer-page">
    <div class="container">
      <h1>3D模型查看器</h1>
      
      <div class="viewer-controls">
        <div class="control-group">
          <label>选择模型:</label>
          <select v-model="selectedModel" @change="loadModel">
            <option value="">请选择模型</option>
            <option value="duplex">Duplex House</option>
            <option value="office">Office Building</option>
            <option value="warehouse">Warehouse</option>
          </select>
        </div>
        
        <div class="control-group">
          <button @click="resetCamera" class="btn btn-primary">重置视角</button>
          <button @click="toggleWireframe" class="btn btn-primary">线框模式</button>
          <button @click="toggleXray" class="btn btn-primary">X射线模式</button>
        </div>
      </div>

      <div class="viewer-container" ref="viewerContainer">
        <div v-if="!viewer" class="viewer-placeholder">
          <p>请选择一个模型进行加载</p>
        </div>
      </div>

      <div class="viewer-info" v-if="modelInfo">
        <h3>模型信息</h3>
        <div class="info-grid">
          <div class="info-item">
            <strong>模型名称:</strong> {{ modelInfo.name }}
          </div>
          <div class="info-item">
            <strong>对象数量:</strong> {{ modelInfo.objectCount }}
          </div>
          <div class="info-item">
            <strong>材质数量:</strong> {{ modelInfo.materialCount }}
          </div>
          <div class="info-item">
            <strong>纹理数量:</strong> {{ modelInfo.textureCount }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { Viewer, XKTLoaderPlugin, NavCubePlugin, TreeViewPlugin } from '@xeokit/xeokit-sdk'

// 响应式数据
const viewerContainer = ref<HTMLElement>()
const viewer = ref<Viewer | null>(null)
const selectedModel = ref('')
const modelInfo = ref<any>(null)

// 模型配置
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

// 初始化查看器
const initViewer = () => {
  if (!viewerContainer.value) return

  viewer.value = new Viewer({
    canvasId: 'myCanvas',
    transparent: true
  })

  // 添加导航立方体
  const navCubePlugin = new NavCubePlugin(viewer.value, {
    canvasId: 'navCubeCanvas',
    visible: true,
    size: 100,
    corner: 'topLeft'
  })

  // 添加树形视图
  const treeViewPlugin = new TreeViewPlugin(viewer.value, {
    containerElement: document.getElementById('treeViewContainer') || undefined,
    autoExpand: true,
    hierarchy: 'containment'
  })

  // 添加XKT加载器
  const xktLoader = new XKTLoaderPlugin(viewer.value)

  // 监听模型加载完成事件
  xktLoader.on('modelLoaded', (event: any) => {
    console.log('模型加载完成:', event)
    updateModelInfo(event.model)
  })
}

// 加载模型
const loadModel = async () => {
  if (!viewer.value || !selectedModel.value) return

  const config = modelConfigs[selectedModel.value as keyof typeof modelConfigs]
  if (!config) return

  try {
    // 清除现有模型
    viewer.value.scene.clear()
    
    // 加载新模型
    const xktLoader = viewer.value.plugins['XKTLoaderPlugin']
    if (xktLoader) {
      await xktLoader.load({
        id: selectedModel.value,
        src: config.url
      })
    }
  } catch (error) {
    console.error('模型加载失败:', error)
  }
}

// 更新模型信息
const updateModelInfo = (model: any) => {
  if (!model) return

  modelInfo.value = {
    name: modelConfigs[selectedModel.value as keyof typeof modelConfigs]?.name || 'Unknown',
    objectCount: model.objects ? Object.keys(model.objects).length : 0,
    materialCount: model.materials ? Object.keys(model.materials).length : 0,
    textureCount: model.textures ? Object.keys(model.textures).length : 0
  }
}

// 重置相机
const resetCamera = () => {
  if (viewer.value) {
    viewer.value.camera.eye = [10, 10, 10]
    viewer.value.camera.look = [0, 0, 0]
    viewer.value.camera.up = [0, 1, 0]
  }
}

// 切换线框模式
const toggleWireframe = () => {
  if (viewer.value) {
    const scene = viewer.value.scene
    scene.setObjectsVisible(scene.objectIds, true)
    scene.setObjectsXRayed(scene.objectIds, false)
    scene.setObjectsSelected(scene.objectIds, false)
    scene.setObjectsEditable(scene.objectIds, false)
    scene.setObjectsClippable(scene.objectIds, true)
    scene.setObjectsPickable(scene.objectIds, true)
    scene.setObjectsColorize(scene.objectIds, [1, 1, 1])
    scene.setObjectsOpacity(scene.objectIds, 1.0)
    scene.setObjectsWireframe(scene.objectIds, !scene.objects[scene.objectIds[0]]?.wireframe)
  }
}

// 切换X射线模式
const toggleXray = () => {
  if (viewer.value) {
    const scene = viewer.value.scene
    const isXrayed = scene.objects[scene.objectIds[0]]?.xrayed
    scene.setObjectsXRayed(scene.objectIds, !isXrayed)
  }
}

// 生命周期钩子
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
.viewer-page {
  padding: 2rem 0;
}

.viewer-controls {
  display: flex;
  gap: 2rem;
  margin-bottom: 2rem;
  padding: 1rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  flex-wrap: wrap;
}

.control-group {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.control-group label {
  font-weight: 600;
  color: #2c3e50;
}

.control-group select {
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
}

.viewer-container {
  position: relative;
  width: 100%;
  height: 600px;
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
  background-color: #f8f9fa;
  margin-bottom: 2rem;
}

.viewer-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #666;
  font-size: 1.2rem;
}

.viewer-info {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.viewer-info h3 {
  margin-bottom: 1rem;
  color: #2c3e50;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.info-item {
  padding: 0.5rem;
  background-color: #f8f9fa;
  border-radius: 4px;
}

@media (max-width: 768px) {
  .viewer-controls {
    flex-direction: column;
    gap: 1rem;
  }
  
  .control-group {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>

