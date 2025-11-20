import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'shell',
      component: () => import('../shell/ShellLanding.vue')
    },
    {
      path: '/story',
      name: 'story',
      component: () => import('../modes/story/StoryMode.vue')
    },
    {
      path: '/gacha',
      name: 'gacha',
      component: () => import('../modes/gacha/GachaMode.vue')
    },
    {
      path: '/maker',
      name: 'maker',
      component: () => import('../modes/maker/MakerMode.vue')
    },
    {
      path: '/companion',
      name: 'companion',
      component: () => import('../modes/companion/CompanionMode.vue')
    },
    {
      path: '/explorer',
      name: 'explorer',
      component: () => import('../modes/explorer/ExplorerMode.vue')
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ]
})

export default router
