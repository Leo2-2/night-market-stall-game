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

## 第二阶段上半程（W4~W10 扩容：接下来的 7 关 + Lv.3~5 完整摊位 + 全部 4 工具）

> **阶段目标与范围锁定（对齐 `GDD.md` 与当前最新代码基座）**：
> - **当前代码基座（务必告知所有新对话，防止按旧版改造）**：
>   - W1~W3 现已扩容并精调为 `30 / 40 / 47` 食材（`3 / 4 / 5` 层），使用 **`100×68` 紧致横矩形等比坐标系 + `TILE_VISUAL_SIZE = 20` + 16×16 真实贴纸轮廓旋转压盖判定（`src/engine/foodMasks.ts` + `src/engine/occlusion.ts`）+ Best-Candidate 有机杂乱散堆算法**。
>   - 美术资产已全面采用 **`gflow image` 手绘 WebP 路线**（256×256 透明底纯白粗描边贴纸、手绘摊位场景、透明底半身立绘 + 圆形头像），非旧版 SVG。
>   - Windows PowerShell 5.1 命令行请统一使用 `npx.cmd` / `npm.cmd`。
> - **新增 7 关（W4 ~ W10，满 30 星刚好解锁全部 Lv.1~Lv.5 五阶摊位！）**：
>   - **W4**：`52` 食材 / `5` 层 / 11 种菜 / **3 客并行 + 3 样点单为主** / 解锁免费工具 **「颠勺洗牌（shuffle）」×1** / 新菜 `tiebanyouyu` 铁板鱿鱼。
>   - **W5**：`57` 食材 / `6` 层 / 12 种菜 / 3 客并行 / 外卖小哥×2 / 新菜 `langyatudou` 狼牙土豆。
>   - **W6**：`62` 食材 / `6` 层 / 13 种菜 / 3 客并行 / 引入 **「深夜大胃王（foodie）」×1**（4~5 样大餐 `+180`）+ 外卖小哥×1 / 新菜 `kaoshenghao` 烤生蚝。
>   - **W7**：`66` 食材 / `7` 层 / 14 种菜 / 3 客并行 / 解锁免费工具 **「吆喝叫号（callNext）」×1** + 大胃王×1 + 外卖小哥×2 / 新菜 `roujiamo` 肉夹馍。
>   - **W8**：`70` 食材 / `7` 层 / 15 种菜 / 3 客并行 / 大胃王×2 + 外卖小哥×1 / 新菜 `kaodianfenchang` 烤淀粉肠。
>   - **W9**：`75` 食材 / `8` 层 / 16 种菜 / 3 客并行 / 大胃王×2 + 外卖小哥×2 / 新菜 `guandongzhu` 关东煮。
>   - **W10**：`80` 食材 / `8` 层 / 17 种菜 / 3 客并行 / 引入 **「探店美食博主（blogger）」×2**（`①→②→③` 顺序吃法 `+200`）+ 大胃王×1 + 外卖小哥×2 / 新菜 `suanmeitang` 冰镇酸梅汤。
> - **执行顺序（零文件冲突）**：
>   ```
>   [W4~W10 对话 0：数据基座 + 7道新菜Meta + 新事件/音效签名]（先完成）
>          │
>          ├──► [W4~W10 对话 1：颠勺/叫号/大胃王/博主引擎 + W4~W10关卡与求解器]  ┐
>          ├──► [W4~W10 对话 2：7道新菜WebP+16x16掩码 + Lv.3~5摊位 + 2位新立绘 + 音效] ├── 3个新对话可同时开跑
>          └──► [W4~W10 对话 3：W1~W10选关视觉优化 + 17道图鉴 + Lv.3~5升级庆典]   ┘
>          │
>          ▼
>   [W4~W10 对话 4：3客并排舞台 + 4工具动效 + 博主①②③槽位 + 全10关实机联调]（等 1/2/3 完成后开）
>   ```

---

### W4~W10 · 对话 0（前置基座）：数据契约 + 7 道新菜元数据 + 新事件与音效占位签名

**独占文件**：`src/types/game.ts`、`src/data/foodsMeta.ts`、`src/data/stallLevels.ts`、`src/audio/soundEngine.ts`（仅追加新方法占位签名，具体合成由对话 2 实现）。

