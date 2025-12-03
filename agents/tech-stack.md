# Tech Stack (Updated)

## Monorepo & Build
- **Turborepo**: 管理 apps/frontend, apps/backend, packages/ui/tsconfig
- **TypeScript**: 全项目

## 前端
- **Rsbuild**: 快速构建工具 (Vite-like, Rust-powered)
- **TanStack Router**: 文件系统路由 + 类型安全
- **TanStack Query**: 数据获取/缓存 (完美配 tRPC)
- **shadcn/ui + Tailwind CSS**: 组件库 + 样式
- **Lucide React**: 图标

## 后端
- **Bun**: 快速 JS runtime (API server)
- **Hono**: 轻量 web 框架 (路由/中间件)
- **tRPC**: 类型安全 API (端到端类型)
- **Drizzle ORM**: 类型安全 Postgres ORM

## 数据库/存储
- **Supabase**: Postgres DB + Auth (email/微信) + Storage (资产) + Realtime
  - **免费额度**: 是！免费层: 500MB DB, 1GB storage, 50k MAU, 5GB 带宽/月。足够MVP/1k用户。
  - **+ Drizzle**: 完美兼容！Drizzle 用 Supabase Postgres URL 连接，无缝集成。

## AI 集成
- **聊天/文生文**: OpenAI GPT-4o-mini / Groq / Kimi (via tRPC)
- **生图**: OpenAI DALL-E 3 / Replicate (Flux/Stable Diffusion)
- **视频**: Replicate (Kling AI / Luma Dream Machine / Runway Gen-3)
- **Vercel AI SDK** (可选, 前端 streaming)

## 图形/编辑
- **Fabric.js**: 无限画布编辑 (推荐: 开箱拖拽/图层/导出)。PixiJS 备选高性能渲染，但编辑需自建。
  - **PixiJS vs Fabric**: Fabric 优于编辑场景 (你的无限画布)；Pixi 胜高性能动画/游戏 (视频预览用Pixi)。混合: Fabric编辑 + Pixi渲染。
- **React Flow / Dnd-kit**: 视频时间轴卡片拖拽
- **Remotion / FFmpeg.wasm**: 视频渲染/预览

## 状态/性能
- **Zustand / Jotai**: 状态管理
- **PWA + Service Worker**: 离线/缓存

## 测试/监控
- **Vitest + Playwright**: 测试
- **Sentry + Vercel/Lighthouse**: 监控

## 部署/运维
- **Docker**: 多阶段构建 (Bun frontend/backend)
- **Docker Compose**: Local dev
- **Railway/Render/自建 VPS**: 部署 (Bun原生Docker支持)
- **GitHub Actions**: CI/CD

**成本估算**: Dev免费, Prod $20-100/月 (Supabase免费 + Replicate API)。浏览器优先，Docker一键部署。

## 用户资源库
- **Supabase Storage**: 用户上传素材 (图片/视频)
- **Drizzle Schema**: `users_assets` 表 (id, user_id, file_url, type, tags, created_at)
- **UI**: 网格视图 + 上传/拖拽 + 搜索/标签
