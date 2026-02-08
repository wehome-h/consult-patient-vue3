import Mock from 'mockjs'

/**
 * request(import.meta.env.VITE_APP_CALLBACK + '/patient/message/sys/list').then(
      (res) => {
        console.log(res)
      }
    )
 * 注意：调用接口的时候 url 前缀跟 地址栏一样

  {
    // 文本类
    title: '@ctitle(5, 10)',      // 5-10字中文标题
    content: '@cparagraph(2, 4)', // 2-4段中文内容
    sentence: '@csentence(10, 20)', // 10-20字中文句子

    // 个人信息
    name: '@cname',               // 中文姓名
    province: '@province',        // 省份
    city: '@city',                // 城市
    county: '@county',            // 县区

    // 其他
    email: '@email',              // 邮箱
    phone: '@phone',              // 手机号
    url: '@url',                  // URL
    image: '@image("200x100")',   // 图片URL
    color: '@color',              // 颜色值
    date: '@date',                // 日期
    datetime: '@datetime',        // 日期时间
  }

 */
export default [
  // 模块接口
  {
    url: '/patient/message/sys/list',
    method: 'GET',
    timeout: '500',
    response: () => {
      const data = []

      for (let i = 0; i < 10; i++) {
        data.push(
          Mock.mock({
            id: '@id',
            title: '@ctitle(10, 20)',
            content: '@cparagraph(1, 3)',
            // 随机生成 0 或 1
            status: '@integer(0, 1)',
            createTime: '@datetime',
            type: '@integer(1, 3)',
            avatar: '@image("100x100")'
          })
        )
      }

      // 返回模拟的数据
      return {
        code: 10000,
        message: '模拟数据成功',
        data
      }
    }
  }
]
