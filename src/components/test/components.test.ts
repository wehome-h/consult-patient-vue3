import { test, expect } from 'vitest'
import { render } from '@testing-library/vue'
import CpRadioBtn from '../CpRadioBtn.vue'

test('CpRadioBtn', async () => {
  // 1. 单独挂载组件
  const wrapper = render(CpRadioBtn, {
    props: {
      options: [
        { label: '选项1', value: 1 },
        { label: '选项2', value: 2 }
      ],
      modelValue: 1
    }
  })

  // console.log(wrapper.html())
  // 2. 测试组件渲染
  wrapper.getByText('选项1')
  wrapper.getByText('选项2')
  // wrapper.getByText('选项3') // 报错

  // 3. 测试 props
  expect(wrapper.queryByText('选项1')?.classList.contains('active')).toBe(true)

  // 4. 自定义事件 (update:modelValue)
  wrapper.queryByText('选项2')?.click()
  expect(wrapper.emitted()['update:modelValue'][0]).toEqual([2])
  // 更新props
  await wrapper.rerender({ modelValue: 2 })
  expect(wrapper.queryByText('选项2')?.classList.contains('active')).toBe(true)
})
