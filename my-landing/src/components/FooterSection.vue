<template>
  <v-footer color="red-darken-4" padless>
    <v-container fluid class="text-center text-white py-4">
      <v-row justify="center" align="center">
        <v-col cols="12" md="4">
          <v-btn icon size="small" variant="text" class="mx-2">
            <v-icon>mdi-twitter</v-icon>
          </v-btn>
          <v-btn icon size="small" variant="text" class="mx-2">
            <v-icon>mdi-linkedin</v-icon>
          </v-btn>
          <v-btn icon size="small" variant="text" class="mx-2">
            <v-icon>mdi-github</v-icon>
          </v-btn>
        </v-col>

        <v-col cols="12" md="4">
          <p class="text-body-2 mb-0">
            &copy; {{ new Date().getFullYear() }} {{ footerText }}. All rights reserved.
          </p>
        </v-col>

        <v-col cols="12" md="4" class="text-right">
          <p class="text-caption mb-0">Designed with Vuetify & Vue.js</p>
        </v-col>
      </v-row>
    </v-container>
  </v-footer>
</template>

<script>
export default {
  name: 'FooterSection',
  data() {
    return {
      footerText: 'MyService',
    }
  },
}
</script>
