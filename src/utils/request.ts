import axios, { AxiosError, type Method } from 'axios'
import { useUserStore } from '@/stores'
import { showToast } from 'vant'
import router from '@/router'

export const baseURL = 'https://consult-api.itheima.net/'
const instance = axios.create({
  // 1. 基础地址 超时时间
  baseURL,
  timeout: 10000
})

instance.interceptors.request.use(
  (config) => {
    // 2. 携带token
    const store = useUserStore()
    if (store.user?.token) {
      config.headers.Authorization = `Bearer ${store.user.token}`
    }
    return config
  },
  (err) => Promise.reject(err)
)

instance.interceptors.response.use(
  (res) => {
    // 3. 处理业务失败
    if (res.data.code !== 10000) {
      // 错误提示
      showToast(res.data.message || '业务失败')
      // 返回错误的 promise
      return Promise.reject(res.data)
      // 传入 code 将来 catch 的时候可以使用
    }
    // 4. 摘取核心响应数据
    return res.data
  },
  (err: AxiosError) => {
    // 5. 处理 401 错误
    if (err.response?.status === 401) {
      // 1. 清除用户信息
      const store = useUserStore()
      store.delUser()
      // 2. 跳转登录页面
      router.push({
        path: '/login',
        query: { returnUrl: router.currentRoute.value.fullPath }
      })
    }
    return Promise.reject(err)
  }
)

export default instance

type Data<T> = {
  code: number
  message: string
  data: T
}

export const request = <T>(
  url: string,
  method: Method = 'GET',
  submitData?: object
) => {
  // 参数: 地址, 请求方式, 提交的数据
  // 返回: promise
  /**
   * 为什么要给 instance.request 设置<T, Data<T>>
   * 1. 第一个 T 是告诉 axios 我们期待服务器返回的数据类型是 T
   * 2. 第二个 Data<T> 是告诉 axios 我们服务器返回的整体类型是 Data<T> 因为我们响应拦截器中会返回 res.data
   * 3. 这样我们在使用 request 的时候就会自动推断出返回值类型是 Data<T>
   * 4. 也就是我们在使用 request 的时候可以得到很好的类型提示
   */
  return instance.request<T, Data<T>>({
    url,
    method,
    [method.toUpperCase() === 'GET' ? 'params' : 'data']: submitData
  })
}
