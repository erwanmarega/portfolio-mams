import { createApp } from 'vue'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/schibsted-grotesk'
import './style.css'
import App from './App.vue'
import router from './router'
import magnetic from './directives/magnetic'
import tilt from './directives/tilt'

createApp(App).use(router).directive('magnetic', magnetic).directive('tilt', tilt).mount('#app')
