<template>
  <v-app>
    <nav-bar title="DM"></nav-bar>

    <v-main>
      <hero-section name="My App" id="home"></hero-section>
      <features-section id="features"></features-section>
      <pricing-section id="pricing"></pricing-section>
      <contact-section id="contact"></contact-section>
    </v-main>
    <footer-section></footer-section>
  </v-app>
</template>

<script>
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import FeaturesSection from './components/FeaturesSection.vue'
import PricingSection from './components/PricingSection.vue'
import ContactSection from './components/ContactSection.vue'
import FooterSection from './components/FooterSection.vue'
export default {
  components: {
    NavBar,
    HeroSection,
    FeaturesSection,
    PricingSection,
    ContactSection,
    FooterSection,
  },
}
</script>

<style>
html {
  scroll-behavior: smooth;
}

:target {
  scroll-margin-top: 75px;
}
</style>
