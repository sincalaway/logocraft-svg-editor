<p align="center">
  <a href="https://logocraft-svg-editor.pages.dev">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./client/public/logo-wordmark-dark.svg" />
      <img src="./client/public/logo-wordmark.svg" alt="LogoCraft — SVG 标志编辑器" width="300" />
    </picture>
  </a>
</p>

<p align="center"><a href="https://logocraft-svg-editor.pages.dev">在线体验</a> · <a href="./DEPLOYMENT.md">部署指南</a> · <a href="./CHANGELOG.md">更新日志</a></p>

# LogoCraft SVG Editor

[![Continuous Integration](https://github.com/sincalaway/logocraft-svg-editor/actions/workflows/ci.yml/badge.svg)](https://github.com/sincalaway/logocraft-svg-editor/actions/workflows/ci.yml)
[![Cloudflare Pages deployment guide](https://img.shields.io/badge/Cloudflare%20Pages-deploy-F38020?logo=cloudflare&logoColor=white)](./DEPLOYMENT.md#cloudflare-pages推荐)
[![License: MIT](https://img.shields.io/badge/License-MIT-367D97.svg)](./LICENSE)

LogoCraft 是一个浏览器端 SVG 标志编辑器，围绕**精密工作台**的编辑体验构建。它将多画板、智能参考线、图层与版本控制、可复用模板及专业导出组合在一个本地优先的界面中。

## 核心能力

| 模块 | 已实现能力 |
| --- | --- |
| 画布与编辑 | 框选、多选、八向调整、旋转吸附、整体缩放、滚轮缩放、智能吸附、对齐与分布。 |
| 画板 | 可创建、重命名、切换和删除多个画板；支持自定义尺寸、出血和 px/mm/in 单位。 |
| 图层 | 拖拽排序、分组、锁定、隐藏和多选批量属性编辑。 |
| 参考线 | 创建、拖拽、锁定、着色、显示切换、命名预设及参考线对齐。 |
| 历史 | 撤销/重做、命名快照、收藏快照、缩略图、像素叠加差异与区域标注。 |
| 模板与交付 | 共享画板模板保存、JSON 导入/导出、命名规则、SVG/PNG 批量导出及 ZIP 打包。 |

## 快速开始

安装依赖并启动本地开发环境：

```bash
pnpm install
pnpm dev
```

进行发布前检查：

```bash
pnpm check
pnpm build
```

## 部署与开源

项目可部署到 Cloudflare Pages、Cloudflare 的直接部署流程，或任意 Nginx 静态服务器。仓库根目录的 [DEPLOYMENT.md](./DEPLOYMENT.md) 提供 Cloudflare Pages、Wrangler、Nginx 和 HTTPS 的完整步骤。

LogoCraft 采用 [MIT License](./LICENSE) 发布。你可以自由使用、修改和分发项目，但应保留许可证与版权声明。

## 版本与发布

每一次可发布变更都会记录在 [CHANGELOG.md](./CHANGELOG.md)。版本号、发布前检查和 GitHub Release 步骤见 [RELEASING.md](./RELEASING.md)。推送到 `main` 或创建拉取请求时，GitHub Actions 会执行 TypeScript 检查和生产构建。

创建并推送形如 `v1.0.1` 的版本标签后，仓库会自动创建对应的 GitHub Release。Dependabot 会按周检查 npm 依赖、按月检查 GitHub Actions 依赖，并以拉取请求形式提供更新。

## 批量导出命名规则

批量交付面板支持以下占位符：

| 占位符 | 含义 | 示例 |
| --- | --- | --- |
| `{project}` | 工程名称 | `brand-system` |
| `{index}` | 画板序号 | `01` |
| `{artboard}` | 画板名称 | `cover` |
| `{date}` | 导出日期 | `2026-08-15` |

默认规则为 `{project}_{index}_{artboard}`。启用 ZIP 后，全部 SVG 或 PNG 会下载为单一归档文件。

## 数据与隐私

工程、画板、参考线、模板和偏好默认保存在当前浏览器的本地存储中。工程 JSON 与共享模板 JSON 可用于备份、迁移或团队传递；模板文件不包含任何远程凭据。

## 项目结构

```text
client/src/pages/Home.tsx           # 编辑器状态与画布交互
client/src/components/              # 参考线、效率工具和交付工具盘
client/src/index.css                # 精密工作台设计令牌与组件样式
client/public/logo.svg              # 品牌标志（另有 logo-wordmark*.svg、favicon.svg、og-image.png）
client/public/_headers              # Cloudflare Pages 缓存与安全响应头
DEPLOYMENT.md                       # 发布和部署说明
```

## 贡献建议

提交功能前请运行 `pnpm check` 与 `pnpm build`。涉及编辑器交互的改动应同时验证桌面端和窄屏画板可读性，并保持琥珀色仅用于当前选择、精准锚点和主要执行动作。

## 品牌标志

LogoCraft 标志是一枚珊瑚橙圆角方块，内含一条白色贝塞尔曲线构成的 “C”（Craft），两端为矢量编辑中的方形锚点，右上角的控制柄与圆点代表钢笔工具的手柄——直接表达“用路径与锚点打造标志”。主色为珊瑚橙渐变 `#FF8A5B → #EE4E2B`，锚点使用石墨色 `#1C1A18`，与编辑器的石墨工作台和琥珀强调色保持一致。16px 下仍可辨认曲线与锚点。
