# Vue2 学习示例项目

## 项目介绍

本项目是一个专注于 Vue2 核心原理和特性学习的示例工程，通过多个独立的 demo 展示 Vue2 的各种使用场景和技术细节。项目采用模块化结构设计，便于后续扩展和维护。

## 技术栈

- **Vue**：2.6.11
- **Vue Router**：3.6.5
- **Babel**：7.x
- **Yarn**：包管理工具

## 项目结构

```
vue2test/
├── public/             # 静态资源目录
│   ├── favicon.ico     # 网站图标
│   └── index.html      # HTML 模板
├── src/                # 源代码目录
│   ├── assets/         # 资源文件
│   │   └── logo.png    # 项目 logo
│   ├── components/     # 公共组件
│   ├── views/          # 页面视图
│   │   ├── Home.vue    # 首页菜单
│   │   └── Demo1.vue   # 示例页面
│   ├── router/         # 路由配置
│   │   └── index.js    # 路由定义
│   ├── App.vue         # 根组件
│   └── main.js         # 入口文件
├── .gitignore          # Git 忽略文件
├── babel.config.js     # Babel 配置
├── package.json        # 项目配置
├── README.md           # 项目说明
└── yarn.lock           # 依赖版本锁定
```

## 快速开始

### 环境要求

- Node.js >= 10.0.0
- Yarn >= 1.0.0

### 安装依赖

```bash
# 使用 Yarn 安装依赖
yarn install

# 或使用 npm
npm install
```

### 开发模式运行

```bash
# 启动开发服务器
yarn serve

# 或使用 npm
npm run serve
```

启动后，浏览器访问：http://localhost:8080

### 构建生产版本

```bash
# 构建生产版本
yarn build

# 或使用 npm
npm run build
```

构建产物将输出到 `dist` 目录。

## 示例说明

### 首页菜单

- **基础语法**：Vue2 核心语法和指令使用
- **组件通信**：父子组件、兄弟组件间的通信方式
- **高级特性**：混入、自定义指令、过滤器等

### 已实现的示例

1. **Demo 1: Object.defineProperty 局限性**
   - 展示直接添加/删除属性无法触发响应式更新
   - 演示 Vue.set 和 Vue.delete 的使用方法
   - 说明深层嵌套对象的性能开销

## 学习要点

1. **响应式原理**：理解 Vue2 基于 Object.defineProperty 的响应式实现
2. **路由管理**：掌握 Vue Router 的基本配置和使用
3. **组件化开发**：学习 Vue 组件的设计和通信方式
4. **性能优化**：了解 Vue2 中的性能瓶颈和优化策略

## 扩展指南

### 添加新示例

1. 在 `src/views/` 目录下创建新的 Vue 组件
2. 在 `src/router/index.js` 中添加对应的路由配置
3. 在 `src/views/Home.vue` 中添加新示例的菜单链接

### 路由配置示例

```javascript
// src/router/index.js
import Vue from 'vue'
import Router from 'vue-router'

// 导入组件
import Home from '../views/Home.vue'
import NewDemo from '../views/NewDemo.vue'

Vue.use(Router)

export default new Router({
  mode: 'history',
  base: process.env.BASE_URL,
  routes: [
    {
      path: '/',
      name: 'Home',
      component: Home
    },
    {
      path: '/new-demo',
      name: 'NewDemo',
      component: NewDemo
    }
  ]
})
```

## 注意事项

1. **Vue2 响应式局限**：直接添加对象属性不会触发响应式更新，需使用 Vue.set
2. **路由管理**：当示例页面增多时，建议使用路由懒加载优化性能
3. **代码规范**：遵循 Vue 官方推荐的代码风格和最佳实践

## 参考资料

- [Vue2 官方文档](https://v2.vuejs.org/v2/guide/)
- [Vue Router 官方文档](https://v2.router.vuejs.org/)
- [Vue 源码解析](https://github.com/vuejs/vue)

## 许可证

MIT

