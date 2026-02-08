测试账号：jfjbwb4477@sandbox.com
登录密码：111111
支付密码：111111

- 外部引入的 js 文件暴露的对象报警告

  ```ts
  /** global xxx */
  ```

- vite.config.ts中配置局域网访问项目:

  ```ts
  server: {
    // host: '0.0.0.0'
    host: true
  },
  ```

- 给 .env.development 和 .env.production 环境变量设置值：
  以 VITE_APP 开头 例如 VITE_APP_TITLE
  (1)读取 .env.development 和 .env.production 环境变量
  import.meta.env.VITE_APP_TITLE
  (2) 预览
  开发环境 pnpm dev
  生产环境 (1) pnpm build (2) pnpm preview
  (3) ts提示:
  在 types/global.d.ts 中声明类型:

  ```ts
  interface ImportMetaEnv {
    VITE_APP_TITLE: string
    VITE_APP_CALLBACK: string
  }
  ```

- html模板页面使用环境变量:
  (1) 安装 pnpm add vite-plugin-html -D
  (2) 在 vite.config.ts 中配置

  ```ts
  // 引入
  import { createHtmlPlugin } from 'vite-plugin-html'

  // 使用插件
  plugins: [createHtmlPlugin()]
  ```

  ```html
  <title><%=VITE_APP_TITLE%></title>
  ```

- 在手机浏览器调试
  在 index.html 中使用

  ```html
  <% if (DEV) { %>
  <script src="https://cdn.bootcdn.net/ajax/libs/eruda/2.11.3/eruda.min.js"></script>
  <script>
    eruda.init()
  </script>
  <% } %>
  ```

- 测试
  (1) 安装 pnpm add vitest -D
  (2) 在 package.json 配置  
  "scripts": {
  "test": "vitest",
  }
  (3) 运行 pnpm test
  (4) 测试代码在 src/utils/test/filter.test.ts 下

- 组件测试
  (1) 安装 pnpm add happy-dom @testing-library/vue -D
  (2) 在 vite.config.ts 中配置

  ```ts
  /// <reference types="vitest/config" />

  test: {
    environment: 'happy-dom'
  },
  ```

  (3) 测试案例看 src/components/test/components.test.ts

# consult-patient-vue3

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
pnpm install
```

### Compile and Hot-Reload for Development

```sh
pnpm dev
```

### Type-Check, Compile and Minify for Production

```sh
pnpm build
```

### Lint with [ESLint](https://eslint.org/)

```sh
pnpm lint
```
