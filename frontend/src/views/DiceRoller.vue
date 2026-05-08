<template>
  <div class="dice-container">
    <div class="lang-switch">
      <button @click="lang = 'zh'" :class="{ active: lang === 'zh' }">中文</button>
      <span class="divider">|</span>
      <button @click="lang = 'ja'" :class="{ active: lang === 'ja' }">日本語</button>
    </div>

    <h3>{{ t.title }}</h3>
    
    <div class="options">
      <ul>
        <li v-for="(name, index) in t.destinations" :key="index" :class="{ active: dice === index + 1 }">
          {{ index + 1 }}. {{ name }}
        </li>
      </ul>
    </div>

    <div class="roller-section">
      <button @click="rollDice" :disabled="rolling" class="roll-btn">
        {{ rolling ? t.rollingText : t.buttonText }}
      </button>
      
      <div v-if="dice" class="result-area">
        <p class="dice-result">{{ t.resultPrefix }} <span>{{ dice }}</span>！</p>
        <p class="final-dest">
          {{ dice === 6 ? t.choiceSix : t.resultSuffix + t.destinations[dice - 1] }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const lang = ref('zh'); // 默认中文
const dice = ref(null);
const rolling = ref(false);

// 多语言配置表
const i18n = {
  zh: {
    title: "🎲 掷骰子决定约会地点！",
    destinations: ["青岛", "杭州", "韩国", "北海道", "神奈川", "由我来决定"],
    buttonText: "点击掷骰子",
    rollingText: "正在摇晃...",
    resultPrefix: "点数是……",
    resultSuffix: "约会地点可能是：",
    choiceSix: "这回让我来决定吧 ✨"
  },
  ja: {
    title: "🎲 サイコロでデート先を決めよう！",
    destinations: ["青島", "杭州", "韓国", "北海道", "神奈川", "俺が決めるよ"],
    buttonText: "サイコロを振る",
    rollingText: "振っています...",
    resultPrefix: "出た目は……",
    resultSuffix: "デートの行き先は：",
    choiceSix: "俺に決めさせてね ✨"
  }
};

const t = computed(() => i18n[lang.value]);

const rollDice = () => {
  rolling.value = true;
  dice.value = null;
  setTimeout(() => {
    dice.value = Math.floor(Math.random() * 6) + 1;
    rolling.value = false;
  }, 800);
};
</script>

<style scoped>
.dice-container {
  max-width: 420px;
  margin: 20px auto;
  padding: 25px;
  border-radius: 20px;
  background: white;
  box-shadow: 0 10px 30px rgba(0,0,0,0.08);
  text-align: center;
  font-family: "PingFang SC", "Hiragino Sans", "Microsoft YaHei", sans-serif;
}

/* 语言切换样式 */
.lang-switch {
  text-align: right;
  margin-bottom: 15px;
  font-size: 0.9rem;
}
.lang-switch button {
  background: none;
  border: none;
  cursor: pointer;
  color: #999;
  transition: color 0.3s;
}
.lang-switch button.active {
  color: #ff4757;
  font-weight: bold;
}
.divider { color: #eee; margin: 0 5px; }

.options ul { list-style: none; padding: 0; display: inline-block; text-align: left; }
.options li { 
  margin: 8px 0; 
  font-size: 1.1rem; 
  color: #57606f;
  transition: all 0.3s;
}
.active { color: #ff4757 !important; font-weight: bold; transform: scale(1.05); }

.roll-btn {
  background: linear-gradient(135deg, #ff4757, #ff6b81);
  color: white;
  border: none;
  padding: 12px 30px;
  border-radius: 25px;
  cursor: pointer;
  font-size: 1.1rem;
  box-shadow: 0 4px 15px rgba(255, 71, 87, 0.3);
  margin-top: 15px;
}
.roll-btn:hover { transform: translateY(-2px); }
.roll-btn:disabled { background: #ced4da; box-shadow: none; }

.result-area {
  margin-top: 25px;
  padding-top: 15px;
  border-top: 1px dashed #eee;
  animation: fadeIn 0.5s ease-in;
}
.dice-result span { font-size: 2.2rem; color: #ff4757; font-weight: 800; }
.final-dest { font-size: 1.1rem; color: #2f3542; margin-top: 10px; }

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>