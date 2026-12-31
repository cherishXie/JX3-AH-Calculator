# 微信小程序《精力做什么》全面诊断报告与落地方案

> **诊断日期**：2026-12-31  
> **诊断基线**：`dev` 分支（`3fdafd44d` · 小程序版本 `2026-12-31.10`；对比 `origin/main` 生产基线 `2026-12-05.6`、Web 端 `assets/*.js` 与小红书小工具 `minitool/`）  
> **框架栈**：Taro `3.6.35` + React `18.2.0` + 微信云开发 CloudBase（`wx.cloud`）+ 原生自定义组件（`st-heat-table`）  
> **覆盖范围**：全量 14 个页面、18 个公共组件、21 个共享模块、4,400+ 行主题样式、8 个构建/同步脚本及 GitHub Actions 云同步链路

---

## 0. 诊断总览与健康度基线

### 0.1 当前工程与静态构建基线

经运行 `node miniapp/scripts/verify-weapp.js` 及源码全量核查，当前微信小程序构建产物（`miniapp/dist/weapp`）基础健康指标如下：

| 检查维度 | 当前实测基线 | 平台阈值 / 规范要求 | 状态 |
|---|---|---|---|
| **页面与分包结构** | 13 个主包页 + 1 个 `market` 分包页，5 Tab（收益 / 工坊 / 行情 / 五行石 / 我的） | 主包 ≤ 2 MB，按需注入 | 通过（二级重页面仍滞留主包，有较大瘦身空间） |
| **主包体积** | `1.29 MB` | 硬上限 `2.00 MB`；微信代码质量红线 `1.50 MB` | 通过（距 1.5 MB 红线余量 `215 KB`） |
| **分包体积 (`market`)** | `0.95 MB`（含 `market-catalog`、`breakthrough`、`trends` 离线快照及 10 张贴纸） | 单分包 ≤ `2.00 MB` | 通过 |
| **组件按需注入** | `lazyCodeLoading: "requiredComponents"` | 必须开启 | 通过 |
| **网络与云开发** | 无 `wx.request`，使用 `wx.cloud` 读 `prices` 集合 | 免配置 request 合法域名 | 通过（但存在 60 秒高频轮询配额隐患） |
| **代码同步基线** | `dev` 已迭代至 `2026-12-31.10`（6 主题、8 路收益对比、自选看板），`origin/main` 停留在 `2026-12-05.6` | `main` 仅在 dev 验证后合并 | 存在跨端模型与发布管道代差 |

### 0.2 诊断问题与演进清单总表

本次共定位 **25 项诊断问题（P0 阻断/算错级 6 项、P1 高优数据/体验级 15 项、P2 打磨与治理级 4 项）** 及 **4 项高价值功能演进建议（合计 29 项）**：

| 维度 | P0（阻断 / 算错 / 严重耗损） | P1（高优修复 / 体验断层） | P2（打磨 / 治理） | 功能演进（FEAT） | 合计 |
|---|---|---|---|---|---|
| **一、隐藏 Bug 与计算模型** | 5 项（`P0-BUG-01` ~ `05`） | 4 项（`P1-BUG-06` ~ `09`） | — | — | **9 项** |
| **二、界面 UI 与状态逻辑** | — | 4 项（`P1-UI-01` ~ `04`） | 2 项（`P2-UI-05` ~ `06`） | — | **6 项** |
| **三、交互体验（UX）** | — | 4 项（`P1-UX-01` ~ `04`） | 1 项（`P2-UX-05`） | — | **5 项** |
| **四、功能提升与差异化** | — | — | — | 4 项（`FEAT-01` ~ `04`） | **4 项** |
| **五、性能、体积与云成本** | 1 项（`P0-PERF-01`） | 3 项（`P1-PERF-02` ~ `04`） | 1 项（`P2-PERF-05`） | — | **5 项** |
| **总计** | **6 项** | **15 项** | **4 项** | **4 项** | **29 项** |

> **最紧急优先项（建议立即处理）**：
> 1. `P0-BUG-01`：本机 JSON 备份实测 **625,223 字符**，导入框 `maxlength={300000}` 截断一半，**备份恢复功能线上 100% 不可用**；
> 2. `P0-BUG-02`：缺失 40 种主城金币商店材料固定价，实测全服 **129 组材料拍卖价高于商店价 20%~794%**，导致制造配方成本严重失真；
> 3. `P0-BUG-03`：五行石 7/8 级保本线计入了失败返还 6 级石，期望盈亏公式却按「0 返还」计算，**滑块超过保本线仍显示亏损红字**，且爆率未持久化、云端五行石价漏检新鲜度；
> 4. `P0-BUG-04`：首页 8 路对比与工坊页采集模型自相矛盾（`采金·辉石` 收益相差 **6.25 倍**）；
> 5. `P0-BUG-05`：配方编辑器 `Math.round` 将 `2.5` 均值强行抹成 `3`（虚增 20% 产值）且丢失/隐匿掉率；
> 6. `P0-PERF-01`：前台每 **60 秒** 无条件全量拉取一次 `prices/current`（~101 KB），消耗 95%+ 无效云数据库读配额与电量。

---

## 一、隐藏 Bug 与核心计算模型缺陷

### [P0-BUG-01] 本机 JSON 备份导出/导入 100% 截断损坏

- **现象与影响**：用户在「我的 → 高级设置 → 复制本机备份 JSON」导出后，将内容粘贴到下方「导入备份」输入框，点击「覆盖并导入」必报 `JSON.parse` 语法错误（`Unexpected end of JSON input`），跨设备迁移与备份恢复功能实质失效；同时向剪贴板与 `<Textarea>` 塞入超 600 KB 文本极易造成中低端机 WebView 卡死。
- **根因定位**：
  - `miniapp/src/store.js:735-746`：`exportJSON()` 使用 `JSON.stringify({ app: 'JX3-Ledger-Mini', exportedAt: ..., state: state }, null, 2)` 格式化导出完整内存态，包含 561 项静态 `items`、339 条完整 `recipes` 及 17 服云端 `marketPrices`。
  - `miniapp/src/pages/settings/index.jsx:545, 551`：备份展示与粘贴导入 `<Textarea>` 均写死 `maxlength={300000}`。
- **实测证据**：基于当前 `catalog.json` 构造基准 `state` 实测 `exportJSON().length` 为 **625,223 字符（~625 KB）**，超过 `maxlength={300000}` 两倍以上，粘贴瞬间即被微信截断后半段。
- **代码级落地方案**：
  1. 在 `miniapp/src/store.js` 新增 **v2 精简差分备份格式**（无缩进单行 JSON，仅保留用户真实产生的数据，体积由 **625 KB 压缩至 2~5 KB**）：
     ```js
     exportJSON: function () {
       const diff = {
         schema: SCHEMA,
         serverId: state.serverId,
         settings: state.settings,
         prices: state.prices,
         fixedPrices: state.fixedPrices || {},
         stonePrices: state.stonePrices,
         stoneChances: state.stoneChances,
         stoneRecipeEdits: state.stoneRecipeEdits,
         stoneCustomRecipes: state.stoneCustomRecipes,
         favorites: state.favorites,
         basket: state.basket,
         checkedMats: state.checkedMats,
         customServers: (state.servers || []).filter(function (s) { return s && s.custom; }),
         customItems: (state.items || []).filter(function (i) { return i && i.custom; }),
         customRecipes: (state.recipes || []).filter(function (r) { return r && r.custom; }),
         recipeEdits: state.recipeEdits || {}
       };
       return JSON.stringify({ app: 'JX3-Ledger-Mini', format: 2, exportedAt: new Date().toISOString(), diff: diff });
     }
     ```
  2. `importJSON(text)` 同时兼容 **v2 精简差分包**（合并至 `seedState()` 后执行 `normalize`）与 **v1 / Web 端全量备份包**（保留原有 `incoming.items` / `incoming.recipes` 入口，兼容用户从 Web 导出的备份）。
  3. 将 `miniapp/src/pages/settings/index.jsx:545, 551` 的 `<Textarea>` 改为 `maxlength={-1}`（微信小程序不限字数标准写法），并避免在未展开预览时把大段文本挂载到受控 `value`。

