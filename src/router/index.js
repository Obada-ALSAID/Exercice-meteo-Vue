import { createRouter, createWebHashHistory } from 'vue-router'
import WeatherSteCroix from '../views/WeatherSteCroixView.vue'
import WeatherView from '../views/WeatherView.vue'
import AboutView from '@/views/AboutView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: WeatherSteCroix,
  },
  {
    path: '/about',
    name: 'about',
    component: AboutView,
  },
  {
    path: '/weather',
    name: 'weather',
    component: WeatherView, // To change
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router
