/// <reference types="vitest/config" />

import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
// import vueDevTools from 'vite-plugin-vue-devtools'
import Components from 'unplugin-vue-components/vite'
import { VantResolver } from 'unplugin-vue-components/resolvers'
import { createHtmlPlugin } from 'vite-plugin-html'
import { viteMockServe } from 'vite-plugin-mock'

// svg 插件
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  // base: '/consult-patient-vue3/', // 默认值为 '/'
  plugins: [
    vue(),
    createHtmlPlugin(),
    viteMockServe({
      mockPath: './src/mock',
      enable: true
    }),
    // vueDevTools(),
    // 样式重复引入 类型声明文件重复了
    Components({
      // 不自动生成组件类型文件 导入包后就能识别
      dts: false,
      resolvers: [
        VantResolver({
          // 不自动导入样式
          importStyle: false
        })
      ]
    }),
    createSvgIconsPlugin({
      // 指定需要缓存的图标文件夹
      iconDirs: [path.resolve(process.cwd(), 'src/icons')]
    })
  ],
  server: {
    // port: 80,
    // host: '0.0.0.0'
    host: true
  },
  test: {
    environment: 'happy-dom'
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