---

### [P0-BUG-02] 缺失 40 种主城金币商店材料固定价机制，全站误按交易行「黑商高价」核算成本

- **现象与影响**：剑网 3 交易行中，部分「黑商」常将 NPC 主城商人无限直售的基础耗材（如 `百染线`、`棉线`、`火墨`、`西市腔`、`菌菇`、`药料`、`炼火石`、`料酒`、`木炭` 等）以数倍价格挂拍卖行。Web 端已于 `2026-12-05` / `2026-12-16` 上线「金币商店默认固定价」机制，但微信小程序完全缺失该逻辑，导致大量制造配方在非梦江南区服成本虚高、盈利被误判为巨亏，且 Web 与小程序同一区服算出的利润结果不一致。
- **根因定位**：
  - Web 端实现：`assets/core.js:138-155, 360-427, 661-710`（依赖 `assets/access-data.js`，识别 52 种商店材料：40 种金币商店默认写入 `fixedPrices` 且 `unitCost` 优先取商店价，12 种代币商店如 `五味子` 单独标 `token` 走行情价；详见 `scripts/test-vendor-pricing.cjs` 与 `scripts/test-fixed-prices.cjs`）。
  - 小程序缺失：`scripts/lib/miniapp-catalog.cjs:18-24`（`CORE_ITEM_FIELDS` 未保留 `shopPrice` 且未注入 `access-data` 元数据）；`miniapp/src/shared/engine.js:126-168, 314-340` 无 `fixedPrices` 状态与 `shopPriceOf` 逻辑，`unitCost` 一律读取拍卖行情 `priceOf`。
- **实测证据**：遍历当前 `miniapp/src/shared/catalog.json` 全部 17 服与 40 种金币商店材料，实测存在 **330 组 `(区服, 材料)` 拍卖价偏离商店基准价**，其中 **129 组偏离幅度超过 20%（最高达 7.94 倍）**：

| 材料名称 | 所属区服 | NPC 商店来源 | 商店基准价 | 目录交易行价 | 虚高倍数 |
|---|---|---|---:|---:|---:|
| **棉线** (`m_m_5_32000`) | 飞龙在天 | 主城针线商 | `0.63 金` | `5.00 金` | **7.94×** |
| **西市腔** (`m_m_5_1831`) | 眉间雪 | 主城商店 | `13.47 金` | `100.55 金` | **7.46×** |
| **火墨** (`m_m_5_31991`) | 飞龙在天 | 主城炭火商 | `0.72 金` | `5.28 金` | **7.33×** |
| **菌菇** (`m_m_5_31968`) | 眉间雪 | 主城商店 | `3.27 金` | `20.00 金` | **6.12×** |
| **药料** (`m_m_5_6646`) | 九天 | 主城商店 | `0.69 金` | `4.00 金` | **5.80×** |
| **药用黄丹** (`m_m_5_6648`) | 眉间雪 | 主城商店 | `3.98 金` | `20.00 金` | **5.03×** |
| **纺丝** (`m_m_5_32001`) | 天鹅坪 | 主城针线商 | `0.58 金` | `2.85 金` | **4.91×** |
| **料酒** (`m_m_5_31974`) | 破阵子 | 主城商店 | `0.60 金` | `2.60 金` | **4.33×** |

> **上游顺带隐患**：核查发现 `assets/data.js` 中 `item.shopPrice` 实际字段数量为 0，Web 端当前也退化为读取梦江南 `item.base`。建议同步在数据构建脚本中把 40 种金币商店材料的固定单价固化写入 `shopPrice` 字段，防止梦江南拍卖价波动污染商店价。

- **代码级落地方案**：
  1. 在 `scripts/lib/miniapp-catalog.cjs` 加载 `assets/access-data.js`，为涉及商店获取的核心物品附加 3 个精简字段：`shopPrice`（仅金币商店）、`vendorSource`（如 `主城针线商`）、`token: true`（代币商店），主包体积增量仅约 **3 KB**。
  2. 在 `miniapp/src/shared/engine.js` 的 `seedState()` / `normalize()` 补齐 `fixedPrices` 字典与 `shopPriceOf(itemId)`；在 `unitCost()` 中严格对齐 Web 优先级：`用户手填价 / 固定价 > 金币商店价 > 云端/本服行情价`（`basis === 'min'` 时商店价与行情价、自产成本三者取最低）。
  3. 在 `PriceKeypadSheet.jsx`、`recipe/index.jsx` 材料行与 `BasketBar.jsx` 采购清单展示「商店」徽标，并允许用户一键切回/关闭单品固定价。

---

### [P0-BUG-03] 五行石 7/8 级「保本概率」与「期望盈亏」公式矛盾 + 概念混淆 + 爆率未持久化 + 云缓存新鲜度漏检

- **现象与影响**：五行石 Tab 存在四重叠加问题：
  1. **数学自相矛盾**：当用户拖动 7/8 级爆率滑块至保本概率上方（如保本 `53.2%`，滑块拉到 `55%`），页面左侧标注「保本 53.2%」，右侧期望收益却显示负值红字（如 `-200 金`），卡尺也显示红色亏损！
  2. **概念张冠李戴**：区块标题与按钮文案写为「7 / 8 级装备剥离盈亏线 / 剥离七级 / 剥离八级」，实际底层的 `summary.be7` / `summary.be8` 却是**五行石合成赌跳级模板**（`jack_7` 4×六级、`jack_8` 15×六级），并非装备精炼剥离。
  3. **爆率设置重开即丢**：滑块调整的 7/8 级假设爆率在退出重开后恢复默认 `48% / 35%`，违背项目验收项（`README.md:145`、`WECHAT-DEPLOY.md:155`）。
  4. **新版五行石包内价被旧云缓存覆盖**：小程序发版带入更新的 `DATA.stonePrices` 后，老用户本地 Storage 里残留的旧 `stoneMarketPrices` 会继续覆盖新包内价。
- **根因定位**：
  - `miniapp/src/shared/stones.js:145-160`：`jack_7` 与 `jack_8` 的 `primary = 6`（赌跳失败时仍保底产出 1 颗 6 级石，净值 `primaryNet`），因此 `breakEven()` 正确算出：
    $$p_{\text{be}} = \frac{\text{cost} - (1 - p_{\text{other}}) \cdot \text{primaryNet} - V_{\text{other}}}{\text{targetNet} - \text{primaryNet}}$$
  - `miniapp/src/pages/stones/index.jsx:73-81, 104-109`：页面计算 `ev7` / `ev8` 与 `strikeStone()` 模拟抽卡时，却写死 `ev7 = (simRate7 / 100) * net7 - cost7`（把失败当作 0 返还、血本无归！），漏加了 `(1 - p) * primaryNet`。
  - `miniapp/src/pages/stones/index.jsx:37-38`：`useState(48)` / `useState(35)` 未接入 `store.js:522` 已写好的 `actions.setStoneChance` 与 `state.stoneChances`。
  - `miniapp/src/pages/stones/index.jsx:62-71`：`levels` 仅筛选 `target <= 6`，4 条 `target >= 7` 的赌跳公式（`jack_7`、`jack_8`、`jack_8_alt`、`jack_8_from4`）在页面中完全无入口查看与编辑。
  - `miniapp/src/shared/stones.js:45-55, 64-73`：`stonePrice()` 与 `stonePriceUpdatedAt()` 漏掉了 `isMarketFresh(state)` 校验（对比 `engine.js:294`）。
