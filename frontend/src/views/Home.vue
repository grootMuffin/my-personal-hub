<template>
  <section class="py-20 bg-gray-50">
    <div class="max-w-6xl mx-auto px-6">
      <!-- セクションタイトル -->
      <div class="flex items-end justify-between mb-12">
        <div>
          <h2 class="text-3xl font-black text-gray-900 border-l-8 border-emerald-500 pl-4">
            Activities & Achievements
          </h2>
          <p class="text-gray-500 mt-2">環境保護、技術イベント、そして未来へのビジョン</p>
        </div>
        <div class="hidden md:block text-sm font-mono text-emerald-600 bg-emerald-50 px-4 py-2 rounded-full">
          Total Actions: {{ activities.length }}
        </div>
      </div>

      <!-- 実績グリッド -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div v-for="(act, index) in activities" :key="index" 
             class="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100">
          
          <!-- 写真エリア -->
          <div class="relative h-64 overflow-hidden">
            <img :src="act.image" :alt="act.title" 
                 class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <!-- カテゴリタグ -->
            <div class="absolute top-4 left-4 flex gap-2">
              <span v-for="tag in act.tags" :key="tag"
                    class="bg-black/50 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full tracking-widest uppercase">
                {{ tag }}
              </span>
            </div>
          </div>

          <!-- コンテンツエリア -->
          <div class="p-8">
            <div class="flex items-center text-xs text-gray-400 mb-3 font-mono">
              <span class="mr-2">📍 {{ act.location }}</span>
              <span>📅 {{ act.date }}</span>
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-3 group-hover:text-emerald-600 transition-colors">
              {{ act.title }}
            </h3>
            <p class="text-gray-600 text-sm leading-relaxed">
              {{ act.description }}
            </p>
            
            <!-- 詳細リンク（もしあれば） -->
            <div class="mt-6 pt-6 border-t border-gray-50 flex justify-between items-center">
              <span class="text-[10px] font-black text-gray-300 uppercase tracking-tighter">Activity Log</span>
              <button class="text-emerald-500 font-bold text-sm flex items-center hover:gap-2 transition-all">
                Learn More <span>→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const activities = [
{
    title: 'JAMSTEC 横須賀本部施設一般公開 2026',
    date: '2026-05-16',
    location: 'JAMSTEC 横須賀本部',
    tags: ['Event', 'Marine', 'Technology'],
    image: 'https://groot-portfolio-bucket.s3.ap-northeast-1.amazonaws.com/uploads/1778216030826-yokosuka_img_04.jpg',
    description: '海洋科学技術の最前線を視察。地球環境観測や深海探査技術に触れ、自作の環境検知デバイスを海洋データ統合へ応用するためのインスピレーションを得ました。'
  },
  {
    title: 'ビーチクリーン・ボランティア',
    date: '2026-03',
    location: '横浜 根岸湾エリア',
    tags: ['Eco', 'Volunteer'],
    image: 'https://groot-portfolio-bucket.s3.ap-northeast-1.amazonaws.com/uploads/1778216152599-DSC05123.jpg',
    description: '地域の環境団体と共にプラスチックゴミの回収活動に参加。海洋汚染の現状をデータではなく肌で感じる機会となりました。'
  },
  {
    title: 'Environmental IoT構想',
    date: '2026-Present',
    location: 'Yokohama Lab',
    tags: ['Business', 'Hardware'],
    image: 'https://groot-portfolio-bucket.s3.ap-northeast-1.amazonaws.com/uploads/1778215871002-environmental-monitoring-com.webp',
    description: 'SREの知見を活かし、安価で高精度な環境検知デバイスを開発中。クラウド統合によるリアルタイム可視化を目指しています。'
  }
]
</script>