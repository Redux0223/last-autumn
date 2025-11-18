# Ultimate 前端开发约定（dev_rules）

本项目说明仅针对 `ultimate/` 目录下的 **前端游戏 Hub 应用**，帮助后续工程师快速理解结构并安全扩展新的游戏模式。

---

## 1. 技术栈与运行方式

- **技术栈**  
  - Vue 3（`<script setup>`）  
  - Vite  
  - Vue Router  
  - Pinia  
  - 手写 CSS + 一组共享 HUD UI 组件（`src/shared/ui`）

- **入口**  
  - `src/main.js`：创建 Vue app、注册 Pinia 和 Router、挂载 `#app`。  
  - `src/App.vue`：只渲染 `<RouterView />`。

- **路由**  
  - 配置位置：`src/router/index.js`。  
  - 当前路由：`/` (Shell)、`/story`、`/gacha`、`/maker`、`/explorer`。  
  - 采用 lazy-load：`component: () => import('../modes/story/StoryMode.vue')`。

---

## 2. 目录结构（只列与 ultimate 相关部分）

```text
ultimate/
  src/
    main.js          # Vue 入口
    App.vue          # 根组件
    router/          # 路由
    shell/           # ShellLanding（模式 Hub）
    modes/           # 各游戏模式
      story/
      gacha/
      maker/
      explorer/
    shared/
      stores/        # 跨模式共享 store（目前只有 useProgressionStore）
      ui/            # 共享 UI 组件（UiWindow / UiButton / UiCard 等）
    assets/          # 所有本地图片资源
      story/
      gacha/
      maker/
      explorer/
      ...
```

> 约定：新增模式统一放在 `src/modes/<modeKey>/` 下，使用相同分层：`Mode.vue + store + data + components`。

---

## 3. 状态管理约定（Pinia）

- **每个模式一个独立 store**  
  - 示例：
    - Story：`src/modes/story/store/useStoryStore.js`，Pinia id：`ultimate-story`
    - Gacha：`src/modes/gacha/store/useGachaStore.js`，Pinia id：`ultimate-gacha`
    - Maker：`src/modes/maker/store/useMakerStore.js`，Pinia id：`ultimate-maker`
    - Explorer：`src/modes/explorer/store/useExplorerStore.js` + `useExplorerScenarioStore.js`

- **跨模式共享只通过 shared store**  
  - 当前只有一个：`src/shared/stores/useProgressionStore.js`  
  - Pinia id：`ultimate-progression`  
  - 提供：
    - `totalEp`：当前 EP  
    - `addExplorationPoints(amount, source?)`  
    - `spendExplorationPoints(amount, source?)`  
    - `redeemPrismsWithEp(count, epPerPrism?)`

- **禁止做的事**  
  - 不要在模式 store 之间互相直接 import 对方的 store。  
  - 若确需模式间协作，请通过 shared store（例如 EP）来传递信息。

---

## 4. 资源与路径约定（非常重要）

- 资源统一放在 `src/assets/<模块>/...` 下面，按模块分子目录：
  - `assets/story/bg/...`  
  - `assets/gacha/characters/...`、`assets/gacha/cg/...`  
  - `assets/maker/avatars/...`  
  - `assets/explorer/worlds/...`、`assets/explorer/npcs/...`

- 所有从 `modes/*/data` 或 `modes/*/store` 加载的图片，**必须**通过 `new URL(..., import.meta.url)` 解析，并且使用 **三层 `../`** 回到 `src`：

  ```js
  // 在 src/modes/<mode>/data 或 store 内
  const asset = (file) => new URL(`../../../assets/<mode-subdir>/${file}`, import.meta.url).href
  ```

- 常见错误（避免）  
  - 使用两层 `../../assets/...` 会导致路径指向 `src/modes/assets`，从而变成 `.../data/undefined`。  
  - 直接写绝对 URL（如 `/src/assets/...`）在打包后可能失效。

---

## 5. 共享 UI 组件与样式约定

- **共享 UI 组件目录**：`src/shared/ui/`
  - 目前常用组件：
    - `UiWindow.vue`：像素 HUD 窗口容器（双层边框、统一 padding）。
    - `UiButton.vue`：按钮，支持主按钮 / 次按钮风格。
    - `UiCard.vue`：卡片，用于 Shell 模式卡片、Gacha 卡片等。
    - `UiPanel.vue`：次级面板容器。
    - `UiSegmentedControl.vue`：段控制（模式切换）。
    - `UiBadge.vue`：小标签（chip）。

