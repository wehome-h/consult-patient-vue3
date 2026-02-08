# Copilot Instructions - Vue 3 Consult Patient App

## 项目架构概览

这是一个基于 Vue 3 + TypeScript + Vite + Vant UI 的移动端医疗咨询项目。主要采用 Composition API 和 Pinia 状态管理。

### 核心技术栈

- **框架**: Vue 3 + TypeScript + Vite
- **状态管理**: Pinia + pinia-plugin-persistedstate (持久化)
- **UI 组件库**: Vant 4 (移动端)
- **路由**: Vue Router 4
- **HTTP 客户端**: Axios
- **构建工具**: Vite + 自动导入插件

## 关键约定与模式

### 命名规范

- **组件**: 使用 `Cp` 前缀 (如 `CpIcon.vue`, `CpNavBar.vue`)
- **Store**: 使用 `cp-` 前缀 (如 `'cp-user'`)
- **CSS 变量**: 使用 `--cp-` 前缀 (如 `--cp-primary: #16c2a3`)

### 文件结构约定

```
src/
├── components/     # 公共组件 (Cp前缀)
├── views/         # 页面组件
├── stores/        # Pinia状态管理
│   └── modules/   # 按功能模块划分
├── services/      # API服务层
├── types/         # TypeScript类型定义
├── utils/         # 工具函数
├── icons/         # SVG图标 (按模块分组)
└── styles/        # 样式文件
```

### 组件开发模式

#### 1. 公共组件模式 (`CpIcon.vue` 示例)

```vue
<script setup lang="ts">
defineProps<{
  name: string
}>()
</script>
```

- 使用 `defineProps` 定义 TypeScript 接口
- SVG 图标系统: `#icon-${name}` 格式引用

#### 2. 导航组件模式 (`CpNavBar.vue` 示例)

```vue
<script setup lang="ts">
type Props = {
  title?: string
  rightText?: string
}
defineProps<Props>()

const emit = defineEmits<{
  (e: 'click-right'): void
}>()
</script>
```

- 明确定义 Props 类型接口
- 使用 `defineEmits` 定义事件类型
- 智能路由回退逻辑: `history.state?.back ? router.back() : router.push('/')`

### HTTP 请求架构

#### API 服务层模式 (`src/services/`)

```typescript
export const loginByPassword = (mobile: string, password: string) =>
  request<User>('login/password', 'POST', { mobile, password })
```

- 使用通用 `request<T>()` 函数
- 明确的 TypeScript 返回类型
- 按功能模块组织 API

#### 请求拦截器特性 (`src/utils/request.ts`)

- **认证**: 自动携带 Bearer Token
- **错误处理**: 401 自动清除登录状态并跳转
- **业务逻辑**: code !== 10000 视为业务失败
- **类型安全**: `request<T>()` 提供完整类型推断

### Pinia 状态管理模式

#### Store 定义 (`src/stores/modules/user.ts`)

```typescript
export const useUserStore = defineStore(
  'cp-user',
  () => {
    const user = ref<User>()
    const setUser = (u: User) => {
      user.value = u
    }
    const delUser = () => {
      user.value = undefined
    }
    return { user, setUser, delUser }
  },
  { persist: true }
)
```

- 使用 Composition API 风格
- 启用持久化存储 `{ persist: true }`
- 统一从 `stores/index.ts` 导出

### 构建与开发工具

#### Vite 配置特性

- **自动导入**: Vant 组件无需手动导入 (`importStyle: false`)
- **SVG 图标**: 自动缓存 `src/icons/` 目录
- **别名**: `@` 指向 `src/`

#### 开发脚本

```bash
pnpm dev          # 开发服务器
pnpm build        # 类型检查 + 构建
pnpm lint         # 运行 oxlint + eslint
pnpm format       # Prettier 格式化
```

#### 移动端适配

- **PostCSS**: px 自动转换为 vw (基于 375px 设计稿)
- **CSS 变量**: 使用 `--cp-*` 系列变量覆盖 Vant 样式
- **深度选择器**: 使用 `:deep()` 修改第三方组件样式

### TypeScript 集成

- 使用 `.d.ts` 文件定义类型 (`types/user.d.ts`)
- 启用严格类型检查 (`vue-tsc --build`)
- 组件 Props 使用 TypeScript 接口而非 PropType

## 项目特定最佳实践

1. **新增页面**: 在 `views/` 创建目录，在 `router/index.ts` 配置路由
2. **新增 API**: 在 `services/` 按模块创建，使用 `request<T>()` 封装
3. **新增类型**: 在 `types/` 创建 `.d.ts` 文件
4. **SVG 图标**: 放入 `icons/` 对应模块目录，使用 `CpIcon` 组件引用
5. **样式变量**: 优先使用 `--cp-*` CSS 变量，保持设计系统一致性
