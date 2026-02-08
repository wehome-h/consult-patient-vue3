import { createPinia } from 'pinia'
import persist from 'pinia-plugin-persistedstate'

// 创建 pinia 实例
const pinia = createPinia()
// 使用持久化插件
pinia.use(persist)

export default pinia

// 统一导出所有的 store
export * from './modules/user'
export * from './modules/consult'