**可直接复制的开场 Prompt**：
```text
请先阅读工作区根目录（d:\啤酒饮料矿泉水）的 GDD.md，以及现有 src/types/game.ts、src/data/foodsMeta.ts、src/data/stallLevels.ts、src/audio/soundEngine.ts。
现在开始第二阶段上半程（W4~W10，接下来的 7 关）的「对话 0：全局数据契约与元数据基座」任务。

你的独占文件（请勿修改引擎逻辑或任何 UI 组件）：
- src/types/game.ts
- src/data/foodsMeta.ts
- src/data/stallLevels.ts
- src/audio/soundEngine.ts（仅新增空壳/回退方法签名供并行对话调用，勿删改既有音效实现）

具体要求：
1. 在 src/types/game.ts 中检查并补齐 W4~W10 所需的事件与配置类型（100% 向后兼容既有类型）：
   - 在 GameEvent 联合类型中补充：
     * { type: 'tiles_shuffled'; movedTileUids: string[] }（颠勺洗牌事件）
     * { type: 'customer_called_next'; swappedOutCustomerUid: string; swappedInCustomerUid: string; slotIndex: number }（吆喝叫号换客事件）
     * { type: 'blogger_order_broken'; customerUid: string; slotIndex: number }（探店美食博主乱序提示事件）
   - 检查 ToolType、CustomerOrder、WeekLevelConfig 是否已完备支持 shuffle、callNext、foodie、blogger 及 orderIndex。
2. 在 src/data/foodsMeta.ts 中补齐 W4~W10 新增的 7 道菜完整元数据（均设 phase: 2, implemented: true）：
   - W4: tiebanyouyu（铁板鱿鱼，bbq）
   - W5: langyatudou（狼牙土豆，fried）
   - W6: kaoshenghao（烤生蚝，dish）
   - W7: roujiamo（肉夹馍，staple）
   - W8: kaodianfenchang（烤淀粉肠，bbq）
   - W9: guandongzhu（关东煮，dish）
   - W10: suanmeitang（冰镇酸梅汤，drink）
   - 保持 PHASE1_FOOD_IDS / PHASE1_FOODS_LIST 兼容不变，并新增导出 IMPLEMENTED_FOOD_IDS（共 17 道）与 IMPLEMENTED_FOODS_LIST（供图鉴、选关、预览页自动读取），同时让 getFoodsUnlockedAtWeek(week) 基于 IMPLEMENTED_FOODS_LIST 查询。
3. 在 src/data/stallLevels.ts 中将 Lv.3、Lv.4、Lv.5 的 visualImplemented 更新为 true。
4. 在 src/audio/soundEngine.ts 中追加以下方法签名（先复用现有音调做安全占位，由并行对话 2 替换为精致拟声）：
   - playShuffle(): void
   - playCallNext(): void
   - playFoodieComplete(): void
   - playBloggerPerfect(): void

验收标准（Windows PowerShell 请使用 npx.cmd / npm.cmd）：
- 运行 npx.cmd tsc --noEmit、npx.cmd vitest run 和 npm.cmd run build 全部零错误通过。
- 完成后简明列出新增导出的类型、17 道菜常量名及新增音效方法签名，供并行对话 1/2/3 直接遵循。
```

---

### W4~W10 · 对话 1（并行 A）：核心引擎扩容（颠勺/叫号/大胃王/博主）+ W4~W10 关卡与求解器验算

**独占文件**：`src/engine/gameEngine.ts`、`src/engine/levelGenerator.ts`、`src/engine/solver.ts`、`src/engine/scoring.ts`、`src/data/weeksConfig.ts`、`src/engine/__tests__/gameEngine.test.ts`（**严禁修改** `src/types/game.ts`、`src/engine/foodMasks.ts`、任何 UI 组件或美术文件）。

