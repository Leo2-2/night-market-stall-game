# 《夜宵出摊啦！》两阶段多对话分工与开场 Prompt 清单

> **使用方式**：按阶段和依赖顺序新建对话，将对应模块的「开场 Prompt」直接复制发送即可。所有新对话共享工作区 `d:\啤酒饮料矿泉水`，并以 [GDD.md](./GDD.md) 作为唯一设计真源。

---

## 第一阶段（MVP 试玩验证版）：10 道精选菜 + 精调前 3 周

### 阶段目标与范围锁定
- **首批 10 道菜（涵盖 5 大类、剪影与色彩强区分）**：
  1. `yangrouchuan` 羊肉串（烧烤串）
  2. `kaomianjin` 烤面筋（烧烤串）
  3. `choudoufu` 臭豆腐（铁板/炸物）
  4. `kaolengmian` 烤冷面（铁板/炸物）
  5. `zhajiliu` 炸鸡柳（铁板/炸物）
  6. `xiaolongxia` 麻辣小龙虾（硬菜）
  7. `jianbingguozi` 煎饼果子（主食）
  8. `bingpijiu` 冰镇大绿棒子啤酒（冰饮）
  9. `ningmengcha` 手打柠檬茶（冰饮）
  10. `bingfen` 红糖冰粉（甜品）
- **精调前 3 周**：
  - **W1（教学关）**：5~6 种菜、16~18 食材、2 层压盖、**5 空盘全开**、2 客并行（2 样为主）、自带「撤回一步」×2。
  - **W2**：7~8 种菜、22~24 食材、3 层压盖、**4 空盘 + 1 锁定盘位**、2 客并行（2 样为主）、解锁免费「临时加盘」×1。
  - **W3**：9~10 种菜、26~28 食材、3 层压盖、**4 空盘 + 1 锁定盘位**、2 客并行（2 样为主，偶有 3 样）、引入**赶时间外卖小哥**（18 秒绿环彩蛋 `+150` 口碑，超时不判负）。
- **外围闭环**：前 3 周满 9 星 → 攒满 **5 星** 即可触发 **Lv.1 小三轮推车 → Lv.2 折叠桌串灯小吃摊** 首次升级体验 + 10 道美食图鉴 + 本地存档。

### 执行顺序（严格防文件冲突）
```
[对话 0：脚手架 + 全局契约 + 占位Stub]（先完成）
       │
       ├──► [对话 1：核心规则引擎 + W1~W3 精调关卡与求解器]  ┐
       ├──► [对话 2：10道SVG贴纸 + Lv.1~2摊位 + 头像 + 音效]  ├── 3个新对话可同时开跑
       └──► [对话 3：主界面 + 选关 + 图鉴 + 结算升级 + 存档]   ┘
       │
       ▼
[对话 4：主舞台整合 + 飞菜/连锁解套动效 + 实机联调]（等 1/2/3 完成后开）
```

---

### 对话 0（前置基座）：脚手架 + 全局数据契约 + 占位 Stub

**独占文件**：`package.json`、`vite.config.ts`、`tsconfig.json`、`index.html`、`src/main.tsx`、`src/index.css`、`src/types/game.ts`、`src/data/foodsMeta.ts`、`src/data/stallLevels.ts`、各组件最小占位 Stub。

