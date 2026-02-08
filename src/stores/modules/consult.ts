import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { ConsultIllness, PartialConsult } from '@/types/consult'
import { ConsultType } from '@/enums'

export const useConsultStore = defineStore(
  'cp-consult',
  () => {
    // 问诊信息
    const consult = ref<PartialConsult>({})
    // 记录问诊类型
    const setType = (type: ConsultType) => {
      consult.value.type = type
    }
    // 记录问诊级别
    const setIllnessType = (type: 0 | 1) => {
      consult.value.illnessType = type
    }
    // 记录科室
    const setDep = (depId: string) => {
      consult.value.depId = depId
    }
    // 记录病情
    const setIllness = (illness: ConsultIllness) => {
      consult.value.illnessDesc = illness.illnessDesc
      consult.value.illnessTime = illness.illnessTime
      consult.value.consultFlag = illness.consultFlag
      consult.value.pictures = illness.pictures
    }
    // 记录患者
    const setPatient = (patientId: string) => {
      consult.value.patientId = patientId
    }
    // 记录优惠券
    const setCoupon = (couponId: string) => {
      consult.value.couponId = couponId
    }
    // 清理数据
    const clear = () => (consult.value = {})
    return {
      consult,
      setType,
      setIllnessType,
      setDep,
      setIllness,
      setPatient,
      setCoupon,
      clear
    }
  },
  {
    persist: true
  }
)
