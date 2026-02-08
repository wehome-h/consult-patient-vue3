import { createApp } from 'vue'
import pinia from './stores'

import App from './App.vue'
import router from './router'

// 在 main.scss 之前引入 后面的样式会覆盖前面的样式
import 'vant/lib/index.css'
import './styles/main.scss'

import 'virtual:svg-icons-register'

const app = createApp(App)

app.use(pinia)
app.use(router)

app.mount('#app')