**可直接复制的开场 Prompt**：
```text
请先完整阅读工作区根目录的 GDD.md，然后完成第一阶段的「对话 0：工程脚手架与全局接口契约」任务。

你的职责（仅限以下文件，不要写核心游戏引擎或复杂UI）：
1. 在当前工作区初始化 Vite + React 18 + TypeScript 项目（配置 Vitest 方便后续单测，配置 9:16 竖屏移动端友好的基础样式与暖夜深靛蓝背景变量）。
2. 创建 src/types/game.ts，严格按 GDD.md 定义全部前后端共享 TypeScript 类型与接口（为第二阶段 24 道菜、20 周、4 类特殊食客、4 个工具、5 阶摊位预留完整扩展类型，不要写死在 3 周）。
3. 创建 src/data/foodsMeta.ts：先完整列出第一阶段 10 道菜的元数据（yangrouchuan、kaomianjin、choudoufu、kaolengmian、zhajiliu、xiaolongxia、jianbingguozi、bingpijiu、ningmengcha、bingfen），包含中文名、分类、主色调、解锁周数(1~3)、图鉴幽默馋人文案；同时在类型上预留未来扩展至 24 道菜的结构。
4. 创建 src/data/stallLevels.ts：按 GDD.md 定义 Lv.1~Lv.5 共 5 阶摊位配置，解锁星数门槛严格为 0 / 5 / 12 / 20 / 30（与周数解耦）。
5. 为后续并行模块建立最小可编译占位 Stub（固定好导出的 Props 接口与函数签名）：
   - src/components/FoodSticker.tsx
   - src/components/StallBackdrop.tsx
   - src/components/CustomerAvatar.tsx
   - src/audio/soundEngine.ts

验收标准：
- 安装依赖后运行 npm run build 和 tsc --noEmit 全部通过，零 TypeScript 错误。
- 完成后简要汇总你定下来的关键类型和组件 Props 签名，供后续并行对话遵循。
```

---

### 对话 1（并行 A）：核心规则引擎 + 前 3 周精调关卡 + 自动求解器

**独占文件**：`src/engine/*`、`src/data/weeksConfig.ts`（**严禁修改** `src/types/game.ts` 及任何 UI 组件）。

**可直接复制的开场 Prompt**：
```text
请先阅读 GDD.md、src/types/game.ts、src/data/foodsMeta.ts 和 src/data/stallLevels.ts，然后完成第一阶段的「对话 1：核心玩法引擎与前 3 周精调关卡」任务。

你的独占目录：src/engine/* 与 src/data/weeksConfig.ts（请勿修改 src/types/game.ts 和任何 React UI 组件）。

具体要求：
1. 实现纯函数游戏状态机 src/engine/gameEngine.ts（或 gameReducer.ts）：
   - 精确层级压盖判定：计算每块食材的 coveredBy 遮挡关系，拿走上层后实时释放下层高亮态；
   - 点击流转逻辑：点击顶层食材时，若在场食客需要则直接交付（按优先级：计时中外卖小哥 > 距离凑齐所缺最少的食客 > 从左到右）；否则落入底部空盘暂存（每盘限放 1 个食物）；
   - 核心爽点「空盘连锁解套」：每当一位食客凑齐订单离场、新食客进场时，自动检测空盘中是否有新食客需要的食材，生成有序的连锁解套事件列表（供 UI 做 120ms 阶梯飞菜动效）并叠加连击 Combo；
   - 防提前误判死局：只有当可用空盘全满、且解除最新一次压盖后所有顶层高亮食材均无在场食客需要时，才判定爆盘失败；
   - 免费夜市工具：第一阶段完整实现「撤回一步（undo）」和「临时加盘（addTray，解锁第 5 个锁定空盘位）」，同时在接口上预留「颠勺洗牌」「吆喝叫号」扩展点；
   - 口碑与 1~3 星结算：通关保底 1 星；基础分 +100/客、极速热乎奖（≤15秒 +50，≤25秒 +25，>25秒 +0）、连击与连锁解套加分、外卖小哥 18 秒彩蛋 +150（超时转普通客绝不判负）、每个未使用工具结余 +80 口碑；2星 ≥ 基准满分65%，3星 ≥ 85%。
2. 创建 src/data/weeksConfig.ts 与 src/engine/levelGenerator.ts：
   - 精细配置并生成第 1~3 周（使用第一阶段 10 道菜，严格全盘配平）：
     * W1（教学关）：5~6 种菜、16~18 食材、2 层压盖、5 空盘全开、2 客并行（2 样点单为主）、工具 undo×2；
     * W2：7~8 种菜、22~24 食材、3 层压盖、4 空盘 + 1 锁定盘位、2 客并行（2 样为主）、工具 undo×2 + addTray×1；
     * W3：9~10 种菜、26~28 食材、3 层压盖、4 空盘 + 1 锁定盘位、2 客并行（2 样为主偶有 3 样）、引入赶时间外卖小哥、工具 undo×2 + addTray×1。
   - 采用「波次窗口逆向布阵」保证有趣味博弈（需要合理用空盘挪菜并容易触发连锁解套）而非无脑平推。
3. 编写自动求解器 src/engine/solver.ts 与 Vitest 单元测试 src/engine/__tests__/gameEngine.test.ts：
   - 验证 W1~W3 在零道具（基础空盘数）状态下 100% 存在通关解；
   - 覆盖核心规则单测：多客优先级、空盘连锁解套（含二次连换客）、爆盘绝地反击防误判、撤回恢复压盖、加盘解锁第5格、外卖小哥超时不判负、口碑与1~3星公式。

验收标准：运行 vitest 全部通过，npm run build 通过，并打印 W1~W3 求解器验算摘要（总食材数、层数、零道具解的峰值空盘占用）。
```

