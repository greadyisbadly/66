<!-- 
姓名：施世泽，学号：25230810258，日期：2025/12/26
 -->
<template>
  <router-view />
</template>

<script setup>
import { onMounted } from 'vue'
import { preloadRouteComponent } from './utils/performance.js'

onMounted(() => {
  // 性能监控
  if (window.performance && window.performance.timing) {
    const loadTime = window.performance.timing.loadEventEnd - window.performance.timing.navigationStart
    console.log(`页面加载时间: ${loadTime}ms`)
  }
  
  // 预加载关键路由
  setTimeout(() => {
    preloadRouteComponent('cart')
    preloadRouteComponent('user')
  }, 2000) // 2秒后预加载，不阻塞首屏
})
</script>

<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: Arial, sans-serif; }

/* 优化滚动性能 */
* {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* 图片加载优化 */
img {
  loading: lazy;
}
</style>