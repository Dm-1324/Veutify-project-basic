<template>
  <v-img
    src="https://picsum.photos/id/56/1920/1080"
    alt="Abstract Tech Background"
    gradient="to bottom, rgba(0,0,0,.9), rgba(0,0,0,.3)"
    cover
  >
    <v-container class="fill-height text-center">
      <v-row class="fill-height" align="center" justify="start">
        <v-col cols="12" class="text-white pa-8">
          <h1 class="text-h2 font-weight-bold mb-4">Core Features</h1>
          <p class="text-h6 mb-8">
            Explore the powerful tools that will drive your business forward.
          </p>

          <v-row>
            <v-col cols="12" sm="4" v-for="(feature, index) in features" :key="index">
              <v-card
                variant="elevated"
                hover
                class="pa-8 text-center elevation-3 fill-height"
                color="rgba(255, 255, 255, 0.5)"
              >
                <v-avatar color="primary" size="48" class="mb-3">
                  <v-icon color="white" size="30">{{ feature.icon }}</v-icon>
                </v-avatar>

                <h3 class="text-h5 font-weight-bold mt-2 text-uppercase">
                  {{ feature.title }}
                </h3>
                <p class="text-body-1 text-lighten-4 mt-2">{{ feature.desc }}</p>
              </v-card>
            </v-col>
          </v-row>

          <v-btn color="white" variant="outlined" class="mt-6 px-6 d-block mx-auto" size="large">
            View Full List
          </v-btn>
        </v-col>
      </v-row>
    </v-container>
  </v-img>
</template>

<script>
export default {
  name: 'FeaturesSection',
  data() {
    return {
      features: [
        { icon: 'mdi-puzzle', title: 'Modular', desc: 'Simple setup for any size.' },
        { icon: 'mdi-rocket-launch', title: 'Speed', desc: 'Optimized for minimal latency.' },
        { icon: 'mdi-security', title: 'Secure', desc: 'Multi-layer encryption.' },
      ],
    }
  },
}
</script>