- **代码级落地方案**：
  1. 在 `miniapp/src/shared/stones.js` 导入并调用 `isMarketFresh(state)` 校验 `stoneMarketPrices` 与 `stonePriceUpdatedAt` 新鲜度。
  2. 修正 `stones/index.jsx` 期望收益与 `strikeStone` 模拟公式（统一通过 `evalStoneRecipe` 或按 `p * targetNet + (1 - p - otherChance) * primaryNet + otherValue - cost` 核算），确保在 `p === be7p` 时 `ev7 === 0` 精确闭合。
  3. 将 `simRate7 / simRate8` 初始值改为读取 `state.stoneChances.jack_7['7']` / `state.stoneChances.jack_8['8']`，在滑块 `onChange` 时调用 `actions.setStoneChance('jack_7', 7, rate / 100)` 持久化。
  4. 将该模块正名为「7/8 级赌跳精炼盈亏线」，在合成路线 Tab 增加「跳级精炼」分组以开放 4 条 7/8 级公式编辑，并结合 `FEAT-02` 补齐真正的「装备剥离对照表」。

---

### [P0-BUG-04] 首页 8 路对比与工坊页「采集产出模型」内部自相矛盾（差距达 6.25 倍）

- **现象与影响**：用户在首页「8 路精力收益对比」展开「采金」，看到 3,000 精力对应「15 辉石」；点击底部按钮「查看采金全部采集点 ›」跳入工坊 Tab 后，同一区服下「采金·辉石」显示的金/精力暴涨为首页的 **6.25 倍**，造成严重的数值公信力质疑。
- **根因定位**：
  - `miniapp/src/shared/energyCompare.js:31-67`：`GATHER_MODELS` 硬编码了 30 级实测平均产出：
    - `庖丁`：`1800精 = 40羊皮 + 40羊肉 + 10兽皮胶`（45 精/次，含兽皮胶、不含羊杂）；
    - `神农`：`1000精 = 20次 = 5云芝`（50 精/次，25% 云芝，忽略草药主产物）；
    - `采金`：`1000精 = 20次 = 5辉石`（50 精/次，25% 辉石）。
  - `miniapp/src/shared/engine.js:342-410` + `catalog.json`：工坊页、分析页、配方详情页读取 `catalog.json` 中采集配方（如 `采金·辉石` 为 `40精 = 100% 辉石 ×1 + 1% 鸡血石`，单精辉石产出 `0.025` vs 首页 `0.005`，叠加鸡血石后差距达 **6.25×**）。
  - **跨端默认口径差异附注**：小程序默认 `critRate = 0.1`（`engine.js:140, 162-167`）+ `realizableMode = true`（扣 48h 压价滑点 `engine.js:141, 360-389`），Web 端默认 `critRate = 0` 且无滑点折价；且满精力分仓存在 3 套互不相同的算法（Web `JX3Landability.plan`、`engine.js:simulate` 仅限 B 层 15%、`energyCompare.js:buildSkillPortfolioBasket` 70A+30B）。
- **代码级落地方案**：
  1. 统一采集收益单一数据源：核对 `catalog.json` 30 级采集点的精力消耗（40 vs 50）与实测主副产物掉率，使 `energyCompare.js` 直接从统一配置或校准后的采集配方计算（若首页保留「30 级精选路线」综合篮子，则须在工坊采集页顶部同步展示同一综合锚点并明确标注「单点理论值 vs 30级综合实测」差异原因）。
  2. 在「我的 → 口径说明」中显式列出默认口径差异（10% 暴击、5% 交易税、48h 压价滑点），避免跨端对数困惑。

---

### [P0-BUG-05] 配方编辑器强行四舍五入抹掉小数均值（`2.5 → 3` 虚增 20%）+ 隐藏掉率 + 升级丢失本地编辑

- **现象与影响**：
  1. **编辑保存破坏产出均值**：剑网 3 制造配方大量存在 `2~3`（均值 `2.5`）的区间产出。用户点开配方详情 → 编辑（哪怕只改了备注）→ 保存，产出数量会被静默四舍五入为 `3`，产值凭空虚增 **+20%**。
  2. **详情页误导性展示稀有掉落**：对于含低概率伴生掉落的配方（如采集 2% 云芝、1% 鸡血石，或制造伴生品），详情页直接展示 `鸡血石 ×30.0`（在 ×30 批量试算下），未标注概率也未乘 `chance`。
  3. **更新日志与代码脱节**：`content/updates/miniapp.json` 曾记录「配方编辑器显示制造产物掉率」，但小程序编辑页实际无任何掉率 UI。
  4. **重复编辑文案膨胀 & 升级静默清库**：反复编辑保存官方配方会导致 `origin` 无限叠加 `'用户编辑 · 原：用户编辑 · 原：...'`；一旦新版本 `seedVersion` 递增，用户对内置官方配方的所有修改全部静默蒸发；未升级时整表持久化 `s.recipes` 又会阻塞官方热修生效。
- **根因定位**：
  - `miniapp/src/pages/recipe/index.jsx:29`：`makeDraft` 丢失 `o.qtyMin` / `o.qtyMax`。
  - `miniapp/src/pages/recipe/index.jsx:199`：`qty: Math.max(1, Math.round(Number(o.qty) || 1))` 将 `2.5` 抹成 `3`。
  - `miniapp/src/pages/recipe/index.jsx:365-389, 646`：编辑态缺失 `chance` 输入控件；查看态 `{o.name} ×{fmt(o.qty * batch, 1)}` 未展示 `chance` 与 `expectedQty`。
  - `miniapp/src/store.js:75-87, 665, 678-689` & `miniapp/src/shared/engine.js:221-226`：`origin` 重复拼接；`normalize` 升级时仅过滤 `r.custom` 丢弃已编辑官方配方；`deleteRecipe` 未同步清理 `s.basket[id]` 残留键。
- **代码级落地方案**：
  1. `recipe/index.jsx` 产出数量输入改用 `type='digit'`，允许 `> 0` 的小数（保留两位小数 `round(n, 2)`），未修改数量时完整保留 `qtyMin / qtyMax`；补齐产物掉率 `%` 输入框（范围 `0~100`）；查看态展示区间、掉率标签与期望总产出 `fmt(o.expectedQty * batch, 2)`。
  2. 参照 `stoneRecipeEdits` 设计，在 `store.js` / `engine.js` 引入 `recipeEdits: { [recipeId]: override }` 差分表存储内置配方修改，`state.recipes` 始终由最新 `DATA.recipes` 动态叠加 `recipeEdits` 与 `customRecipes` 生成，彻底解耦版本升级与用户编辑；`saveRecipe` 避免重复拼接 `'用户编辑 · 原：'`；`deleteRecipe` 同步执行 `delete s.basket[id]`。

---

### [P1-BUG-06] 晋秩突破页（1→50）完全漏读云端实时行情 (`state.marketPrices`)

- **现象与影响**：云端行情每小时自动更新 `prices/current`，首页、工坊、行情、五行石均使用最新云端价格，但「晋秩突破 1→50」页面中全部 1,036 条升级配方与 32 个晋秩门槛任务材料仍停留在小程序发版当天的静态包价格，导致冲级成本和最省金路线严重过时。
- **根因定位**：`miniapp/src/shared/breakthrough-model.js:90-116` 的 `priceOfIndex()` 与 `gatherPrice()` 取价链为 `userPriceOfItem(fixed/manual)` → `catalog.serverPrices`（发版静态 JSON）→ `BT.prices`，完全跳过了 `state.marketPrices[serverId]`。此外，文件内 `profitBand()`（`231-239` 行）定义后从未被 `analyze()` 调用，属于冗余死代码。
- **代码级落地方案**：
  1. 在 `breakthrough-model.js` 的 `priceOfIndex()` 与 `gatherPrice()` 中，在 `userPriceOfItem` 之后、`catalog.serverPrices` 之前插入对 `state.marketPrices[serverId]` 的读取（结合 `state.marketMeta.priceUpdatedAt >= catalog.meta.priceUpdatedAt` 新鲜度校验）。
  2. 清理无用的 `profitBand` 死代码，严格按照项目规范执行 `node scripts/sync-breakthrough-model.mjs` 与 `node scripts/test-breakthrough.cjs` 校验三端模型一致。

