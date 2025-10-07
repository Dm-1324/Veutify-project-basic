<template>
  <v-app>
    <nav-bar title="DM"></nav-bar>

    <v-main>
      <router-view></router-view>
    </v-main>

    <footer-section></footer-section>
  </v-app>
</template>

<script>
// Components used in the main layout (NavBar, FooterSection)
import NavBar from './components/NavBar.vue'
import FooterSection from './components/FooterSection.vue'

// The routed components (HeroSection, FeaturesSection, etc.) are no longer
// needed here as they are imported by Vue Router in main.js.
// You only need to keep the imports for components used directly in this template.
// Removed: HeroSection, FeaturesSection, PricingSection, ContactSection

export default {
  components: {
    NavBar,
    FooterSection,
  },
}
</script>
