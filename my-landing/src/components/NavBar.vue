<template>
  <v-app-bar app dark color="red-darken-4" :elevation="8" height="75">
    <!-- Mobile Header -->
    <div class="d-flex align-center justify-space-between w-100 d-sm-none px-4">
      <v-toolbar-title class="font-weight-bold text-uppercase text-h6">
        {{ title }}
      </v-toolbar-title>

      <v-app-bar-nav-icon @click="drawer = !drawer" class="ml-auto"></v-app-bar-nav-icon>
    </div>

    <!-- Desktop Header -->
    <div class="d-none d-sm-flex align-center w-100 px-6">
      <v-toolbar-title class="font-weight-bold text-uppercase text-h4">
        {{ title }}
      </v-toolbar-title>

      <v-spacer></v-spacer>

      <div class="d-flex ga-6">
        <v-btn class="navButtons" text>Home</v-btn>
        <v-btn class="navButtons" text>Features</v-btn>
        <v-btn class="navButtons" text>Pricing</v-btn>
        <v-btn class="navButtons" text>Contact</v-btn>
      </div>
    </div>
  </v-app-bar>

  <!-- Mobile Drawer Menu -->
  <v-navigation-drawer
    v-model="drawer"
    temporary
    dark
    color="red-darken-4"
    location="top"
    :elevation="5"
  >
    <v-list>
      <v-list-item
        v-for="(item, index) in menuItems"
        :key="index"
        @click="drawer = false"
        :elevation="1"
      >
        <v-list-item-title class="text-white">
          {{ item }}
        </v-list-item-title>
      </v-list-item>
    </v-list>
  </v-navigation-drawer>
</template>

<script>
export default {
  props: ['title'],
  data() {
    return {
      drawer: false,
      menuItems: ['Home', 'Features', 'Pricing', 'Contact'],
    }
  },
}
</script>

<style scoped>
.navButtons:hover {
  text-decoration: underline;
  background-color: white;
  color: red;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
  transition: all 0.5s ease;
  transform: scale(1.05);
}

.v-toolbar-title {
  letter-spacing: 1px;
}

.v-navigation-drawer {
  transition: all 0.3s ease;
}
</style>
