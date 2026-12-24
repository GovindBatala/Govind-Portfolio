import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import assistantHandler from './api/chat.js'

const assistantApi = {
  name: 'assistant-api',
  configureServer(server) {
    server.middlewares.use('/api/chat', assistantHandler)
  },
}

export default defineConfig(({ mode }) => {
  const privateEnv = loadEnv(mode, process.cwd(), 'GEMINI_')
  Object.entries(privateEnv).forEach(([key, value]) => {
    if (!process.env[key]) {
      process.env[key] = value
    }
  })

  return {
    plugins: [react(), assistantApi],
  }
})
