<template>
  <div class="demo-container">
    <h3>Vue2 Object.defineProperty 核心局限性演示</h3>

    <!-- 1. 对象新增/删除属性无法检测 -->
    <div class="demo-item">
      <h4>❌ 问题1：对象新增/删除属性无法监听</h4>
      <p>当前用户对象：{{ user }}</p>
 
    <!-- <p>年龄：{{ user.age }}</p> 新增的age属性 -->
      <div>
        <button @click="addPropDirectly">直接新增 age 属性</button>
        <button @click="addPropWithVueSet">用 Vue.set 新增 age 属性</button>
      </div>
      <div style="margin-top: 10px;">
        <button @click="deletePropDirectly">直接删除 name 属性</button>
        <button @click="deletePropWithVueDelete">用 Vue.delete 删除 name 属性</button>
      </div>
    </div>

    <!-- 2. 递归嵌套性能开销 -->
    <div class="demo-item">
      <h4>❌ 问题2：深层嵌套对象的性能开销</h4>
      <p>点击生成不同层级的嵌套对象，观察初始化耗时</p>
      <button @click="createDeepObj(5)">生成5层嵌套对象</button>
      <button @click="createDeepObj(10)">生成10层嵌套对象</button>
      <button @click="createDeepObj(2000)">生成2000层嵌套对象</button>
      <p v-if="initTime">当前嵌套层级：{{ deepLevel }}层 | 初始化耗时：{{ initTime }} 毫秒</p>
      <p v-if="deepObj">对象预览：{{ JSON.stringify(deepObj).substring(0, 80) }}...</p>
    </div>
    
    <div style="margin-top: 30px;">
      <router-link to="/" class="back-link">← 返回首页</router-link>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      // 基础对象（用于演示新增/删除）
      user: { name: "张三", gender: "男" },
      // 深层嵌套对象（用于演示性能）
      deepObj: null,
      deepLevel: 0, // 记录嵌套层级
      initTime: 0   // 记录初始化耗时
    };
  },
  methods: {
    // ========== 问题1：对象新增/删除属性 ==========
    // 1.1 直接新增属性（无法监听，视图不更新）
    addPropDirectly() {
      this.user.age = 25;
      console.log("直接新增age后（控制台能看到）：", this.user);
      // 👉 现象：控制台能看到age，但页面上的user对象不显示age
    },
    // 1.2 用Vue.set新增属性（能监听，视图更新）
    addPropWithVueSet() {
      this.$set(this.user, "age", 25);
      console.log("Vue.set新增age后：", this.user);
      // 👉 现象：页面和控制台都能看到age
    },
    // 1.3 直接删除属性（无法监听，视图不更新）
    deletePropDirectly() {
      delete this.user.name;
      console.log("直接删除name后（控制台能看到）：", this.user);
      // 👉 现象：控制台看不到name，但页面上仍显示name
    },
    // 1.4 用Vue.delete删除属性（能监听，视图更新）
    deletePropWithVueDelete() {
      this.$delete(this.user, "name");
      console.log("Vue.delete删除name后：", this.user);
      // 👉 现象：页面和控制台都看不到name
    },

    // ========== 问题2：递归嵌套性能开销 ==========
    createDeepObj(level) {
      this.deepLevel = level;
      // 记录开始时间
      const startTime = Date.now();
      // 生成指定层级的嵌套对象
      let obj = {};
      let current = obj;
      for (let i = 0; i < level; i++) {
        current.child = { id: i, value: `层级${i}` };
        current = current.child;
      }
      // 将对象赋值给响应式数据（Vue2会递归遍历所有属性）
      this.deepObj = obj;
      // 计算耗时
      this.initTime = Date.now() - startTime;
      console.log(`${level}层嵌套对象初始化耗时：`, this.initTime, "ms");
      // 👉 现象：层级越多，耗时越长（体现递归遍历的性能开销）
    }
  }
};
</script>

<style scoped>
.demo-container {
  padding: 20px;
  font-family: Arial, sans-serif;
}
.demo-item {
  margin: 20px 0;
  padding: 15px;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
}
button {
  margin: 0 5px;
  padding: 6px 12px;
  border: none;
  border-radius: 4px;
  background: #42b983;
  color: white;
  cursor: pointer;
}
button:hover {
  background: #359469;
}
p {
  line-height: 1.6;
  color: #333;
}
.back-link {
  display: inline-block;
  padding: 10px 15px;
  background: #f0f0f0;
  color: #333;
  text-decoration: none;
  border-radius: 4px;
  margin-top: 20px;
}
.back-link:hover {
  background: #e0e0e0;
}
</style>