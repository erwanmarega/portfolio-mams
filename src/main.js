import { createApp } from 'vue'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/schibsted-grotesk'
import './style.css'
import App from './App.vue'
import router from './router'

createApp(App).use(router).mount('#app')
