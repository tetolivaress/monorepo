import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  // Load environment variables
  const env = loadEnv(mode, process.cwd(), '')
  
  return {
    plugins: [react()],
    server: {
      port: Number(env.VITE_BACKOFFICE_PORT) || 3000,
    },
    // You can also define environment variables for the client side
    define: {
      __APP_VERSION__: JSON.stringify(env.APP_VERSION || '1.0.0'),
    }
  }
})
