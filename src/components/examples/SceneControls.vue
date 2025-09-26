<template>
  <div class="scene-controls">
    <div class="controls-panel">
      <h4>场景控制</h4>
      
      <div class="control-section">
        <h5>选择模式</h5>
        <div class="control-buttons">
          <button 
            @click="setSelectionMode('pick')" 
            :class="['btn', selectionMode === 'pick' ? 'btn-primary' : 'btn-secondary']"
          >
            选择对象
          </button>
          <button 
            @click="setSelectionMode('measure')" 
            :class="['btn', selectionMode === 'measure' ? 'btn-primary' : 'btn-secondary']"
          >
            测量距离
          </button>
        </div>
      </div>
      
      <div class="control-section">
        <h5>显示控制</h5>
        <div class="control-buttons">
          <button @click="toggleWireframe" class="btn btn-primary">线框模式</button>
          <button @click="toggleXray" class="btn btn-primary">X射线</button>
          <button @click="toggleTransparency" class="btn btn-primary">透明模式</button>
        </div>
      </div>
      
      <div class="control-section">
        <h5>颜色控制</h5>
        <div class="color-controls">
          <label>高亮颜色:</label>
          <input 
            type="color" 
            v-model="highlightColor" 
            @change="updateHighlightColor"
          >
          <button @click="clearHighlight" class="btn btn-secondary">清除高亮</button>
        </div>
      </div>
      
      <div class="control-section" v-if="selectedObjects.length > 0">
        <h5>已选择对象 ({{ selectedObjects.length }})</h5>
        <div class="selected-list">
          <div 
            v-for="objectId in selectedObjects" 
            :key="objectId"
            class="selected-item"
          >
            {{ objectId }}
            <button @click="deselectObject(objectId)" class="btn-small">×</button>
          </div>
        </div>
      </div>
    </div>
    
    <div class="viewer-container" ref="viewerContainer">
      <div v-if="!viewer" class="loading-placeholder">
        <p>正在初始化场景控制...</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { Viewer, XKTLoaderPlugin, DistanceMeasurementPlugin } from '@xeokit/xeokit-sdk'

const viewerContainer = ref<HTMLElement>()
const viewer = ref<Viewer | null>(null)
const selectionMode = ref<'pick' | 'measure'>('pick')
const highlightColor = ref('#ff0000')
const selectedObjects = ref<string[]>([])

const initViewer = () => {
  if (!viewerContainer.value) return

  viewer.value = new Viewer({
    canvasId: 'sceneControlsCanvas',
    transparent: true
  })

  // 加载示例模型
  const xktLoader = new XKTLoaderPlugin(viewer.value)
  
  xktLoader.load({
    id: 'duplex',
    src: 'https://xeokit.io/xeokit-sdk/examples/models/xkt/duplex/duplex.xkt'
  }).then(() => {
    console.log('场景控制模型加载完成')
    setupEventListeners()
  }).catch((error) => {
    console.error('模型加载失败:', error)
  })
}

const setupEventListeners = () => {
  if (!viewer.value) return

  const scene = viewer.value.scene
  
  // 监听对象选择事件
  scene.on('objectPicked', (event: any) => {
    if (selectionMode.value === 'pick') {
      const objectId = event.objectId
      if (selectedObjects.value.includes(objectId)) {
        deselectObject(objectId)
      } else {
        selectObject(objectId)
      }
    }
  })
}

const setSelectionMode = (mode: 'pick' | 'measure') => {
  selectionMode.value = mode
  
  if (mode === 'measure' && viewer.value) {
    // 初始化测量工具
    const distanceMeasurement = new DistanceMeasurementPlugin(viewer.value, {
      visible: true
    })
  }
}

const selectObject = (objectId: string) => {
  if (!viewer.value) return
  
  selectedObjects.value.push(objectId)
  viewer.value.scene.setObjectsSelected([objectId], true)
  viewer.value.scene.setObjectsColorize([objectId], [1, 0, 0]) // 红色高亮
}

const deselectObject = (objectId: string) => {
  if (!viewer.value) return
  
  const index = selectedObjects.value.indexOf(objectId)
  if (index > -1) {
    selectedObjects.value.splice(index, 1)
  }
  
  viewer.value.scene.setObjectsSelected([objectId], false)
  viewer.value.scene.setObjectsColorize([objectId], [1, 1, 1]) // 恢复原色
}

const clearHighlight = () => {
  if (!viewer.value) return
  
  selectedObjects.value.forEach(objectId => {
    viewer.value!.scene.setObjectsColorize([objectId], [1, 1, 1])
  })
  selectedObjects.value = []
}

const updateHighlightColor = () => {
  if (!viewer.value) return
  
  // 将十六进制颜色转换为RGB
  const hex = highlightColor.value.replace('#', '')
  const r = parseInt(hex.substr(0, 2), 16) / 255
  const g = parseInt(hex.substr(2, 2), 16) / 255
  const b = parseInt(hex.substr(4, 2), 16) / 255
  
  selectedObjects.value.forEach(objectId => {
    viewer.value!.scene.setObjectsColorize([objectId], [r, g, b])
  })
}

const toggleWireframe = () => {
  if (!viewer.value) return
  
  const scene = viewer.value.scene
  const isWireframe = scene.objects[scene.objectIds[0]]?.wireframe
  scene.setObjectsWireframe(scene.objectIds, !isWireframe)
}

const toggleXray = () => {
  if (!viewer.value) return
  
  const scene = viewer.value.scene
  const isXrayed = scene.objects[scene.objectIds[0]]?.xrayed
  scene.setObjectsXRayed(scene.objectIds, !isXrayed)
}

const toggleTransparency = () => {
  if (!viewer.value) return
  
  const scene = viewer.value.scene
  const currentOpacity = scene.objects[scene.objectIds[0]]?.opacity || 1.0
  const newOpacity = currentOpacity === 1.0 ? 0.5 : 1.0
  scene.setObjectsOpacity(scene.objectIds, newOpacity)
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
.scene-controls {
  display: flex;
  gap: 1rem;
}

.controls-panel {
  width: 300px;
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 8px;
  height: fit-content;
}

.controls-panel h4 {
  margin: 0 0 1rem 0;
  color: #2c3e50;
}

.control-section {
  margin-bottom: 1.5rem;
}

.control-section h5 {
  margin: 0 0 0.5rem 0;
  color: #34495e;
  font-size: 0.9rem;
}

.control-buttons {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.color-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.color-controls label {
  font-size: 0.9rem;
  color: #2c3e50;
}

.color-controls input[type="color"] {
  width: 40px;
  height: 30px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.selected-list {
  max-height: 150px;
  overflow-y: auto;
}

.selected-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.25rem 0.5rem;
  background: white;
  border-radius: 4px;
  margin-bottom: 0.25rem;
  font-size: 0.8rem;
}

.btn-small {
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  cursor: pointer;
  font-size: 0.8rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-small:hover {
  background: #c0392b;
}

.viewer-container {
  flex: 1;
  height: 500px;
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

@media (max-width: 768px) {
  .scene-controls {
    flex-direction: column;
  }
  
  .controls-panel {
    width: 100%;
  }
}
</style>

