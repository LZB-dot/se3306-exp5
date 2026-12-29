import { beforeEach } from 'vitest'

// 每个用例执行前清空本地存储，避免用例之间残留数据互相干扰
beforeEach(() => {
  localStorage.clear()
})
