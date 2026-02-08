1. 安装 `pnpm add vite-plugin-mock mockjs -D`
2. 在 vite.config.ts 中配置

   ```ts
   import { viteMockServe } from 'vite-plugin-mock'

   plugins: [
     viteMockServe({
       mockPath: './src/mock',
       enable: true
     })
   ]
   ```

3. 安装 mockjs 类型声明文件 `pnpm add --save-dev @types/mockjs`

4. 使用见 src/mock/index.ts
