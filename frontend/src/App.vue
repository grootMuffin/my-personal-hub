<!-- src/App.vue -->
<template>
  <div class="min-h-screen bg-gray-50">
    <!-- 顶部导航栏 -->
    <nav class="bg-white shadow-sm p-4 flex justify-center gap-8 sticky top-0 z-50">
      <router-link to="/" class="nav-item">Home</router-link>
      <router-link to="/games" class="nav-item">Playground</router-link>
      <router-link to="/german" class="nav-item">German</router-link>
      <!-- 開発用 -->
  <router-link to="/admin" class="text-emerald-500 font-bold underline">Upload</router-link>
    </nav>

    <!-- 页面出口 -->
    <main class="container mx-auto py-8">
      <router-view></router-view>
    </main>
  </div>
</template>

<style scoped>
/* 关键：告诉这个组件去哪里找 Tailwind 的定义 */
@reference "./style.css"; 

.nav-item {
  /* 现在插件就能认出 text-gray-600 了 */
  @apply text-gray-600 hover:text-red-500 font-bold transition;
}

.router-link-active {
  @apply text-red-600 border-b-2 border-red-600;
}
</style>