---

### [P1-BUG-07] 556 项扩展目录 (`dir:*`) 自选看板切服「串价」+ 云端断链 + 分包页「假刷新」+ 分享漏项

- **现象与影响**：
  1. **切换区服串价**：用户在「梦江南」收藏了一件家园/强化目录物品（`dir:*`），切到「唯我独尊」后，自选看板卡片上仍显示「梦江南」的价格；点开单品详卡又变成「唯我独尊」的价格（若冷启动未加载分包，详卡则直接缺失 17 服比价）。
  2. **云端同步断链与假刷新**：全部 556 项扩展目录物品从未进入 CloudBase `prices/current`；分包页 `market/pages/directory/index.jsx` 顶栏却保留了刷新按钮，点击后弹出「行情已更新」，但页面上的价格**永远不会发生变化**。
  3. **分享关注清单静默丢项**：若用户收藏的全是家园/强化目录物品，点击「分享清单」生成的路径 `watch` 参数为空。
- **根因定位**：
  - `miniapp/src/shared/watchlist.js:62-82`：`resolveDirPrice()` 回退读取收藏瞬间写入 `entry.meta.quote` 的静态数字，未查 `getMarketCatalog().serverPrices[state.serverId]`。
  - `miniapp/scripts/build-remote-prices.mjs:16, 20-35` 与 `miniapp/src/shared/remotePrices.js:31-48`：两端均用 561 项 `catalog.json` 白名单剔除了 556 项扩展目录（实测合并全部 **1,117 项** 后，`tcb/databaseupdate` 请求体仅 **160.5 KB**，远低于 420 KB 安全上限；同时脚本第 61 行错误地把上限阈值写成了 `800 * 1024`，超过微信 512 KB 硬上限仍无法提前拦截）。
  - `miniapp/src/market/pages/directory/index.jsx:33-46, 116-130`：`sourceOf()` 根本不读 `state.marketPrices`。
  - `miniapp/src/shared/share.js:132-164` 与 `miniapp/src/store.js:360-387`：仅允许 `item:` 与 `stone:`，忽略 `dir:`。
- **代码级落地方案**：
  1. `build-remote-prices.mjs` 合并读取 `catalog.json` + `market-catalog.json` 全部 1,117 项，并将体积熔断线从 `800 KB` 收紧至 `420 KB`；`remotePrices.js` 放行已知的扩展目录物品 ID（或改为不依赖静态 561 白名单过滤，按安全键值与有限正数清洗）。
  2. `watchlist.js` 的 `resolveDirPrice()` 优先委托 `dirPriceOf()` 读取 `marketCatalog.serverPrices[state.serverId]` 与 `state.marketPrices`，并在首页/行情页检测到存在 `dir:*` 收藏时自动触发 `ensureMarketCatalog()`。
  3. `market/pages/directory/index.jsx` 复用 `dirPriceOf()` 替换私有 `sourceOf()`，让顶栏云刷新真正生效。
  4. `share.js` 与 `store.importFavorites` 支持 `dir:` 前缀编解码与导入（导入后按需异步补齐 `meta`）。

---

### [P1-BUG-08] 云端趋势分片加载「单片失败致增量回放错乱」与「单日超时反向误删本地缓存」

- **现象与影响**：弱网或云函数偶发抖动时，趋势曲线会出现莫名尖峰/断崖或整天历史突然消失，且坏数据被持久化进本地 Storage，5 分钟内无法自愈。
- **根因定位**：
  - **增量缺片污染**：`miniapp/src/shared/trends.js:1280-1297` 的 `fetchSingleCloudDay()` 对分片 `history_DATE_s{i}` 单独 `.catch(() => null)` 后直接拼接其余分片。由于 `samples[]` 是**基于前一点的顺序增量 Delta**，一旦 `_s0` 超时失败而 `_s1` 成功，`_s1` 的增量将跳过 `_s0` 直接叠加到 `base` 上，导致价格与下架状态全盘错乱并被写入 `jx3-trends-day-v2:DATE`。
  - **单日失败反向清库**：`trends.js:1244-1278, 1337-1359` 中，若 `toFetch` 中某一天拉取返回 `null`，只要其他日期成功，`persistDayMeta(meta, days)` 就会把该失败日期当作过期键调用 `removeStorageAsync()` 删掉本地旧缓存，同时刷新 `fetchedAt`，阻断 5 分钟内重试。
  - **写入竞态 & 孤儿文档堆积**：`miniapp/scripts/sync-cloudbase-history.mjs:92-96` 先写头文档 `history_DATE` 再写分片 `_s0.._sN`，写入窗口内客户端读到头文档会拿到残缺分片；且从未清理 7 天前的历史文档。
  - **离线兜底丢失下架墓碑**：`miniapp/scripts/build-trends.mjs:53-59` 的 `filterBucket()` 用 `Number(bucket[id]) > 0` 过滤，把 `samples` 中代表下架的 `null` 全部抹掉，导致离线快照回放延续旧鬼价。
  - **双端静默吞错**：`.github/workflows/update-jx3-prices.yml:99` 云同步配置 `continue-on-error: true` 且无告警；客户端 `remotePrices.js:146-149` / `trends.js:1391-1398` 捕获异常后未打日志，调用方 `app.jsx:45-48` 未检查返回值。
- **代码级落地方案**：
  1. `fetchSingleCloudDay()` 中任意分片返回 `null` 或抛错时，整天判定失败并返回 `null`，绝不拼接残缺增量写入缓存。
  2. `persistDayMeta()` 仅清理**早于 `picked[0].date` 窗口边界**的旧日期键，绝不删除窗口内因本次网络失败缺失的日期；有失败日期时不推进全局 `fetchedAt`（允许下次切回重试）。
  3. `sync-cloudbase-history.mjs` 调整写入顺序为「先写全部 `_s0.._sN` 分片 → 再写 `history_DATE` 头文档 → 最后写 `history_meta`」，并自动清理 10 天前的过期文档。
  4. `build-trends.mjs` 对 `samples` 保留 `bucket[id] === null` 下架墓碑。
  5. CI 云同步失败时写入 `$GITHUB_STEP_SUMMARY` 显式告警；客户端在 `console.warn` 输出错误，且云端行情距今超 24h 时在行情顶卡展示弱警示胶囊。

---

### [P1-BUG-09] 多处边界缺陷：空指针、0 元手填价悖论、36 项同名物品覆盖与切后台丢存储

| 子项 | 精确位置 | 问题现象与根因 | 修复方案 |
|---|---|---|---|
| **空指针异常** | `shared/engine.js:281` | `priceOf()` 中 `seedPrice(serverId, item)` 判空后，下一行直接取 `DATA.serverPrices[serverId][item.id]`，若 `item === null`（如残留脏 ID）直接抛 `TypeError` | 改为 `const q = item && DATA.serverPrices && ... && DATA.serverPrices[serverId][item.id]` |
| **0 元手填价悖论** | `shared/engine.js:291` vs `:317` | 玩家把自采/库存材料手填为 `0 金` 时，`priceOf` 返 `missing: false`，但 `unitCost` 硬写 `missing: !(market.v > 0)` → `true`，导致整条配方被标记为「缺价」并踢出排行与模拟 | `unitCost` 中当 `market.user && market.v === 0` 时保持 `missing: false` |
| **36 项同名物品覆盖** | `store.js:704`、`skills/index.jsx:144-149`、`prices/index.jsx:681` | `catalog.json` 实测含 **36 项同名不同 ID 核心物品**（如 6 个不同属性变体的 `无观鞋·内·荒`）：批量导价按名覆盖前 5 个；`工坊 → 本艺物品` 按名去重后改价只生效 1/6 配方；`行情` 列表 6 行肉眼完全无法区分 | 为同名物品生成可读属性/配方后缀标签；批量导价支持「同名组全同步」或在未指定 ID 时提示/应用到全部同名变体 |
| **退出前 320ms 丢数据** | `store.js:117-120`、`app.jsx:36-38`、`store.js:552` | `persist()` 防抖 `320ms`，`App.componentDidHide` 未刷盘，改价后秒划后台会丢数据；云行情未变时 `curMeta.fetchedAt = Date.now()` 未持久化，每次冷启动重查云端 | 导出 `flushPersist()` 在 `App.componentDidHide()` 同步 `Taro.setStorageSync` 落盘；`fetchedAt` 变更写入轻量独立存储键 |

