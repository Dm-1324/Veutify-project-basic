<template>
  <v-container class="py-12 bg-grey-lighten-5 text-center">
    <h2 class="text-h4 font-weight-bold text-center mb-10">Simple Pricing, Powerful Results</h2>

    <v-row justify="center">
      <v-col cols="12" md="4" v-for="plan in plans" :key="plan.name">
        <v-card
          class="pa-6 text-center elevation-6 fill-height"
          hover
          :elevation="plan.isPrimary ? 12 : 6"
          :border="plan.isPrimary ? 'primary lg' : 'none'"
        >
          <h3 class="text-h5 font-weight-bold" :class="{ 'text-primary': plan.isPrimary }">
            {{ plan.name }}
          </h3>
          <p class="text-caption text-medium-emphasis mb-4">{{ plan.tagline }}</p>
          <p class="text-h3 font-weight-black my-4">{{ plan.price }}</p>
          <v-divider class="mb-6"></v-divider>

          <v-list class="text-left mb-6" density="compact" bg-color="transparent">
            <v-list-item
              v-for="(feat, i) in plan.features"
              :key="i"
              density="compact"
              prepend-icon="mdi-check-circle"
              class="my-1"
            >
              <v-list-item-title class="text-body-2">{{ feat }}</v-list-item-title>
            </v-list-item>
          </v-list>
          <v-btn
            :color="plan.isPrimary ? 'primary' : 'grey-darken-1'"
            block
            size="large"
            :variant="plan.isPrimary ? 'flat' : 'outlined'"
            class="mt-auto"
          >
            Choose Plan
          </v-btn>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  name: 'PricingSection',
  data() {
    return {
      plans: [
        {
          name: 'Starter',
          price: '$0',
          tagline: 'Ideal for testing the waters.',
          features: ['Basic tool access', '5 Projects max', 'Community forum'],
          isPrimary: false,
        },
        {
          name: 'Pro',
          price: '$19/mo',
          tagline: 'Best for growing businesses.',
          features: [
            'Unlimited projects',
            'Pro integrations',
            'Priority support',
            'Advanced analytics',
          ],
          isPrimary: true, // This plan will be visually highlighted
        },
        {
          name: 'Enterprise',
          price: '$49/mo',
          tagline: 'Maximum power and dedicated service.',
          features: [
            'All Pro features',
            'Dedicated account manager',
            'Custom integrations',
            '99.9% Uptime SLA',
          ],
          isPrimary: false,
        },
      ],
    }
  },
}
</script>
