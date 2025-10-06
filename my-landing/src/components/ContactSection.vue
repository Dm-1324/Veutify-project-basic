<template>
  <v-container class="py-12">
    <h2 class="text-h4 font-weight-bold text-center mb-8">Get In Touch</h2>

    <v-row justify="center">
      <v-col cols="12" md="8" lg="6">
        <v-card class="pa-6 elevation-10" border="primary md">
          <v-card-title class="text-h5 font-weight-medium text-primary mb-4"
            >Send us a Message</v-card-title
          >

          <v-form @submit.prevent="submitForm" ref="contactForm" v-model="formValid">
            <v-text-field
              v-model="name"
              label="Your Name"
              variant="outlined"
              required
              :rules="nameRules"
              prepend-inner-icon="mdi-account"
              class="mb-4"
            ></v-text-field>

            <v-text-field
              v-model="email"
              label="Email Address"
              variant="outlined"
              required
              type="email"
              :rules="emailRules"
              prepend-inner-icon="mdi-email"
              class="mb-4"
            ></v-text-field>

            <v-textarea
              v-model="message"
              label="Your Message"
              variant="outlined"
              required
              rows="4"
            ></v-textarea>

            <v-btn type="submit" color="primary" block size="large" :disabled="!formValid">
              Send Message
              <v-icon right>mdi-send</v-icon>
            </v-btn>
          </v-form>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  name: 'ContactSection',
  data() {
    return {
      formValid: false,
      name: '',
      email: '',
      message: '',
      nameRules: [
        (v) => !!v || 'Name is required.',
        (v) => (v && v.length >= 3) || 'Name must be at least 3 characters.',
      ],
      emailRules: [
        (v) => !!v || 'E-mail is required.',
        (v) => /.+@.+\..+/.test(v) || 'E-mail must be valid.',
      ],
    }
  },
  methods: {
    submitForm() {
      if (this.formValid) {
        console.log('Form Submitted. Data:', {
          name: this.name,
          email: this.email,
          message: this.message,
        })

        // Clear local state
        this.name = ''
        this.email = ''
        this.message = ''

        // Reset Vuetify validation state
        this.$refs.contactForm.resetValidation()

        alert(`Thanks! Your message has been sent.`)
      }
    },
  },
}
</script>
