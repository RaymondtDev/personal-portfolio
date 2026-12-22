import { createApp, createSSRApp } from 'vue'
import App from './App.vue'
import './index.css'

// The production build includes rendered HTML. In development Vite serves an empty shell.
const mount = document.querySelector('#app')!
const app = mount.childElementCount ? createSSRApp(App) : createApp(App)
app.mount(mount)