**可直接复制的开场 Prompt**：
```text
请先阅读 GDD.md 及当前代码（src/types/game.ts、src/data/foodsMeta.ts、src/data/weeksConfig.ts、src/engine/occlusion.ts、src/engine/gameEngine.ts、src/engine/levelGenerator.ts、src/engine/solver.ts、src/engine/scoring.ts）。
现在由你完成 W4~W10 的「对话 1：核心玩法机制扩容 + 第 4~10 周精调关卡 + 零道具求解器验算」。

你的独占文件：
- src/engine/gameEngine.ts
- src/engine/levelGenerator.ts
- src/engine/solver.ts
- src/engine/scoring.ts
- src/data/weeksConfig.ts
- src/engine/__tests__/gameEngine.test.ts
（请勿修改 src/types/game.ts、src/engine/foodMasks.ts 及任何 React 组件/美术文件。）

当前引擎基座注意：
- 盘面为 100×68 等比坐标系（BOARD_LOGICAL_WIDTH=100, BOARD_LOGICAL_HEIGHT=68, TILE_VISUAL_SIZE=20），使用 16×16 真实轮廓旋转压盖判定与 Best-Candidate 有机杂乱散堆算法。
- W1~W3 现为 30/40/47 食材、3/4/5 层，请保持 W1~W3 现有配置不变。

具体要求：
1. 在 src/engine/gameEngine.ts 中完整实装剩余 2 个免费夜市工具（保留原有 undo / addTray 不变，并确保能被 undo 正常撤销）：
   - 颠勺洗牌（shuffle）：保持盘面剩余 status==='board' 食材的槽位数量与层级不变，确定性重排这些盘面食材的 foodId 分配（并施加轻微位置/旋转微扰），算法轻微倾斜：优先把当前在场食客急需的菜品分配至较浅层（coveredBy 最少），重算 coveredBy 后派发 tiles_shuffled 与 tool_used 事件；若盘面无剩余食材则 no-op。
   - 吆喝叫号（callNext）：需要 queueCustomers.length > 0。若传入 targetCustomerUid 则选该在场食客，否则自动挑选“当前最卡住”（已上菜最少且剩余所需菜不在盘面顶层）的在场食客退回 queueCustomers 队尾（保留其已完成进度或仅换走未完成订单——退回队尾时保持原 items 状态即可）；同时从排队区优先挑选“最能匹配当前空盘（traySlots）中已有食材”的新食客立刻插队入该槽位（重置 enteredAtMs），派发 customer_called_next 与 tool_used 事件，并**立刻执行 runChainRescue** 触发空盘连锁解套！
2. 完善特殊食客规则（对齐 GDD 第 5 节）：
   - 深夜大胃王（foodie）：4~5 样大餐（允许同款 2 份），avatarId='foodie_1'，完成时固定发放 +180 彩蛋口碑。
   - 探店美食博主（blogger）：3 样招牌菜，每项带 orderIndex: 1/2/3 且 orderedStrict: true，avatarId='blogger_1'。严格按 ①→②→③ 交付时结账发放 +200 彩蛋口碑；若玩家先点了非当前顺序项，标记 strictOrderBroken=true 并派发 blogger_order_broken 事件，但仍允许正常交付通关（仅不发 +200 彩蛋）。同时核验多客同需求优先级（外卖小哥 > 所缺最少 > 博主下一道顺序菜 > 从左到右）和空盘连锁解套对博主的正确兼容。
3. 在 src/data/weeksConfig.ts 与 src/engine/levelGenerator.ts 中新增第 4~10 周（全盘严格配平、有机杂乱散堆、同层无重叠、确定性稳定）：
   - 均采用 baseTrayCount: 4, maxTrayCount: 5, activeCustomerSlots: 3，普通食客以 3 样点单为主（偶有 2 样收尾配平）：
   - W4：11 种菜（解锁 tiebanyouyu）、52 食材、5 层、undo×2 + addTray×1 + shuffle×1
   - W5：12 种菜（解锁 langyatudou）、57 食材、6 层、外卖小哥×2、undo×2 + addTray×1 + shuffle×1
   - W6：13 种菜（解锁 kaoshenghao）、62 食材、6 层、深夜大胃王×1 + 外卖小哥×1、undo×2 + addTray×1 + shuffle×1
   - W7：14 种菜（解锁 roujiamo）、66 食材、7 层、大胃王×1 + 外卖小哥×2、undo×2 + addTray×1 + shuffle×1 + callNext×1（解锁吆喝叫号）
   - W8：15 种菜（解锁 kaodianfenchang）、70 食材、7 层、大胃王×2 + 外卖小哥×1、undo×2 + addTray×1 + shuffle×1 + callNext×1
   - W9：16 种菜（解锁 guandongzhu）、75 食材、8 层、大胃王×2 + 外卖小哥×2、undo×2 + addTray×1 + shuffle×1 + callNext×1
   - W10：17 种菜（解锁 suanmeitang）、80 食材、8 层、探店美食博主×2 + 大胃王×1 + 外卖小哥×2、undo×2 + addTray×1 + shuffle×1 + callNext×1
   - 为 5~8 层提供层次分明的 buildOrganicLayerSlots 层数分配方案（如 5L:[12,11,11,10,8]、6L:[12,11,11,10,9,9] 等按总食材灵活配平），确保高层优先偏心盖住未覆盖下层，开局顶层露出数控制在 7~11 个之间，既有杂乱烟火感又有空盘博弈张力。
4. 编写全面单元测试（src/engine/__tests__/gameEngine.test.ts）：
   - 覆盖 shuffle（洗牌后总数配平、浅层倾斜、可撤回）、callNext（优先召回能消化空盘的食客并立刻连锁解套）、foodie（4~5 样 +180 彩蛋）、blogger（严格顺序 +200 vs 乱序仍可通关无彩蛋）。
   - 对 W1~W10 全部 10 关运行零道具求解器验算（验证 100% 存在零道具通关解且全盘配平、同层零重叠），并打印 W1~W10 求解器验算摘要表。

验收标准（Windows PowerShell 请使用 npx.cmd / npm.cmd）：
- npx.cmd vitest run 全部通过（且总耗时可控），npx.cmd tsc --noEmit 与 npm.cmd run build 零错误通过。
```

