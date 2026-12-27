import { createRouter, createWebHistory } from 'vue-router'
import OnePageView from '../views/OnePageView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: OnePageView,
    meta: { title: 'Portofolio' }
  },
  { path: '/about', redirect: '/#about' },
  { path: '/portfolio', redirect: '/#projects' },
  { path: '/services', redirect: '/#services' },
  { path: '/certificate', redirect: '/#services' },
  { path: '/contact', redirect: '/#contact' },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
  scrollBehavior(to) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
        top: 84
      }
    }
    return { top: 0, behavior: 'smooth' }
  }
})

router.beforeEach((to, from, next) => {
  document.title = `Anaya Bunga Kirana — ${to.meta.title || 'Portofolio'}`
  next()
})

export default router