---

## 二、界面 UI 逻辑与视觉状态一致性问题

### [P1-UI-01] 跨 Tab 本地 `useState` 与全局 `store.settings` 脱节（显示错位 + 失焦反向覆盖）

- **定位**：`miniapp/src/pages/overview/index.jsx:37`、`miniapp/src/pages/analysis/index.jsx:24`、`miniapp/src/pages/settings/index.jsx:30-35`。
- **问题复现**：
  1. 微信小程序 Tab 页首次访问后常驻内存不卸载。用户在首页把暴击从 `10%` 切到 `25%`、预算从 `3000` 切到 `6000` 后，切到「我的 → 口径与区服」，输入框仍显示旧值 `10` 与 `3000`；若用户误触输入框并失焦，`onBlur` 会触发 `saveCrit('10')`，**把刚改好的 `25%` 反向覆盖回 `10%`**！
  2. 反之，用户在「我的」将精力预算改为 `4500` 或点击「重置全部数据」，切回「收益」Tab 与「收益分析」页时，页面仍死锁在旧的 `useState(3000)`。
- **落地方案**：`Overview` 与 `Analysis` 取消本地 `budget` 副本，直接消费 `state.settings.energyBudget || 3000`；`Settings` 增加 `useEffect` 监听 `state.settings` 关键字段，在非聚焦状态下自动回填同步最新值。

### [P1-UI-02] 暗色主题下自选跌势折线撞色隐形 & 「我的」页更新时间未校验新鲜度

- **定位**：`miniapp/src/shared/watchlist.js:187-189`、`miniapp/src/shared/theme.js:5-315`、`miniapp/src/pages/settings/index.jsx:73`。
- **问题**：
  - `watchlist.js:188` 读取 `themeMeta.okInk`，但 `theme.js` 的 6 套主题对象中**根本没有 `okInk` 属性**（实际属性为 `down` / `up`），导致 `dnColor` 永远回退为深墨绿 `#12664e`。在「玄墨鎏金」暗黑卡片（`#141b1b`）上，下跌走势迷你折线几乎与背景融为一体（对比度 `< 1.8:1`）。
  - `settings/index.jsx:73` 未像 `prices/index.jsx:70` 那样用 `isMarketFresh(state)` 校验，导致旧云缓存场景下「我的」页与「行情」页显示的更新时间不一致。
- **落地方案**：将 `watchlist.js:187-188` 改为 `themeMeta.up` 与 `themeMeta.down`（同时修正 `overview/index.jsx:91`、`skills/index.jsx:199`、`prices/index.jsx:144`、`recipe/index.jsx:85`、`directory/index.jsx:169` 的 `useMemo` 依赖项中无效的 `meta.okInk`）；`settings/index.jsx:73` 补齐 `isMarketFresh(state)` 判断。

### [P1-UI-03] 备料单负收益渲染为 `净赚 +-1,250 金` 符号异常

- **定位**：`miniapp/src/components/BasketBar.jsx:110, 198`、`miniapp/src/shared/basket.js:67`。
- **问题**：三处均硬编码 `'+' + fmt(profit, 0)`。当用户切换区服、调低暴击率或手动调高材料价导致篮子内配方转亏时，抽屉头部、单行配方及复制出的采购单文本均出现 `净赚 +-1,250 金` 的异常排版。
- **落地方案**：统一替换为 `fmtSigned(profit, 0)`（正数 `+`、负数 `−`），并在负值时将文案改为 `预估亏损` 并套用 `v5-neg` 警示色。

### [P1-UI-04] 改价键盘 `dir:*` 物品参考价被手填价覆盖

- **定位**：`miniapp/src/components/PriceKeypadSheet.jsx:44-57`、`miniapp/src/pages/prices/index.jsx:304`、`miniapp/src/shared/watchlist.js:138`、`miniapp/src/market/pages/directory/index.jsx:110`。
- **问题**：调用方构造 `kpTarget` 时写为 `base: p.v || m.quote || m.base || 10`。当用户已手动校准该目录物品价格（如 `500 金`）后，`p.v` 为 `500`，再次打开改价键盘时副标题错误显示「已手动校价 · 默认 500.00 金」，且 ±30% 滑块基准错误锚定在了用户手填价而非本服默认参考价上。
- **落地方案**：`kpTarget.base` 严格传入本服非手动参考价 `m.quote || m.base || 10`，与当前生效价解耦。

### [P2-UI-05] 全局 `uiState.openSheets` 未按页面隔离导致底部 `CustomTabBar` 永久隐藏风险 + 闪烁

- **定位**：`miniapp/src/store.js:20-31`、`miniapp/src/components/withTheme.jsx:177-179`、`miniapp/src/custom-tab-bar/index.jsx:72`。
- **问题**：`uiState.openSheets` 为全站共享单例。一旦某页在抽屉打开状态下触发异常跳转（如错误边界 `backToday()`、外部路由拉起或漏调 `onClose`），原 Tab 页不卸载导致 `useEffect` 清理函数不执行，全站 5 个 Tab 的底栏会永久返回 `null` 消失；且 `if (snap.hidden) return null;` 在每次开关抽屉时销毁重建 `<Image>`，在低端安卓机上偶发底栏闪烁。
- **落地方案**：`openSheets` 按 `route` 分组，仅在当前活跃路由存在打开的抽屉时隐藏底栏（且在 `withTheme` 的 `useDidHide` 自动挂起当前页抽屉隐藏态）；`CustomTabBar` 改用 CSS `transform: translateY(120%); pointer-events: none;` 替代 `return null` 卸载重挂。

### [P2-UI-06] `<DataNote />` 全站 13 处静默失效 + 孤立死路由 `pages/rank` + 属性传参错位与冗余资源

- **定位**：
  - `miniapp/src/components/DataNote.jsx:6`：`if (!props.show) return null;`，但全站 11 个页面的 13 处 `<DataNote />` 调用**无一处传入 `show`**，导致全部静默返回 `null`——既浪费每次渲染的 `fmtTime/fmtPct` 拼接，又令提审合规清单（`WECHAT-DEPLOY.md:208`）要求的「非官方 / 示例数据可校准」脚注在核心 Tab 页消失。
  - `miniapp/src/pages/rank/index.jsx`（196 行）：注册在 `app.config.js:12` 主包内，但全站 **0 处导航入口** 指向它，纯占主包体积。
  - `miniapp/src/pages/prices/index.jsx:390, 429`：向 `<ShareButton>` 误传 `data-share='watchlist'`，而 `ShareButton.jsx:27` 实际读取 `props.scene`。
  - `miniapp/src/assets/launch-default.jpg`（161 KB）：残留未引用源文件；`app.config.js:2-3` 中 `TARO_ENV=xhs` 编译目标仍阉割了五行石/走势且缺少新主题配置。
- **落地方案**：在核心展示页决定是否显式透出轻量免责脚注或移除无效调用；将 `pages/rank/index` 从主包下线（或作为「收益分析」快捷入口并移入分包）；修正 `<ShareButton scene='watchlist' />`；清理未引用的 `launch-default.jpg` 源文件。

---

## 三、交互体验痛点与优化（UX）

### [P1-UX-01] 全站底部抽屉与 3D 五行石画布「滚动穿透 (Scroll Bleed)」

