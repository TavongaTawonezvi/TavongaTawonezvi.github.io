import Layout from './Layout.vue'
import Pin from './Pin.vue'

export default {
  Layout,
  enhanceApp({ app }) {
    // <Pin> can be used in any markdown page (see pinboard.md)
    app.component('Pin', Pin)
  }
}
