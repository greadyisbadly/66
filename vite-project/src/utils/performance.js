// 性能优化工具函数

// 预加载指定路由组件
export function preloadRouteComponent(routeName) {
  const components = {
    'home': () => import('../pages/Home.vue'),
    'goods-detail': () => import('../pages/GoodsDetail.vue'),
    'cart': () => import('../pages/Cart.vue'),
    'user': () => import('../pages/User.vue'),
    'login': () => import('../pages/Login.vue'),
    'register': () => import('../pages/Register.vue')
  }
  
  if (components[routeName]) {
    components[routeName]().catch(err => {
      console.warn(`预加载组件失败: ${routeName}`, err)
    })
  }
}

// 防抖函数，优化搜索等操作
export function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// 节流函数，优化滚动等操作
export function throttle(func, limit) {
  let inThrottle
  return function executedFunction(...args) {
    if (!inThrottle) {
      func.apply(this, args)
      inThrottle = true
      setTimeout(() => inThrottle = false, limit)
    }
  }
}

// 图片压缩工具函数
export function compressImage(file, quality = 0.8, maxWidth = 1920) {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    const img = new Image()
    
    img.onload = () => {
      // 计算压缩后的尺寸
      let { width, height } = img
      if (width > maxWidth) {
        height = (height * maxWidth) / width
        width = maxWidth
      }
      
      canvas.width = width
      canvas.height = height
      
      // 绘制并压缩图片
      ctx.drawImage(img, 0, 0, width, height)
      canvas.toBlob(resolve, 'image/jpeg', quality)
    }
    
    img.src = URL.createObjectURL(file)
  })
}

// 内存缓存管理
export class MemoryCache {
  constructor(maxSize = 100) {
    this.cache = new Map()
    this.maxSize = maxSize
  }
  
  set(key, value) {
    if (this.cache.size >= this.maxSize) {
      // 删除最旧的缓存
      const firstKey = this.cache.keys().next().value
      this.cache.delete(firstKey)
    }
    this.cache.set(key, value)
  }
  
  get(key) {
    return this.cache.get(key)
  }
  
  has(key) {
    return this.cache.has(key)
  }
  
  clear() {
    this.cache.clear()
  }
}

// 创建全局缓存实例
export const globalCache = new MemoryCache()