- **定位**：`Sheet.jsx:20`、`PriceKeypadSheet.jsx:169`、`BasketBar.jsx:103`、`WatchDetailSheet.jsx:150`、`Stone3DCanvas.jsx:297`。
- **痛点**：所有半屏抽屉的遮罩层 `.v2-mask` 与数字键盘区均未配置 `catchMove`（对应 WXML `catchtouchmove`），手指在蒙层或键盘区域微滑时会穿透带动底层长列表上下滚动；五行石页 3D 多面体 `<Canvas>` 未加 `disableScroll`，手指上下旋转五行石时整页跟着上下拉动。
- **落地方案**：
  - 所有抽屉结构统一为「遮罩层 `<View className='v2-mask' catchMove onClick={onClose} />` 与抽屉容器兄弟并列」，在非滚动区（头部、键盘区、底部按钮区）加 `catchMove`，滚动区保留 `<ScrollView scrollY>`。
  - 为 `Stone3DCanvas.jsx:297` 的 `<Canvas>` 补加 `disableScroll` 属性。

### [P1-UX-02] 「行情 → 全部物价」与「跨服价差 Top 5」点击物品主体无响应

- **定位**：`miniapp/src/pages/prices/index.jsx:679-689, 718-725`。
- **痛点**：用户在「收藏关注」「工坊 → 本艺物品」「分包行情目录」点击物品行都能弹出 `WatchDetailSheet`（看 7 日分位卡尺、17 服实时比价、设心理好价线、直达关联赚钱配方），唯独在最高频的「行情 → 全部物价」主列表与「跨服价差 Top 5」点击物品名毫无反应，交互心智严重割裂。
- **落地方案**：在 `prices/index.jsx` 为 `全部物价` 的 `v5-row-main` 与 `跨服价差 Top 5` 行绑定 `onClick`，通过 `resolveWatchItem(state, key, trendData, meta, fallbackMeta)` 统一拉起 `WatchDetailSheet`（未收藏物品同样支持查看详卡与一键点星）。

### [P1-UX-03] 关注详卡心理价位输入「双触发弹两次 Toast」「点关闭丢输入」「高低线倒挂无校验」

- **定位**：`miniapp/src/components/WatchDetailSheet.jsx:63-77, 269-300`。
- **痛点**：
  1. 在微信键盘点「完成」会先触发 `onConfirm` 再收起键盘触发 `onBlur`，两者均调 `saveTarget()`，导致连续震动 + 弹出两次「已保存」Toast；且读取 React 闭包 `lowDraft` 而非事件原始值 `e.detail.value`，在部分 iOS 机型末尾输入可能被吞字。
  2. 用户填完心理价位后直接点右上角 `✕` 或点蒙层关闭，抽屉卸载早于 `<Input>` 失焦，导致刚输入的提醒价静默丢失。
  3. 允许设置 `低价入货线 >= 高价出货线`（如低价线 `500`、出货线 `300`），触发状态冲突无提示。
- **落地方案**：`onBlur / onConfirm` 统一读取 `e.detail.value`，对比已存储值无变化时静默跳过；封装 `handleClose()` 在关闭前自动落盘未提交的 `lowDraft / highDraft`；保存前校验若 `targetLow >= targetHigh` 则弹出清晰提示拦截。

### [P1-UX-04] 老用户每次冷启动均被 `pages/guide/index` 强制拦截 5 秒倒计时

- **定位**：`miniapp/src/app.config.js:6`、`miniapp/src/pages/guide/index.jsx:82-108`。
- **痛点**：玩家在游戏交易行前高频反复切出查价，作为效率工具每次冷启动都要先看 5 秒启动引导页并手动点「立即开算」，显著增加复访摩擦。
- **落地方案**：首次启动或大版本（主题/赛季）更新后展示完整引导页并写入本地标记 `guideSeenVersion`；已阅老用户冷启动时自动跳过（0ms 直达 `overview`），同时在「我的 → 外观与偏好」保留「查看启动引导 / 切换启动页」入口。

### [P2-UX-05] 官方区服防误删、搜索一键清空、触底加载与朋友圈单页模式（Scene 1154）兼容

- **官方区服防误删**（`settings/index.jsx:507`）：仅对 `s.custom === true` 的自定义服务器渲染「移除」按钮，防止误删 17 个官方服后只能「重置全部数据」找回；额外提供「恢复 17 个官方区服」兜底操作。
- **搜索框一键清空 `×`**：在 `prices`、`skills`、`ItemPicker`、`server-trends`、`directory` 的搜索栏补齐右侧清除按钮，免去逐字退格。
- **触底自动分页 + 一键回顶**：在 `prices`（1,117 项）、`skills`（339 项）、`trends`（569 项）接入 Taro `useReachBottom` 自动追加页数，滚动超过两屏后显示轻量回顶圆钮。
- **朋友圈单页模式（Scene 1154）适配**：微信朋友圈打开小程序处于受限单页模式，`wx.cloud` 与 `switchTab` 均可能报错；在 `app.jsx` 与 `withTheme.jsx` 检测 `Taro.getLaunchOptionsSync().scene === 1154`，自动静默降级至包内离线快照并提示「点击右下角前往小程序体验完整功能」。

---

## 四、功能提升与差异化演进规划

### [FEAT-01] 备料单升级「🏪 主城商店直购 vs 🏛️ 交易行采购」智能分单 + 已有库存抵扣

- **玩家痛点**：玩家按备料单扫交易行时极易买到高价 NPC 商店货，且背包里常已有部分囤货材料。
- **落地方案**：联动 `P0-BUG-02` 的商店元数据，在 `BasketBar.jsx` 与 `formatShoppingText()` 中将采购清单自动分为两栏：
  - **🏛️ 交易行采购**：需从 AH 竞拍/一口价购买的玩家产出材料；
  - **🏪 主城 NPC 商店直购**：标注商人名称（如 `主城针线商`）与单价，防黑商宰客；
  - 并允许为每行材料快速输入「已有库存数量」，实时重算剩余需购数量与实际需准备金币。

### [FEAT-02] 五行石模块补齐「7/8 级装备剥离确定性对照表」与多冲八模板对比

- **玩家痛点**：Web 端（`assets/app.js:1571-1601`）的 `renderStoneExtraction` 提供极具实用价值的确定性剥离成本核算，而小程序当前将其与赌跳精炼混淆。
- **落地方案**：
  - 独立新增 **「装备精炼剥离对照表」** 卡片：基于本服 6/7/8 级五行石实时价，自动计算 `7级·精5衣/裤 (525+9×p6)`、`7级·精6武器 ((1172+32×p6)/3)`、`8级·精8橙戒 ((1879+80.2×p6+154)/2)` 的确定性单颗成本与税后净利，与直接买石/赌跳同屏比价；
  - 在「跳级精炼」区块完整展示 `jack_7`（4×6）、`jack_8`（15×6）、`jack_8_alt`（16×6）、`jack_8_from4`（12×4）四条方案并支持点入自定义编辑。

### [FEAT-03] 轻量版「分技艺黄金挂单时段 & 原料异动利润侵蚀预警」

- **玩家痛点**：Web 端 `/deep`（`assets/deep.js`）沉淀了极具价值的「分技艺挂单时段建议 `TIME_POLICY`」与「上游采集物涨价对下游成品利润的传导分析」，移动端玩家在交易行上架时最需要这类决策提醒。
- **落地方案**：提取约 2 KB 的精简 `TIME_POLICY` 规则嵌入小程序，结合已有的 7 日趋势数据：
  - 在 `配方详情` 的「流通与压价实盘诊断」卡内增加「黄金上架时段建议」；
  - 当某配方的核心原料近 24h 涨幅 `> 8%` 时，展示醒目提示：「原料【蜂王浆】近 24h 涨 +14.2%，本配方单精收益已收窄」。

### [FEAT-04] 可落地评级动态修正 + 收益海报生成 + 轻量反馈入口

