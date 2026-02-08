<script setup lang="ts">
import { useRouter } from 'vue-router'

// 1. 通过 props 来实现标题和右侧文字的设置
type Props = {
  title?: string
  rightText?: string
  back?: () => void
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'click-right'): void
}>()
// 2. 使用 emit 函数来触发自定义事件（点击右侧文字按钮）
const onClickRight = () => {
  emit('click-right')
}

const router = useRouter()
// 3. 回退 了解 history.state 信息 监听箭头的点击事件按条件进行跳转
const onClickLeft = () => {
  if (props.back) return props.back()
  if (history.state?.back) {
    router.back()
  } else {
    router.push('/')
  }
}
</script>

<template>
  <div class="cp-nav-bar">
    <van-nav-bar
      :title="title"
      :right-text="rightText"
      left-arrow
      fixed
      @click-left="onClickLeft"
      @click-right="onClickRight"
    />
  </div>
</template>

<style scoped lang="scss">
:deep() {
  .van-nav-bar {
    &__arrow {
      color: var(--cp-text1);
      font-size: 18px;
    }
    &__title {
      font-size: 15px;
    }
  }
}
</style>
