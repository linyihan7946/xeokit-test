<template>
  <div class="basic-viewer">
    <div class="viewer-container" ref="viewerContainer">
      <div v-if="!viewer" class="loading-placeholder">
        <p>正在初始化查看器...</p>
      </div>
    </div>
    
    <div class="controls">
      <h4>基础控制</h4>
      <div class="control-buttons">
        <button @click="resetCamera" class="btn btn-primary">重置视角</button>
        <button @click="toggleWireframe" class="btn btn-primary">线框模式</button>
        <button @click="toggleXray" class="btn btn-primary">X射线</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { Viewer, XKTLoaderPlugin } from '@xeokit/xeokit-sdk'

const viewerContainer = ref<HTMLElement>()
const viewer = ref<Viewer | null>(null)

const initViewer = () => {
  if (!viewerContainer.value) return

  viewer.value = new Viewer({
    canvasId: 'basicViewerCanvas',
    transparent: true
  })

  // 加载示例模型
  const xktLoader = new XKTLoaderPlugin(viewer.value)
  
  xktLoader.load({
    id: 'duplex',
    src: 'https://xeokit.io/xeokit-sdk/examples/models/xkt/duplex/duplex.xkt'
  }).then(() => {
    console.log('基础查看器模型加载完成')
  }).catch((error) => {
    console.error('模型加载失败:', error)
  })
}

const resetCamera = () => {
  if (viewer.value) {
    viewer.value.camera.eye = [10, 10, 10]
    viewer.value.camera.look = [0, 0, 0]
    viewer.value.camera.up = [0, 1, 0]
  }
}

const toggleWireframe = () => {
  if (viewer.value) {
    const scene = viewer.value.scene
    const isWireframe = scene.objects[scene.objectIds[0]]?.wireframe
    scene.setObjectsWireframe(scene.objectIds, !isWireframe)
  }
}

const toggleXray = () => {
  if (viewer.value) {
    const scene = viewer.value.scene
    const isXrayed = scene.objects[scene.objectIds[0]]?.xrayed
    scene.setObjectsXRayed(scene.objectIds, !isXrayed)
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
.basic-viewer {
  display: flex;
  flex-direction: column;
  gap: 1rem;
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

.controls {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 8px;
}

.controls h4 {
  margin: 0 0 1rem 0;
  color: #2c3e50;
}

.control-buttons {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}
</style>