- **动态可落地修正**：`landability.js` 当前纯查静态 `landability.json`（构建期快照），用户手填补齐缺价或云端刷新恢复报价后，评级仍死锁为 `C`（自定义区服永远为 `C`）。建议在静态评级为 `C` 但当前实时 `calc.missing === false && calc.profit > 0` 时，动态升级为 `B（已核可做）` 并注明依据。
- **Canvas 收益海报**：在「备料单」与「8 路收益榜」提供「生成长图发群」功能，利用 Canvas 2D 绘制精简卡片并调用 `Taro.canvasToTempFilePath` + `Taro.showShareImageMenu` 便捷分享至游戏帮会群。
- **一键诊断与反馈**：在「我的」页增加轻量「反馈问题 / 复制诊断信息」入口（自动汇总版本号、区服、主题、云行情时间戳与最近错误），便于玩家群内快速报障。

---

## 五、性能、包体积与云开发成本优化

### [P0-PERF-01] 根治 60 秒高频全量云轮询：节省 95%+ 云数据库读配额与前台电量

- **定位**：`miniapp/src/shared/cloudConfig.js:17-18`、`miniapp/src/app.jsx:57`、`miniapp/src/store.js:552`。
- **实测问题**：
  - `PRICE_TTL_MS` 与 `PRICE_AUTO_SYNC_MS` 被设为 `60 * 1000`（1 分钟），与 `CLOUD-SYNC.md:133` 原设计的 6 小时 TTL 严重背离。
  - 只要用户将小程序停留在前台，每 60 秒就会全量拉取一次 `prices/current`（当前 ~101 KB，扩容 1,117 项后 ~161 KB），而上游 JX3BOX `hourly` 数据每 30~60 分钟才更新一次。
  - **配额量化**：按 200 名活跃玩家人均每日使用 30 分钟估算，仅此一项就会产生 **6,000 次/日、180,000 次/月** 的无效云数据库读请求，极易击穿微信云开发免费/基础套餐读配额，并持续唤醒手机射频耗电。
- **落地方案**：
  1. 移除 `app.jsx` 中的 60 秒 `setInterval` 轮询，改为 **仅在 `onShow`（切回前台）与手动刷新时触发**，并将 `PRICE_TTL_MS` 调整为 **`15 * 60 * 1000`（15 分钟）**（或采用「先查 200 字节 `prices/meta` 时间戳，仅变更时再拉全量 `prices/current`」的两段式拉取）。
  2. 将 `fetchedAt` 持久化到本地独立轻量键 `jx3-price-sync-at`，避免冷启动重复无效读取。

### [P1-PERF-02] `Stone3DCanvas` 闲置自动休眠（待机 CPU/GPU 降至 0%）

- **定位**：`miniapp/src/components/Stone3DCanvas.jsx:117-226`。
- **问题**：即使手指早已离开屏幕、`burst` 早已衰减为 0，`drawFrame()` 仍以 `~31 FPS`（`now - lastDraw < 32`）无限运行 `requestAnimationFrame`，持续执行 14 顶点 3D 矩阵投影、24 个三角面排序、径向渐变创建与 Canvas 重绘。玩家打开五行石页对照游戏操作 5 分钟即可明显感到机身发热。
- **落地方案**：为 `Stone3DCanvas` 增加惯性衰减与休眠状态机——入场演示、切换等级、点击爆发或手指松开后平滑减速 **2.5 秒**，角速度低于阈值后调用 `stopLoop()` 彻底休眠（待机 0% 渲染开销）；一旦收到 `onTouchStart`、`burstTick` 或 `level` 变更时瞬间 `startLoop()` 唤醒。同时为 `pages/guide/index.jsx` 的 `QixiuStickerMascot` 补齐 `useDidHide` 暂停传递。

### [P1-PERF-03] 云端趋势历史「构建侧预裁剪」：降低 55%+ 下载体积与主线程解析耗时

- **定位**：`miniapp/scripts/sync-cloudbase-history.mjs:39-45`、`miniapp/src/shared/trends.js:206-247`。
- **问题**：`sync-cloudbase-history.mjs` 直接将 Web 端原始日文件（单日 `~402~465 KB`，含 `requested` 抓取日志、`coverage` 覆盖数组及大量冗余键，7 天合计 `~3.0 MB` 且多日被迫分片为 `_s0/_s1`）上传至 CloudBase。每个小程序客户端下载全部原始数据后，再在手机 JS 主线程执行 `slimDay()` 扔掉一半数据！
- **落地方案**：在 `sync-cloudbase-history.mjs` 上传前即执行预裁剪（剔除 `requested / coverage` 与零值冗余字段、保留必要的核心与目录价格映射），单日文档体积从 `~465 KB` 降至 `~180~220 KB`，几乎所有日期单篇即可装下，云数据库读次数减少 **50%+**，冷拉取下载流量与手机端 `JSON.parse` + `setStorage` 耗时同步减半。

### [P1-PERF-04] 主包二次瘦身（二级重页面拆入 `analytics` 分包）与 `preloadRule` 弱网避让

- **定位**：`miniapp/src/app.config.js:5-45`、`miniapp/config/index.js`。
- **问题**：
  - 当前 13 个页面塞在主包（`1.29 MB`），包含 `trends`、`server-trends`（含原生 `st-heat-table`）、`breakthrough`（含 38 KB `breakthrough-model.js`）、`analysis`、`stone-formula` 及零入口的 `rank`，拖慢冷启动代码注入速度，且距离 `1.5 MB` 代码质量红线仅剩 `215 KB`。
  - `preloadRule` 在首屏 `pages/guide/index` 即以 `network: 'all'` 抢先下载 `0.95 MB` 的 `market` 分包，在 4G/弱网环境下与首屏 `prices/current` 云同步争抢带宽。
- **落地方案**：
  1. 新建 `analytics` 分包，将 `trends`、`server-trends`、`breakthrough`、`analysis`、`stone-formula`（及下线/整合的 `rank`）全部迁入 `analytics` 分包；主包仅保留 `guide` + 5 个 Tab 页 + 高频 `recipe` 页，主包体积预计由 **`1.29 MB` 降至 `~0.95 MB`**。
  2. 将 `pages/guide/index` 的 `preloadRule` 调整为 `network: 'wifi'`，仅在 `overview` 与 `prices` 保留按需预下载，保障首屏云同步秒开。

### [P2-PERF-05] Store 按片写时复制（防 `useMemo` 击穿）与长列表行组件 `React.memo` 化

- **定位**：`miniapp/src/store.js:56-72`、`miniapp/src/pages/prices/index.jsx:200-238`、`miniapp/src/pages/skills/index.jsx`。
- **问题**：`shallowCloneState()` 在**每一次** `commit()`（哪怕只是勾选了备料单里的一项材料 `toggleCheckMat` 或加减 1 次备料）都会无差别浅克隆整个 `prices`、`favorites`、`stonePrices` 子桶，导致所有挂载页面中依赖 `[state.prices, state.favorites]` 的重计算 `useMemo`（如 `prices/index.jsx` 1,117 项全目录排序 `sortedItems` 与全量 `buildWatchlist` 迷你折线重算）被全部击穿！
- **落地方案**：
  1. 将 `commit(mutator)` 升级为按路径/按片写时复制（或 `commitPatch(sliceName, fn)`），只替换真正发生修改的顶层属性引用（如 `toggleCheckMat` 仅克隆 `checkedMats`，保持 `prices / favorites / items` 引用不变）。
  2. 将 `prices/index.jsx` 与 `skills/index.jsx` 的列表项拆分为 `React.memo` 独立行组件，结合 `useReachBottom` 降低长列表滚动与单行交互的 VDOM Diff 与 `setData` 传输体积。

---

## 六、数据同步与架构改进拓扑图

修复后的全链路数据与云同步架构如下（同时补齐发布脚本与跨域迁移缺口）：