---

### W4~W10 · 对话 2（并行 B）：7 道新菜手绘 WebP + 16×16 掩码 + Lv.3~5 摊位 + 大胃王/博主立绘 + 新音效

**独占文件**：`src/assets/foods/*`、`src/engine/foodMasks.ts`、`src/components/StallBackdrop.tsx`、`src/components/CustomerAvatar.tsx`、`src/audio/soundEngine.ts`、`src/pages/AssetGalleryDev.tsx`（**严禁修改** `src/types/game.ts`、`src/engine/gameEngine.ts`、`src/engine/levelGenerator.ts`、`src/data/weeksConfig.ts`、`GameBoardView.tsx`、`HomeView.tsx`）。

**可直接复制的开场 Prompt**：
```text
请先阅读 GDD.md（重点看第 5、6.1、6.3、7 节）、src/data/foodsMeta.ts、src/assets/foods/foodStickers.ts、src/assets/foods/stallsAndAvatars.ts、src/engine/foodMasks.ts、src/components/StallBackdrop.tsx、src/components/CustomerAvatar.tsx、src/audio/soundEngine.ts。
现在由你完成 W4~W10 的「对话 2：手绘 WebP 美术资产扩容、真实轮廓掩码与新工具拟声音效」。

你的独占文件：
- src/assets/foods/*
- src/engine/foodMasks.ts
- src/components/StallBackdrop.tsx
- src/components/CustomerAvatar.tsx
- src/audio/soundEngine.ts
- src/pages/AssetGalleryDev.tsx
（请勿修改 src/types/game.ts、src/engine/gameEngine.ts、src/engine/levelGenerator.ts、src/data/weeksConfig.ts 及其他页面组件。）

生图与抠图工程规范（严格遵守）：
- 按全局规则优先使用 gflow image 生成全部手绘插画，不要直接调用内置 image-generator；同一 profile 必须串行生成（不可并发）；若使用 --ref 传现有 WebP 作为画风参考，请先转为临时 PNG/JPG 再传，不要直接把 WebP 传给 --ref。
- 贴纸、头像、立绘均需用 Python + Pillow（可用 uv run --with pillow python）精细抠除白底/纯色背景，输出透明底 WebP；贴纸需保持统一「深棕手绘内线 + 外圈圆润纯白粗模切贴纸边」，尺寸 256×256；立绘参考现有 standees/normal_1.webp 保持一致比例与透明底半身构图。

具体要求：
1. 生成并接入 7 道新夜市小吃手绘贴纸 WebP（src/assets/foods/stickers/*.webp，剪影与主色调强区分）：
   - tiebanyouyu.webp（铁板鱿鱼：粉白焦香大串+翘起触须）
   - langyatudou.webp（狼牙土豆：纸盒盛金黄波浪土豆条+红辣油青葱）
   - kaoshenghao.webp（烤生蚝：灰白贝壳+金黄蒜蓉粉丝小米辣）
   - roujiamo.webp（肉夹馍：圆鼓焦香白吉馍开口夹满卤肉香菜）
   - kaodianfenchang.webp（烤淀粉肠：亮红开花斜切口大烤肠撒辣椒粉）
   - guandongzhu.webp（关东煮：暖色纸杯插满鱼丸萝卜串冒热气）
   - suanmeitang.webp（冰镇酸梅汤：深紫红胖墩透明杯+晶莹冰块桂花）
   - 全部导出到 src/assets/foods/foodStickers.ts。
2. 更新 src/engine/foodMasks.ts：
   - 用 Python 读取上述 7 张新 WebP 贴纸的真实 alpha 通道（alpha >= 96，16×16 网格），生成对应的 16×16 十六进制位图追加进 RAW_FOOD_MASK_ROWS，保证新菜在游戏盘面同样具备像素级精准旋转压盖与点击穿透。
3. 生成并接入 Lv.3 ~ Lv.5 三阶手绘摊位场景 WebP（src/assets/foods/stalls/stall_lv3..5.webp，参考 stall_lv2.webp 画风与暖夜深靛蓝氛围，上方保留 HUD 呼吸区、下方保留顾客站立台面线）：
   - stall_lv3.webp：复古铁皮移动餐车（亮灯车窗、铁板白烟、夜市路人剪影）
   - stall_lv4.webp：霓虹招牌人气档口（暖橘+粉青中式霓虹灯牌、排队小围栏、热闹烟火）
   - stall_lv5.webp：全城爆火网红大排档（巨型发光大排档门头、满座举杯烟火气、夜空星火）
   - 接入 stallsAndAvatars.ts 与 StallBackdrop.tsx（为 Lv.3~Lv.5 配备专属轻微动效点缀：滋啦白烟/霓虹微闪/庆典烟花）。
4. 生成并接入 2 位新特殊食客的圆形头像（avatars/）与透明底半身立绘（standees/）：
   - foodie_1.webp（深夜大胃王：憨厚微胖戴围兜/撸袖子、两眼放光馋嘴表情）
   - blogger_1.webp（探店美食博主：潮流穿搭、举着手机/自拍杆或小话筒探店打卡表情）
   - 导出至 stallsAndAvatars.ts，并扩展 getCustomerStandeeImage(type, avatarId) 支持 'foodie' 与 'blogger'，同时完善 CustomerAvatar.tsx 渲染。
5. 完善 src/audio/soundEngine.ts（Web Audio API 零外链合成）：
   - 实装 playShuffle（铁锅颠勺翻炒沙沙+清脆金属轻响）、playCallNext（清脆吆喝铜铃双响）、playFoodieComplete（豪爽满足低音+欢快和弦）、playBloggerPerfect（打卡闪光亮晶晶琶音）。
6. 升级 src/pages/AssetGalleryDev.tsx，在一页内集中展示全部 17 道贴纸（正常态/压盖态）、Lv.1~Lv.5 摊位场景、7 位食客头像与立绘及新增音效试听按钮。

验收标准（Windows PowerShell 请使用 npx.cmd / npm.cmd）：
- 所有新增 WebP 均经肉眼/read_file 核查无白边残留、无畸形、画风与首批资产高度一致；
- npx.cmd tsc --noEmit、npx.cmd vitest run 与 npm.cmd run build 全部通过。
```

