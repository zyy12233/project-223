import vue from '@vitejs/plugin-vue';
import { fileURLToPath, URL } from 'node:url';
import path from 'path';
import Unocss from 'unocss/vite';
import { defineConfig } from 'vite';
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons';

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [
    vue(),
    Unocss(),
    createSvgIconsPlugin({
      // 指定需要缓存的图标文件夹
      iconDirs: [path.resolve(process.cwd(), 'src/assets/icons')],
      // 指定symbolId格式
      symbolId: 'icon-[dir]-[name]',
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  esbuild: {
    // 生产环境去除打印
    pure: ['console.log'],
  },
  build: {
    // 低版本浏览器兼容处理
    target: 'es2015',
    // 低版本浏览器 css兼容处理
    cssTarget: 'chrome75',

    // 静态资源分类和包装
    rollupOptions: {
      output: {
        chunkFileNames: 'public/assets/js/[name]-[hash].js',
        entryFileNames: 'public/assets/js/[name]-[hash].js',
        assetFileNames: 'public/assets/[ext]/[name]-[hash].[ext]',
      },
    },
  },
});