```mermaid
flowchart LR
  A["Cloudflare Worker / GitHub Cron"] --> B["Update JX3 prices (main)"]
  B --> C1["固化 40 种金币商店 shopPrice 与 access 元数据"]
  C1 --> C2["生成 561 核心目录 + 556 扩展目录 (1,117 项)"]
  C2 --> D1["build-remote-prices.mjs (全量 1,117 项, 约 160KB, 上限 420KB)"]
  C2 --> D2["sync-cloudbase-history.mjs (构建侧预裁剪 + 先写分片后写头文档 + 清理旧文档)"]
  D1 --> E["CloudBase prices/current + prices/meta"]
  D2 --> F["CloudBase prices/history_DATE_sN -> history_DATE -> history_meta"]
  E --> G["小程序 onShow 15分钟 TTL 按需同步 (省 95% 读配额)"]
  F --> H["小程序分片原子校验加载 (单片失败不污染/不删本地旧缓存)"]
  G --> I["统一价格合并层: 手填价 > 固定/NPC商店价 > 云端1117项(新鲜度校验) > 包内价"]
  I --> J["全站同源消费: 首页8路 / 工坊 / 行情 / 五行石 / 晋秩突破 / 分包目录"]
```

### 发布与运维配套缺口清单（需同步补齐）
1. **`scripts/sync.sh` 漏同步步骤**：当前仅运行 `build-trends.mjs`、`sync-breakthrough-model.mjs`、`build-miniapp-landability.mjs`，**遗漏了 `miniapp/scripts/sync-release.mjs` 与 `scripts/build-miniapp-circulation.mjs`**，建议一并接入发布流水线。
2. **CI 云同步告警**：`.github/workflows/update-jx3-prices.yml:99` 保留不阻塞主流程的同时，应对云同步失败写入显式告警摘要，避免密钥过期或配额耗尽后静默失效。
3. **腾讯云域名迁移预警**：核查发现 `cloudflare/price-cron/src/worker.js:31-47` 仅放行 `cherishxie.github.io` 与 `localhost` CORS，未来若将 Web 站迁移至腾讯云自定义域名，须同步更新 Worker 白名单及 `assets/app.js` / `excel/*` 中的硬编码域名。

---

## 七、分阶段落地方案路线图（Roadmap & 验收标准）

建议按 **4 个迭代批次（Sprint 1 ~ Sprint 4）** 平滑落地，所有改动均先合入 `dev` 分支验证通过后再统一筹备生产发版与 `main` 合并：

### Sprint 1：P0 止血与核心账目纠偏（预计 1~2 天）
- **目标**：彻底消除线上阻断 Bug、算错账与云配额失血。
- **包含项**：`P0-BUG-01`（v2 精简备份 + `maxlength={-1}`）、`P0-BUG-02`（40 种金币商店固定价体系）、`P0-BUG-03`（五行石期望公式/爆率持久化/云价新鲜度）、`P0-BUG-05`（配方小数均值与掉率保护 + `recipeEdits` 差分存储）、`P0-PERF-01`（取消 60s 轮询改 15 分钟 TTL）。
- **核心改动文件**：`scripts/lib/miniapp-catalog.cjs`、`miniapp/src/store.js`、`miniapp/src/app.jsx`、`miniapp/src/shared/{engine,stones,cloudConfig}.js`、`miniapp/src/pages/{stones,recipe,settings}/index.jsx`。
- **验收标准**：
  - 导出的 JSON 备份长度 `< 10 KB`，复制到导入框 100% 成功恢复；
  - 飞龙在天「棉线」等 40 种商店材料按商店价核算，与 Web 端 `test-vendor-pricing.cjs` 结果对齐；
  - 五行石 7/8 级滑块拉至保本线处期望盈亏精确为 `0 金`，杀进程重开后保留上次爆率；
  - 配方编辑保存 `2.5` 均值配方不再变成 `3`；
  - 前台静置 10 分钟 CloudBase `prices/current` 读请求数为 `0`（仅冷启/超 15 分钟 `onShow` 触发 1 次）。

### Sprint 2：全站数据同源与高频交互修复（预计 2 天）
- **目标**：打通 1,117 项云端行情、突破页云价、趋势分片原子性，并扫清所有 P1 UI/UX 断点。
- **包含项**：`P0-BUG-04`（首页与工坊采集模型对齐）、`P1-BUG-06`（突破页接入 `marketPrices`）、`P1-BUG-07`（1,117 项云端同步 + `dir:*` 切服串价/假刷新/分享修复）、`P1-BUG-08`（趋势分片原子加载 + 写入顺序 + 墓碑保留）、`P1-BUG-09`（空指针/0元价/同名区分/退后台刷盘）、`P1-UI-01~04`、`P1-UX-01~04`。
- **核心改动文件**：`miniapp/scripts/{build-remote-prices,sync-cloudbase-history,build-trends}.mjs`、`miniapp/src/shared/{breakthrough-model,remotePrices,watchlist,trends,share,basket}.js`、`miniapp/src/components/{Sheet,PriceKeypadSheet,BasketBar,WatchDetailSheet,Stone3DCanvas}.jsx`、`miniapp/src/pages/{overview,skills,prices,analysis,guide,settings}/index.jsx`、`miniapp/src/market/pages/directory/index.jsx`。
- **验收标准**：
  - 全站 4 类抽屉无滚动穿透、3D 五行石上下拖拽不带动页面滚动；
  - 「行情 → 全部物价」点击任意物品可呼出 `WatchDetailSheet`，切服后 `dir:*` 列表与详卡价格 100% 一致；
  - 暗色主题「玄墨鎏金」自选跌势折线清晰可见；
  - 备料单转亏时显示 `−xxx 金` 无 `+-` 乱码；
  - 跨 Tab 修改预算/暴击后所有页面实时联动，失焦不回滚。

### Sprint 3：深度性能瘦身与分包架构升级（预计 1~2 天）
- **目标**：降低冷启动耗时、待机发热与长列表卡顿，把主包压回 `1 MB` 以内。
- **包含项**：`P1-PERF-02`（3D 五行石自动休眠）、`P1-PERF-03`（云历史预裁剪）、`P1-PERF-04`（二级分析页拆入 `analytics` 分包 + `preloadRule` 弱网避让）、`P2-PERF-05`（Store 按片写时复制 + 列表行 `React.memo`）、`P2-UI-05~06`（`openSheets` 路由隔离、清理孤立 `rank` 页与 `DataNote` 统一规范）、`P2-UX-05`（防误删官服、搜索清空、触底加载、Scene 1154 兼容）。
- **验收标准**：
  - 主包体积由 `1.29 MB` 降至 `≤ 1.00 MB`；
  - 五行石页静置 3 秒后 Canvas 渲染帧率降为 `0 FPS`；
  - 勾选备料单材料不再触发行情页 1,117 项 `sortedItems` 重算。

### Sprint 4：核心功能升级与差异化体验（预计 2~3 天）
- **目标**：放大移动端高频实战场景优势，补齐 Web 端高价值决策能力。
- **包含项**：`FEAT-01`（备料单「主城商店 vs 交易行」智能分单 + 库存抵扣）、`FEAT-02`（五行石装备剥离确定性对照表 + 4 条跳级公式全展示）、`FEAT-03`（挂单黄金时段 + 原料异动预警）、`FEAT-04`（可落地评级动态解锁 + Canvas 收益海报 + 轻量诊断反馈）。

### 统一回归验证命令清单
每次迭代完成后，须在提交 `dev` 前跑通以下回归门禁（并建议为小程序 `store`、`engine`、`stones`、`watchlist` 新增专属 Node 单测脚本 `miniapp/scripts/test-miniapp-core.mjs`）：

```bash
# 1. 核心数据与跨端模型一致性回归
node scripts/sync-breakthrough-model.mjs
node scripts/test-breakthrough.cjs
node scripts/test-miniapp-catalog.cjs
node scripts/test-vendor-pricing.cjs
node scripts/test-fixed-prices.cjs
node scripts/test-changelog.mjs

# 2. 微信小程序构建与静态质量门禁验收
npm --prefix miniapp run build:weapp
npm --prefix miniapp run verify:weapp
```
