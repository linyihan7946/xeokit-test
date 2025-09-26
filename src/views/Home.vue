<template>
  <div class="home">
    <div class="container">
      <div class="hero">
        <h1>欢迎使用 Xeokit Vue3 学习项目</h1>
        <p class="hero-description">
          这是一个基于 Vue3 + TypeScript + Xeokit 的3D模型查看器学习项目。
          您可以通过这个项目学习如何使用 Xeokit SDK 来构建强大的3D应用程序。
        </p>
        <div class="hero-actions">
          <router-link to="/viewer" class="btn btn-primary">开始使用查看器</router-link>
          <router-link to="/examples" class="btn btn-success">查看示例</router-link>
        </div>
      </div>

      <div class="features">
        <h2>项目特性</h2>
        <div class="feature-grid">
          <div class="card">
            <h3>🚀 Vue3 + TypeScript</h3>
            <p>使用最新的 Vue3 Composition API 和 TypeScript 构建现代化的用户界面</p>
          </div>
          <div class="card">
            <h3>📦 Xeokit SDK</h3>
            <p>集成强大的 Xeokit 3D引擎，支持多种3D模型格式和高级渲染功能</p>
          </div>
          <div class="card">
            <h3>🎨 响应式设计</h3>
            <p>完全响应式的用户界面，适配各种设备和屏幕尺寸</p>
          </div>
          <div class="card">
            <h3>📚 学习友好</h3>
            <p>包含详细的示例和文档，帮助您快速上手 Xeokit 开发</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// 首页逻辑
</script>

<style scoped>
.home {
  padding: 2rem 0;
}

.hero {
  text-align: center;
  padding: 4rem 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 12px;
  margin-bottom: 3rem;
}

.hero h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
  font-weight: 700;
}

.hero-description {
  font-size: 1.2rem;
  margin-bottom: 2rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  opacity: 0.9;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.features h2 {
  text-align: center;
  margin-bottom: 2rem;
  font-size: 2.5rem;
  color: #2c3e50;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
}

.feature-grid .card {
  text-align: center;
  transition: transform 0.3s, box-shadow 0.3s;
}

.feature-grid .card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}

.feature-grid h3 {
  margin-bottom: 1rem;
  color: #2c3e50;
}

@media (max-width: 768px) {
  .hero h1 {
    font-size: 2rem;
  }
  
  .hero-description {
    font-size: 1rem;
  }
  
  .hero-actions {
    flex-direction: column;
    align-items: center;
  }
}
</style>

