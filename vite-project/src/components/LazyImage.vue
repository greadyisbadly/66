<template>
  <div ref="imageContainer" class="lazy-image-container">
    <img 
      v-if="isIntersecting"
      :src="src" 
      :alt="alt" 
      :class="['lazy-image', imageClass]"
      @error="handleError"
    />
    <div v-else class="image-placeholder" :class="placeholderClass">
      <div class="loading-spinner">加载中...</div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  src: {
    type: String,
    required: true
  },
  alt: {
    type: String,
    default: '图片'
  },
  imageClass: {
    type: String,
    default: ''
  },
  placeholderClass: {
    type: String,
    default: ''
  }
})

const imageContainer = ref(null)
const isIntersecting = ref(false)
const hasError = ref(false)
let observer = null

const handleError = () => {
  hasError.value = true
}

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          isIntersecting.value = true
          observer.disconnect()
        }
      })
    },
    {
      threshold: 0.1,
      rootMargin: '50px'
    }
  )

  // 观察当前元素
  if (imageContainer.value) {
    observer.observe(imageContainer.value)
  }
})

onUnmounted(() => {
  if (observer) {
    observer.disconnect()
  }
})
</script>

<style scoped>
.image-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f5;
  min-height: 200px;
  border-radius: 4px;
}

.loading-spinner {
  color: #999;
  font-size: 14px;
}

.lazy-image {
  transition: opacity 0.3s ease-in-out;
}
</style>