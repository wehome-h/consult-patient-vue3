import { IllnessTime } from '@/enums'
import { timeOptions, flagOptions } from '@/services/constants'

// 获取患病时间
export const getIllnessTimeText = (time: IllnessTime) =>
  timeOptions.find((item) => item.value === time)?.label

// 获取是否就诊
export const getConsultFlagText = (flag: number) =>
  flagOptions.find((item) => item.value === flag)?.label
