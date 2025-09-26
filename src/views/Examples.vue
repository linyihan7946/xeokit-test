<template>
  <div class="examples-page">
    <div class="container">
      <h1>Xeokit 示例</h1>
      
      <div class="examples-grid">
        <div class="example-card" v-for="example in examples" :key="example.id">
          <div class="example-header">
            <h3>{{ example.title }}</h3>
            <span class="example-category">{{ example.category }}</span>
          </div>
          
          <div class="example-description">
            <p>{{ example.description }}</p>
          </div>
          
          <div class="example-features">
            <span 
              v-for="feature in example.features" 
              :key="feature" 
              class="feature-tag"
            >
              {{ feature }}
            </span>
          </div>
          
          <div class="example-actions">
            <button 
              @click="loadExample(example)" 
              class="btn btn-primary"
              :disabled="loading"
            >
              {{ loading && currentExample === example.id ? '加载中...' : '运行示例' }}
            </button>
            <a 
              :href="example.docsUrl" 
              target="_blank" 
              class="btn btn-secondary"
            >
              查看文档
            </a>
          </div>
        </div>
      </div>

      <!-- 示例运行区域 -->
      <div v-if="currentExample" class="example-runner">
        <div class="runner-header">
          <h2>{{ getCurrentExample()?.title }}</h2>
          <button @click="closeExample" class="btn btn-secondary">关闭示例</button>
        </div>
        
        <div class="runner-content">
          <component :is="currentExampleComponent" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import BasicViewer from '../components/examples/BasicViewer.vue'
import ModelLoader from '../components/examples/ModelLoader.vue'
import SceneControls from '../components/examples/SceneControls.vue'

// 响应式数据
const loading = ref(false)
const currentExample = ref<string | null>(null)

// 示例配置
const examples = ref([
  {
    id: 'basic-viewer',
    title: '基础查看器',
    category: '基础',
    description: '创建一个基础的3D模型查看器，包含基本的相机控制和场景渲染。',
    features: ['相机控制', '场景渲染', '基础交互'],
    docsUrl: 'https://xeokit.io/docs/classes/Viewer.html',
    component: 'BasicViewer'
  },
  {
    id: 'model-loader',
    title: '模型加载器',
    category: '加载',
    description: '演示如何加载不同类型的3D模型文件，包括XKT、GLTF等格式。',
    features: ['多格式支持', '异步加载', '进度显示'],
    docsUrl: 'https://xeokit.io/docs/classes/XKTLoaderPlugin.html',
    component: 'ModelLoader'
  },
  {
    id: 'scene-controls',
    title: '场景控制',
    category: '交互',
    description: '展示各种场景控制功能，包括选择、高亮、测量等交互操作。',
    features: ['对象选择', '高亮显示', '测量工具'],
    docsUrl: 'https://xeokit.io/docs/classes/Scene.html',
    component: 'SceneControls'
  },
  {
    id: 'materials-lighting',
    title: '材质与光照',
    category: '渲染',
    description: '演示材质系统和光照效果，包括PBR材质和动态光照。',
    features: ['PBR材质', '动态光照', '阴影效果'],
    docsUrl: 'https://xeokit.io/docs/classes/Material.html',
    component: null
  },
  {
    id: 'clipping-planes',
    title: '裁剪平面',
    category: '高级',
    description: '使用裁剪平面来切割模型，查看内部结构。',
    features: ['动态裁剪', '多平面支持', '实时更新'],
    docsUrl: 'https://xeokit.io/docs/classes/ClippingPlane.html',
    component: null
  },
  {
    id: 'measurement-tools',
    title: '测量工具',
    category: '工具',
    description: '提供距离、角度、面积等测量功能。',
    features: ['距离测量', '角度测量', '面积计算'],
    docsUrl: 'https://xeokit.io/docs/classes/DistanceMeasurement.html',
    component: null
  }
])

// 计算属性
const currentExampleComponent = computed(() => {
  if (!currentExample.value) return null
  
  const example = examples.value.find(e => e.id === currentExample.value)
  if (!example?.component) return null
  
  switch (example.component) {
    case 'BasicViewer':
      return BasicViewer
    case 'ModelLoader':
      return ModelLoader
    case 'SceneControls':
      return SceneControls
    default:
      return null
  }
})

// 方法
const getCurrentExample = () => {
  return examples.value.find(e => e.id === currentExample.value)
}

const loadExample = async (example: any) => {
  if (!example.component) {
    alert('该示例暂未实现，敬请期待！')
    return
  }
  
  loading.value = true
  currentExample.value = example.id
  
  // 模拟加载时间
  setTimeout(() => {
    loading.value = false
  }, 1000)
}

const closeExample = () => {
  currentExample.value = null
}
</script>

<style scoped>
.examples-page {
  padding: 2rem 0;
}

.examples-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.example-card {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  transition: transform 0.3s, box-shadow 0.3s;
}

.example-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}

.example-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
}

.example-header h3 {
  margin: 0;
  color: #2c3e50;
  font-size: 1.3rem;
}

.example-category {
  background: #3498db;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
}

.example-description {
  margin-bottom: 1rem;
  color: #666;
  line-height: 1.6;
}

.example-features {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.feature-tag {
  background: #ecf0f1;
  color: #2c3e50;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
}

.example-actions {
  display: flex;
  gap: 0.5rem;
}

.btn-secondary {
  background-color: #95a5a6;
  color: white;
  text-decoration: none;
  display: inline-block;
  padding: 0.75rem 1.5rem;
  border-radius: 4px;
  border: none;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.3s;
}

.btn-secondary:hover {
  background-color: #7f8c8d;
}

.example-runner {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  margin-top: 2rem;
}

.runner-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #ecf0f1;
}

.runner-header h2 {
  margin: 0;
  color: #2c3e50;
}

.runner-content {
  min-height: 400px;
}

@media (max-width: 768px) {
  .examples-grid {
    grid-template-columns: 1fr;
  }
  
  .example-actions {
    flex-direction: column;
  }
  
  .runner-header {
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
  }
}
</style>

