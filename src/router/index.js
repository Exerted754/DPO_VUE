import { createRouter, createWebHistory } from 'vue-router'

import Home from '../pages/Home.vue'
import ResumeAdd from '../pages/ResumeAdd.vue'
import ResumeEdit from '../pages/ResumeEdit.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/add', component: ResumeAdd },
    { path: '/edit/:id', component: ResumeEdit }
  ]
})

export default router
