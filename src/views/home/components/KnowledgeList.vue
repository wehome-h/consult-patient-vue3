<script setup lang="ts">
import { ref } from 'vue'
import KnowledgeCard from './KnowledgeCard.vue'
import type {
  knowledgeParams,
  KnowledgeList,
  KnowledgeType
} from '@/types/consult'
import { getKnowledgePage } from '@/services/consult'

const props = defineProps<{
  type: KnowledgeType
}>()

// 加载中状态
const loading = ref(false)
// 是否完全加载完毕数据
const finished = ref(false)
// 数据列表
const list = ref<KnowledgeList>([])
// 查询参数
const params = ref<knowledgeParams>({
  type: props.type,
  current: 1,
  pageSize: 10
})
// 滚动到底部
const onLoad = async () => {
  // 加载后台数据
  const res = await getKnowledgePage(params.value)
  // 追加数据
  list.value.push(...res.data.rows)
  // 是否加载完毕
  if (params.value.current >= res.data.pageTotal) {
    finished.value = true
  } else {
    // 当前页++
    params.value.current++
  }
  loading.value = false
}
</script>

<template>
  <div class="knowledge-list">
    <van-list
      v-model:loading="loading"
      :finished="finished"
      finished-text="没有更多了"
      @load="onLoad"
    >
      <knowledge-card
        v-for="item in list"
        :key="item.id"
        :item="item"
      ></knowledge-card>
    </van-list>
  </div>
</template>

<style lang="scss" scoped>
.knowledge-list {
  padding: 0 15px;
}
</style>
