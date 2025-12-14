import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import svgr from 'vite-plugin-svgr'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),svgr({
    include: '**/*.svg',
      svgrOptions: {
        icon: true,
      },
    }),],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@app': path.resolve(__dirname, './src/app'),
      '@page': path.resolve(__dirname, './src/page'),
      '@widget': path.resolve(__dirname, './src/widget'),
      '@feature': path.resolve(__dirname, './src/feature'),
      '@entity': path.resolve(__dirname, './src/entity'),
      '@shared': path.resolve(__dirname, './src/shared'),    
    },
  },
  server:{
    host: '0.0.0.0'
  }
})

