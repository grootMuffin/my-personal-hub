<template>
  <div class="max-w-4xl mx-auto p-6">
    <header class="mb-10 text-center">
      <h1 class="text-4xl font-black text-gray-800 mb-2">🇩🇪 Deutsch Ecke</h1>
      <p class="text-gray-500 italic text-lg">"Übung macht den Meister." (熟能生巧)</p>
    </header>

    <!-- 加载状态 -->
    <div v-if="loading" class="text-center py-20">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
      <p class="mt-4 text-gray-400">正在同步德语日记...</p>
    </div>

    <!-- 日记列表 -->
    <div v-else class="space-y-6">
      <div v-for="item in diaries" :key="item.id" 
           class="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition">
        <div class="flex items-center gap-3 mb-4">
          <span class="bg-primary text-white px-3 py-1 rounded-full text-xs font-mono">
            {{ item.date }}
          </span>
        </div>
        <h2 class="text-2xl font-semibold text-gray-800 mb-3">{{ item.german }}</h2>
        <p class="text-gray-600 border-l-4 border-gray-100 pl-4 py-2 italic text-lg">
          {{ item.japanese }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const diaries = ref([])
const loading = ref(true)

const fetchDiaries = async () => {
  try {
    // 这里的端口必须对应你的 Go 后端端口 (8080)
    const response = await axios.get('http://localhost:8080/api/diaries')
    diaries.value = response.data
  } catch (error) {
    console.error('Failed to fetch diaries:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchDiaries()
})
</script>