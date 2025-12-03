# 📘 **AI 项目规则模板（加强版 + 你的 5 条要求已整合）**

文件名建议：
`.ai-project-rules.md`
（全部小写、短横线）

---

# 0. 命名/文件规范（你的要求 #1）

## 📌 文件命名强制规范

* **文件名必须全小写**
* **单词用短横线 `-` 连接**
* 不得使用大写字母
* 不得使用下划线 `_`
* React 组件文件也要小写（例如 `video-editor.tsx`）

示例：

```
good: video-editor.tsx
bad: VideoEditor.tsx
bad: video_editor.tsx
```

---

# 1. 代码规范（你的要求 #2）

## 📌 格式化 & Lint

* **只允许使用 Biome**
* 禁止使用：

  * ESLint ❌
  * Prettier ❌
  * Stylelint ❌
* 必须启用：

  * `biome.json`
  * import 排序

---

# 2. 注释规范（你的要求 #3）

## 📌 复杂逻辑必须写 JSDoc（强制）

* 所有复杂函数
* 所有 class
* 所有设计模式实现
* 所有 RxJS stream
* 所有自定义 hooks
* 所有核心组件
  都 **必须按照 JSDoc 注释标准**。

示例：

```ts
/**
 * 创建视频渲染任务
 * @param {VideoRenderOptions} options - 渲染配置
 * @returns {Promise<VideoJob>} 渲染任务对象
 */
export async function create-video-job(options) {
  ...
}
```

禁止：

```ts
// 简单一句话注释 ❌
// 随便写一句说明 ❌
```

---

# 3. 文件拆分规范（你的要求 #4）

## 📌 禁止出现大文件（>300 行）

必须拆分：

* UI 拆成：
  `component + hook + store + types`

* 复杂逻辑拆成：
  `strategy / adapter / observer / pipeline`

* 网络逻辑拆成：
  `trpc-hooks + services + utils`

* Canvas/Editor 拆成：
  `core + plugins + tools + operators`

AI 在输出代码时必须检查：

* 如果一个文件过长 → 自动拆为多个文件
* 必须遵守 **关注点分离 (SoC)**
* React 组件中禁止写大量逻辑（必须拆 hook）

---

# 4. 设计模式（你的要求 #5）

AI 必须自动判断能否应用设计模式：

## ✔ 如果需要模式 → 必须使用

涉及以下场景必须使用对应模式：

| 场景                    | 必须使用的设计模式                       |
| --------------------- | ------------------------------- |
| 渲染管线                  | Pipeline Pattern                |
| 视频轨道调度                | Command Pattern                 |
| 图层/形状系统               | Composite Pattern               |
| 多渲染器适配（Fabric + Pixi） | Strategy / Adapter Pattern      |
| 音视频插件                 | Plugin Pattern                  |
| 状态变更通知                | Observer Pattern / RxJS Subject |
| 资源加载（异步可替换）           | Factory + Strategy Pattern      |

禁止在明明需要设计模式的地方写 procedural 风格的代码。

---

# 5. RxJS 使用规范（你的要求 #5）

在以下情况中 **必须使用 RxJS**：

### ✔ Canvas 编辑器中

* 鼠标拖拽事件
* 多工具状态变化
* 图层变化通知
* 时间轴事件流
* Undo/Redo 操作流
* 多源事件合并（merge/combineLatest）

### ✔ 视频渲染

* 进度推送
* 多任务并发执行
* 状态可观察对象

### 必须使用：

* `BehaviorSubject`
* `Subject`
* `Observable`
* `scan`
* `switchMap`
* `mergeMap`
* `debounceTime`

禁止以下写法：

* 手写 event emitter ❌
* 用 zustand 替代事件流 ❌
* 滥用 Promise 链处理复杂事件 ❌

---

# 6. 综合行为规范（AI 生成时必须遵守）

### ✔ 必须做到

* 输出的所有文件名严格小写 + 短横线
* 使用 biome 格式化风格
* 必须给复杂逻辑写 JSDoc
* 必须拆分文件
* 必须识别何时用设计模式
* 必须用 RxJS 处理事件系统
* TypeScript 类型必须明确

### ❌ 禁止

* 输出大写文件名
* 使用 eslint/prettier
* 使用没有注释的复杂逻辑
* 生成 500 行以上的文件
* 使用 React Router / Express / Nest 等未选技术
* 自己改项目目录结构

---