---

### W4~W10 · 对话 3（并行 C）：外围界面扩容（W1~W10 选关与亮色优化、17 道图鉴、Lv.3~5 庆典与存档）

**独占文件**：`src/store/progressStore.ts`、`src/components/HomeView.tsx`、`src/components/FoodCodexModal.tsx`、`src/components/ResultModal.tsx`、`src/components/StallUpgradeModal.tsx`（**严禁修改** `src/types/game.ts`、`src/engine/*`、对话 2 文件、`GameBoardView.tsx`、`App.tsx`）。

**可直接复制的开场 Prompt**：
```text
请先阅读 GDD.md 及当前代码（src/types/game.ts、src/data/foodsMeta.ts、src/data/stallLevels.ts、src/store/progressStore.ts、src/components/HomeView.tsx、src/components/FoodCodexModal.tsx、src/components/ResultModal.tsx、src/components/StallUpgradeModal.tsx）。
现在由你完成 W4~W10 的「对话 3：外围选关扩容、选关视觉优化、17 道图鉴与 Lv.3~5 摊位升级庆典」。

你的独占文件：
- src/store/progressStore.ts
- src/components/HomeView.tsx
- src/components/FoodCodexModal.tsx
- src/components/ResultModal.tsx
- src/components/StallUpgradeModal.tsx
（请勿修改 src/types/game.ts、src/engine/*、美术资源、GameBoardView.tsx 及 App.tsx。）

具体要求：
1. src/components/HomeView.tsx：
   - 开放展示 W1 ~ W10 共 10 周可玩选关卡片（读取 props.weeks 或内置 W1~W10 默认清单；预告区改为展示 W11 ~ W20“第二阶段下半程 · 敬请期待”）。
   - **修复用户反馈的选关配色误解**：之前未选中周数的左侧 WEEK 徽章偏灰暗，容易被误以为未解锁。请优化为：所有已解锁关卡的 WEEK 徽章均保持明亮有精神的暖色/区分色（如已通关带温暖质感、可玩态清亮），而“当前选中态”通过高亮发光边框 + 明确角标（如「已选中」小标或微抬升亮金光晕）突出，避免未选中的 W2~W10 发灰像锁定态！
   - 美食图鉴按钮进度改为动态统计 IMPLEMENTED_FOODS_LIST.length（即 X/17），不再写死 X/10。
   - 顶部摊位进度条完整适配 Lv.1~Lv.5（0/5/12/20/30 星），达到 30 星满级时优雅显示「满级 · 夜市食神大排档」徽章与进度 100%。
2. src/components/FoodCodexModal.tsx：
   - 自动展示全部已实装的 17 道夜市小吃（支持按分类标签快速筛选，如全部 / 烧烤串 / 铁板炸物 / 硬菜 / 主食 / 冰饮甜品），已解锁显示彩色贴纸+风味标签+售出份数+馋人文案，未解锁显示真实剪影与“第 X 周通关解锁”提示。
3. src/components/ResultModal.tsx & src/components/StallUpgradeModal.tsx：
   - ResultModal：支持完整展示 W1~W10 结算、“下一周”按钮自动判断是否有下一开放周（W10 通关后显示“本阶段完美收官 · 返回主界面”或“重玩冲三星”），并清晰呈现特殊食客彩蛋分（外卖小哥/大胃王/美食博主）。
   - StallUpgradeModal：完整适配 Lv.1→2、Lv.2→3、Lv.3→4、Lv.4→5 全链路升级庆典对比（含 Lv.5 满级专属“全城爆火网红大排档”烟花庆典文案）。
4. src/store/progressStore.ts：
   - 确保完全向后兼容玩家现有 localStorage 存档（不丢失已有 W1~W3 星级与口碑）；
   - 核查 getRecommendedWeek、recordWeekClear 对 10 关、17 道菜、30 星满级计算的准确性。

验收标准（Windows PowerShell 请使用 npx.cmd / npm.cmd）：
- npx.cmd tsc --noEmit、npx.cmd vitest run 与 npm.cmd run build 零错误通过；
- 375px~460px 竖屏排版精致不溢出，W1~W10 列表滚动流畅。
```

