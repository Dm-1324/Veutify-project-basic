<template>
  <v-img
    src="https://picsum.photos/id/20/1920/1080"
    alt="Abstract Tech Background"
    gradient="to bottom, rgba(0,0,0,.9), rgba(0,0,0,.1)"
    cover
    :height="'calc(100vh - 65px)'"
  >
    <v-container class="py-12 fill-height text-center" height="100vh">
      <v-row class="fill-height" align="center" justify="center">
        <v-col cols="12">
          <h1 class="text-h2 font-weight-bold text-white mb-4">
            Grow Your Business with <span class="text-red-darken-2">{{ name }}</span>
          </h1>
          <p class="text-h5 text-white text-opacity-75 mb-8">
            We help you <span class="text-red">manage clients, projects, and more.</span>
          </p>

          <div class="d-flex ga-4 justify-center">
            <v-btn color="red-darken-4" large>Get Started</v-btn>
            <v-btn outlined color="white" large>Learn More</v-btn>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </v-img>
</template>

<script>
export default {
  data() {
    return {}
  },
  props: ['name'],
}
</script>
