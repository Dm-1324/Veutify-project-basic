import { createApp } from 'vue'
import App from './App.vue'
import { createRouter, createWebHistory } from 'vue-router'

import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

import HeroSection from './components/HeroSection.vue'
import FeaturesSection from './components/FeaturesSection.vue'
import PricingSection from './components/PricingSection.vue'
import ContactSection from './components/ContactSection.vue'

const vuetify = createVuetify({
  components,
  directives,
})

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/home',
      component: HeroSection,
    },
    {
      path: '/features',
      component: FeaturesSection,
    },
    {
      path: '/pricing',
      component: PricingSection,
    },
    {
      path: '/contact',
      component: ContactSection,
    },
  ],
})

createApp(App).use(router).use(vuetify).mount('#app')
