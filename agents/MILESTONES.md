# AI创作平台 Milestones

全部分期开发，GitHub Releases标记每个Milestone。每个含小步、预计时间、验收标准。优先MVP (Milestone 1-6, ~4-6周)。

## Milestone 1: 项目初始化 & Auth (3-5天)
- [ ] 初始化Turborepo monorepo (apps/frontend, apps/backend, packages/ui/tsconfig/ui)
- [ ] Backend: Bun + Hono + tRPC setup (health endpoint)
- [ ] Frontend: Rsbuild + TanStack Router/Query + shadcn/ui boilerplate
- [ ] Supabase项目创建 + Drizzle schema (users表)
- [ ] Auth: Supabase Auth (email/微信) + tRPC protected procedures
- [ ] Frontend login/register页面 + session persist
**验收**: 登录成功，跨app类型共享 (tRPC)。

## Milestone 2: 用户资源库 (3天)
- [ ] Drizzle: users_assets表 + migrations
- [ ] Backend: tRPC mutations (uploadAsset, listAssets, deleteAsset)
- [ ] Supabase Storage buckets (user_assets)
- [ ] Frontend: /assets页面，网格视图 + 文件上传 (drag-drop) + 预览
- [ ] 集成TanStack Query无限加载 + 搜索
**验收**: 上传图片/视频，管理列表，素材ready for创作。

## Milestone 3: 广场瀑布流 (4天)
- [ ] Drizzle: works表 (id, user_id, title, thumbnail, type, likes, views)
- [ ] Backend: tRPC queries (getFeed, likeWork, shareWork)
- [ ] Frontend: /feed页面，Masonry瀑布流 + Infinite scroll (TanStack Query)
- [ ] 卡片UI: 缩略图 + 点赞/分享 + 跳转详情
**验收**: 模拟数据瀑布流，登录点赞互动。

## Milestone 4: AI对话 (3天)
- [ ] Backend: tRPC + OpenAI/Groq streaming chat (文生文)
- [ ] Frontend: /chat页面，聊天UI (shadcn Chat components) + streaming
- [ ] 历史记录 (Drizzle chats表)
**验收**: 实时对话，保存会话。

## Milestone 5: 无限画布生图 (5-7天)
- [ ] Backend: tRPC + OpenAI DALL-E/Replicate (text2img, img2img)
- [ ] Frontend: /canvas页面，Fabric.js无限画布 + 工具栏 (画笔/拖拽/图层)
- [ ] 集成资源库: 拖素材到画布
- [ ] AI面板: 对话prompt生图 → 插入画布
- [ ] 导出: PNG/SVG + 保存为work
**验收**: 文生图到画布编辑 → 分享广场。

## Milestone 6: 视频时间轴 (5-7天) - MVP完成
- [ ] Drizzle: video_clips表 (关联works)
- [ ] Backend: tRPC + Replicate视频生成 (多卡片prompt) + 队列(Webhook)
- [ ] Frontend: /video页面，React Flow时间轴 + 卡片Dnd (文本/图从资源库)
- [ ] 预览: FFmpeg.wasm/MP4播放
- [ ] 生成 → 自动上传广场
**验收**: 拖3卡片 → AI视频 → 广场feed。

## Milestone 7: 生产优化 (1周)
- [ ] PWA + Service Worker
- [ ] 测试: Vitest单元 + Playwright E2E
- [ ] Docker: 多阶段构建 + Compose local
- [ ] 部署: Railway/Render，CI/CD GitHub Actions
**验收**: Docker run，E2E测试通过。

## Milestone 8: 扩展&变现 (ongoing)
- [ ] 多模态: TTS/Whisper
- [ ] 社交: Remix/协作
- [ ] 监控: Sentry

**总MVP时间**: 4-6周。每个Milestone后demo + GitHub Release。
