# Xeokit Vue3 学习项目

这是一个基于 Vue3 + TypeScript + Xeokit 的3D模型查看器学习项目，帮助您快速上手 Xeokit SDK 开发。

## 🚀 项目特性

- **Vue3 + TypeScript**: 使用最新的 Vue3 Composition API 和 TypeScript
- **Xeokit SDK**: 集成强大的 Xeokit 3D引擎
- **响应式设计**: 完全响应式的用户界面
- **丰富示例**: 包含多个实用的3D场景示例
- **学习友好**: 详细的代码注释和文档

## 📦 技术栈

- **前端框架**: Vue 3.4+
- **开发语言**: TypeScript
- **3D引擎**: Xeokit SDK 2.6+
- **构建工具**: Vite
- **路由**: Vue Router 4
- **状态管理**: Pinia
- **代码规范**: ESLint

## 🛠️ 安装和运行

### 环境要求

- Node.js 16+ (推荐 18+)
- npm 或 yarn

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:3000 查看项目

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 📁 项目结构

```
xeokit-vue-app/
├── public/                 # 静态资源
│   └── models/            # 3D模型文件
├── src/
│   ├── components/        # Vue组件
│   │   └── examples/      # 示例组件
│   ├── views/            # 页面组件
│   ├── router/           # 路由配置
│   ├── stores/           # Pinia状态管理
│   ├── App.vue           # 根组件
│   ├── main.ts           # 入口文件
│   └── style.css         # 全局样式
├── index.html            # HTML模板
├── package.json          # 项目配置
├── tsconfig.json         # TypeScript配置
├── vite.config.ts        # Vite配置
└── README.md            # 项目文档
```

## 🎯 功能模块

### 1. 首页 (Home)
- 项目介绍和特性展示
- 快速导航到各个功能模块

### 2. 3D查看器 (Viewer)
- 基础3D模型查看功能
- 模型加载和切换
- 相机控制（旋转、缩放、平移）
- 显示模式切换（线框、X射线等）

### 3. 示例集合 (Examples)
- **基础查看器**: 最简单的3D查看器实现
- **模型加载器**: 演示不同格式模型的加载
- **场景控制**: 对象选择、高亮、测量等交互功能
- **材质与光照**: PBR材质和动态光照效果
- **裁剪平面**: 模型切割和内部查看
- **测量工具**: 距离、角度、面积测量

## 🔧 核心组件

### XeokitViewer 组件
```typescript
// 基础查看器组件
import { Viewer, XKTLoaderPlugin } from '@xeokit/xeokit-sdk'

const viewer = new Viewer({
  canvasId: 'myCanvas',
  transparent: true
})
```

### 模型加载
```typescript
const xktLoader = new XKTLoaderPlugin(viewer)

xktLoader.load({
  id: 'modelId',
  src: 'path/to/model.xkt'
})
```

### 场景控制
```typescript
// 对象选择和高亮
scene.setObjectsSelected([objectId], true)
scene.setObjectsColorize([objectId], [1, 0, 0])

// 显示模式切换
scene.setObjectsWireframe([objectId], true)
scene.setObjectsXRayed([objectId], true)
```

## 📚 学习资源

### Xeokit 官方文档
- [Xeokit SDK 文档](https://xeokit.io/docs/)
- [API 参考](https://xeokit.io/docs/api/)
- [示例集合](https://xeokit.io/xeokit-sdk/examples/)

### 支持的模型格式
- **XKT**: Xeokit原生格式，Web优化
- **GLTF/GLB**: 标准3D模型格式
- **IFC**: 建筑信息模型
- **LAS**: 点云数据

### 常用插件
- `XKTLoaderPlugin`: XKT模型加载
- `GLTFLoaderPlugin`: GLTF模型加载
- `NavCubePlugin`: 导航立方体
- `TreeViewPlugin`: 树形视图
- `DistanceMeasurementPlugin`: 距离测量

## 🎨 自定义开发

### 添加新的示例
1. 在 `src/components/examples/` 创建新组件
2. 在 `src/views/Examples.vue` 中注册
3. 更新示例配置

### 添加新的模型
1. 将模型文件放入 `public/models/`
2. 更新模型配置对象
3. 测试加载和显示

### 自定义样式
- 全局样式: `src/style.css`
- 组件样式: 使用 `<style scoped>`
- 响应式设计: 使用CSS Grid和Flexbox

## 🐛 常见问题

### Q: 模型加载失败
A: 检查模型文件路径和格式，确保文件可以通过HTTP访问

### Q: 性能问题
A: 对于大型模型，考虑使用LOD（细节层次）或模型压缩

### Q: 浏览器兼容性
A: Xeokit需要支持WebGL的现代浏览器

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📞 联系方式

如有问题，请通过以下方式联系：
- 提交 GitHub Issue
- 查看 Xeokit 官方文档
- 参考示例代码

---

**开始您的 Xeokit 学习之旅吧！** 🎉

