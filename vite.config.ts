import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// 生产构建与本地开发共用的 Vite 配置；base 默认根路径 '/'
export default defineConfig({
  plugins: [vue()],
  server: { port: 5175, host: '127.0.0.1' },
  preview: { port: 4173, host: '127.0.0.1' },
})