---

### 对话 2（并行 B）：10 道精细 SVG 美食贴纸 + Lv.1~2 摊位场景 + 头像 + 音效

**独占文件**：`src/assets/foods/*`、`src/components/FoodSticker.tsx`、`src/components/StallBackdrop.tsx`、`src/components/CustomerAvatar.tsx`、`src/audio/soundEngine.ts`、`src/pages/AssetGalleryDev.tsx`（**严禁修改** `src/types/game.ts` 及 `src/engine/*`）。

**可直接复制的开场 Prompt**：
```text
请先阅读 GDD.md（重点看第 6.3 节和第 7 节）、src/types/game.ts、src/data/foodsMeta.ts 和现有的占位组件，然后完成第一阶段的「对话 2：美术 SVG 贴纸、摊位场景、食客头像与拟声音效」任务。

你的独占文件：
- src/assets/foods/*
- src/components/FoodSticker.tsx
- src/components/StallBackdrop.tsx
- src/components/CustomerAvatar.tsx
- src/audio/soundEngine.ts
- src/pages/AssetGalleryDev.tsx
（请勿修改 src/types/game.ts、src/engine/*，并严格保持对话 0 已约定的组件导出接口兼容。）

具体要求：
1. 精绘首批 10 道夜市小吃自定义 SVG 贴纸（yangrouchuan、kaomianjin、choudoufu、kaolengmian、zhajiliu、xiaolongxia、jianbingguozi、bingpijiu、ningmengcha、bingfen）：
   - 统一采用「深棕手绘内线 + 外圈 3~4px 纯白粗贴纸边 + 柔和投影」的贴纸插画风；
   - 10 道菜的外轮廓剪影与主色调高度差异化，缩小到手机屏幕 56px~72px 时依然一眼秒认绝不眼花；
   - FoodSticker 支持状态：高亮可点击（微阴影+hover/active微弹）、被压盖态（约 45% 压暗+降饱和但轮廓清晰）、微旋转角度与小尺寸托盘图标模式。
2. 实现 StallBackdrop.tsx：
   - 精细实现 Lv.1「街边小三轮推车」（昏黄单灯泡、纸板招牌、晚风星夜）和 Lv.2「折叠桌串灯小吃摊」（暖黄摇曳串灯、遮阳棚、夜市氛围），并为 Lv.3~Lv.5 提供美观降级占位以便第二阶段平滑升级。
3. 实现 CustomerAvatar.tsx：
   - 绘制 3~4 款搞怪可爱的普通夜宵食客 SVG 头像 + 1 款极有辨识度的「赶时间外卖小哥」（黄色头盔+焦急表情），支持等待/开心结账/催单表情切换。
4. 实现 src/audio/soundEngine.ts（Web Audio API 零外链合成）：
   - 点选木质清脆“哒”、放入空盘瓷盘“叮”、直接上菜/连锁解套五声音阶递增叮咚音、解锁新盘提示音、通关收银“叮铃”+欢呼和弦、爆盘遗憾短音、静音开关（兼容手机浏览器首次点击解锁 AudioContext）。
5. 创建独立的开发预览组件 src/pages/AssetGalleryDev.tsx，能在一页内集中展示全部 10 张美食贴纸（正常态 vs 压盖态 vs 密集叠放辨识度测试）、Lv.1/Lv.2 摊位场景、食客头像及所有音效试听按钮。

验收标准：npm run build 与 tsc --noEmit 全部通过，视觉风格精致统一、暖夜烟火气浓。
```

