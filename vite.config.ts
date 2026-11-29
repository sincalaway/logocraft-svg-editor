import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig } from "vite";

// LogoCraft 是纯静态前端：构建产物输出到 dist/public，供 Cloudflare Pages / Nginx / express 直接托管。
// 移除了仅用于 Manus 沙盒的运行时注入、调试日志收集与存储代理插件（它们会把约 360 KB 的脚本内联进 index.html）。
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
    },
  },
  envDir: path.resolve(import.meta.dirname),
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
    rollupOptions: {
      output: {
        // 将 React 运行时与第三方 UI 依赖拆为独立长缓存分块，业务代码更新时无需重新下载。
        manualChunks(id) {
          if (!id.includes("node_modules")) return undefined;
          if (/[\\/]node_modules[\\/](\.pnpm[\\/])?(react|react-dom|scheduler)[@\\/]/.test(id)) return "react";
          if (/[\\/]node_modules[\\/](\.pnpm[\\/])?jszip[@\\/]/.test(id)) return undefined; // 仅在批量 ZIP 导出时按需加载
          return "vendor";
        },
      },
    },
  },
  server: {
    port: 3000,
    strictPort: false,
    host: true,
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});
