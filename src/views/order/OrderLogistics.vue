<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import type { Location, Logistics } from '@/types/order'
import { getMedicalOrderLogistics } from '@/services/order'
import AMapLoader from '@amap/amap-jsapi-loader'
import startImg from '@/assets/start.png'
import endImg from '@/assets/end.png'
import carImg from '@/assets/car.png'

const route = useRoute()
const logistics = ref<Logistics>()
onMounted(async () => {
  const res = await getMedicalOrderLogistics(route.params.id as string)
  logistics.value = res.data
})

// 地图
const map = ref()
onMounted(() => {
  window._AMapSecurityConfig = {
    securityJsCode: '70a8049281275e97e7f994e1f1d36b18'
  }
  AMapLoader.load({
    key: 'f1aa13e5fd22a234fb3f794a412467d6', // 申请好的Web端开发者Key，首次调用 load 时必填
    version: '2.0' // 指定要加载的 JSAPI 的版本，缺省时默认为 1.4.15
    // plugins: ['AMap.Scale'] //需要使用的的插件列表，如比例尺'AMap.Scale'，支持添加多个如：['...','...']
  })
    .then((AMap) => {
      map.value = new AMap.Map('map', {
        // 设置地图容器id
        // viewMode: '3D', // 是否为3D地图模式
        mapStyle: 'amap://styles/whitesmoke',
        zoom: 12 // 初始化地图级别
        // center: [113.82, 23.27] // 初始化地图中心点位置
      })

      AMap.plugin('AMap.Driving', function () {
        const driving = new AMap.Driving({
          map: map.value,
          showTraffic: false,
          hideMarkers: true
        })

        if (
          logistics.value?.logisticsInfo &&
          logistics.value.logisticsInfo.length >= 2
        ) {
          const list = [...logistics.value.logisticsInfo]

          // 创建标记函数
          const getMark = (
            point: Location,
            image: string,
            width = 25,
            height = 30
          ) => {
            const icon = new AMap.Icon({
              size: new AMap.Size(width, height), // 图标大小
              image, // 图标地址
              imageSize: new AMap.Size(width, height) // 根据所设置的大小拉伸或压缩图片
            })
            return new AMap.Marker({
              position: [point.longitude, point.latitude],
              icon,
              offset: new AMap.Pixel(-width / 2, -height)
            })
          }
          // 起点
          const start = list.shift()
          const startMarker = getMark(start!, startImg)
          map.value.add(startMarker)
          // 终点
          const end = list.pop()
          const endMarker = getMark(end!, endImg)
          map.value.add(endMarker)

          driving.search(
            [start?.longitude, start?.latitude],
            [end?.longitude, end?.latitude],
            { waypoints: list.map((item) => [item.longitude, item.latitude]) },
            () => {
              // 规划完毕
              // 运输位置
              const curr = logistics.value?.currentLocationInfo
              const currMarker = getMark(curr!, carImg, 33, 20)
              map.value.add(currMarker)
              // 3s后定位到中间进行缩放
              setTimeout(() => {
                map.value.setFitView([currMarker])
                // map.value.setZoom(10)
              }, 3000)
            }
          )
        } else {
          // 测试数据
          const list: Location[] = [
            { longitude: '113.794714', latitude: '23.259326' },
            { longitude: '113.835606', latitude: '23.287569' }
          ]

          // 创建标记函数
          const getMark = (
            point: Location,
            image: string,
            width = 25,
            height = 30
          ) => {
            const icon = new AMap.Icon({
              size: new AMap.Size(width, height), // 图标大小
              image, // 图标地址
              imageSize: new AMap.Size(width, height) // 根据所设置的大小拉伸或压缩图片
            })
            return new AMap.Marker({
              position: [point.longitude, point.latitude],
              icon,
              offset: new AMap.Pixel(-width / 2, -height)
            })
          }

          // 起点
          const start = list.shift()
          const startMarker = getMark(start!, startImg)
          map.value.add(startMarker)

          // 终点
          const end = list.pop()
          const endMarker = getMark(end!, endImg)
          map.value.add(endMarker)

          driving.search(
            [start?.longitude, start?.latitude],
            [end?.longitude, end?.latitude],
            { waypoints: list.map((item) => [item.longitude, item.latitude]) },
            () => {
              // 规划完毕
              // 运输位置
              const curr = {
                longitude: '113.815606',
                latitude: '23.277569'
              }
              const currMarker = getMark(curr, carImg, 33, 20)
              map.value.add(currMarker)
              // 3s后定位到中间进行缩放
              setTimeout(() => {
                map.value.setFitView([currMarker])
                // map.value.setZoom(10)
              }, 3000)
            }
          )
        }
      })
    })
    .catch((e) => {
      console.log(e)
    })
})

onUnmounted(() => {
  map.value?.destroy()
})
</script>

<template>
  <div class="order-logistics-page">
    <div id="map">
      <div class="title">
        <van-icon name="arrow-left" @click="$router.back()" />
        <span>{{ logistics?.statusValue }}</span>
        <van-icon name="service" />
      </div>
      <div class="current">
        <p class="status">订单派送中 预计{{ logistics?.estimatedTime }}</p>
        <p class="predict">
          <span>{{ logistics?.name }}</span>
          <span>{{ logistics?.awbNo }}</span>
        </p>
      </div>
    </div>
    <div class="logistics">
      <p class="title">物流详情</p>
      <van-steps direction="vertical" :active="0">
        <van-step v-for="item in logistics?.list" :key="item.id">
          <p class="status">{{ item.statusValue }}</p>
          <p class="content">
            {{ item.content }}
          </p>
          <p class="time">{{ item.createTime }}</p>
        </van-step>
      </van-steps>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.order-logistics-page {
  --van-step-icon-size: 18px;
  --van-step-circle-size: 10px;
}
#map {
  height: 450px;
  background-color: var(--cp-bg);
  overflow: hidden;
  position: relative;
  .title {
    background-color: #fff;
    height: 46px;
    width: 355px;
    border-radius: 4px;
    display: flex;
    align-items: center;
    padding: 0 15px;
    font-size: 16px;
    position: absolute;
    left: 10px;
    top: 10px;
    box-sizing: border-box;
    box-shadow: 0px 0px 22px 0px rgba(229, 229, 229, 0.5);
    z-index: 999;
    > span {
      flex: 1;
      text-align: center;
    }
    .van-icon {
      font-size: 18px;
      color: #666;
      &:last-child {
        color: var(--cp-primary);
      }
    }
  }
  .current {
    height: 80px;
    border-radius: 4px;
    background-color: #fff;
    height: 80px;
    width: 355px;
    box-sizing: border-box;
    padding: 15px;
    position: absolute;
    left: 10px;
    bottom: 10px;
    box-shadow: 0px 0px 22px 0px rgba(229, 229, 229, 0.5);
    z-index: 999;
    .status {
      font-size: 15px;
      line-height: 26px;
    }
    .predict {
      color: var(--cp-tip);
      font-size: 13px;
      margin-top: 5px;
      > span {
        padding-right: 10px;
      }
    }
  }
}
.logistics {
  padding: 0 10px 20px;
  .title {
    font-size: 16px;
    padding: 15px 5px 5px;
  }
  .van-steps {
    :deep(.van-step) {
      &::after {
        display: none;
      }
    }
    .status {
      font-size: 15px;
      color: var(--cp-text3);
      margin-bottom: 4px;
    }
    .content {
      font-size: 13px;
      color: var(--cp-tip);
      margin-bottom: 4px;
    }
    .time {
      font-size: 13px;
      color: var(--cp-tag);
    }
  }
}
</style>
