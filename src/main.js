import { createApp } from 'vue'
import './fonts.css'
import './style.css'
import App from './App.vue'

// v-reveal: fade/slide an element in once it scrolls into view
const reveal = {
  mounted(el, { value }) {
    el.classList.add('reveal')
    if (value) el.style.setProperty('--d', `${value}ms`)
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('in')
          io.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    io.observe(el)
  },
}

createApp(App).directive('reveal', reveal).mount('#app')
