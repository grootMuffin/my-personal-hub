<template>
  <div class="max-w-6xl mx-auto p-6">
    <header class="mb-12 text-center">
      <h1 class="text-4xl font-black text-gray-800 mb-3">My Playground</h1>
      <p class="text-gray-500">お気に入りのミニゲーム集。カードをクリックしてプレイ開始！</p>
    </header>

    <!-- ゲームグリッド：スマホで1列、タブレット以上で3列 -->
    <div v-if="!selectedGame" class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div v-for="game in gameList" :key="game.file" 
           @click="selectedGame = game.file"
           class="group relative bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all cursor-pointer overflow-hidden">
        
        <!-- 背景の装飾アイコン（ホバーで浮かび上がる） -->
        <div class="absolute -right-4 -top-4 text-8xl opacity-5 group-hover:opacity-10 transition-opacity">
          {{ game.icon }}
        </div>

        <div class="relative z-10">
          <div class="text-5xl mb-6">{{ game.icon }}</div>
          <h3 class="text-2xl font-bold text-gray-800 mb-2">{{ game.title }}</h3>
          <p class="text-gray-600 leading-relaxed text-sm">{{ game.desc }}</p>
          
          <!-- テーマカラーに合わせたアクションボタン -->
          <div class="mt-6 flex items-center text-sm font-bold" :style="{ color: game.themeColor }">
            PLAY NOW 
            <span class="ml-2 group-hover:translate-x-2 transition-transform">→</span>
          </div>
        </div>
      </div>
    </div>

    <!-- ゲームプレイヤー（フルスクリーン・オーバーレイ） -->
    <div v-else class="fixed inset-0 bg-black/95 z-[100] flex flex-col animate-in fade-in duration-300">
      <div class="flex justify-between items-center p-4 bg-white/5 backdrop-blur-md">
        <h3 class="text-white font-bold ml-4">{{ getActiveGameTitle }}</h3>
        <button @click="selectedGame = null" 
                class="bg-red-500 hover:bg-red-600 text-white px-8 py-2 rounded-full font-bold transition-all shadow-lg">
          ゲームを終了する
        </button>
      </div>


      <!-- <div class="flex-grow relative bg-white overflow-y-auto">
        <template v-if="selectedGame === 'dice-game'">
          <DiceRoller />
        </template>

        <iframe v-else 
                :src="'/games/' + selectedGame" 
                class="absolute inset-0 w-full h-full border-0">
        </iframe>
      </div> -->

      <div class="flex-grow relative bg-white">
        <iframe :src="'/games/' + selectedGame" 
                class="absolute inset-0 w-full h-full border-0"></iframe>
      </div>
    </div>
  </div>

  
</template>



<script setup>
import { ref, computed } from 'vue'

const selectedGame = ref(null)

// ゲームリストのデータ定義
const gameList = [
{
    title: '約会大転盤',
    file: 'dice-game.html', // 这里对应上面的 v-if 判断
    icon: '🎲',
    themeColor: '#ff4757',
    desc: 'デートの行き先に迷ったら？サイコロに運命を任せてみよう。'
  },
  {
    title: 'ナース・エール',
    file: 'nurse.html',
    icon: '🩺',
    themeColor: '#e11d48', // 恋つづをイメージしたレッド
    desc: '「恋はつづくよどこまでも」の世界観。天堂先生から元気を貰おう。'
  },
  
  {
    title: 'Bloom',
    file: 'bloom.html',
    icon: '🌸',
    themeColor: '#db2777',
    desc: 'クリックで花が咲き誇る、リラックス・ビジュアル・アート。'
  },
  {
    title: 'ラッキーパンツ占い',
    file: 'lucky.html',
    icon: '🩲',
    themeColor: '#0284c7',
    desc: '今日の運勢は？ユーモアあふれるパンツ占いで一日をハッピーに。'
  }
]

// 現在プレイ中のタイトルを取得
const getActiveGameTitle = computed(() => {
  return gameList.find(g => g.file === selectedGame.value)?.title || 'Playing...'
})
</script>