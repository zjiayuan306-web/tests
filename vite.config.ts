import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 根据部署平台自动设置 base 路径
// Vercel: 使用 '/' (根路径)
// GitHub Pages: 使用 '/zjjyy/' (仓库名路径)
// 可以通过环境变量 VITE_BASE_PATH 手动指定
const getBasePath = () => {
  // 优先使用手动指定的 base 路径
  if (process.env.VITE_BASE_PATH) {
    return process.env.VITE_BASE_PATH;
  }
  // Vercel 环境变量
  if (process.env.VERCEL || process.env.VERCEL_ENV) {
    return '/';
  }
  // GitHub Pages 环境变量
  if (process.env.GITHUB_REPOSITORY) {
    const repoName = process.env.GITHUB_REPOSITORY.split('/')[1];
    return `/${repoName}/`;
  }
  // 默认：使用根路径（适用于 Vercel）
  return '/';
};

export default defineConfig({
  base: getBasePath(),
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
    dedupe: ['@google/generative-ai'],
  },
  build: {
    commonjsOptions: {
      include: [/node_modules/],
      transformMixedEsModules: true,
    },
    outDir: 'dist',
  },
  optimizeDeps: {
    include: ['@google/generative-ai'],
    esbuildOptions: {
      target: 'es2020',
    },
  },
});
