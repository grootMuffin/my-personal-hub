<script setup>
import { ref } from 'vue'
import AdminUpload from './AdminUpload.vue'

const isAdmin = ref(true) // 開発時はここを true にするか、隠しボタンで切り替える
</script>

<template>
  <!-- 実績一覧のコード... -->

  <!-- 管理者用スイッチ（例えばページの一番下の小さなドット） -->
  <div class="py-10 text-center">
    <button @click="isAdmin = !isAdmin" class="text-[8px] text-gray-200">.</button>
  </div>

  <!-- スイッチがONの時だけアップロード画面が出る -->
  <div v-if="isAdmin" class="max-w-4xl mx-auto mb-20">
    <AdminUpload />
  </div>
</template>