---

### 对话 3（并行 C）：外围界面 + 选关页 + 美食图鉴 + 结算升级弹窗 + 本地存档

**独占文件**：`src/store/progressStore.ts`、`src/components/HomeView.tsx`、`src/components/FoodCodexModal.tsx`、`src/components/ResultModal.tsx`、`src/components/TrayArea.tsx`（或外围 UI 组件；**严禁修改** `src/types/game.ts`、`src/engine/*`、对话 2 的文件）。

**可直接复制的开场 Prompt**：
```text
请先阅读 GDD.md（重点看第 3、6 节）、src/types/game.ts、src/data/foodsMeta.ts、src/data/stallLevels.ts 和占位组件接口，然后完成第一阶段的「对话 3：外围界面、图鉴、结算升级与本地存档」任务。

你的独占文件：
- src/store/progressStore.ts
- src/components/HomeView.tsx
- src/components/FoodCodexModal.tsx
- src/components/ResultModal.tsx
- src/components/StallUpgradeModal.tsx
（请勿修改 src/types/game.ts、src/engine/* 以及对话 2 负责的美术/音效实现，直接按接口 import FoodSticker、StallBackdrop、soundEngine 即可。）

具体要求：
1. 实现 src/store/progressStore.ts（localStorage 持久化）：
   - 保存：各周通关状态与最高星级/口碑、累计总星数、当前摊位等级（纯按 0/5/12/20/30 星计算，与周数解耦）、已解锁美食图鉴与各菜累计售出份数、音效开关；
   - 提供更新通关记录的方法，并返回本次通关是否触发了“摊位星级升级”及“新解锁美食列表”。
2. 实现 src/components/HomeView.tsx（9:16 竖屏主界面与选关页）：
   - 顶部结合 StallBackdrop 展示当前摊位名称、等级与距离下一阶摊位的累计星数进度条（例如 3/5 ★ 升级折叠桌串灯摊）；
   - 中部展示第 1~3 周选关卡片（显示周标题、已获 1~3 星、最高口碑），同时把第 4~20 周以“敬请期待/第二阶段”灰色预告入口展示；
   - 底部提供「开始出摊」「美食图鉴（显示已解锁 X/10）」「重置进度（带确认）」「音效开关」按钮。
3. 实现 src/components/FoodCodexModal.tsx：
   - 网格展示 10 道美食图鉴卡片：已解锁显示彩色 FoodSticker、名称、风味标签、累计售出份数与幽默馋人文案；未解锁显示剪影与解锁提示。
4. 实现 src/components/ResultModal.tsx 与 src/components/StallUpgradeModal.tsx：
   - 通关弹窗：展示 1~3 星点亮动画、逐项口碑明细（基础出餐分、极速热乎奖、连击/连锁解套、彩蛋加成、未用工具结余分）、本关新解锁菜品提示，以及「下一周」「重玩冲三星」「回主界面」按钮；
   - 爆盘失败弹窗：幽默提示（“盘子堆满啦，差点就爆单！”）+ 一键重开与回主界面；
   - 摊位升级庆典弹窗：当累计星数跨越 5 星（Lv.1 → Lv.2）等门槛时，播放彩带庆典动画展示新旧摊位蜕变对比。

验收标准：npm run build 与 tsc --noEmit 全部通过，移动端 375px~430px 竖屏排版精致不溢出，暖夜霓虹风格统一。
```

---

### 对话 4（第一阶段合龙）：主舞台整合 + 飞菜/连锁解套动效 + 实机联调验收

**时机**：等对话 1、2、3 全部完成后再开启。  
**独占文件**：`src/components/GameBoardView.tsx`、`src/components/FlyingFoodLayer.tsx`、`src/App.tsx`。

