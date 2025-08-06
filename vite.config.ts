import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
        host: '0.0.0.0',
        port: 5173, // or any other port you prefer
      },
  resolve: {
    alias: {
      'lottie-web': 'lottie-web/build/player/lottie_light', // Force ES module version
    },
  },
  build: {
    minify: 'esbuild',
    commonjsOptions: {
      transformMixedEsModules: true,
    },
  },
})

// export default defineConfig ({
//   server: {
//     host: '0.0.0.0',
//     port: 3000, // or any other port you prefer
//   },
//   plugins: [react()],
// resolve: {
//   alias: {
//     'lottie-web': 'lottie-web/build/player/lottie_light', // Force ES module version
//   },
// },
// build: {
//   minify: 'esbuild',
//   commonjsOptions: {
//     transformMixedEsModules: true,
//   },
// },
// });


