<template>
<div class="max-w-2xl mx-auto my-10 p-8 bg-white rounded-4xl shadow-2xl border border-gray-100">    <div class="flex items-center gap-3 mb-8">
      <div class="p-3 bg-emerald-100 rounded-2xl text-emerald-600">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="box-arrow-in-up" />
          <path d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
      </div>
      <div>
        <h3 class="text-2xl font-black text-gray-800 tracking-tight">Media Manager</h3>
        <p class="text-sm text-gray-400 font-medium">実績セクションの画像をサーバーへアップロード</p>
      </div>
    </div>

    <!-- アップロードエリア -->
    <div 
      @dragover.prevent="isDragging = true"
      @dragleave.prevent="isDragging = false"
      @drop.prevent="handleDrop"
      :class="[
        'relative border-4 border-dashed rounded-3xl p-10 transition-all duration-300 text-center',
        isDragging ? 'border-emerald-400 bg-emerald-50 scale-[1.02]' : 'border-gray-100 hover:border-gray-200'
      ]"
    >
      <!-- プレビュー表示 -->
      <div v-if="previewUrl" class="mb-6 animate-in zoom-in duration-300">
        <img :src="previewUrl" class="max-h-64 mx-auto rounded-2xl shadow-lg object-cover" />
        <button @click="clearFile" class="mt-4 text-xs font-bold text-red-400 hover:text-red-500 underline">
          写真を変更する
        </button>
      </div>

      <!-- デフォルト表示 -->
      <div v-else class="space-y-4">
        <div class="text-5xl text-gray-200 group-hover:scale-110 transition-transform">📸</div>
        <p class="text-gray-500 font-medium">
          ここに写真をドラッグ＆ドロップ、または
          <label class="text-emerald-500 cursor-pointer hover:underline mx-1">
            ブラウザから選択
            <input type="file" class="hidden" @change="handleFileChange" accept="image/*" />
          </label>
        </p>
        <p class="text-[10px] text-gray-300 uppercase tracking-widest font-bold">Max size: 5MB</p>
      </div>
    </div>

    <!-- アクションボタン -->
    <div class="mt-8 flex items-center justify-between">
      <button 
        @click="uploadImage" 
        :disabled="!selectedFile || isUploading"
        class="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold text-lg shadow-xl shadow-gray-200 hover:bg-emerald-600 hover:shadow-emerald-100 disabled:bg-gray-100 disabled:text-gray-400 disabled:shadow-none transition-all flex items-center justify-center gap-3"
      >
        <span v-if="isUploading" class="animate-spin text-xl">⏳</span>
        {{ isUploading ? 'Uploading...' : 'サーバーへ保存する' }}
      </button>
    </div>

    <!-- 成功時のURL表示 -->
    <div v-if="uploadUrl" class="mt-8 p-4 bg-emerald-50 rounded-2xl border border-emerald-100 animate-in slide-in-from-bottom duration-500">
      <p class="text-xs font-bold text-emerald-700 mb-2 flex items-center gap-2">
        ✅ 正常にアップロードされました
      </p>
      <div class="flex items-center gap-2">
        <input readonly :value="uploadUrl" class="flex-1 bg-white border-0 text-xs p-2 rounded-lg text-gray-500 font-mono" />
        <button @click="copyUrl" class="text-xs font-bold text-emerald-600 hover:underline">Copy</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'

const selectedFile = ref(null)
const previewUrl = ref(null)
const uploadUrl = ref('')
const isDragging = ref(false)
const isUploading = ref(false)

const handleFileChange = (e) => {
  const file = e.target.files[0]
  if (file) setFile(file)
}

const handleDrop = (e) => {
  isDragging.value = false
  const file = e.dataTransfer.files[0]
  if (file) setFile(file)
}

const setFile = (file) => {
  selectedFile.value = file
  previewUrl.value = URL.createObjectURL(file)
}

const clearFile = () => {
  selectedFile.value = null
  previewUrl.value = null
  uploadUrl.value = ''
}

const uploadImage = async () => {
  if (!selectedFile.value) return
  isUploading.value = true
  
  const formData = new FormData()
  formData.append('image', selectedFile.value)

  try {
    const res = await axios.post('http://localhost:8080/api/upload', formData)
    uploadUrl.value = res.data.url
  } catch (err) {
    console.error(err)
    alert('アップロードに失敗しました')
  } finally {
    isUploading.value = false
  }
}

const copyUrl = () => {
  navigator.clipboard.writeText(uploadUrl.value)
  alert('URLをコピーしました！')
}
</script>