**可直接复制的开场 Prompt**：
```text
请先阅读 GDD.md，并快速检查当前工作区中对话 0~3 已完成的全部代码（src/types/game.ts、src/engine/*、src/data/*、src/components/*、src/audio/*、src/store/*）。现在由你完成第一阶段的最终合龙任务：「对话 4：游戏主舞台整合、核心手感与微交互动效、全链路联调验收」。

你的独占文件：
- src/components/GameBoardView.tsx
- src/components/FlyingFoodLayer.tsx
- src/App.tsx
（如联调中发现小接口差异或轻微 Bug 可做最小修复并在总结中列出。）

具体要求：
1. 实现 9:16 竖屏三区游戏主舞台 src/components/GameBoardView.tsx：
   - 顶部区（约 28%）：渲染 StallBackdrop、当前周数/口碑与星级实时预览进度条、2 位并排在场食客（头像、搞怪气泡台词、订单托盘及已上菜打勾态、外卖小哥 18 秒绿/黄进度环、剩余排队人数）；
   - 中部区（约 50%）：渲染多层压盖的 FoodSticker 摊位盘面，处理精确点击、被压盖食材变暗露边、上层移走后下层食材弹簧弹起亮灯动画；
   - 底部区（约 22%）：固定展示 5 个盘位（W1 全开 5 格；W2~W3 显示 4 格可用 + 1 格带锁样式的加盘道具槽，每盘限放 1 个食物），以及下方免费的夜市绝活工具栏（撤回一步、临时加盘及剩余次数提示）；
   - W1 教学关加入极简不烦人的首次操作气泡引导（如“点亮的食物直接上菜，挡路的会暂存空盘”）。
2. 实现 src/components/FlyingFoodLayer.tsx 核心爽感动效（Juice）：
   - 点击食材后沿平滑抛物线飞入目标顾客托盘或空盘（约 200ms + 落位果冻缩放）；
   - 新客进场触发「空盘连锁解套」时，空盘内符合需求的食材按 120ms 阶梯依次飞出上菜，伴随递增音阶音效与“连锁解套 ×2/×3!”炫彩飘字；
   - 食客结账离场口碑飘字、解锁第 5 盘位动效。
3. 接通 src/App.tsx：
   - 串接 HomeView ↔ GameBoardView ↔ ResultModal / StallUpgradeModal / FoodCodexModal，并在 URL 参数 ?dev=assets 时可打开 AssetGalleryDev.tsx 预览页。
4. 全链路验证：
   - 运行全部单元测试、W1~W3 求解器验算与 npm run build；
   - 启动开发服务器并在真实浏览器（模拟手机竖屏视角）完整实机试玩 W1~W3，重点检查：飞菜与连锁解套动画是否流畅、外卖小哥彩蛋与超时不判负是否准确、攒够 5 星是否触发 Lv.1→Lv.2 升级庆典、无控制台报错与排版溢出。
```

---

## 第二阶段（扩容至完整 20 周成品）：等第一阶段试玩调优满意后再开

第一阶段跑通并试玩满意后，只需再开 **3 个增量并行对话 + 1 个小合龙**，零重构直接扩成完整版：
1. **第二阶段 · 对话 A（关卡与机制扩容）**：补齐 `W4~W20` 关卡配置（食材递进至 110、层数至 11、W4 起 3 客并行且 3 样点单为主）、补齐剩余 2 个免费工具（颠勺洗牌、吆喝叫号）与 3 类特殊食客逻辑（大胃王、探店美食博主顺序吃法、微醺拼单大哥），全量 20 关求解器验算通过。
2. **第二阶段 · 对话 B（美术扩容）**：补画剩余 **14 道** 夜市小吃 SVG 贴纸、**Lv.3~Lv.5** 摊位场景（复古铁皮餐车、霓虹招牌档口、网红大排档烟花）、剩余 3 类特殊食客头像、补齐颠勺/吆喝音效与可选 Lo-Fi 背景节拍。
3. **第二阶段 · 对话 C（社交与收尾）**：补齐 24 道完整图鉴文案、营业战报一键截屏分享卡片 `ShareCardModal.tsx`、第 4~20 周选关解锁与静态托管部署配置。
4. **第二阶段 · 联调验收**：全 20 周联调测试 + 生产打包发布链接。
