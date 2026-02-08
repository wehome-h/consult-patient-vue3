<script setup lang="ts">
import { onMounted } from 'vue'
import { request } from '@/utils/request'

onMounted(() => {
  request(import.meta.env.VITE_APP_CALLBACK + '/patient/message/sys/list').then(
    (res) => {
      console.log(res)
    }
  )
})
</script>

<template>
  <div class="notify-page">
    <div>notify</div>
  </div>
</template>

<style lang="less" scoped></style>
