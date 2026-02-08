/* 用户信息 */
export type User = {
  /* token令牌 */
  token: string
  /* 用户ID */
  id: string
  /* 用户名称 */
  account: string
  /* 手机号 */
  mobile: string
  /* 头像 */
  avatar: string
}

// login 登录 register 注册 changeMobile 更换手机号 forgetPassword 找回密码 bindMobile 绑定三方登录
export type CodeType =
  | 'login'
  | 'register'
  | 'changeMobile'
  | 'forgetPassword'
  | 'bindMobile'

type OmitUser = Omit<User, 'token'>

export type UserInfo = OmitUser & {
  /* 关注 */
  likeNumber: number
  /* 收藏 */
  collectionNumber: number
  /* 积分 */
  score: number
  /* 优惠劵 */
  couponNumber: number
  orderInfo: {
    /* 待付款 */
    paidNumber: number
    /* 待发货 */
    receivedNumber: number
    /* 待收货 */
    shippedNumber: number
    /* 已完成 */
    finishedNumber: number
  }
}

// Omit Pick TS的内置类型
// Omit<User, 'token' | 'id'> 省略User类型的token和id属性
// Pick<User, 'token' | 'id'> 选择User类型的token和id属性
// Partial<User> 将User类型的所有属性变为可选
// Required<User> 将User类型的所有属性变为必填
// Record<'a' | 'b', User> 创建一个包含a和b属性的对象，属性值类型为User
// Exclude<'a' | 'b' | 'c', 'a' | 'b'> 从联合类型中排除'a'和'b'
// Extract<'a' | 'b' | 'c', 'a' | 'b'> 从联合类型中提取'a'和'b'
// NonNullable<string | number | null | undefined> 排除null和undefined
// ReturnType<() => User> 获取函数的返回值类型
// InstanceType<typeof UserClass> 获取类的实例类型

// 家庭档案-患者信息
export type Patient = {
  /* 患者ID */
  id?: string
  /* 患者名称 */
  name: string
  /* 身份证号 */
  idCard: string
  /* 0不默认 1默认 */
  defaultFlag: 0 | 1
  /* 0 女 1 男 */
  gender: 0 | 1
  /* 性别文字 */
  genderValue?: string
  /* 年龄 */
  age?: number
}

// 家庭档案-患者信息列表
export type PatientList = Patient[]
