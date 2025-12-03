# AI创作平台 ROADMAP

## Phase 0: 准备 (1天)
- 生成项目文档 (ROADMAP + Tech Stack)
- 初始化 Turborepo monorepo
- Supabase 项目创建 (auth/DB/storage)

## Phase 1: MVP 核心 (2-3周, 目标: 可demo广场+生图)
1. **Monorepo + 基础UI** (2天): Turborepo + Next.js 15 + shadcn/ui + Tailwind
2. **Auth & 用户系统** (2天): Supabase Auth (email/微信), 用户profile
3. **广场瀑布流** (3天): Masonry layout + Infinite scroll + Supabase queries (点赞/分享)
4. **AI对话** (2天): Vercel AI SDK + OpenAI/Groq chat UI (文生文)
5. **无限画布生图** (5天): Fabric.js canvas + OpenAI DALL-E/Replicate (对话/图生图) + 编辑工具

**MVP Demo**: 登录→广场浏览→聊天生图→画布编辑→分享

## Phase 2: 视频生成 (2-3周)
1. **视频时间轴** (5天): React Flow/Dnd-kit 拖拽卡片 (文本/图上传) + 时间轴播放
2. **AI视频生成** (4天): Replicate (Sora-like: Kling/Luma) + 队列 (BullMQ) + WebSocket 通知
3. **渲染&导出** (3天): Remotion/FFmpeg.wasm 浏览器预览/MP4导出

## Phase 3: 优化&生产 (2周)
1. **性能/规模**: PWA, WebGPU, Edge Runtime, Redis缓存
2. **测试**: Playwright E2E, Vitest单元
3. **变现**: Freemium (Stripe), Pro订阅
4. **部署**: Vercel + CI/CD (GitHub Actions)

## Phase 4: 扩展 (ongoing)
- 多模态: TTS (ElevenLabs), 语音输入 (Whisper)
- 社交: Remix作品, 多人协作
- 模型: Kimi/Grok接入, 自建prompt库
- 移动: React Native Web

**里程碑**: MVP GitHub 1k星 → Bilibili demo → VC pitch
