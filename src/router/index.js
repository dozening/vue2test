import Vue from 'vue'
import Router from 'vue-router'

// 导入路由组件
import Home from '../views/Home.vue'
import Demo1 from '../views/Demo1.vue'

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
      path: '/demo1',
      name: 'Demo1',
      component: Demo1
    }
  ]
})