---

### W4~W10 · 对话 4（合龙验收）：3 客并排舞台 + 4 工具交互动效 + 博主顺序标号 + 全 10 关实机联调

**时机**：等 W4~W10 对话 1、2、3 全部完成后再开启。  
**独占文件**：`src/components/GameBoardView.tsx`、`src/components/FlyingFoodLayer.tsx`、`src/App.tsx`（若联调发现跨模块接口小差异可做最小修复并在总结中列出）。

**可直接复制的开场 Prompt**：
```text
请先阅读 GDD.md，并快速检查当前工作区中 W4~W10 对话 0~3 已完成的全部增量改动。现在由你完成 W4~W10 的最终合龙任务：「对话 4：3 客并排主舞台、颠勺/叫号动效、大胃王与博主专属 UI 及全 10 关实机联调验收」。

你的独占文件：
- src/components/GameBoardView.tsx
- src/components/FlyingFoodLayer.tsx
- src/App.tsx

具体要求：
1. 顶部区优雅适配 2 客 / 3 客并排（W1~W3 为 2 客，W4~W10 为 3 客）：
   - 当 activeCustomers.length === 3 时，自动切换为 3 列紧凑布局（适当微调立绘高度、漫画气泡字号/行高与胸前订单槽尺寸），确保在 375px~460px 竖屏上 3 位立绘+气泡+订单清晰不重叠、不挤出画面。
   - 深夜大胃王（foodie）专属视觉：4~5 样订单槽紧凑排列（如 2 行或自适应小格，支持同菜多份独立打勾），气泡带「大胃王 +180」暖橘徽章，结账时播放 playFoodieComplete 与大额口碑飘字。
   - 探店美食博主（blogger）专属视觉：每个订单菜品槽角标展示清晰的 ① / ② / ③ 顺序号，当前下一道推荐菜带醒目呼吸高亮框；若未乱序则显示「顺序 +200」徽章，触发 blogger_order_broken 后温和飘字“乱序啦 · 仍可继续出餐”并将顺序徽章切换为普通态，完成严格顺序时播放 playBloggerPerfect。
2. 底部免费工具栏升级支持全部 4 个工具（撤回、加盘、颠勺洗牌、吆喝叫号）：
   - 根据本关配置或当前已解锁工具紧凑排布（2 个或 4 个按钮均在手机单屏整齐放得下，不溢出、不挤压 5 个空盘位）：
   - 「颠勺洗牌（shuffle）」：点击触发 USE_TOOL('shuffle')，播放 playShuffle，给盘面添加“热锅颠勺”摇晃弹起过渡动画并弹出“热锅颠一颠！”飘字。
   - 「吆喝叫号（callNext）」：点击支持进入轻选客模式（高亮在场食客供点选换走，再点按钮或直接自动换走最卡住食客），触发 USE_TOOL('callNext')，播放 playCallNext、弹出“下位先来！”飘字，并完整衔接被唤入新客触发的 120ms 阶梯空盘连锁解套飞菜演出！
3. src/App.tsx：
   - 接入全部 W1~W10 开放关卡（通过 getImplementedWeeks() 自动传递）；
   - 首次启动静默预加载全部新增手绘 WebP（17 张贴纸 + 5 张摊位 + 7 张立绘/头像）。
4. 全链路验证（Windows PowerShell 使用 npx.cmd / npm.cmd；无头浏览器验证用 C:\Users\15940\.agent-reach\tools\uv\tools\gflow-cli\Scripts\python.exe）：
   - 运行 npx.cmd vitest run（重点确认对话 2 写入真实 16×16 新菜轮廓掩码后，W1~W10 全部 10 关依然 100% 零道具求解通过！若有极个别种子因真实轮廓变瘦需要微调，做最小校准并重跑单测）、npx.cmd tsc --noEmit、npm.cmd run build；
   - 启动本地预览服务，用 Playwright 在 390×844 与 460×844 竖屏下完整验收：主界面 W1~W10 选关配色与 17 道图鉴、W4（3 客并排+颠勺洗牌）、W6（深夜大胃王）、W7（吆喝叫号+连锁解套）、W10（美食博主 ①②③ 顺序+Lv.5 大排档），确认零控制台报错、无排版溢出与遮挡。
```

---

## 第二阶段下半程（W11~W20 终极完整版：后续规划）

W4~W10 实机试玩满意后，再按同样模式补齐剩余 **7 道菜**（`kaoqiezi`、`guobaorou`、`chaohefen`、`yanshuimaodou`、`paihuanggua`、`luyabo`、`shengjianbao`）、第 4 类特殊食客（**微醺拼单大哥**，W14 解锁）、**W11~W20** 关卡配置与营业战报分享卡片 `ShareCardModal.tsx` 即可收官全部 20 周。
