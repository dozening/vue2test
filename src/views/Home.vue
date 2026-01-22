<template>
  <div class="home">
    <h1>Vue2 学习 Demo</h1>
    <div class="menu-container">
      <div class="menu-section">
        <h2>基础语法</h2>
        <ul>
          <li><router-link to="/demo1">Demo 1: Object.defineProperty 局限性</router-link></li>
          <li><router-link to="/demo2">Demo 2: 指令使用</router-link></li>
          <li><router-link to="/demo3">Demo 3: 计算属性与监听器</router-link></li>
        </ul>
      </div>
      <div class="menu-section">
        <h2>组件通信</h2>
        <ul>
          <li><router-link to="/demo4">Demo 4: Props 传值</router-link></li>
          <li><router-link to="/demo5">Demo 5: 事件触发</router-link></li>
          <li><router-link to="/demo6">Demo 6: 插槽使用</router-link></li>
        </ul>
      </div>
      <div class="menu-section">
        <h2>高级特性</h2>
        <ul>
          <li><router-link to="/demo7">Demo 7: 混入 (Mixin)</router-link></li>
          <li><router-link to="/demo8">Demo 8: 自定义指令</router-link></li>
          <li><router-link to="/demo9">Demo 9: 过滤器</router-link></li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Home'
}
</script>

<style scoped>
.home {
  padding: 20px;
}

.menu-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 30px;
  margin-top: 30px;
}

.menu-section {
  background: #f5f5f5;
  padding: 20px;
  border-radius: 8px;
  min-width: 250px;
  text-align: left;
}

.menu-section h2 {
  margin-top: 0;
  color: #42b983;
  font-size: 18px;
  margin-bottom: 15px;
}

.menu-section ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.menu-section li {
  margin-bottom: 10px;
}

.menu-section a {
  color: #333;
  text-decoration: none;
  display: block;
  padding: 8px 12px;
  border-radius: 4px;
  transition: all 0.3s ease;
}

.menu-section a:hover {
  background: #e0e0e0;
  color: #42b983;
}
</style>