import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import assistantHandler from './api/chat.js'
import contactHandler from './api/contact.js'

const assistantApi = {
  name: 'assistant-api',
  configureServer(server) {
    server.middlewares.use('/api/chat', assistantHandler)
  },
}

const contactApi = {
  name: 'contact-api',
  configureServer(server) {
    server.middlewares.use('/api/contact', contactHandler)
  },
}

export default defineConfig(({ mode }) => {
  const privateEnv = Object.assign(
    {},
    loadEnv(mode, process.cwd(), 'GEMINI_'),
    loadEnv(mode, process.cwd(), 'CONTACT_'),
    loadEnv(mode, process.cwd(), 'RESEND_'),
  )
  Object.entries(privateEnv).forEach(([key, value]) => {
    if (!process.env[key]) {
      process.env[key] = value
    }
  })

  return {
    plugins: [react(), assistantApi, contactApi],
  }
})
