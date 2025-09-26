import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Viewer from '../views/Viewer.vue'
import Examples from '../views/Examples.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/viewer',
      name: 'viewer',
      component: Viewer
    },
    {
      path: '/examples',
      name: 'examples',
      component: Examples
    }
  ]
})

export default router