- **使用方式**  
  - 通过别名导入：

    ```js
    import UiWindow from '@/shared/ui/UiWindow.vue'
    import UiButton from '@/shared/ui/UiButton.vue'
    ```

  - 尽量让所有模式的主内容都包在 `UiWindow` / `UiPanel` 中，保持 HUD 一致性。

- **全局样式**  
  - 在 `src/style.css` 中维护基础颜色、背景、字体、间距等。  
  - 新增模式的特有样式建议以 `.mode-key-*` 命名，避免污染其它页面。

---

## 6. 新增游戏模式的标准步骤

以下步骤假设新增模式 key 为 `companion`。

### 6.1 新建模式目录

- 在 `src/modes/` 下新建目录：

```text
src/modes/companion/
  CompanionMode.vue
  components/
  store/
  data/
```

- `CompanionMode.vue` 的结构可参考：
  - `modes/maker/MakerMode.vue`
  - `modes/explorer/ExplorerMode.vue`

核心模板建议：

```vue
<template>
  <main class="companion-page">
    <UiWindow class="companion-head">
      <RouterLink class="back" to="/">← 返回模式选择</RouterLink>
      <!-- 标题 / 简介等 -->
    </UiWindow>

    <!-- 下方主体布局，可用两列栅格 -->
  </main>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import UiWindow from '@/shared/ui/UiWindow.vue'
import { useCompanionStore } from './store/useCompanionStore'

const companion = useCompanionStore()
</script>
```

### 6.2 定义模式 store

- 在 `src/modes/companion/store/useCompanionStore.js` 中创建 Pinia store：

```js
import { defineStore } from 'pinia'

export const useCompanionStore = defineStore('ultimate-companion', {
  state: () => ({
    // 该模式自己的状态
  }),
  getters: {
    // 派生数据
  },
  actions: {
    // 行为方法
  },
})
```

- 若模式需要 EP：

```js
import { useProgressionStore } from '@/shared/stores/useProgressionStore'

const progression = useProgressionStore()
progression.addExplorationPoints(1, 'companion')
``` 

### 6.3 注册路由

- 修改 `src/router/index.js`，增加：

```js
{
  path: '/companion',
  name: 'companion',
  component: () => import('../modes/companion/CompanionMode.vue'),
},
```

- 保持 lazy-load 风格一致。

### 6.4 在 Shell 中增加模式卡片

- 修改 `src/shell/ShellLanding.vue` 中的 `modes` 数组：

```js
const modes = [
  // ...已有模式
  {
    key: 'companion',
    title: '陪伴模式',
    chip: 'Companion',
    route: '/companion',
    summary: '示例：与绑定 NPC 进行长期陪伴和日常互动。',
    points: [
      '长期关系进度',
      '根据心情变化的台词',
      '可选联动 EP 或其它资源',
    ],
  },
]
```

- 无需改模板结构，Shell 会自动渲染新卡片。

### 6.5 数据与资源

- 在 `src/modes/companion/data/` 下添加 JSON / JS 数据：
  - 例如：`companion-config.json`、`companion-dialogues.js`。

- 资源放在 `src/assets/companion/`，并通过 helper 解析：

```js
const portrait = (file) => new URL(`../../../assets/companion/${file}`, import.meta.url).href
```

---

## 7. 其他开发约定

- **禁止引入后端依赖或网络请求**  
  - 本项目是前端-only Demo，所有逻辑和数据应为本地静态或内存状态。  
  - 若需要伪造异步体验，请使用 `setTimeout` 或本地假数据，而不是实际 HTTP 请求。

- **避免破坏现有模式行为**  
  - 修改 Story / Gacha / Maker / Explorer 时，必须保持其现有 store 行为与数据结构不变。  
  - UI 调整应尽量通过 shared UI 组件和 CSS 完成，而非改动业务逻辑。

- **代码风格**  
  - Vue 组件优先使用 `<script setup>`。  
  - Pinia store 统一使用 `defineStore('ultimate-xxx', { ... })`，id 以 `ultimate-` 前缀命名。  
  - 文案统一用中文，字符串中避免再次出现乱码。

---

如需扩展新的模式或共享能力（例如新的全局资源体系），建议先在 `shared/` 下补充对应模块，再在各模式中按最小侵入原则接入。
