import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Games from '../views/Games.vue'
import German from '../views/German.vue'
import AdminUpload from '../components/AdminUpload.vue' // 作成したコンポーネント

const routes = [
  { path: '/', component: Home },
  { path: '/games', component: Games },
  { path: '/german', component: German },
  { path: '/admin', component: AdminUpload }
]

export const router = createRouter({
  history: createWebHistory(),
  routes
})