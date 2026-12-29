import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'

// 测试环境用 jsdom 模拟浏览器，globals 让测试文件可直接使用 describe/it/expect
export default defineConfig({
  plugins: [vue()],
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['src/**/*.spec.ts'],
    setupFiles: ['./src/test/setup.ts'],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{ts,vue}'],
      exclude: ['src/**/*.spec.ts', 'src/test/**', 'src/labs/**', 'src/main.ts'],
    },
  },
})
