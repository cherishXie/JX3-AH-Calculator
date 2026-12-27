/* =========================================================================
   剑网三物价助手 · 苍生铸世 50 级生活技艺数据
   数据版本：v3.12-season2-recipes（2026-12-21）
   价格修订：2026-12-28T02:37:51+08:00 · JX3BOX 全服拍卖
   配方：318 条制造 + 21 条采集
   行情：1117 个物品 · 分类 10 个
   五行石：1-8 级拍卖价 + 快速/最优合成 + 7/8 爆率盈亏线
   ========================================================================= */
window.JX3Data = {
  "meta": {
    "game": "剑网3",
    "expansion": "苍生铸世",
    "levelCap": 50,
    "version": "苍生铸世 · 50 级",
    "catalogVersion": "v3.12-season2-recipes",
    "seedVersion": "v3.12-season2-recipes-2026-12-21",
    "updatedAt": "2026-12-21",
    "verifiedAt": "2026-12-21",
    "disclaimer": "制造配方与采集产出名称来自 JX3BOX 当前版本数据；采集按目标材料 + 稀有副产物掉率折算期望产值，稀有掉率为示例。各服务器价格由 scripts/update-jx3-prices.mjs 从 JX3BOX 拍卖自动更新；样本不足、无报价或异常高值回退梦江南示例价，请以本服交易行为准。",
    "sources": [
      {
        "label": "JX3BOX 技艺助手",
        "url": "https://www.jx3box.com/pvg/manufacture",
        "note": "2026-11-18 核验：制造技艺为锻造/缝纫/制药/烹饪/梓匠；玄元星平衫 50 级、200 精力、材料与梦江南昨日均价"
      },
      {
        "label": "官网 9-24 生活技艺焕新",
        "url": "https://news.17173.com/content/09242026/113440485.shtml",
        "note": "技艺等级重返 50 级、等级突破、产物暴击、紫色以上署名、新配方与新地图材料"
      },
      {
        "label": "咸鱼有话说 305 期（11-14）",
        "url": "https://news.17173.com/content/11142026/213539983.shtml",
        "note": "家园采集/梓匠配方等级下调；芦苇、珊瑚、竹子、木料、马草、拼布、木板、器物令、路菜、挂件包"
      },
      {
        "label": "咸鱼有话说306期（11-14）",
        "url": "https://weibo.com/ttarticle/p/show?id=2309405365124419945202",
        "note": "11-19 更新：家园原料/马草采集、拼布/木板/器物令、路菜/挂件包·背部/腰部制造等级降至1级；并非所有生活技艺取消等级限制。"
      },
      {
        "label": "剑网3 苍生铸世公测公告（10-29）",
        "url": "https://ol.3dmgame.com/news/202610/43603.html",
        "note": "50 级数值重构，生活技艺全面重塑，新服「九天」"
      },
      {
        "label": "JX3BOX 物品百科 · 苍生·巨灵磨石（仇恨）",
        "url": "https://www.jx3box.com/item/view/5_89594",
        "note": "核验名目、配方类型与获取途径（铸世行游商店）"
      },
      {
        "label": "JX3BOX 技艺助手 API · 配方详情",
        "url": "https://node.jx3box.com/manufacture/tailoring/1480?client=std",
        "note": "2026-11-18 抓取：等级、精力、材料数量、CreateItemMin/Max 产出范围"
      },
      {
        "label": "JX3BOX 技艺助手 · 当前配方名录",
        "url": "https://www.jx3box.com/pvg/manufacture",
        "note": "缝纫 / 烹饪 / 制药 / 锻造 / 梓匠 五个制造技艺的当前配方；2026-12-21 家园新赛季重新核对名称与等级"
      },
      {
        "label": "JX3BOX 物品百科 · 云芝",
        "url": "https://www.jx3box.com/item/view/5_30845",
        "note": "神农采集有几率获得，神农专精提高掉落概率"
      },
      {
        "label": "JX3BOX 物品百科 · 鸡血石",
        "url": "https://www.jx3box.com/item/view/5_30856",
        "note": "各类采集额外掉落、采集精英怪产出"
      },
      {
        "label": "JX3BOX 物品百科 · 辉石",
        "url": "https://www.jx3box.com/item/view/5_30850",
        "note": "采金采集有几率获得，采金专精提高掉落概率"
      },
      {
        "label": "JX3BOX 物品百科 · 羊肉/羊杂/羊皮",
        "url": "https://www.jx3box.com/item/view/5_30874",
        "note": "黑山羊掉落：羊肉、羊杂、羊皮"
      },
      {
        "label": "面向萌新的五行石精炼方法与成本（2026-07-29 更新）",
        "url": "https://www.jx3box.com/community/6363",
        "note": "三级 12×一级；四级 3×三级+7×一级；五级 3×四级+2×三级；六级 3×五级+2×四级；含成功率、加工费与精力。"
      },
      {
        "label": "【苍生铸世】版本测试服全身精六汇算（2026-10-08 更新）",
        "url": "https://www.jx3box.com/community/6496",
        "note": "当前赛季测试服精六成本；6 级五行石约 518 金/块（2026-09-10 样本）。"
      },
      {
        "label": "《剑网3》新赛季门派动作与精炼规则持续优化中（2026-09-15）",
        "url": "https://news.17173.com/content/09152026/160051947.shtml",
        "note": "官方说明：这次精炼公式本身没有调整；衣服/下装精六为 16 颗 6 级五行石 100% 成功。"
      },
      {
        "label": "【苍生铸世】开荒必看！新赛季剥七&剥八一图示（2026-11-08 更新）",
        "url": "https://www.jx3box.com/community/6597",
        "note": "当前赛季 7/8 级剥离成本；6 级五行石按 520 金/块样本计算。"
      },
      {
        "label": "五行石精炼方式的成本及毛利计算（2025-03-16 更新）",
        "url": "https://www.jx3box.com/community/2815",
        "note": "快速合成 1-6 级成本/精力表；4 精 6 出 8 的 252 次实验与累积概率表。"
      },
      {
        "label": "JX3BOX 拍卖 · 五行石 1-8 级（2026-11-19）",
        "url": "https://next2.jx3box.com/api/auction/",
        "note": "17 个服务器 1-8 级五行石拍卖样本，用于本模块默认价。"
      },
      {
        "label": "JX3BOX 物品百科 · 马草/百脉根等",
        "url": "https://www.jx3box.com/item/name/百脉根",
        "note": "百脉根/紫花苜蓿/甜象草/皇竹草为神农采集马草；当前缺少可对应的拍卖样本，价格按示例价处理。"
      },
      {
        "label": "JX3BOX · 当前赛季 50 级与等级空缺配方",
        "url": "https://node.jx3box.com/manufactures",
        "note": "2026-11-21 扩容：当前赛季 50 级全部制造配方 + 1–50 级空缺等级代表配方"
      },
      {
        "label": "JX3BOX · 行情目录（家园/消耗品/强化等）",
        "url": "https://node.jx3box.com/item/search",
        "note": "2026-11-21 纳入 672 个有报价的生活技艺相关物品"
      },
      {
        "label": "JX3BOX · 当前赛季烹饪配方",
        "url": "https://node.jx3box.com/manufactures",
        "note": "2026-11-22 补齐 1–50 级烹饪 89 条，含风语 33 条"
      },
      {
        "label": "JX3BOX · 当前赛季制药配方",
        "url": "https://node.jx3box.com/manufactures",
        "note": "2026-11-22 补齐 1–50 级制药 62 条，含风语 28 条"
      }
    ],
    "scope": "收录 154 条当前版本制造配方 + 21 条按材料拆分的当前版本采集点（神农/采金/庖丁）",
    "priceUpdatedAt": "2026-12-28T02:37:51+08:00",
    "priceCoverage": {
      "updated": 773,
      "total": 1117,
      "source": "JX3BOX 拍卖 · 17 个服务器",
      "filtered": 58,
      "noQuote": 344
    },
    "serverCoverage": {
      "s_mengjiangnan": {
        "updated": 773,
        "total": 1117,
        "filtered": 58,
        "noQuote": 344
      },
      "s_pozhenzi": {
        "updated": 477,
        "total": 1117,
        "filtered": 57,
        "noQuote": 640
      },
      "s_dielianhua": {
        "updated": 436,
        "total": 1117,
        "filtered": 29,
        "noQuote": 681
      },
      "s_jiandan": {
        "updated": 448,
        "total": 1117,
        "filtered": 44,
        "noQuote": 669
      },
      "s_youyuelun": {
        "updated": 524,
        "total": 1117,
        "filtered": 45,
        "noQuote": 593
      },
      "s_longzheng": {
        "updated": 541,
        "total": 1117,
        "filtered": 49,
        "noQuote": 576
      },
      "s_changancheng": {
        "updated": 499,
        "total": 1117,
        "filtered": 44,
        "noQuote": 618
      },
      "s_douzhuang": {
        "updated": 563,
        "total": 1117,
        "filtered": 40,
        "noQuote": 554
      },
      "s_qiankun": {
        "updated": 687,
        "total": 1117,
        "filtered": 54,
        "noQuote": 430
      },
      "s_weiwo": {
        "updated": 763,
        "total": 1117,
        "filtered": 56,
        "noQuote": 354
      },
      "s_juedai": {
        "updated": 554,
        "total": 1117,
        "filtered": 56,
        "noQuote": 563
      },
      "s_tianeping": {
        "updated": 776,
        "total": 1117,
        "filtered": 51,
        "noQuote": 341
      },
      "s_feilong": {
        "updated": 437,
        "total": 1117,
        "filtered": 54,
        "noQuote": 680
      },
      "s_jiutian": {
        "updated": 285,
        "total": 1117,
        "filtered": 33,
        "noQuote": 832
      },
      "s_meijianxue": {
        "updated": 327,
        "total": 1117,
        "filtered": 50,
        "noQuote": 790
      },
      "s_shanhai": {
        "updated": 298,
        "total": 1117,
        "filtered": 13,
        "noQuote": 819
      },
      "s_aoxue": {
        "updated": 213,
        "total": 1117,
        "filtered": 24,
        "noQuote": 904
      }
    },
    "stonePriceUpdatedAt": "2026-12-28T02:37:51+08:00",
    "stoneVerifiedAt": "2026-11-19",
    "categories": [
      {
        "id": "equipment",
        "name": "装备/成品"
      },
      {
        "id": "homeland",
        "name": "家园"
      },
      {
        "id": "consumable",
        "name": "消耗品"
      },
      {
        "id": "enhance",
        "name": "物品强化"
      },
      {
        "id": "material",
        "name": "材料"
      },
      {
        "id": "package",
        "name": "包裹"
      },
      {
        "id": "trinket",
        "name": "挂件/小玩意"
      },
      {
        "id": "mount",
        "name": "坐骑"
      },
      {
        "id": "treasure",
        "name": "宝箱/钥匙"
      },
      {
        "id": "other",
        "name": "其他"
      }
    ]
  },
  "tiers": [
    {
      "id": 1,
      "name": "凡品",
      "color": "#94A3B8",
      "text": "白"
    },
    {
      "id": 2,
      "name": "良品",
      "color": "#4ADE80",
      "text": "绿"
    },
    {
      "id": 3,
      "name": "上品",
      "color": "#60A5FA",
      "text": "蓝"
    },
    {
      "id": 4,
      "name": "精品",
      "color": "#C084FC",
      "text": "紫"
    },
    {
      "id": 5,
      "name": "极品",
      "color": "#FBBF24",
      "text": "橙"
    }
  ],
  "skills": [
    {
      "id": "shennong",
      "name": "神农",
      "type": "gather",
      "verb": "采集",
      "icon": "leaf",
      "color": "#2E9E78",
      "desc": "采集紫苏、黄花菜、鱼腥草、虫草、甘草、芍药、珊瑚与马草（百脉根、紫花苜蓿、甜象草、皇竹草）等草药，并有几率获得云芝、鸡血石；掉率与专精影响期望产值。"
    },
    {
      "id": "caijin",
      "name": "采金",
      "type": "gather",
      "verb": "采集",
      "icon": "pickaxe",
      "color": "#D99A2B",
      "desc": "开采铁矿、铜矿、锡矿、铅锌矿、金沙、青石与辉石，并有几率获得鸡血石；掉率影响期望产值。"
    },
    {
      "id": "paoding",
      "name": "庖丁",
      "type": "gather",
      "verb": "庖丁",
      "icon": "knife",
      "color": "#D45A8A",
      "desc": "庖丁黑山羊、山野野兽与河鲜，获得羊肉、羊杂、羊皮、精肉、骨头、血、杂碎与鱼肉。"
    },
    {
      "id": "duanzao",
      "name": "锻造",
      "type": "craft",
      "verb": "锻造",
      "icon": "hammer",
      "color": "#1D6FE0",
      "desc": "打造武器、防具、磨石与熔锭。当前版本制造技艺为锻造（旧称铸造）。"
    },
    {
      "id": "fengren",
      "name": "缝纫",
      "type": "craft",
      "verb": "缝纫",
      "icon": "thread",
      "color": "#A75BE0",
      "desc": "制作玄元/风语装备、附魔绣、背包、挂件包与隔音帐。"
    },
    {
      "id": "zhiyao",
      "name": "制药",
      "type": "craft",
      "verb": "制药",
      "icon": "flask",
      "color": "#2AA5B8",
      "desc": "制作万灵丹、固阵丹、截元丹等药品与药引材料。"
    },
    {
      "id": "pengren",
      "name": "烹饪",
      "type": "craft",
      "verb": "烹饪",
      "icon": "pot",
      "color": "#E06A2E",
      "desc": "制作宴席、路菜、汤品与烹饪材料。"
    },
    {
      "id": "zijiang",
      "name": "梓匠",
      "type": "craft",
      "verb": "梓匠",
      "icon": "home",
      "color": "#7A9E2E",
      "desc": "苍生铸世家园制造：木板、卯榫、鱼胶、器物令与家具景观。"
    }
  ],
  "items": [
    {
      "id": "xuan_yuan_shan",
      "name": "玄元星平衫",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 30811.87,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "7_112590",
      "category": "equipment",
      "life": true
    },
    {
      "id": "dimai",
      "name": "地脉玄元",
      "skillId": "fengren",
      "kind": "material",
      "tier": 4,
      "source": "交易行",
      "base": 23777,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "gameKey": "5_89566",
      "category": "material",
      "life": true
    },
    {
      "id": "fengwangjiang",
      "name": "蜂王浆",
      "skillId": "fengren",
      "kind": "material",
      "tier": 4,
      "source": "交易行",
      "base": 162.27,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010327,
      "gameKey": "5_30854",
      "category": "material",
      "life": true
    },
    {
      "id": "shoupijiao",
      "name": "兽皮胶",
      "skillId": "fengren",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 51.28,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010278,
      "gameKey": "5_30851",
      "category": "material",
      "life": true
    },
    {
      "id": "qicaixian",
      "name": "七彩线",
      "skillId": "fengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 87.02,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010280,
      "gameKey": "5_89960",
      "category": "material",
      "life": true
    },
    {
      "id": "bairanxian",
      "name": "百染线",
      "skillId": "fengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.12,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795006664,
      "gameKey": "5_10175",
      "category": "other",
      "life": true
    },
    {
      "id": "xuan_yuan_xie",
      "name": "玄元星平鞋",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 30811.87,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "7_112572",
      "category": "equipment",
      "life": true
    },
    {
      "id": "xuan_yuan_wan",
      "name": "玄元星平护腕",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 38743.64,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "7_112560",
      "category": "equipment",
      "life": true
    },
    {
      "id": "fengyu_yi",
      "name": "风语·衣·绣（气血）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1188,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794927575,
      "gameKey": "5_71208",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_m_5_30852",
      "name": "猫眼石",
      "skillId": "fengren",
      "kind": "material",
      "tier": 4,
      "source": "交易行",
      "base": 17.74,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010379,
      "gameKey": "5_30852",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30853",
      "name": "珠贝母",
      "skillId": "fengren",
      "kind": "material",
      "tier": 4,
      "source": "交易行",
      "base": 125,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010341,
      "gameKey": "5_30853",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30828",
      "name": "宝石",
      "skillId": "fengren",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 4.1,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010050,
      "gameKey": "5_30828",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89165",
      "name": "绢带",
      "skillId": "fengren",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 10.73,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794990866,
      "gameKey": "5_89165",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_32000",
      "name": "棉线",
      "skillId": "fengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.59,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795002219,
      "gameKey": "5_32000",
      "category": "material",
      "life": true
    },
    {
      "id": "guajian_bei",
      "name": "挂件包·背部",
      "skillId": "fengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 57.98,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009827,
      "gameKey": "5_7165",
      "category": "package",
      "life": true
    },
    {
      "id": "baihua_bu",
      "name": "百花布",
      "skillId": "fengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 50.5,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010253,
      "gameKey": "5_89956",
      "category": "material",
      "life": true
    },
    {
      "id": "guajian_yao",
      "name": "挂件包·腰部",
      "skillId": "fengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 89.19,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009836,
      "gameKey": "5_7166",
      "category": "package",
      "life": true
    },
    {
      "id": "shuran_bu",
      "name": "蜀染布",
      "skillId": "fengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 68.71,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009947,
      "gameKey": "5_89957",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_32001",
      "name": "纺丝",
      "skillId": "fengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.66,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794992985,
      "gameKey": "5_32001",
      "category": "material",
      "life": true
    },
    {
      "id": "shuran_bag",
      "name": "蜀染布包",
      "skillId": "fengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 39.99,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794993159,
      "gameKey": "8_53",
      "category": "package",
      "life": true
    },
    {
      "id": "m_m_5_10173",
      "name": "百股线",
      "skillId": "fengren",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 30,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795002227,
      "gameKey": "5_10173",
      "category": "other",
      "life": true
    },
    {
      "id": "jinfeng_bag",
      "name": "锦缝春山囊",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 5333.63,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794876994,
      "gameKey": "8_36275",
      "category": "package",
      "life": true
    },
    {
      "id": "wuseshi",
      "name": "五色石",
      "skillId": "fengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 87,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795000705,
      "gameKey": "5_89958",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30856",
      "name": "鸡血石",
      "skillId": "caijin",
      "kind": "material",
      "tier": 4,
      "source": "采集",
      "base": 16.24,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010398,
      "gameKey": "5_30856",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30855",
      "name": "沉香木",
      "skillId": "fengren",
      "kind": "material",
      "tier": 4,
      "source": "交易行",
      "base": 158,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010337,
      "gameKey": "5_30855",
      "category": "material",
      "life": true
    },
    {
      "id": "geyin_zhang",
      "name": "隔音帐",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 155.03,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009564,
      "gameKey": "5_71422",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89298",
      "name": "青魄玉",
      "skillId": "fengren",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 21.02,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010392,
      "gameKey": "5_89298",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30679",
      "name": "硼砂",
      "skillId": "fengren",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 15.14,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010303,
      "gameKey": "5_30679",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_32004",
      "name": "石灰",
      "skillId": "fengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.74,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794991076,
      "gameKey": "5_32004",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30847",
      "name": "银鳞",
      "skillId": "fengren",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 9.5,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010372,
      "gameKey": "5_30847",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30846",
      "name": "玛瑙",
      "skillId": "fengren",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 2.15,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010364,
      "gameKey": "5_30846",
      "category": "material",
      "life": true
    },
    {
      "id": "yinsi_duan",
      "name": "银丝缎",
      "skillId": "fengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 89,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010131,
      "gameKey": "5_89959",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_32003",
      "name": "百花线",
      "skillId": "fengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.59,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794928908,
      "gameKey": "5_32003",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30848",
      "name": "紫檀",
      "skillId": "fengren",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 18.28,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010254,
      "gameKey": "5_30848",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_32002",
      "name": "金线",
      "skillId": "fengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.59,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794992989,
      "gameKey": "5_32002",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_7_112589",
      "name": "玄元木声衫",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 34789.34,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "7_112589",
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_m_5_30850",
      "name": "辉石",
      "skillId": "caijin",
      "kind": "material",
      "tier": 3,
      "source": "采集",
      "base": 106.83,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010355,
      "gameKey": "5_30850",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_7_112588",
      "name": "玄元松绿衫",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 42041.09,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "7_112588",
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_m_5_30845",
      "name": "云芝",
      "skillId": "shennong",
      "kind": "material",
      "tier": 3,
      "source": "采集",
      "base": 112.3,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010399,
      "gameKey": "5_30845",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31231",
      "name": "绝世上衣·【寒】",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 6739.79,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "5_31231",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31397",
      "name": "蜃楼珠",
      "skillId": "fengren",
      "kind": "material",
      "tier": 4,
      "source": "交易行",
      "base": 1.12,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008398,
      "gameKey": "5_31397",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89433",
      "name": "苍生·蜀锦绣·腕（身法）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3499.3,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794928812,
      "gameKey": "5_89433",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_m_5_89435",
      "name": "苍生·蜀锦绣·腕（力道）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3090.65,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010291,
      "gameKey": "5_89435",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_m_5_31253",
      "name": "寻踪觅宝·护手",
      "skillId": "fengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 197.88,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795001071,
      "gameKey": "5_31253",
      "category": "enhance",
      "life": true
    },
    {
      "id": "tongpao_fan",
      "name": "同袍营幡",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1999.7,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "gameKey": "5_90033",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_30844",
      "name": "黄花菜",
      "skillId": "shennong",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 0.21,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010373,
      "gameKey": "5_30844",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89166",
      "name": "黄蜡",
      "skillId": "fengren",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 0.01,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "5_89166",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89568",
      "name": "璧·苍生",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 37783.26,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "5_89568",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_7_112569",
      "name": "玄元烽火鞋",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 30888,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "gameKey": "7_112569",
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_m_5_90338",
      "name": "境华",
      "skillId": "fengren",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 0.1,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "seed",
      "priceAt": 1795006138,
      "gameKey": "5_90338",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_7_112568",
      "name": "玄元赤地鞋",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 37121.15,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "7_112568",
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_m_5_31239",
      "name": "绝世鞋子·【寒】",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 4311.98,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "5_31239",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_7_112556",
      "name": "玄元赤地护腕",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 35999.4,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "7_112556",
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_m_7_112557",
      "name": "玄元烽火护腕",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 38428.18,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "7_112557",
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_m_5_31235",
      "name": "绝世护腕·【寒】",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 4681.69,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "5_31235",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_90210",
      "name": "驾驾伪装",
      "skillId": "fengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 50.47,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "gameKey": "5_90210",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_35718",
      "name": "麻絮",
      "skillId": "fengren",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 16.2,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794991184,
      "gameKey": "5_35718",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_35719",
      "name": "滑石粉",
      "skillId": "fengren",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 32.25,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794991189,
      "gameKey": "5_35719",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30873",
      "name": "羊皮",
      "skillId": "paoding",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 12.1,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010327,
      "gameKey": "5_30873",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_90205",
      "name": "哼唧伪装",
      "skillId": "fengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 15.55,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794998574,
      "gameKey": "5_90205",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_8_614",
      "name": "灯笼",
      "skillId": "fengren",
      "kind": "product",
      "tier": 1,
      "source": "制造",
      "base": 366,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794978879,
      "gameKey": "8_614",
      "category": "trinket",
      "life": true
    },
    {
      "id": "shanshui_juan",
      "name": "山水刺绣手绢",
      "skillId": "fengren",
      "kind": "product",
      "tier": 2,
      "source": "制造",
      "base": 169.57,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794992074,
      "gameKey": "5_2466",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_3819",
      "name": "刺绣手绢",
      "skillId": "fengren",
      "kind": "product",
      "tier": 2,
      "source": "制造",
      "base": 90.6,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794996894,
      "gameKey": "5_3819",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_3779",
      "name": "小香包",
      "skillId": "fengren",
      "kind": "product",
      "tier": 1,
      "source": "制造",
      "base": 9.98,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794930555,
      "gameKey": "5_3779",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_8_36148",
      "name": "彩缕花绫包",
      "skillId": "fengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 1055.51,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010198,
      "gameKey": "8_36148",
      "category": "package",
      "life": true
    },
    {
      "id": "m_m_8_19",
      "name": "棉布包",
      "skillId": "fengren",
      "kind": "product",
      "tier": 1,
      "source": "制造",
      "base": 0.1,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794994263,
      "gameKey": "8_19",
      "category": "package",
      "life": true
    },
    {
      "id": "m_m_5_89475",
      "name": "苍生·河洛纹·鞋（跑速）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 950.34,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "gameKey": "5_89475",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_m_5_89474",
      "name": "苍生·河洛纹·衣（御劲）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 1180.85,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795007088,
      "gameKey": "5_89474",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_m_5_3820",
      "name": "丹青染布画",
      "skillId": "fengren",
      "kind": "product",
      "tier": 2,
      "source": "制造",
      "base": 2,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794916585,
      "gameKey": "5_3820",
      "category": "consumable",
      "life": true
    },
    {
      "id": "shuizhuyu",
      "name": "百炼水煮鱼",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3562.88,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "5_89321",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_30827",
      "name": "鱼肉",
      "skillId": "paoding",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 1.9,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010386,
      "gameKey": "5_30827",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89970",
      "name": "酱料",
      "skillId": "pengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 101.01,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010261,
      "gameKey": "5_89970",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_32014",
      "name": "今朝醉",
      "skillId": "pengren",
      "kind": "material",
      "tier": 4,
      "source": "交易行",
      "base": 134.99,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794893373,
      "gameKey": "5_32014",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31978",
      "name": "胡椒粉",
      "skillId": "pengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.66,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794962296,
      "gameKey": "5_31978",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31985",
      "name": "红辣椒",
      "skillId": "pengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.61,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795006788,
      "gameKey": "5_31985",
      "category": "material",
      "life": true
    },
    {
      "id": "lucai",
      "name": "路菜",
      "skillId": "pengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 16.05,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010396,
      "gameKey": "5_76622",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_1831",
      "name": "西市腔",
      "skillId": "pengren",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 50.3,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009469,
      "gameKey": "5_1831",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31973",
      "name": "精制面粉",
      "skillId": "pengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.6,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009297,
      "gameKey": "5_31973",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30849",
      "name": "人参",
      "skillId": "pengren",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 6.26,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010399,
      "gameKey": "5_30849",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_71293",
      "name": "风语·老火骨汤",
      "skillId": "pengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 31.86,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795007613,
      "gameKey": "5_71293",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_30826",
      "name": "骨头",
      "skillId": "paoding",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 0.48,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009904,
      "gameKey": "5_30826",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30825",
      "name": "血",
      "skillId": "paoding",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 0.01,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010366,
      "gameKey": "5_30825",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89171",
      "name": "藤椒",
      "skillId": "pengren",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 10.77,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794941188,
      "gameKey": "5_89171",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31974",
      "name": "料酒",
      "skillId": "pengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.62,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008321,
      "gameKey": "5_31974",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31968",
      "name": "菌菇",
      "skillId": "pengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.25,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794752373,
      "gameKey": "5_31968",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_71292",
      "name": "风语·三鲜汤",
      "skillId": "pengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 88.13,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795003150,
      "gameKey": "5_71292",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_30824",
      "name": "精肉",
      "skillId": "paoding",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 0.23,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010246,
      "gameKey": "5_30824",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31967",
      "name": "新鲜冬瓜",
      "skillId": "pengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.18,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794843040,
      "gameKey": "5_31967",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_71281",
      "name": "风语·鲜肉包子",
      "skillId": "pengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 13.15,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795007591,
      "gameKey": "5_71281",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_30823",
      "name": "碎肉",
      "skillId": "pengren",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 0.3,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009941,
      "gameKey": "5_30823",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31969",
      "name": "老姜",
      "skillId": "pengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.69,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794919677,
      "gameKey": "5_31969",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_71277",
      "name": "风语·水煮肉片",
      "skillId": "pengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 15.45,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794973471,
      "gameKey": "5_71277",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_89315",
      "name": "苍生·云中珍馐宴（通用）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 887.88,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010165,
      "gameKey": "5_89315",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_1829",
      "name": "竹叶青",
      "skillId": "pengren",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 0.22,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "seed",
      "priceAt": 1794939525,
      "gameKey": "5_1829",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89969",
      "name": "馅料",
      "skillId": "pengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 77.79,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010197,
      "gameKey": "5_89969",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_31976",
      "name": "调料",
      "skillId": "pengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.72,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008253,
      "gameKey": "5_31976",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89303",
      "name": "苍生·巴渝珍馐宴（通用）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1645.51,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795006911,
      "gameKey": "5_89303",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_89971",
      "name": "卤料",
      "skillId": "pengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 101.18,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009602,
      "gameKey": "5_89971",
      "category": "consumable",
      "life": true
    },
    {
      "id": "lushui",
      "name": "露水",
      "skillId": "shennong",
      "kind": "material",
      "tier": 3,
      "source": "采集",
      "base": 13.59,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009938,
      "gameKey": "5_30840",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30875",
      "name": "羊杂",
      "skillId": "paoding",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 0.3,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010322,
      "gameKey": "5_30875",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30829",
      "name": "蛋",
      "skillId": "pengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.65,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794941224,
      "gameKey": "5_30829",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_30843",
      "name": "鱼腥草",
      "skillId": "shennong",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 0.3,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010388,
      "gameKey": "5_30843",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30874",
      "name": "羊肉",
      "skillId": "paoding",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 14.12,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010392,
      "gameKey": "5_30874",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30842",
      "name": "紫苏",
      "skillId": "shennong",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 0.2,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010395,
      "gameKey": "5_30842",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_5270",
      "name": "饺子馅",
      "skillId": "pengren",
      "kind": "product",
      "tier": 1,
      "source": "制造",
      "base": 0.15,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010139,
      "gameKey": "5_5270",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_31970",
      "name": "大葱",
      "skillId": "pengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.66,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795000652,
      "gameKey": "5_31970",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_5269",
      "name": "饺子皮",
      "skillId": "pengren",
      "kind": "product",
      "tier": 1,
      "source": "制造",
      "base": 0.01,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009216,
      "gameKey": "5_5269",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_31977",
      "name": "生粉",
      "skillId": "pengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.6,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794931002,
      "gameKey": "5_31977",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31013",
      "name": "转神餐",
      "skillId": "pengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 111.66,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010220,
      "gameKey": "5_31013",
      "category": "consumable",
      "life": true
    },
    {
      "id": "gancao",
      "name": "甘草",
      "skillId": "shennong",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 3.83,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010071,
      "gameKey": "5_30830",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31012",
      "name": "佛跳墙",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 207.5,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010087,
      "gameKey": "5_31012",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_90034",
      "name": "安营炊鼎",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2828.88,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "gameKey": "5_90034",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_89172",
      "name": "酥油",
      "skillId": "pengren",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 22.37,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794917851,
      "gameKey": "5_89172",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89304",
      "name": "苍生·巴山夜雨宴（外攻）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1391.55,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010288,
      "gameKey": "5_89304",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_24212",
      "name": "炼狱水煮鱼",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 879.3,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "5_24212",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_26057",
      "name": "膘然心动",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 653,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795002356,
      "gameKey": "5_26057",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_26231",
      "name": "如意饺",
      "skillId": "pengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 2.03,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794993063,
      "gameKey": "5_26231",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_89352",
      "name": "苍生·云州刀削面",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 300.3,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010165,
      "gameKey": "5_89352",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_89350",
      "name": "苍生·山城毛血旺",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 243.98,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009691,
      "gameKey": "5_89350",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_71269",
      "name": "风语·红烧排骨",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 80.3,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009712,
      "gameKey": "5_71269",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_89346",
      "name": "苍生·云芝竹沥羹",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 333.49,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010261,
      "gameKey": "5_89346",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_89167",
      "name": "竹沥",
      "skillId": "pengren",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 10.7,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795006909,
      "gameKey": "5_89167",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31984",
      "name": "老豆腐",
      "skillId": "pengren",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.01,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "seed",
      "priceAt": 1794962976,
      "gameKey": "5_31984",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89348",
      "name": "苍生·开锅豆腐",
      "skillId": "pengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 115.95,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010162,
      "gameKey": "5_89348",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_71285",
      "name": "风语·杂锦鱼球粥",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 80.27,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010381,
      "gameKey": "5_71285",
      "category": "consumable",
      "life": true
    },
    {
      "id": "jieyuan_dan",
      "name": "截元丹",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 45.14,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008464,
      "gameKey": "5_31101",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_30836",
      "name": "虫草",
      "skillId": "shennong",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 1.75,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010398,
      "gameKey": "5_30836",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30832",
      "name": "千里香",
      "skillId": "zhiyao",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 1.99,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010309,
      "gameKey": "5_30832",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30833",
      "name": "枸杞",
      "skillId": "zhiyao",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 2.2,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010330,
      "gameKey": "5_30833",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31997",
      "name": "葫芦",
      "skillId": "zhiyao",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.69,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009842,
      "gameKey": "5_31997",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89324",
      "name": "苍生·竹沥凝心饮",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 48.22,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010233,
      "gameKey": "5_89324",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_30831",
      "name": "大黄",
      "skillId": "zhiyao",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 0.99,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010262,
      "gameKey": "5_30831",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89973",
      "name": "药丸",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 88.96,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009958,
      "gameKey": "5_89973",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_31996",
      "name": "药囊",
      "skillId": "zhiyao",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.6,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010161,
      "gameKey": "5_31996",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_71241",
      "name": "风语·中品万灵丹",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 50.08,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794740009,
      "gameKey": "5_71241",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_71240",
      "name": "风语·上品万灵丹",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 51.82,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010194,
      "gameKey": "5_71240",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_31995",
      "name": "药罐",
      "skillId": "zhiyao",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.61,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010188,
      "gameKey": "5_31995",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_71266",
      "name": "风语·中品大力丸",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 24.32,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795003166,
      "gameKey": "5_71266",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_30838",
      "name": "彼岸花",
      "skillId": "zhiyao",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 0.8,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008734,
      "gameKey": "5_30838",
      "category": "material",
      "life": true
    },
    {
      "id": "shanhu",
      "name": "珊瑚",
      "skillId": "shennong",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 3.94,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010296,
      "gameKey": "5_30839",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_6646",
      "name": "药料",
      "skillId": "zhiyao",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.7,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794990998,
      "gameKey": "5_6646",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_89333",
      "name": "苍生·云州固阵丹",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 549.78,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "gameKey": "5_89333",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_30835",
      "name": "五味子",
      "skillId": "zhiyao",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 3.05,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010369,
      "gameKey": "5_30835",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89974",
      "name": "药膏",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 48.86,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794997034,
      "gameKey": "5_89974",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_6648",
      "name": "药用黄丹",
      "skillId": "zhiyao",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 1.6,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010386,
      "gameKey": "5_6648",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_71267",
      "name": "风语·中品静心丸",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 80.43,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008563,
      "gameKey": "5_71267",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_90029",
      "name": "回神丹",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 390.96,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "gameKey": "5_90029",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_89168",
      "name": "药曲",
      "skillId": "zhiyao",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 22.99,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794927368,
      "gameKey": "5_89168",
      "category": "material",
      "life": true
    },
    {
      "id": "yaoyin",
      "name": "药引",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 80.8,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010315,
      "gameKey": "5_89972",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_31100",
      "name": "金针·影",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 7,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795005591,
      "gameKey": "5_31100",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_89322",
      "name": "苍生·竹沥清心露",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 399,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795007496,
      "gameKey": "5_89322",
      "category": "consumable",
      "life": true
    },
    {
      "id": "shaoyao",
      "name": "芍药",
      "skillId": "shennong",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 3.41,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010229,
      "gameKey": "5_30837",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_90206",
      "name": "踏波露",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 128.14,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795007570,
      "gameKey": "5_90206",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_31102",
      "name": "飞鱼丸",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 0.07,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795007742,
      "gameKey": "5_31102",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_30834",
      "name": "川贝",
      "skillId": "zhiyao",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 3.37,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010273,
      "gameKey": "5_30834",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31998",
      "name": "金针",
      "skillId": "zhiyao",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.63,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794903393,
      "gameKey": "5_31998",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_90035",
      "name": "定魂丹砂",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1500,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010272,
      "gameKey": "5_90035",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_89328",
      "name": "苍生·巴山凝神丹",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 357.39,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008257,
      "gameKey": "5_89328",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_89332",
      "name": "苍生·河洛生息丹",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 581.77,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795002008,
      "gameKey": "5_89332",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_89340",
      "name": "苍生·巴山凝神散",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 56.41,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010228,
      "gameKey": "5_89340",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_89325",
      "name": "苍生·五气归元丹",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 367.99,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010334,
      "gameKey": "5_89325",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_71258",
      "name": "风语·上品健体丸",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 49.34,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010331,
      "gameKey": "5_71258",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_31999",
      "name": "银针",
      "skillId": "zhiyao",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.61,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794987490,
      "gameKey": "5_31999",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89327",
      "name": "苍生·五气培元丸",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 60.08,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010166,
      "gameKey": "5_89327",
      "category": "consumable",
      "life": true
    },
    {
      "id": "juling_chou",
      "name": "苍生·巨灵磨石（仇恨）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 354,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "gameKey": "5_89378",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_m_5_89966",
      "name": "镔铁锭",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 62.29,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795005670,
      "gameKey": "5_89966",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_10176",
      "name": "炼火石",
      "skillId": "duanzao",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.79,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794929644,
      "gameKey": "5_10176",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_31991",
      "name": "火墨",
      "skillId": "duanzao",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.73,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794934155,
      "gameKey": "5_31991",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89377",
      "name": "苍生·絮泊磨石（疗伤）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 230.61,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795007041,
      "gameKey": "5_89377",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_m_5_89968",
      "name": "铅锭",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 74.56,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008858,
      "gameKey": "5_89968",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31993",
      "name": "煤炭",
      "skillId": "duanzao",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.81,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794941608,
      "gameKey": "5_31993",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89376",
      "name": "苍生·坠宵磨石（攻击）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 118.42,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008362,
      "gameKey": "5_89376",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_m_5_89965",
      "name": "锡锭",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 83.1,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010396,
      "gameKey": "5_89965",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_31992",
      "name": "木炭",
      "skillId": "duanzao",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.61,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794993574,
      "gameKey": "5_31992",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89375",
      "name": "苍生·瀑沙磨石（武伤）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 80,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795004468,
      "gameKey": "5_89375",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_m_5_89963",
      "name": "黄铜锭",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 79.1,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008513,
      "gameKey": "5_89963",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89370",
      "name": "苍生·巨灵熔锭（仇恨）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1350,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "gameKey": "5_89370",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_m_5_71192",
      "name": "风语·巨灵磨石（仇恨）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 10.8,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "gameKey": "5_71192",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_m_5_89169",
      "name": "松脂",
      "skillId": "duanzao",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 10.75,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794979874,
      "gameKey": "5_89169",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_71188",
      "name": "风语·兵·甲（仇恨）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 438.89,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794830387,
      "gameKey": "5_71188",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_m_5_31994",
      "name": "菜籽油",
      "skillId": "duanzao",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.67,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794935740,
      "gameKey": "5_31994",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_7_112584",
      "name": "玄元星平帽",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 29202.03,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "7_112584",
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_m_5_89962",
      "name": "密银锭",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 42.5,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008938,
      "gameKey": "5_89962",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_7_112566",
      "name": "玄元星平护腰",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 36576.28,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "7_112566",
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_m_7_112578",
      "name": "玄元星平裤",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 33036.64,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "7_112578",
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_m_5_31139",
      "name": "龙血磨石",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 4400.98,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009997,
      "gameKey": "5_31139",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_m_5_89964",
      "name": "青铜锭",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 57.09,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009262,
      "gameKey": "5_89964",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_10027",
      "name": "素银钥匙",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 2,
      "source": "制造",
      "base": 58,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795002501,
      "gameKey": "5_10027",
      "category": "treasure",
      "life": true
    },
    {
      "id": "m_m_5_89961",
      "name": "熟铁锭",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 52.96,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010275,
      "gameKey": "5_89961",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_10029",
      "name": "素银钥匙模",
      "skillId": "duanzao",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.03,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "seed",
      "priceAt": 1794882612,
      "gameKey": "5_10029",
      "category": "treasure",
      "life": true
    },
    {
      "id": "tiekuang",
      "name": "铁矿",
      "skillId": "caijin",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 3.37,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009930,
      "gameKey": "5_30677",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30676",
      "name": "铅锌矿",
      "skillId": "caijin",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 5.54,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010258,
      "gameKey": "5_30676",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30678",
      "name": "银矿",
      "skillId": "duanzao",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 1.4,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795006870,
      "gameKey": "5_30678",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30674",
      "name": "铜矿",
      "skillId": "caijin",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 3.03,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009999,
      "gameKey": "5_30674",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_30675",
      "name": "锡矿",
      "skillId": "caijin",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 4.64,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009734,
      "gameKey": "5_30675",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89967",
      "name": "生铁锭",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 66.1,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795001626,
      "gameKey": "5_89967",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89367",
      "name": "苍生·瀑沙熔锭（武伤）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 666.7,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795007070,
      "gameKey": "5_89367",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_m_5_6246",
      "name": "青铜钥匙",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 2,
      "source": "制造",
      "base": 0.03,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009751,
      "gameKey": "5_6246",
      "category": "treasure",
      "life": true
    },
    {
      "id": "m_m_5_6249",
      "name": "青铜钥匙模",
      "skillId": "duanzao",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.25,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794928656,
      "gameKey": "5_6249",
      "category": "treasure",
      "life": true
    },
    {
      "id": "m_m_7_112575",
      "name": "玄元烽火裤",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 31377,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "7_112575",
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_m_7_112573",
      "name": "玄元风鹤裤",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 42599.87,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "gameKey": "7_112573",
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_m_5_31209",
      "name": "绝世下装·【兹】",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 4698.26,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "5_31209",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_32787",
      "name": "切玉骨",
      "skillId": "duanzao",
      "kind": "material",
      "tier": 4,
      "source": "交易行",
      "base": 50.66,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794930400,
      "gameKey": "5_32787",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_7_112564",
      "name": "玄元松绿护腰",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 34631.78,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "7_112564",
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_m_7_112561",
      "name": "玄元风鹤护腰",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 32398.98,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "gameKey": "7_112561",
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_m_5_31211",
      "name": "绝世腰带·【兹】",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3417.94,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "5_31211",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_8_25762",
      "name": "寄青荷",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 50.98,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795005989,
      "gameKey": "8_25762",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_30841",
      "name": "荷叶",
      "skillId": "duanzao",
      "kind": "material",
      "tier": 4,
      "source": "交易行",
      "base": 3,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010368,
      "gameKey": "5_30841",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_10172",
      "name": "旦火油",
      "skillId": "duanzao",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 30.77,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794858087,
      "gameKey": "5_10172",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_35708",
      "name": "皮革",
      "skillId": "duanzao",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 5.99,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794999418,
      "gameKey": "5_35708",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_8_17541",
      "name": "银龙笼套",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 2,
      "source": "制造",
      "base": 1537.02,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "8_17541",
      "category": "mount",
      "life": true
    },
    {
      "id": "m_m_8_17538",
      "name": "铁纹鞍具",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 2,
      "source": "制造",
      "base": 599,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794420741,
      "gameKey": "8_17538",
      "category": "mount",
      "life": true
    },
    {
      "id": "m_m_7_112582",
      "name": "玄元松绿帽",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 71000,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "gameKey": "7_112582",
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_m_7_112583",
      "name": "玄元木声帽",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 34510.09,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "7_112583",
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_m_5_31210",
      "name": "绝世头饰·【兹】",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2820.47,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "5_31210",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_90032",
      "name": "定营铁桩",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3222.96,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "gameKey": "5_90032",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_89170",
      "name": "熟矾",
      "skillId": "duanzao",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 0.01,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "5_89170",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_89567",
      "name": "珠·苍生",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 26321.23,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "5_89567",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_8_632",
      "name": "玄武腰刀",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 2,
      "source": "制造",
      "base": 243.66,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794937799,
      "gameKey": "8_632",
      "category": "trinket",
      "life": true
    },
    {
      "id": "m_m_8_634",
      "name": "青龙腰刀",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 2,
      "source": "制造",
      "base": 380.33,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794837554,
      "gameKey": "8_634",
      "category": "trinket",
      "life": true
    },
    {
      "id": "m_m_8_636",
      "name": "麒麟腰刀",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 2,
      "source": "制造",
      "base": 73.1,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794910021,
      "gameKey": "8_636",
      "category": "trinket",
      "life": true
    },
    {
      "id": "m_m_5_90353",
      "name": "同门饕餮鼎",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 525.04,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "5_90353",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_90257",
      "name": "飞高高",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 485,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "gameKey": "5_90257",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_2578",
      "name": "铜偶",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 1,
      "source": "制造",
      "base": 11.99,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794751102,
      "gameKey": "5_2578",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_6072",
      "name": "鞭炮",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 2,
      "source": "制造",
      "base": 0.01,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794970538,
      "gameKey": "5_6072",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_6068",
      "name": "龙凤呈祥",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 2,
      "source": "制造",
      "base": 0.01,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794970526,
      "gameKey": "5_6068",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_m_5_6066",
      "name": "元宝灯",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 2,
      "source": "制造",
      "base": 0.01,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794965005,
      "gameKey": "5_6066",
      "category": "consumable",
      "life": true
    },
    {
      "id": "muban",
      "name": "木板",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 28.11,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010248,
      "gameKey": "5_35712",
      "category": "material",
      "life": true
    },
    {
      "id": "muliao",
      "name": "木料",
      "skillId": "zijiang",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 4.45,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010283,
      "gameKey": "5_35566",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_35707",
      "name": "清漆",
      "skillId": "zijiang",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 6,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008984,
      "gameKey": "5_35707",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_35703",
      "name": "绳索",
      "skillId": "zijiang",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.6,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008979,
      "gameKey": "5_35703",
      "category": "material",
      "life": true
    },
    {
      "id": "qiwuling",
      "name": "器物令",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 25.1,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010390,
      "gameKey": "5_38831",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_35716",
      "name": "鱼胶",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 9,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009057,
      "gameKey": "5_35716",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_35702",
      "name": "黏土",
      "skillId": "zijiang",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.58,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794843051,
      "gameKey": "5_35702",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_35715",
      "name": "篾条",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 18.64,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008878,
      "gameKey": "5_35715",
      "category": "material",
      "life": true
    },
    {
      "id": "zhuzi",
      "name": "竹子",
      "skillId": "zijiang",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 2.87,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010270,
      "gameKey": "5_35568",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_35567",
      "name": "芦苇杆",
      "skillId": "zijiang",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 2.87,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010369,
      "gameKey": "5_35567",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_35704",
      "name": "油布",
      "skillId": "zijiang",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.59,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794999655,
      "gameKey": "5_35704",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_35714",
      "name": "雕花",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 27.88,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794997916,
      "gameKey": "5_35714",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_35701",
      "name": "石材",
      "skillId": "zijiang",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 0.64,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008270,
      "gameKey": "5_35701",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_35713",
      "name": "卯榫",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 22.97,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010206,
      "gameKey": "5_35713",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_5_35705",
      "name": "楔子",
      "skillId": "zijiang",
      "kind": "material",
      "tier": 1,
      "source": "交易行",
      "base": 3.61,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794998817,
      "gameKey": "5_35705",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_10_1778",
      "name": "清漆药柜",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 1100.12,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794663425,
      "gameKey": "10_1778",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_m_10_948",
      "name": "简素椅",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 299.51,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795002116,
      "gameKey": "10_948",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_m_5_89260",
      "name": "归营旌",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 15550.49,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794847820,
      "gameKey": "5_89260",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_10_1779",
      "name": "锻炉",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 998.61,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794663430,
      "gameKey": "10_1779",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_m_10_1880",
      "name": "残烛柜架",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1240.22,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794607481,
      "gameKey": "10_1880",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_m_10_2034",
      "name": "矩形回纹格",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1380.63,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794607436,
      "gameKey": "10_2034",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_m_10_93",
      "name": "葵草席",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 1,
      "source": "制造",
      "base": 16.32,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794948186,
      "gameKey": "10_93",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_m_10_1882",
      "name": "禅心悬旗",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2222.33,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794607513,
      "gameKey": "10_1882",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_m_5_35717",
      "name": "阎家样",
      "skillId": "zijiang",
      "kind": "material",
      "tier": 4,
      "source": "交易行",
      "base": 1.95,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010380,
      "gameKey": "5_35717",
      "category": "material",
      "life": true
    },
    {
      "id": "m_m_10_2037",
      "name": "铜雕踩球对狮·右",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1442.66,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794607450,
      "gameKey": "10_2037",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_m_10_164",
      "name": "素髹桑木灯檠",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 1,
      "source": "制造",
      "base": 80.71,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1794756888,
      "gameKey": "10_164",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_m_5_52337",
      "name": "地下室·8米木质标准包",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1139.76,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009015,
      "gameKey": "5_52337",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_m_5_40232",
      "name": "竹篾篱·套件",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2499.52,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009638,
      "gameKey": "5_40232",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_m_5_35772",
      "name": "兖石地墁·套件",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 986.62,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009762,
      "gameKey": "5_35772",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_m_5_90211",
      "name": "飞毛腿伪装",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 21.71,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
      "priceAt": 1794853525,
      "gameKey": "5_90211",
      "category": "other",
      "life": true
    },
    {
      "id": "m_m_5_87917",
      "name": "拼布自选包",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 242.78,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795009082,
      "gameKey": "5_87917",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_m_5_45721",
      "name": "铃兰·混彩",
      "skillId": "zijiang",
      "kind": "material",
      "tier": 4,
      "source": "交易行",
      "base": 128,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本材料",
      "custom": false,
      "priceSource": "seed",
      "gameKey": "5_45721",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_m_5_87881",
      "name": "拼布72色全包",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 8900.48,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795008033,
      "gameKey": "5_87881",
      "category": "homeland",
      "life": true
    },
    {
      "id": "zasui",
      "name": "杂碎",
      "skillId": "paoding",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 0.3,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010384,
      "gameKey": "5_30682",
      "category": "material",
      "life": true
    },
    {
      "id": "g_5_30681",
      "name": "金沙",
      "skillId": "caijin",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 0.59,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010393,
      "gameKey": "5_30681",
      "category": "material",
      "life": true
    },
    {
      "id": "g_5_30680",
      "name": "青石",
      "skillId": "caijin",
      "kind": "material",
      "tier": 2,
      "source": "采集",
      "base": 0.25,
      "verified": true,
      "origin": "JX3BOX 物品百科 · 当前版本采集产出",
      "custom": false,
      "priceSource": "auction",
      "priceAt": 1795010362,
      "gameKey": "5_30680",
      "category": "material",
      "life": true
    },
    {
      "id": "g_ma_baimaigen",
      "name": "百脉根",
      "skillId": "shennong",
      "kind": "material",
      "tier": 1,
      "source": "神农采集 · 马草",
      "base": 1.5,
      "verified": true,
      "origin": "神农采集 · 马草",
      "custom": false,
      "priceSource": "seed",
      "category": "material",
      "life": true
    },
    {
      "id": "g_ma_zihuamuxu",
      "name": "紫花苜蓿",
      "skillId": "shennong",
      "kind": "material",
      "tier": 2,
      "source": "神农采集 · 马草",
      "base": 3,
      "verified": true,
      "origin": "神农采集 · 马草",
      "custom": false,
      "priceSource": "seed",
      "category": "material",
      "life": true
    },
    {
      "id": "g_ma_tianxiangcao",
      "name": "甜象草",
      "skillId": "shennong",
      "kind": "material",
      "tier": 3,
      "source": "神农采集 · 马草",
      "base": 6,
      "verified": true,
      "origin": "神农采集 · 马草",
      "custom": false,
      "priceSource": "seed",
      "category": "material",
      "life": true
    },
    {
      "id": "g_ma_huangzhucao",
      "name": "皇竹草",
      "skillId": "shennong",
      "kind": "material",
      "tier": 4,
      "source": "神农采集 · 马草",
      "base": 12,
      "verified": true,
      "origin": "神农采集 · 马草",
      "custom": false,
      "priceSource": "seed",
      "category": "material",
      "life": true
    },
    {
      "id": "m_x_5_89353",
      "gameKey": "5_89353",
      "name": "苍生·酥油烧饼",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 263,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89359",
      "gameKey": "5_89359",
      "name": "苍生·酥油烧饼·精",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1000.11,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89354",
      "gameKey": "5_89354",
      "name": "苍生·菹菜拌腱肉",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89360",
      "gameKey": "5_89360",
      "name": "苍生·菹菜拌腱肉·精",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89305",
      "gameKey": "5_89305",
      "name": "苍生·嘉陵月夜宴（内攻）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1345.88,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89311",
      "gameKey": "5_89311",
      "name": "苍生·未央宫庭宴（内攻）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89306",
      "gameKey": "5_89306",
      "name": "苍生·椒香暖玉宴（治疗）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89312",
      "gameKey": "5_89312",
      "name": "苍生·渭水清和宴（治疗）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89307",
      "gameKey": "5_89307",
      "name": "苍生·红汤沸鼎宴（仇恨）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89313",
      "gameKey": "5_89313",
      "name": "苍生·秦川鼎烹宴（仇恨）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89308",
      "gameKey": "5_89308",
      "name": "苍生·朝天门宴（防御）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2100.47,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89314",
      "gameKey": "5_89314",
      "name": "苍生·函谷关宴（防御）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89349",
      "gameKey": "5_89349",
      "name": "苍生·渝州小面",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 315.16,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89355",
      "gameKey": "5_89355",
      "name": "苍生·渝州小面·精",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 829.97,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89351",
      "gameKey": "5_89351",
      "name": "苍生·藤椒鱼片",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 218.85,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89357",
      "gameKey": "5_89357",
      "name": "苍生·藤椒鱼片·精",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 799.15,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89434",
      "gameKey": "5_89434",
      "name": "苍生·蜀锦绣·腕（元气）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2689.01,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89448",
      "gameKey": "5_89448",
      "name": "苍生·云锦绣·腕（元气）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 16600,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89436",
      "gameKey": "5_89436",
      "name": "苍生·蜀锦绣·腕（根骨）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3597.76,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89450",
      "gameKey": "5_89450",
      "name": "苍生·云锦绣·腕（根骨）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 16997.91,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89437",
      "gameKey": "5_89437",
      "name": "苍生·蜀锦绣·腕（仇恨）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89451",
      "gameKey": "5_89451",
      "name": "苍生·云锦绣·腕（仇恨）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89438",
      "gameKey": "5_89438",
      "name": "苍生·蜀锦绣·腕（破防）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2999.1,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89452",
      "gameKey": "5_89452",
      "name": "苍生·云锦绣·腕（破防）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 19453.95,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89439",
      "gameKey": "5_89439",
      "name": "苍生·蜀锦绣·腕（会心）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2750.8,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89453",
      "gameKey": "5_89453",
      "name": "苍生·云锦绣·腕（会心）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 16399.98,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89440",
      "gameKey": "5_89440",
      "name": "苍生·蜀锦绣·腕（无双）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2999.49,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89454",
      "gameKey": "5_89454",
      "name": "苍生·云锦绣·腕（无双）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 10999.92,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89441",
      "gameKey": "5_89441",
      "name": "苍生·蜀锦绣·鞋（攻击）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3047.96,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89455",
      "gameKey": "5_89455",
      "name": "苍生·云锦绣·鞋（攻击）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 18000.5,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89442",
      "gameKey": "5_89442",
      "name": "苍生·蜀锦绣·鞋（治疗）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89456",
      "gameKey": "5_89456",
      "name": "苍生·云锦绣·鞋（治疗）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 11998.97,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89443",
      "gameKey": "5_89443",
      "name": "苍生·蜀锦绣·鞋（加速）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3080.02,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89457",
      "gameKey": "5_89457",
      "name": "苍生·云锦绣·鞋（加速）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89444",
      "gameKey": "5_89444",
      "name": "苍生·蜀锦绣·衣（体质）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3300.09,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89458",
      "gameKey": "5_89458",
      "name": "苍生·云锦绣·衣（体质）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 19000.34,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89445",
      "gameKey": "5_89445",
      "name": "苍生·蜀锦绣·衣（化劲）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2894.98,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89459",
      "gameKey": "5_89459",
      "name": "苍生·云锦绣·衣（化劲）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 19997.08,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89446",
      "gameKey": "5_89446",
      "name": "苍生·蜀锦绣·衣（御劲）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2989.32,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89460",
      "gameKey": "5_89460",
      "name": "苍生·云锦绣·衣（御劲）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 18889.01,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_7_112586",
      "gameKey": "7_112586",
      "name": "玄元赤地衫",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112587",
      "gameKey": "7_112587",
      "name": "玄元烽火衫",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112585",
      "gameKey": "7_112585",
      "name": "玄元风鹤衫",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112567",
      "gameKey": "7_112567",
      "name": "玄元风鹤鞋",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112789",
      "gameKey": "7_112789",
      "name": "无观鞋·内·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112790",
      "gameKey": "7_112790",
      "name": "无观鞋·内·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112791",
      "gameKey": "7_112791",
      "name": "无观鞋·内·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114859",
      "gameKey": "7_114859",
      "name": "无观鞋·内·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114860",
      "gameKey": "7_114860",
      "name": "无观鞋·内·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114861",
      "gameKey": "7_114861",
      "name": "无观鞋·内·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112571",
      "gameKey": "7_112571",
      "name": "玄元木声鞋",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112570",
      "gameKey": "7_112570",
      "name": "玄元松绿鞋",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112792",
      "gameKey": "7_112792",
      "name": "无观鞋·外·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112793",
      "gameKey": "7_112793",
      "name": "无观鞋·外·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112794",
      "gameKey": "7_112794",
      "name": "无观鞋·外·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114862",
      "gameKey": "7_114862",
      "name": "无观鞋·外·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114863",
      "gameKey": "7_114863",
      "name": "无观鞋·外·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114864",
      "gameKey": "7_114864",
      "name": "无观鞋·外·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112555",
      "gameKey": "7_112555",
      "name": "玄元风鹤护腕",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112559",
      "gameKey": "7_112559",
      "name": "玄元木声护腕",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112558",
      "gameKey": "7_112558",
      "name": "玄元松绿护腕",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_5_89329",
      "gameKey": "5_89329",
      "name": "苍生·渝州摧锋丹",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 399.16,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89335",
      "gameKey": "5_89335",
      "name": "苍生·渝州摧锋丹·精",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1087.53,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89330",
      "gameKey": "5_89330",
      "name": "苍生·函谷疾咏丹",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 385.37,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "consumable",
      "life": true,
      "priceSource": "auction"
    },
    {
      "id": "m_x_5_89336",
      "gameKey": "5_89336",
      "name": "苍生·函谷疾咏丹·精",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1797.99,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89331",
      "gameKey": "5_89331",
      "name": "苍生·中原破阵丹",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 364.83,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89337",
      "gameKey": "5_89337",
      "name": "苍生·中原破阵丹·精",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1030.41,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89368",
      "gameKey": "5_89368",
      "name": "苍生·坠宵熔锭（攻击）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 429.79,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89372",
      "gameKey": "5_89372",
      "name": "苍生·坠宵焠晶（攻击）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2000.07,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89369",
      "gameKey": "5_89369",
      "name": "苍生·絮泊熔锭（疗伤）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 381.02,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89373",
      "gameKey": "5_89373",
      "name": "苍生·絮泊焠晶（疗伤）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2490.66,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_90436",
      "gameKey": "5_90436",
      "name": "青石锭",
      "skillId": "",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 54.68,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "material",
      "life": true
    },
    {
      "id": "m_x_5_89379",
      "gameKey": "5_89379",
      "name": "苍生·峡金铸·兵（攻击）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3127.49,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89397",
      "gameKey": "5_89397",
      "name": "苍生·峡金焠·兵（攻击）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 17777.71,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89380",
      "gameKey": "5_89380",
      "name": "苍生·峡金铸·兵（疗伤）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3632,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89398",
      "gameKey": "5_89398",
      "name": "苍生·峡金焠·兵（疗伤）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_90437",
      "gameKey": "5_90437",
      "name": "镀金锭",
      "skillId": "",
      "kind": "material",
      "tier": 3,
      "source": "交易行",
      "base": 23.79,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "material",
      "life": true
    },
    {
      "id": "m_x_5_89381",
      "gameKey": "5_89381",
      "name": "苍生·峡金铸·兵（武伤）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2997.4,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89399",
      "gameKey": "5_89399",
      "name": "苍生·峡金焠·兵（武伤）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 23651,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89382",
      "gameKey": "5_89382",
      "name": "苍生·峡金铸·兵（仇恨）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89400",
      "gameKey": "5_89400",
      "name": "苍生·峡金焠·兵（仇恨）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89383",
      "gameKey": "5_89383",
      "name": "苍生·峡金铸·裤（身法）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3449.82,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89401",
      "gameKey": "5_89401",
      "name": "苍生·峡金焠·裤（身法）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89384",
      "gameKey": "5_89384",
      "name": "苍生·峡金铸·裤（元气）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3792.39,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89402",
      "gameKey": "5_89402",
      "name": "苍生·峡金焠·裤（元气）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89385",
      "gameKey": "5_89385",
      "name": "苍生·峡金铸·裤（力道）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 4888.68,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89403",
      "gameKey": "5_89403",
      "name": "苍生·峡金焠·裤（力道）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 19800,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89386",
      "gameKey": "5_89386",
      "name": "苍生·峡金铸·裤（根骨）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3387.94,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89404",
      "gameKey": "5_89404",
      "name": "苍生·峡金焠·裤（根骨）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 14500,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89387",
      "gameKey": "5_89387",
      "name": "苍生·峡金铸·裤（仇恨）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89405",
      "gameKey": "5_89405",
      "name": "苍生·峡金焠·裤（仇恨）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89388",
      "gameKey": "5_89388",
      "name": "苍生·峡金铸·裤（破防）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3071.83,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89406",
      "gameKey": "5_89406",
      "name": "苍生·峡金焠·裤（破防）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 18779,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89389",
      "gameKey": "5_89389",
      "name": "苍生·峡金铸·裤（会心）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2897.17,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89407",
      "gameKey": "5_89407",
      "name": "苍生·峡金焠·裤（会心）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 20787.16,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89390",
      "gameKey": "5_89390",
      "name": "苍生·峡金铸·裤（无双）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3207.24,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89408",
      "gameKey": "5_89408",
      "name": "苍生·峡金焠·裤（无双）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 16195.08,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89391",
      "gameKey": "5_89391",
      "name": "苍生·峡金铸·头（攻击）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2859.99,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89409",
      "gameKey": "5_89409",
      "name": "苍生·峡金焠·头（攻击）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 19489.89,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89392",
      "gameKey": "5_89392",
      "name": "苍生·峡金铸·头（治疗）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3099.26,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89410",
      "gameKey": "5_89410",
      "name": "苍生·峡金焠·头（治疗）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89393",
      "gameKey": "5_89393",
      "name": "苍生·峡金铸·头（加速）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3100.41,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89411",
      "gameKey": "5_89411",
      "name": "苍生·峡金焠·头（加速）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 20000,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89394",
      "gameKey": "5_89394",
      "name": "苍生·峡金铸·腰（体质）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 3878.6,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89412",
      "gameKey": "5_89412",
      "name": "苍生·峡金焠·腰（体质）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 20699.98,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89395",
      "gameKey": "5_89395",
      "name": "苍生·峡金铸·腰（御劲）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2887.63,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89413",
      "gameKey": "5_89413",
      "name": "苍生·峡金焠·腰（御劲）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 18992.08,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89396",
      "gameKey": "5_89396",
      "name": "苍生·峡金铸·腰（化劲）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 2766.05,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89414",
      "gameKey": "5_89414",
      "name": "苍生·峡金焠·腰（化劲）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89432",
      "gameKey": "5_89432",
      "name": "苍生·云冈石·兵（仇恨）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 939.51,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_7_112580",
      "gameKey": "7_112580",
      "name": "玄元赤地帽",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112783",
      "gameKey": "7_112783",
      "name": "无观冠·内·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112784",
      "gameKey": "7_112784",
      "name": "无观冠·内·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112785",
      "gameKey": "7_112785",
      "name": "无观冠·内·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114853",
      "gameKey": "7_114853",
      "name": "无观冠·内·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114854",
      "gameKey": "7_114854",
      "name": "无观冠·内·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114855",
      "gameKey": "7_114855",
      "name": "无观冠·内·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112581",
      "gameKey": "7_112581",
      "name": "玄元烽火帽",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112786",
      "gameKey": "7_112786",
      "name": "无观冠·外·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112787",
      "gameKey": "7_112787",
      "name": "无观冠·外·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112788",
      "gameKey": "7_112788",
      "name": "无观冠·外·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114856",
      "gameKey": "7_114856",
      "name": "无观冠·外·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114857",
      "gameKey": "7_114857",
      "name": "无观冠·外·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114858",
      "gameKey": "7_114858",
      "name": "无观冠·外·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112579",
      "gameKey": "7_112579",
      "name": "玄元风鹤帽",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112562",
      "gameKey": "7_112562",
      "name": "玄元赤地护腰",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112563",
      "gameKey": "7_112563",
      "name": "玄元烽火护腰",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112565",
      "gameKey": "7_112565",
      "name": "玄元木声护腰",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112574",
      "gameKey": "7_112574",
      "name": "玄元赤地裤",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112577",
      "gameKey": "7_112577",
      "name": "玄元木声裤",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112576",
      "gameKey": "7_112576",
      "name": "玄元松绿裤",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_10_157",
      "gameKey": "10_157",
      "name": "邢窑白瓷罗合",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_x_5_20971",
      "gameKey": "5_20971",
      "name": "咸鱼",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0.58,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "other",
      "life": true
    },
    {
      "id": "m_x_5_38122",
      "gameKey": "5_38122",
      "name": "积木·木质标准弧料包",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1041.4,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "homeland",
      "life": true,
      "priceSource": "auction"
    },
    {
      "id": "m_x_10_1281",
      "gameKey": "10_1281",
      "name": "匾额·布坊",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 499.99,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "homeland",
      "life": true,
      "priceSource": "auction"
    },
    {
      "id": "m_x_5_35026",
      "gameKey": "5_35026",
      "name": "紫色绣球花",
      "skillId": "",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "other",
      "life": true
    },
    {
      "id": "m_x_10_1894",
      "gameKey": "10_1894",
      "name": "槿花茵·一",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 55,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_x_5_35025",
      "gameKey": "5_35025",
      "name": "红色绣球花",
      "skillId": "",
      "kind": "material",
      "tier": 2,
      "source": "交易行",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "other",
      "life": true
    },
    {
      "id": "m_x_10_2229",
      "gameKey": "10_2229",
      "name": "暮春落花·一",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 298.77,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_x_5_89317",
      "gameKey": "5_89317",
      "name": "苍生·胡笳月夜宴（内攻）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 470,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_10_2028",
      "gameKey": "10_2028",
      "name": "鹰鳐纸鸢",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1600.66,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_x_10_2241",
      "gameKey": "10_2241",
      "name": "须弥座方柱",
      "skillId": "zijiang",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1190.3,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "homeland",
      "life": true
    },
    {
      "id": "m_x_5_89319",
      "gameKey": "5_89319",
      "name": "苍生·黄云牧火宴（仇恨）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 37.76,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "consumable",
      "life": true,
      "priceSource": "auction"
    },
    {
      "id": "m_x_5_89320",
      "gameKey": "5_89320",
      "name": "苍生·云中关宴（防御）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 280.12,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89426",
      "gameKey": "5_89426",
      "name": "苍生·云冈石·腰（体质）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 911.89,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89427",
      "gameKey": "5_89427",
      "name": "苍生·云冈石·腰（御劲）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 1097.89,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89428",
      "gameKey": "5_89428",
      "name": "苍生·云冈石·腰（化劲）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 3,
      "source": "制造",
      "base": 1000.76,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89309",
      "gameKey": "5_89309",
      "name": "苍生·长安珍馐宴（通用）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89310",
      "gameKey": "5_89310",
      "name": "苍生·华岳开锋宴（外攻）",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 11500.32,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89347",
      "gameKey": "5_89347",
      "name": "苍生·云芝竹沥羹·精",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 475.65,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89356",
      "gameKey": "5_89356",
      "name": "苍生·山城毛血旺·精",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 600.52,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89358",
      "gameKey": "5_89358",
      "name": "苍生·云州刀削面·精",
      "skillId": "pengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 545,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89447",
      "gameKey": "5_89447",
      "name": "苍生·云锦绣·腕（身法）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 19999.5,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89449",
      "gameKey": "5_89449",
      "name": "苍生·云锦绣·腕（力道）",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_7_112790_2",
      "gameKey": "7_112790",
      "name": "无观鞋·内·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112791_2",
      "gameKey": "7_112791",
      "name": "无观鞋·内·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114859_2",
      "gameKey": "7_114859",
      "name": "无观鞋·内·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114860_2",
      "gameKey": "7_114860",
      "name": "无观鞋·内·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112793_2",
      "gameKey": "7_112793",
      "name": "无观鞋·外·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112794_2",
      "gameKey": "7_112794",
      "name": "无观鞋·外·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114862_2",
      "gameKey": "7_114862",
      "name": "无观鞋·外·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114863_2",
      "gameKey": "7_114863",
      "name": "无观鞋·外·荒",
      "skillId": "fengren",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_5_89323",
      "gameKey": "5_89323",
      "name": "苍生·竹沥清心露·精",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 839,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89326",
      "gameKey": "5_89326",
      "name": "苍生·五气归元丹·精",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 758.4,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89334",
      "gameKey": "5_89334",
      "name": "苍生·巴山凝神丹·精",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 880,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89338",
      "gameKey": "5_89338",
      "name": "苍生·河洛生息丹·精",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 879.91,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "consumable",
      "life": true,
      "priceSource": "auction"
    },
    {
      "id": "m_x_5_89339",
      "gameKey": "5_89339",
      "name": "苍生·云州固阵丹·精",
      "skillId": "zhiyao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 778,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "consumable",
      "life": true
    },
    {
      "id": "m_x_5_89371",
      "gameKey": "5_89371",
      "name": "苍生·瀑沙焠晶（武伤）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 1400.46,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "priceSource": "auction",
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_5_89374",
      "gameKey": "5_89374",
      "name": "苍生·巨灵焠晶（仇恨）",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "enhance",
      "life": true
    },
    {
      "id": "m_x_7_112784_2",
      "gameKey": "7_112784",
      "name": "无观冠·内·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112785_2",
      "gameKey": "7_112785",
      "name": "无观冠·内·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114853_2",
      "gameKey": "7_114853",
      "name": "无观冠·内·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114854_2",
      "gameKey": "7_114854",
      "name": "无观冠·内·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112787_2",
      "gameKey": "7_112787",
      "name": "无观冠·外·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_112788_2",
      "gameKey": "7_112788",
      "name": "无观冠·外·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114856_2",
      "gameKey": "7_114856",
      "name": "无观冠·外·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_7_114857_2",
      "gameKey": "7_114857",
      "name": "无观冠·外·荒",
      "skillId": "duanzao",
      "kind": "product",
      "tier": 4,
      "source": "制造",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 当前赛季配方 · 2026-11-21",
      "custom": false,
      "category": "equipment",
      "life": true
    },
    {
      "id": "m_x_5_11521",
      "gameKey": "5_11521",
      "name": "辣酱肉片",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 0.02,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_26232",
      "gameKey": "5_26232",
      "name": "煮烂的如意饺",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 2,
      "source": "制造",
      "base": 3.45,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_5232",
      "gameKey": "5_5232",
      "name": "戏凤饺",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 2,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_5231",
      "gameKey": "5_5231",
      "name": "煮烂的戏凤饺子",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 2,
      "source": "制造",
      "base": 3.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_5230",
      "gameKey": "5_5230",
      "name": "盘龙饺",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 2.19,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_5229",
      "gameKey": "5_5229",
      "name": "煮烂的盘龙饺子",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 2,
      "source": "制造",
      "base": 2.63,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31050",
      "gameKey": "5_31050",
      "name": "百味宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 21,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_2304",
      "gameKey": "5_2304",
      "name": "杂味宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 1,
      "source": "制造",
      "base": 15555,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31051",
      "gameKey": "5_31051",
      "name": "山河宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 349.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31052",
      "gameKey": "5_31052",
      "name": "汉宫宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 310.82,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31053",
      "gameKey": "5_31053",
      "name": "南山宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 453.93,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31054",
      "gameKey": "5_31054",
      "name": "东海宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 418.98,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31055",
      "gameKey": "5_31055",
      "name": "任侠宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 3.52,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_2299",
      "gameKey": "5_2299",
      "name": "没有酒的任侠餐",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 1,
      "source": "制造",
      "base": 11345.16,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31056",
      "gameKey": "5_31056",
      "name": "兄弟宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 100.09,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_2300",
      "gameKey": "5_2300",
      "name": "不够兄弟的兄弟宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 1,
      "source": "制造",
      "base": 7230,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31057",
      "gameKey": "5_31057",
      "name": "贵妃宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 2,
      "source": "制造",
      "base": 85,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31058",
      "gameKey": "5_31058",
      "name": "欢庆宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 2,
      "source": "制造",
      "base": 0.85,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31059",
      "gameKey": "5_31059",
      "name": "三头宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 2,
      "source": "制造",
      "base": 10000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_2305",
      "gameKey": "5_2305",
      "name": "不地道的三头宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 1,
      "source": "制造",
      "base": 4231.1,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31060",
      "gameKey": "5_31060",
      "name": "洗尘宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 2,
      "source": "制造",
      "base": 20,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31061",
      "gameKey": "5_31061",
      "name": "迎客宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 2,
      "source": "制造",
      "base": 188.98,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31062",
      "gameKey": "5_31062",
      "name": "结缘宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 2,
      "source": "制造",
      "base": 200,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71268",
      "gameKey": "5_71268",
      "name": "风语·酸菜鱼",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 81.58,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71270",
      "gameKey": "5_71270",
      "name": "风语·白肉血肠",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 91.5,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_2302",
      "gameKey": "5_2302",
      "name": "肥腻血肠",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 1,
      "source": "制造",
      "base": 480.12,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71271",
      "gameKey": "5_71271",
      "name": "风语·红烧扣肉",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 100.09,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71272",
      "gameKey": "5_71272",
      "name": "风语·太后饼",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 80.23,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71273",
      "gameKey": "5_71273",
      "name": "风语·灌汤包",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 85.17,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71274",
      "gameKey": "5_71274",
      "name": "风语·骨肉相连",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 80.18,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71275",
      "gameKey": "5_71275",
      "name": "风语·炸酱面",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 99.45,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71276",
      "gameKey": "5_71276",
      "name": "风语·鱼香肉丝",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 27.9,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71278",
      "gameKey": "5_71278",
      "name": "风语·毛血旺",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 11.05,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71279",
      "gameKey": "5_71279",
      "name": "风语·栗子烧肉",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 34.31,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_3505",
      "gameKey": "5_3505",
      "name": "不太香的栗子烧肉",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 1,
      "source": "制造",
      "base": 3000.02,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71280",
      "gameKey": "5_71280",
      "name": "风语·煎饼果子",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 44.65,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_3485",
      "gameKey": "5_3485",
      "name": "带酸味的包子",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 1,
      "source": "制造",
      "base": 87.65,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71282",
      "gameKey": "5_71282",
      "name": "风语·白汁芦筋",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 55.07,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_3236",
      "gameKey": "5_3236",
      "name": "咬不动的蹄筋",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 1,
      "source": "制造",
      "base": 1006.11,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71283",
      "gameKey": "5_71283",
      "name": "风语·杂碎面",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 66.39,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_2292",
      "gameKey": "5_2292",
      "name": "腻味的杂碎面",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 1,
      "source": "制造",
      "base": 3285.68,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71284",
      "gameKey": "5_71284",
      "name": "风语·皮蛋瘦肉粥",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 80.32,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71286",
      "gameKey": "5_71286",
      "name": "风语·鱼片砂锅粥",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 91.12,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71287",
      "gameKey": "5_71287",
      "name": "风语·三鲜粥",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 90.06,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71288",
      "gameKey": "5_71288",
      "name": "风语·咸骨粥",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 92.82,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71289",
      "gameKey": "5_71289",
      "name": "风语·贡丸汤",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 35.54,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71290",
      "gameKey": "5_71290",
      "name": "风语·杂碎汤",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 15.12,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71291",
      "gameKey": "5_71291",
      "name": "风语·鱼头豆腐汤",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 30.69,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71294",
      "gameKey": "5_71294",
      "name": "风语·水晶芙蓉宴（通用）",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 549.26,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71295",
      "gameKey": "5_71295",
      "name": "风语·玉笛谁家听落梅（外攻）",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 284.94,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71296",
      "gameKey": "5_71296",
      "name": "风语·二十四桥明月夜（内攻）",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 233.5,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71297",
      "gameKey": "5_71297",
      "name": "风语·鸳鸯烩珍宴（治疗）",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 188.19,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71298",
      "gameKey": "5_71298",
      "name": "风语·蜀味烘焙宴（仇恨）",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 37.4,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71299",
      "gameKey": "5_71299",
      "name": "风语·鸿门宴（防御）",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 371.5,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_2303",
      "gameKey": "5_2303",
      "name": "真正的鸿门宴",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 1,
      "source": "制造",
      "base": 15999.86,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71300",
      "gameKey": "5_71300",
      "name": "风语·团圆宴（恢复）",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 4,
      "source": "制造",
      "base": 6.45,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89316",
      "gameKey": "5_89316",
      "name": "苍生·雁门猎风宴（外攻）",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 1118.09,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89318",
      "gameKey": "5_89318",
      "name": "苍生·塞外暖羊宴（治疗）",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 1160.33,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89361",
      "gameKey": "5_89361",
      "name": "苍生·渝州酸辣粉",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 42.8,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89362",
      "gameKey": "5_89362",
      "name": "苍生·灵宝羊肉汤",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 40.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89363",
      "gameKey": "5_89363",
      "name": "苍生·蒸河鱼",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 45.55,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89364",
      "gameKey": "5_89364",
      "name": "苍生·羊肉烩面",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 67.56,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89365",
      "gameKey": "5_89365",
      "name": "苍生·酥油烙馍",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 209.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89366",
      "gameKey": "5_89366",
      "name": "苍生·曲香蒸肉",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "pengren",
      "tier": 3,
      "source": "制造",
      "base": 555,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_618",
      "gameKey": "8_618",
      "name": "箭囊",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 366.66,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_616",
      "gameKey": "8_616",
      "name": "大红花",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 400.11,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_617",
      "gameKey": "8_617",
      "name": "风车",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 388,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_615",
      "gameKey": "8_615",
      "name": "风筝",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 398.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_3810",
      "gameKey": "5_3810",
      "name": "蹴鞠",
      "category": "other",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 45.23,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_3811",
      "gameKey": "5_3811",
      "name": "绫罗绣球",
      "category": "consumable",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 1.38,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_25",
      "gameKey": "8_25",
      "name": "轻容纱草药包",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 15.63,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_26",
      "gameKey": "8_26",
      "name": "轻容纱金石包",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 20.97,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_21",
      "gameKey": "8_21",
      "name": "彩锦皮包",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 0.97,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_3782",
      "gameKey": "5_3782",
      "name": "彩锦香包",
      "category": "consumable",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 1.21,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_3797",
      "gameKey": "5_3797",
      "name": "水波绫香袋",
      "category": "consumable",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 0.3,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_2433",
      "gameKey": "5_2433",
      "name": "绣花香包",
      "category": "consumable",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 9.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_20",
      "gameKey": "8_20",
      "name": "丝绸皮包",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 0.01,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_621",
      "gameKey": "8_621",
      "name": "娃娃",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 400,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_622",
      "gameKey": "8_622",
      "name": "香囊",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 430,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_623",
      "gameKey": "8_623",
      "name": "水囊",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 380.07,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_624",
      "gameKey": "8_624",
      "name": "包裹",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 797,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_625",
      "gameKey": "8_625",
      "name": "手帕",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 299,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_22",
      "gameKey": "8_22",
      "name": "绫罗草药包",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 11.31,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_23",
      "gameKey": "8_23",
      "name": "绫罗金石包",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 19.98,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_24",
      "gameKey": "8_24",
      "name": "绫罗皮包",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 0.27,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_28",
      "gameKey": "8_28",
      "name": "轻容百花包",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 0.01,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_626",
      "gameKey": "8_626",
      "name": "冷月伞",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 340.52,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_627",
      "gameKey": "8_627",
      "name": "烟雨伞",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 382.35,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_2467",
      "gameKey": "5_2467",
      "name": "山水丹青染布画",
      "category": "consumable",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 12.27,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_30",
      "gameKey": "8_30",
      "name": "百纳包",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 14.07,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_37",
      "gameKey": "8_37",
      "name": "百花草药包",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 35.47,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_38",
      "gameKey": "8_38",
      "name": "百编金石包",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 33.78,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_5245",
      "gameKey": "5_5245",
      "name": "五彩球·赤",
      "category": "other",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 44.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_5246",
      "gameKey": "5_5246",
      "name": "五彩球·蓝",
      "category": "other",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 47.07,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_6067",
      "gameKey": "5_6067",
      "name": "桃花灯",
      "category": "other",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 0.05,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_6077",
      "gameKey": "5_6077",
      "name": "彩云逐月",
      "category": "consumable",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 1,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_31",
      "gameKey": "8_31",
      "name": "天工锦缎皮包",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 10.68,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_69",
      "gameKey": "8_69",
      "name": "梨绒落绢包",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 101.42,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_70",
      "gameKey": "8_70",
      "name": "落花碧绒包",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 124.29,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_22145",
      "gameKey": "5_22145",
      "name": "挂件包·面部",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 65.79,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_22917",
      "gameKey": "5_22917",
      "name": "衣饰包·披风",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 97,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_22981",
      "gameKey": "5_22981",
      "name": "衣饰包·肩饰",
      "category": "package",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 133.35,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31252",
      "gameKey": "5_31252",
      "name": "寻踪觅宝·上衣",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 110,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31254",
      "gameKey": "5_31254",
      "name": "寻踪觅宝·鞋子",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 175.73,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31313",
      "gameKey": "5_31313",
      "name": "绝世鞋子·【引】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_41551",
      "gameKey": "5_41551",
      "name": "乾元鞋子·【暖】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71193",
      "gameKey": "5_71193",
      "name": "风语·腕·绣（身法）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1290.82,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71194",
      "gameKey": "5_71194",
      "name": "风语·腕·绣（元气）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1850,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71195",
      "gameKey": "5_71195",
      "name": "风语·腕·绣（力道）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1545.03,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71196",
      "gameKey": "5_71196",
      "name": "风语·腕·绣（根骨）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1074.24,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71197",
      "gameKey": "5_71197",
      "name": "风语·腕·绣（仇恨）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2060.81,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71198",
      "gameKey": "5_71198",
      "name": "风语·腕·绣（外破）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1346.51,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71199",
      "gameKey": "5_71199",
      "name": "风语·腕·绣（内破）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1160.58,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71200",
      "gameKey": "5_71200",
      "name": "风语·腕·绣（会心）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1844.44,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71201",
      "gameKey": "5_71201",
      "name": "风语·腕·绣（无双）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1239.86,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71202",
      "gameKey": "5_71202",
      "name": "风语·鞋·绣（外攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1080.84,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71203",
      "gameKey": "5_71203",
      "name": "风语·鞋·绣（内攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1880.88,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71204",
      "gameKey": "5_71204",
      "name": "风语·鞋·绣（治疗）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1186.86,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71205",
      "gameKey": "5_71205",
      "name": "风语·鞋·绣（无双）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1098,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71206",
      "gameKey": "5_71206",
      "name": "风语·鞋·绣（急速）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1842.64,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71207",
      "gameKey": "5_71207",
      "name": "风语·衣·绣（体质）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1400.32,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71209",
      "gameKey": "5_71209",
      "name": "风语·衣·绣（格挡）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1500,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71210",
      "gameKey": "5_71210",
      "name": "风语·衣·绣（闪避）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3999,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71211",
      "gameKey": "5_71211",
      "name": "风语·衣·绣（外防）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1700.62,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71212",
      "gameKey": "5_71212",
      "name": "风语·衣·绣（内防）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1900.91,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71213",
      "gameKey": "5_71213",
      "name": "风语·衣·绣（招架）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1500,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71214",
      "gameKey": "5_71214",
      "name": "风语·衣·绣（化劲）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1140,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71215",
      "gameKey": "5_71215",
      "name": "风语·衣·绣（御劲）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1900.1,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71216",
      "gameKey": "5_71216",
      "name": "风语·腕·染（身法）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 298.68,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71217",
      "gameKey": "5_71217",
      "name": "风语·腕·染（元气）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 350.04,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71218",
      "gameKey": "5_71218",
      "name": "风语·腕·染（力道）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 498.51,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71219",
      "gameKey": "5_71219",
      "name": "风语·腕·染（根骨）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 298,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71220",
      "gameKey": "5_71220",
      "name": "风语·腕·染（仇恨）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 300.64,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71221",
      "gameKey": "5_71221",
      "name": "风语·腕·染（外破）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 299.5,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71222",
      "gameKey": "5_71222",
      "name": "风语·腕·染（内破）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 313.49,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71223",
      "gameKey": "5_71223",
      "name": "风语·腕·染（会心）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 354.13,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71224",
      "gameKey": "5_71224",
      "name": "风语·腕·染（无双）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 292.04,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71225",
      "gameKey": "5_71225",
      "name": "风语·鞋·染（外攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 288.96,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71226",
      "gameKey": "5_71226",
      "name": "风语·鞋·染（内攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 251.83,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71227",
      "gameKey": "5_71227",
      "name": "风语·鞋·染（治疗）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 336.79,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71228",
      "gameKey": "5_71228",
      "name": "风语·鞋·染（无双）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 297.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71229",
      "gameKey": "5_71229",
      "name": "风语·鞋·染（急速）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 268.34,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71230",
      "gameKey": "5_71230",
      "name": "风语·衣·染（体质）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 398.26,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71231",
      "gameKey": "5_71231",
      "name": "风语·衣·染（气血）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 252.97,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71232",
      "gameKey": "5_71232",
      "name": "风语·衣·染（格挡）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 798,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71233",
      "gameKey": "5_71233",
      "name": "风语·衣·染（闪避）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 599.29,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71234",
      "gameKey": "5_71234",
      "name": "风语·衣·染（外防）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 237.31,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71235",
      "gameKey": "5_71235",
      "name": "风语·衣·染（内防）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 250,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71236",
      "gameKey": "5_71236",
      "name": "风语·衣·染（招架）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 559,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71237",
      "gameKey": "5_71237",
      "name": "风语·衣·染（化劲）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 266.9,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71238",
      "gameKey": "5_71238",
      "name": "风语·衣·染（御劲）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 432.95,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71239",
      "gameKey": "5_71239",
      "name": "风语·鞋·染（跑速）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 301,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_54061",
      "gameKey": "5_54061",
      "name": "卓殊鞋子·【风】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 330000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_54062",
      "gameKey": "5_54062",
      "name": "卓殊护腕·【风】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 10000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71394",
      "gameKey": "5_71394",
      "name": "传说鞋子·【花】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 5999,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_81654",
      "gameKey": "5_81654",
      "name": "传说鞋子·【江】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 999,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_81655",
      "gameKey": "5_81655",
      "name": "传说护腕·【江】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_81660",
      "gameKey": "5_81660",
      "name": "璧·山海",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_85649",
      "gameKey": "5_85649",
      "name": "传说上衣·【尧】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 6738.3,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_85650",
      "gameKey": "5_85650",
      "name": "传说鞋子·【尧】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 900,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_85647",
      "gameKey": "5_85647",
      "name": "璧·暗影",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89461",
      "gameKey": "5_89461",
      "name": "苍生·河洛纹·腕（身法）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 994.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89462",
      "gameKey": "5_89462",
      "name": "苍生·河洛纹·腕（元气）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 949.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89463",
      "gameKey": "5_89463",
      "name": "苍生·河洛纹·腕（力道）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 746,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89464",
      "gameKey": "5_89464",
      "name": "苍生·河洛纹·腕（根骨）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1098.42,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89465",
      "gameKey": "5_89465",
      "name": "苍生·河洛纹·腕（仇恨）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 832,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89466",
      "gameKey": "5_89466",
      "name": "苍生·河洛纹·腕（破防）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 659.2,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89467",
      "gameKey": "5_89467",
      "name": "苍生·河洛纹·腕（会心）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 879,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89468",
      "gameKey": "5_89468",
      "name": "苍生·河洛纹·腕（无双）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 900.57,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89469",
      "gameKey": "5_89469",
      "name": "苍生·河洛纹·鞋（攻击）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 990.02,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89470",
      "gameKey": "5_89470",
      "name": "苍生·河洛纹·鞋（治疗）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1069.75,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89471",
      "gameKey": "5_89471",
      "name": "苍生·河洛纹·鞋（加速）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1147,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89472",
      "gameKey": "5_89472",
      "name": "苍生·河洛纹·衣（体质）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 995.33,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89473",
      "gameKey": "5_89473",
      "name": "苍生·河洛纹·衣（化劲）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1137,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_90289",
      "gameKey": "5_90289",
      "name": "勘宝秘囊",
      "category": "other",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 333.33,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31099",
      "gameKey": "5_31099",
      "name": "金针·烟",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 8.2,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31103",
      "gameKey": "5_31103",
      "name": "佳·纳元丹",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 10,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31104",
      "gameKey": "5_31104",
      "name": "逍遥散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 35.35,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31105",
      "gameKey": "5_31105",
      "name": "中品风身丸",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 260.3,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31106",
      "gameKey": "5_31106",
      "name": "忘情水",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 99.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31107",
      "gameKey": "5_31107",
      "name": "化功散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 44.71,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31108",
      "gameKey": "5_31108",
      "name": "健胃散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 99.06,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_40538",
      "gameKey": "5_40538",
      "name": "鉴影散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 4,
      "source": "制造",
      "base": 54.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71242",
      "gameKey": "5_71242",
      "name": "风语·上品玉璃散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 4,
      "source": "制造",
      "base": 80,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71243",
      "gameKey": "5_71243",
      "name": "风语·上品破秽散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 4,
      "source": "制造",
      "base": 80.17,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71244",
      "gameKey": "5_71244",
      "name": "风语·上品凝神散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 4,
      "source": "制造",
      "base": 93,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71245",
      "gameKey": "5_71245",
      "name": "风语·上品活气散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 4,
      "source": "制造",
      "base": 55.51,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71246",
      "gameKey": "5_71246",
      "name": "风语·上品亢龙散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 4,
      "source": "制造",
      "base": 93.44,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71247",
      "gameKey": "5_71247",
      "name": "风语·上品展凤散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 4,
      "source": "制造",
      "base": 97.34,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71248",
      "gameKey": "5_71248",
      "name": "风语·上品益气散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 4,
      "source": "制造",
      "base": 80.08,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71249",
      "gameKey": "5_71249",
      "name": "风语·上品长恨散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 4,
      "source": "制造",
      "base": 399.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71250",
      "gameKey": "5_71250",
      "name": "风语·中品玉璃散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 28.28,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71251",
      "gameKey": "5_71251",
      "name": "风语·中品破秽散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 49,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71252",
      "gameKey": "5_71252",
      "name": "风语·中品凝神散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 26.65,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71253",
      "gameKey": "5_71253",
      "name": "风语·中品活气散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 60,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71254",
      "gameKey": "5_71254",
      "name": "风语·中品亢龙散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 21.28,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71255",
      "gameKey": "5_71255",
      "name": "风语·中品展凤散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 29.23,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71256",
      "gameKey": "5_71256",
      "name": "风语·中品益气散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 61,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71257",
      "gameKey": "5_71257",
      "name": "风语·中品长恨散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 56.73,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71259",
      "gameKey": "5_71259",
      "name": "风语·上品轻身丹",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 4,
      "source": "制造",
      "base": 80.4,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71260",
      "gameKey": "5_71260",
      "name": "风语·上品聚魂丹",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 4,
      "source": "制造",
      "base": 80.7,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71261",
      "gameKey": "5_71261",
      "name": "风语·上品大力丸",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 4,
      "source": "制造",
      "base": 84.34,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71262",
      "gameKey": "5_71262",
      "name": "风语·上品静心丸",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 4,
      "source": "制造",
      "base": 113.25,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71263",
      "gameKey": "5_71263",
      "name": "风语·中品健体丸",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 55.48,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71264",
      "gameKey": "5_71264",
      "name": "风语·中品轻身丹",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 29,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71265",
      "gameKey": "5_71265",
      "name": "风语·中品聚魂丹",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 20,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89341",
      "gameKey": "5_89341",
      "name": "苍生·渝州摧锋散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 72.8,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89342",
      "gameKey": "5_89342",
      "name": "苍生·函谷疾咏散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 45.5,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89343",
      "gameKey": "5_89343",
      "name": "苍生·中原破阵散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 78.42,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89344",
      "gameKey": "5_89344",
      "name": "苍生·河洛生息散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 77.02,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89345",
      "gameKey": "5_89345",
      "name": "苍生·云州固阵散",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 35.81,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89724",
      "gameKey": "5_89724",
      "name": "引元丹",
      "category": "consumable",
      "life": true,
      "kind": "product",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "制造",
      "base": 167.26,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_2589",
      "gameKey": "5_2589",
      "name": "连心锁",
      "category": "consumable",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 7.88,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_17540",
      "gameKey": "8_17540",
      "name": "铁纹蹄铁",
      "category": "mount",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 483,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_2631",
      "gameKey": "5_2631",
      "name": "银精巧饰",
      "category": "consumable",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 49.65,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_629",
      "gameKey": "8_629",
      "name": "烟斗",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 110.01,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_630",
      "gameKey": "8_630",
      "name": "锅铲",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 260.3,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_631",
      "gameKey": "8_631",
      "name": "铃铛",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 377.03,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_2189",
      "gameKey": "5_2189",
      "name": "铜镜",
      "category": "consumable",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 8.55,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_2594",
      "gameKey": "5_2594",
      "name": "精致铜盒",
      "category": "consumable",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 0.9,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_17539",
      "gameKey": "8_17539",
      "name": "铁纹兽皮笼套",
      "category": "mount",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 599,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_2603",
      "gameKey": "5_2603",
      "name": "铁偶",
      "category": "consumable",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 19.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_633",
      "gameKey": "8_633",
      "name": "白虎腰刀",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 273.68,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_635",
      "gameKey": "8_635",
      "name": "朱雀腰刀",
      "category": "trinket",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 260.8,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_17542",
      "gameKey": "8_17542",
      "name": "银龙蹄铁",
      "category": "mount",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 1688.19,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_17543",
      "gameKey": "8_17543",
      "name": "银龙鞍具",
      "category": "mount",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 2222.98,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_17544",
      "gameKey": "8_17544",
      "name": "银风笼套",
      "category": "mount",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1308.57,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_17545",
      "gameKey": "8_17545",
      "name": "银风蹄铁",
      "category": "mount",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1003.78,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_5044",
      "gameKey": "5_5044",
      "name": "精巧铁印",
      "category": "consumable",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 0.97,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_17546",
      "gameKey": "8_17546",
      "name": "银风鞍具",
      "category": "mount",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1329.01,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_17547",
      "gameKey": "8_17547",
      "name": "黑云笼套",
      "category": "mount",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1870.15,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_17548",
      "gameKey": "8_17548",
      "name": "黑云蹄铁",
      "category": "mount",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1986.66,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_8_17549",
      "gameKey": "8_17549",
      "name": "黑云鞍具",
      "category": "mount",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 300000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_6024",
      "gameKey": "5_6024",
      "name": "年年有鱼灯",
      "category": "other",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 1,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_6076",
      "gameKey": "5_6076",
      "name": "熠熠生辉",
      "category": "consumable",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 0.1,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_6069",
      "gameKey": "5_6069",
      "name": "火树银花",
      "category": "other",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 0.1,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_6070",
      "gameKey": "5_6070",
      "name": "窜天猴",
      "category": "consumable",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 0.07,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_6073",
      "gameKey": "5_6073",
      "name": "焰火棒",
      "category": "consumable",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 0.1,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_6247",
      "gameKey": "5_6247",
      "name": "锡制钥匙",
      "category": "treasure",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 2.84,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_6248",
      "gameKey": "5_6248",
      "name": "精铁钥匙",
      "category": "treasure",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 6.86,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_10028",
      "gameKey": "5_10028",
      "name": "鎏金钥匙",
      "category": "treasure",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 58,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31140",
      "gameKey": "5_31140",
      "name": "寻踪觅宝·武器",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 48,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31141",
      "gameKey": "5_31141",
      "name": "寻踪觅宝·下装",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 140.3,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31142",
      "gameKey": "5_31142",
      "name": "寻踪觅宝·头部",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 100.6,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31143",
      "gameKey": "5_31143",
      "name": "寻踪觅宝·腰带",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 145.93,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31122",
      "gameKey": "5_31122",
      "name": "绝世腰带·【寒】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3500,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31212",
      "gameKey": "5_31212",
      "name": "绝世下装·【宿】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 5000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_39209",
      "gameKey": "5_39209",
      "name": "乾元头饰·【寂】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_40539",
      "gameKey": "5_40539",
      "name": "乌银刺",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 40.01,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_41553",
      "gameKey": "5_41553",
      "name": "乾元头饰·【暖】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_41554",
      "gameKey": "5_41554",
      "name": "乾元腰带·【暖】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71129",
      "gameKey": "5_71129",
      "name": "风语·瀑沙熔锭（外攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 91.2,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71130",
      "gameKey": "5_71130",
      "name": "风语·坠宵熔锭（内攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 86.45,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71131",
      "gameKey": "5_71131",
      "name": "风语·絮泊熔锭（疗伤）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 117.1,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71132",
      "gameKey": "5_71132",
      "name": "风语·巨灵熔锭（仇恨）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 244,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71133",
      "gameKey": "5_71133",
      "name": "风语·兵·铸（外攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1195.87,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71134",
      "gameKey": "5_71134",
      "name": "风语·兵·铸（内攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2014.84,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71135",
      "gameKey": "5_71135",
      "name": "风语·兵·铸（疗伤）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1842.91,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71136",
      "gameKey": "5_71136",
      "name": "风语·兵·铸（武伤）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1277.84,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71137",
      "gameKey": "5_71137",
      "name": "风语·兵·铸（仇恨）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2345.61,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71138",
      "gameKey": "5_71138",
      "name": "风语·裤·铸（身法）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1482,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71139",
      "gameKey": "5_71139",
      "name": "风语·裤·铸（元气）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1550.81,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71140",
      "gameKey": "5_71140",
      "name": "风语·裤·铸（力道）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1904.01,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71141",
      "gameKey": "5_71141",
      "name": "风语·裤·铸（根骨）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1400,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71142",
      "gameKey": "5_71142",
      "name": "风语·裤·铸（仇恨）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1645,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71143",
      "gameKey": "5_71143",
      "name": "风语·裤·铸（外破）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1980.07,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71144",
      "gameKey": "5_71144",
      "name": "风语·裤·铸（内破）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1628,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71145",
      "gameKey": "5_71145",
      "name": "风语·裤·铸（会心）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1100.74,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71146",
      "gameKey": "5_71146",
      "name": "风语·裤·铸（无双）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2092.71,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71147",
      "gameKey": "5_71147",
      "name": "风语·头·铸（外攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1699.9,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71148",
      "gameKey": "5_71148",
      "name": "风语·头·铸（内攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1169.95,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71149",
      "gameKey": "5_71149",
      "name": "风语·头·铸（治疗）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2296,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71150",
      "gameKey": "5_71150",
      "name": "风语·头·铸（无双）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1200.97,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71151",
      "gameKey": "5_71151",
      "name": "风语·头·铸（急速）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1288.88,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71152",
      "gameKey": "5_71152",
      "name": "风语·腰·铸（体质）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2299.51,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71153",
      "gameKey": "5_71153",
      "name": "风语·腰·铸（气血）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1588.46,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71155",
      "gameKey": "5_71155",
      "name": "风语·腰·铸（闪避）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1990,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71156",
      "gameKey": "5_71156",
      "name": "风语·腰·铸（外防）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1968.09,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71157",
      "gameKey": "5_71157",
      "name": "风语·腰·铸（内防）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1938.39,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71159",
      "gameKey": "5_71159",
      "name": "风语·腰·铸（御劲）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1388.53,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71160",
      "gameKey": "5_71160",
      "name": "风语·腰·铸（化劲）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1111.71,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71161",
      "gameKey": "5_71161",
      "name": "风语·裤·甲（身法）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 339.31,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71162",
      "gameKey": "5_71162",
      "name": "风语·裤·甲（元气）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 290.43,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71163",
      "gameKey": "5_71163",
      "name": "风语·裤·甲（力道）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 398.83,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71164",
      "gameKey": "5_71164",
      "name": "风语·裤·甲（根骨）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 296.19,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71165",
      "gameKey": "5_71165",
      "name": "风语·裤·甲（仇恨）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 396.61,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71166",
      "gameKey": "5_71166",
      "name": "风语·裤·甲（外破）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 304.76,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71167",
      "gameKey": "5_71167",
      "name": "风语·裤·甲（内破）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 298.27,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71168",
      "gameKey": "5_71168",
      "name": "风语·裤·甲（会心）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 241.4,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71169",
      "gameKey": "5_71169",
      "name": "风语·裤·甲（无双）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 279.95,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71170",
      "gameKey": "5_71170",
      "name": "风语·头·甲（外攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 285.91,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71171",
      "gameKey": "5_71171",
      "name": "风语·头·甲（内攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 297.28,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71172",
      "gameKey": "5_71172",
      "name": "风语·头·甲（治疗）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 276,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71173",
      "gameKey": "5_71173",
      "name": "风语·头·甲（无双）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 341.86,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71174",
      "gameKey": "5_71174",
      "name": "风语·头·甲（急速）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 296.95,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71175",
      "gameKey": "5_71175",
      "name": "风语·腰·甲（体质）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 385.05,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71176",
      "gameKey": "5_71176",
      "name": "风语·腰·甲（气血）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 379.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71177",
      "gameKey": "5_71177",
      "name": "风语·腰·甲（格挡）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 207.03,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71179",
      "gameKey": "5_71179",
      "name": "风语·腰·甲（外防）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 888.94,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71180",
      "gameKey": "5_71180",
      "name": "风语·腰·甲（内防）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 333.49,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71181",
      "gameKey": "5_71181",
      "name": "风语·腰·甲（招架）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 231,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71182",
      "gameKey": "5_71182",
      "name": "风语·腰·甲（化劲）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 230.97,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71183",
      "gameKey": "5_71183",
      "name": "风语·腰·甲（御劲）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 300.03,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71184",
      "gameKey": "5_71184",
      "name": "风语·兵·甲（外攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 299.29,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71185",
      "gameKey": "5_71185",
      "name": "风语·兵·甲（内攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 325.56,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71186",
      "gameKey": "5_71186",
      "name": "风语·兵·甲（疗伤）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 329.88,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71187",
      "gameKey": "5_71187",
      "name": "风语·兵·甲（武伤）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 688.62,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71189",
      "gameKey": "5_71189",
      "name": "风语·瀑沙磨石（外攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 45.02,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71190",
      "gameKey": "5_71190",
      "name": "风语·坠宵磨石（内攻）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 22.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71191",
      "gameKey": "5_71191",
      "name": "风语·絮泊磨石（疗伤）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 39.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_54056",
      "gameKey": "5_54056",
      "name": "珠·万灵",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 9999,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_54537",
      "gameKey": "5_54537",
      "name": "碎空石",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 97.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_78159",
      "gameKey": "5_78159",
      "name": "传说腰带·【月】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 6788,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_81656",
      "gameKey": "5_81656",
      "name": "传说头饰·【江】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 800,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_81657",
      "gameKey": "5_81657",
      "name": "传说腰带·【江】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3999,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_81658",
      "gameKey": "5_81658",
      "name": "传说下装·【江】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2328.2,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_85652",
      "gameKey": "5_85652",
      "name": "传说头饰·【尧】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 999,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_85654",
      "gameKey": "5_85654",
      "name": "传说下装·【尧】",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 5987.71,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_85646",
      "gameKey": "5_85646",
      "name": "珠·暗影",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2332.33,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89415",
      "gameKey": "5_89415",
      "name": "苍生·云冈石·裤（身法）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 635.25,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89416",
      "gameKey": "5_89416",
      "name": "苍生·云冈石·裤（元气）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 755,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89417",
      "gameKey": "5_89417",
      "name": "苍生·云冈石·裤（力道）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 635,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89418",
      "gameKey": "5_89418",
      "name": "苍生·云冈石·裤（根骨）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 660.26,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89419",
      "gameKey": "5_89419",
      "name": "苍生·云冈石·裤（仇恨）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 966.65,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89420",
      "gameKey": "5_89420",
      "name": "苍生·云冈石·裤（破防）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 853,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89421",
      "gameKey": "5_89421",
      "name": "苍生·云冈石·裤（会心）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 700,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89422",
      "gameKey": "5_89422",
      "name": "苍生·云冈石·裤（无双）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 580,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89423",
      "gameKey": "5_89423",
      "name": "苍生·云冈石·头（攻击）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 678.97,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89424",
      "gameKey": "5_89424",
      "name": "苍生·云冈石·头（治疗）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 998,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89425",
      "gameKey": "5_89425",
      "name": "苍生·云冈石·头（加速）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 800.83,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89429",
      "gameKey": "5_89429",
      "name": "苍生·云冈石·兵（攻击）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1489.29,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89430",
      "gameKey": "5_89430",
      "name": "苍生·云冈石·兵（疗伤）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1200.91,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_89431",
      "gameKey": "5_89431",
      "name": "苍生·云冈石·兵（武伤）",
      "category": "enhance",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 980,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_90213",
      "gameKey": "5_90213",
      "name": "飞爪",
      "category": "other",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 15.65,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_171",
      "gameKey": "10_171",
      "name": "溪山图经瓶·菡萏",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_172",
      "gameKey": "10_172",
      "name": "跃龙兵器架",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3900,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_35004",
      "gameKey": "5_35004",
      "name": "红荣素·臻",
      "category": "other",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 3.2,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_35005",
      "gameKey": "5_35005",
      "name": "鸦青素·臻",
      "category": "other",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 2.59,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_35006",
      "gameKey": "5_35006",
      "name": "曦晖素·臻",
      "category": "other",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 2.55,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_35007",
      "gameKey": "5_35007",
      "name": "寒信素·臻",
      "category": "other",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 2,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_35044",
      "gameKey": "5_35044",
      "name": "沉夜素·臻",
      "category": "other",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 0.01,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_151",
      "gameKey": "10_151",
      "name": "竹挂幔·四",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 2399.45,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_152",
      "gameKey": "10_152",
      "name": "潮思篾编灯笼",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1562,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_153",
      "gameKey": "10_153",
      "name": "三叠锡灯笼",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1187.22,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_154",
      "gameKey": "10_154",
      "name": "榧木帨架",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1222.22,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_155",
      "gameKey": "10_155",
      "name": "沉香木帨架",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1328.15,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_156",
      "gameKey": "10_156",
      "name": "素髹桐木笔架",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 650.91,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_158",
      "gameKey": "10_158",
      "name": "铸铁煎壶",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 2200.83,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_159",
      "gameKey": "10_159",
      "name": "木兰花妆奁",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1777.77,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_160",
      "gameKey": "10_160",
      "name": "涂胡粉坐障",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3389.11,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_161",
      "gameKey": "10_161",
      "name": "金线影枝毡",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3222.91,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_162",
      "gameKey": "10_162",
      "name": "鱼牙映园",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 7970.77,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_163",
      "gameKey": "10_163",
      "name": "桑木灯檠",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 62.52,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_165",
      "gameKey": "10_165",
      "name": "天竺石仿仓楼灯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 3222.02,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_166",
      "gameKey": "10_166",
      "name": "零陵石灯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 2276.66,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_167",
      "gameKey": "10_167",
      "name": "赤漆灯檠",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 1066.01,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_168",
      "gameKey": "10_168",
      "name": "鎏金香浮屠",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 3126.53,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_169",
      "gameKey": "10_169",
      "name": "溶溶月",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1710.21,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_170",
      "gameKey": "10_170",
      "name": "竹制风灯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 55.35,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_94",
      "gameKey": "10_94",
      "name": "低矮木榻",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 80.5,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_95",
      "gameKey": "10_95",
      "name": "桑木架",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 108,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_96",
      "gameKey": "10_96",
      "name": "榧木架",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 80.51,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_97",
      "gameKey": "10_97",
      "name": "花梨木矮柜",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 89.55,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_98",
      "gameKey": "10_98",
      "name": "花梨木曲柜",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 146.33,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_99",
      "gameKey": "10_99",
      "name": "赤漆铜平脱药柜",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 125,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_100",
      "gameKey": "10_100",
      "name": "赤漆药柜",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 94.66,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_101",
      "gameKey": "10_101",
      "name": "回字平脱案",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 90.83,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_103",
      "gameKey": "10_103",
      "name": "桑木榻足几",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 3996,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_104",
      "gameKey": "10_104",
      "name": "赤漆台案",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 282.12,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_105",
      "gameKey": "10_105",
      "name": "桐木凳",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 109.53,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_106",
      "gameKey": "10_106",
      "name": "芦苇蒲团",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 66.01,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_107",
      "gameKey": "10_107",
      "name": "火毛团花绣舞筵",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 178.72,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_108",
      "gameKey": "10_108",
      "name": "旧时帘",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 177.65,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_109",
      "gameKey": "10_109",
      "name": "故窗忆·一",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 79.45,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_110",
      "gameKey": "10_110",
      "name": "故窗忆·二",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 68.02,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_35771",
      "gameKey": "5_35771",
      "name": "绿竹墙·套件",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 686.28,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_35773",
      "gameKey": "5_35773",
      "name": "翠泠竹篱·套件",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 330,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_35774",
      "gameKey": "5_35774",
      "name": "杂色竹篱·套件",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 813.69,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_35775",
      "gameKey": "5_35775",
      "name": "青竹篱·套件",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 889.39,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_131",
      "gameKey": "10_131",
      "name": "桐木书灯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 10000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_132",
      "gameKey": "10_132",
      "name": "桐木灯檠",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 888.02,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_133",
      "gameKey": "10_133",
      "name": "荼蘼灯笼",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 999.33,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_134",
      "gameKey": "10_134",
      "name": "细布灯笼",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 666.31,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_135",
      "gameKey": "10_135",
      "name": "悬铜铃灯笼",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 1800.05,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_136",
      "gameKey": "10_136",
      "name": "锡灯笼",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 995,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_137",
      "gameKey": "10_137",
      "name": "长系锡灯笼",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 2100.66,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_139",
      "gameKey": "10_139",
      "name": "板车",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 299.93,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_140",
      "gameKey": "10_140",
      "name": "明霞锦被褥",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 777.93,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_141",
      "gameKey": "10_141",
      "name": "莞草茵席",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 2676.23,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_142",
      "gameKey": "10_142",
      "name": "桑木柜",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 780,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_143",
      "gameKey": "10_143",
      "name": "云石台案",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1125.91,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_145",
      "gameKey": "10_145",
      "name": "雕枋桌",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 888.03,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_146",
      "gameKey": "10_146",
      "name": "铜平脱扶手椅",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1500.83,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_147",
      "gameKey": "10_147",
      "name": "榧木椅",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 3253,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_148",
      "gameKey": "10_148",
      "name": "蕉叶酒胡椅",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 6.46,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_149",
      "gameKey": "10_149",
      "name": "溪山图立屏",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 2435,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_150",
      "gameKey": "10_150",
      "name": "二君子五牒屏",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 2877,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_130",
      "gameKey": "10_130",
      "name": "扁青涂花梨木书灯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 1000.2,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_111",
      "gameKey": "10_111",
      "name": "桐木灯笼",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 70.12,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_112",
      "gameKey": "10_112",
      "name": "木桶·一",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 278,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_113",
      "gameKey": "10_113",
      "name": "篾编竹篮·二",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 11.64,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_114",
      "gameKey": "10_114",
      "name": "赤漆妆奁",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 400,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_115",
      "gameKey": "10_115",
      "name": "古怪坐垫",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 464.5,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_116",
      "gameKey": "10_116",
      "name": "蓝染布卷",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 1,
      "source": "制造",
      "base": 1620.5,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_117",
      "gameKey": "10_117",
      "name": "织锦席",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 2938.22,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_118",
      "gameKey": "10_118",
      "name": "赤漆柜",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 393.57,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_119",
      "gameKey": "10_119",
      "name": "赤漆木几",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 389.5,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_120",
      "gameKey": "10_120",
      "name": "葵草台案",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 140.13,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_121",
      "gameKey": "10_121",
      "name": "葵草坐垫",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 3590.55,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_122",
      "gameKey": "10_122",
      "name": "桑木长凳",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 258.15,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_123",
      "gameKey": "10_123",
      "name": "绮罗人物四牒屏",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 2499,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_124",
      "gameKey": "10_124",
      "name": "彩锦半拢·一",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 1250.44,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_125",
      "gameKey": "10_125",
      "name": "彩锦半拢·二",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 800.03,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_126",
      "gameKey": "10_126",
      "name": "彩锦半拢·三",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 3344.12,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_127",
      "gameKey": "10_127",
      "name": "彩锦半拢·四",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 927.21,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_128",
      "gameKey": "10_128",
      "name": "彩锦半拢·五",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 999.43,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_129",
      "gameKey": "10_129",
      "name": "彩锦半拢·六",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 2,
      "source": "制造",
      "base": 3145.41,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_421",
      "gameKey": "10_421",
      "name": "飒飒黄叶席",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1700,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_427",
      "gameKey": "10_427",
      "name": "原木牌桌",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1663.4,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_429",
      "gameKey": "10_429",
      "name": "主位壸门凳",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 999.91,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_433",
      "gameKey": "10_433",
      "name": "毛竹无脚椅",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3550.66,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_434",
      "gameKey": "10_434",
      "name": "黄杨木椅",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 460.51,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_436",
      "gameKey": "10_436",
      "name": "黄杨立屏",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3976.52,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_437",
      "gameKey": "10_437",
      "name": "曲面黄杨立屏·左",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 4943.31,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_438",
      "gameKey": "10_438",
      "name": "曲面黄杨立屏·右",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1850.11,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_444",
      "gameKey": "10_444",
      "name": "仿官制团花毡",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2377.22,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_446",
      "gameKey": "10_446",
      "name": "丝绸挂幔·一",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2699,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_447",
      "gameKey": "10_447",
      "name": "丝绸挂幔·二",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2293.32,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_450",
      "gameKey": "10_450",
      "name": "秋宵长时",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3575.11,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_469",
      "gameKey": "10_469",
      "name": "云深处",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1999.03,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_470",
      "gameKey": "10_470",
      "name": "三叶红",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1743.79,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_471",
      "gameKey": "10_471",
      "name": "天泽灯笼",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2165.47,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_478",
      "gameKey": "10_478",
      "name": "沧海泪·一",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 4202.07,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_479",
      "gameKey": "10_479",
      "name": "沧海泪·二",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 8888.88,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_490",
      "gameKey": "10_490",
      "name": "遗世仙灯檠",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3280.13,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_492",
      "gameKey": "10_492",
      "name": "赤漆灯联",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2088.77,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_493",
      "gameKey": "10_493",
      "name": "福光临门",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1990.31,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_504",
      "gameKey": "10_504",
      "name": "贡案",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1800.02,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_38127",
      "gameKey": "5_38127",
      "name": "地下室·木质标准包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1360.59,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_38373",
      "gameKey": "5_38373",
      "name": "积木·木质标准包·优",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3651,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_38374",
      "gameKey": "5_38374",
      "name": "积木·木质标准补充包·优",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1220.66,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_38927",
      "gameKey": "5_38927",
      "name": "驯兽密语笺",
      "category": "material",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 5.25,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_671",
      "gameKey": "10_671",
      "name": "红木矮柜",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 550.11,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_672",
      "gameKey": "10_672",
      "name": "红日升山竹木几",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2157.51,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_673",
      "gameKey": "10_673",
      "name": "夕暮流云椅",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 400.16,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_674",
      "gameKey": "10_674",
      "name": "祥云纹水蓝纱屏",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1418.55,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_675",
      "gameKey": "10_675",
      "name": "靛蓝麻布毯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 447.95,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_676",
      "gameKey": "10_676",
      "name": "驼绒绣毯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 810.52,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_677",
      "gameKey": "10_677",
      "name": "方正书灯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1639.72,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_678",
      "gameKey": "10_678",
      "name": "纹竹灯笼",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1222.51,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_679",
      "gameKey": "10_679",
      "name": "点梅灯笼",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1080.01,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_680",
      "gameKey": "10_680",
      "name": "红木凤头三叠灯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1266.71,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_681",
      "gameKey": "10_681",
      "name": "故纸堆",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 380.33,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_682",
      "gameKey": "10_682",
      "name": "望南屏图",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1766.22,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_683",
      "gameKey": "10_683",
      "name": "飞瀑图",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1222.9,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_684",
      "gameKey": "10_684",
      "name": "竹排庭灯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1960,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_685",
      "gameKey": "10_685",
      "name": "雕花仿楼灯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 2666.63,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_686",
      "gameKey": "10_686",
      "name": "红陶炉",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 938.53,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_957",
      "gameKey": "10_957",
      "name": "燃木庭灯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 680.05,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1082",
      "gameKey": "10_1082",
      "name": "木制花池架",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 485,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1083",
      "gameKey": "10_1083",
      "name": "碧海锦帘",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 510,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1084",
      "gameKey": "10_1084",
      "name": "承流云锦帘",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 2900,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1085",
      "gameKey": "10_1085",
      "name": "旧铡刀",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 444.11,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1086",
      "gameKey": "10_1086",
      "name": "迷沼枯藤·一",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 444.91,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1087",
      "gameKey": "10_1087",
      "name": "迷沼枯藤·二",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 490.23,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1088",
      "gameKey": "10_1088",
      "name": "迷沼枯藤·三",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 587.11,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1089",
      "gameKey": "10_1089",
      "name": "迷沼枯藤·四",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 3388.03,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1090",
      "gameKey": "10_1090",
      "name": "迷沼枯藤·五",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 3385.55,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1277",
      "gameKey": "10_1277",
      "name": "匾额·古董",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 355,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1278",
      "gameKey": "10_1278",
      "name": "匾额·书院",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 355,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1279",
      "gameKey": "10_1279",
      "name": "匾额·书库",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 355,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1280",
      "gameKey": "10_1280",
      "name": "匾额·钱庄",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 355,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_687",
      "gameKey": "10_687",
      "name": "木檐旧立牌",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1795.77,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_688",
      "gameKey": "10_688",
      "name": "新竹小架",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 888.91,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_943",
      "gameKey": "10_943",
      "name": "悠然自得床",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 670.21,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_944",
      "gameKey": "10_944",
      "name": "明棠灯笼",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 370.05,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_945",
      "gameKey": "10_945",
      "name": "自华屏",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1098.93,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_946",
      "gameKey": "10_946",
      "name": "一线牵幔",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 555,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_947",
      "gameKey": "10_947",
      "name": "简素台",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 811.86,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_949",
      "gameKey": "10_949",
      "name": "简素摆灯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 822.21,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_950",
      "gameKey": "10_950",
      "name": "伴茶碟",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 227.63,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_951",
      "gameKey": "10_951",
      "name": "封螯盏",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 399.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_952",
      "gameKey": "10_952",
      "name": "方纹纱格挂落·二",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3297.23,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_953",
      "gameKey": "10_953",
      "name": "榉木转角柜",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2299.21,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_954",
      "gameKey": "10_954",
      "name": "锦葵和露",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1125.76,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_955",
      "gameKey": "10_955",
      "name": "幽华一枝岚",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 999.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_956",
      "gameKey": "10_956",
      "name": "簇篷庭灯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 888,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1570",
      "gameKey": "10_1570",
      "name": "半日归园",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 440.01,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1571",
      "gameKey": "10_1571",
      "name": "玲珑多宝赤漆柜·一",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 926.43,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1572",
      "gameKey": "10_1572",
      "name": "玲珑多宝赤漆柜·二",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1040.31,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1573",
      "gameKey": "10_1573",
      "name": "素皎瓷器·一",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 662.82,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1574",
      "gameKey": "10_1574",
      "name": "素皎瓷器·二",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 400,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1575",
      "gameKey": "10_1575",
      "name": "素皎瓷器·三",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 340.88,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1576",
      "gameKey": "10_1576",
      "name": "素皎瓷器·四",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 499.24,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1577",
      "gameKey": "10_1577",
      "name": "素皎瓷器·五",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 499.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1578",
      "gameKey": "10_1578",
      "name": "素皎瓷器·六",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 499.98,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1587",
      "gameKey": "10_1587",
      "name": "菡萏池灯·四",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 399,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1605",
      "gameKey": "10_1605",
      "name": "黑山冥蛇·一",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 628.15,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1606",
      "gameKey": "10_1606",
      "name": "黑山冥蛇·二",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 3380,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1607",
      "gameKey": "10_1607",
      "name": "黑山冥蛇·三",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3201.12,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1772",
      "gameKey": "10_1772",
      "name": "章草",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2666.43,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1773",
      "gameKey": "10_1773",
      "name": "偶作",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2221.01,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1774",
      "gameKey": "10_1774",
      "name": "清漆矮柜",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 9693.02,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1775",
      "gameKey": "10_1775",
      "name": "清漆素纹架",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2152.66,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1776",
      "gameKey": "10_1776",
      "name": "清漆博古架",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2856.42,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1777",
      "gameKey": "10_1777",
      "name": "夏风晚荷架",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3987.73,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1282",
      "gameKey": "10_1282",
      "name": "招牌·马商",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 499.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1283",
      "gameKey": "10_1283",
      "name": "招牌·铁匠",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 499.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1284",
      "gameKey": "10_1284",
      "name": "招牌·钱庄",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 499.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1285",
      "gameKey": "10_1285",
      "name": "招牌·药店",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 499.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1286",
      "gameKey": "10_1286",
      "name": "招牌·茶馆",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 499.88,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1477",
      "gameKey": "10_1477",
      "name": "武器架·展开",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 487.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1453",
      "gameKey": "10_1453",
      "name": "缘东窗",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 399,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1454",
      "gameKey": "10_1454",
      "name": "香辞·红",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 27.24,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1455",
      "gameKey": "10_1455",
      "name": "香辞·白",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 27.59,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1456",
      "gameKey": "10_1456",
      "name": "香辞·粉",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 28.98,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1457",
      "gameKey": "10_1457",
      "name": "香辞·紫",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 65.97,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1458",
      "gameKey": "10_1458",
      "name": "香辞·蓝",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 35.34,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1459",
      "gameKey": "10_1459",
      "name": "声声慢",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2281.3,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1460",
      "gameKey": "10_1460",
      "name": "松风寒",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2205.83,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1461",
      "gameKey": "10_1461",
      "name": "梧桐月",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 699.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1462",
      "gameKey": "10_1462",
      "name": "望春风",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 699.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1463",
      "gameKey": "10_1463",
      "name": "飞骏庭灯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 699,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1464",
      "gameKey": "10_1464",
      "name": "悬壶问世",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 699.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1465",
      "gameKey": "10_1465",
      "name": "香料鹿车",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 665.16,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2036",
      "gameKey": "10_2036",
      "name": "铜雕踩球对狮·左",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1436,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2097",
      "gameKey": "10_2097",
      "name": "双层杂木架",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 797.77,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2098",
      "gameKey": "10_2098",
      "name": "三层杂木架",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 789.71,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2099",
      "gameKey": "10_2099",
      "name": "杂木长架",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 817.77,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2100",
      "gameKey": "10_2100",
      "name": "木桁架",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 3200.02,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2101",
      "gameKey": "10_2101",
      "name": "绿叶红荷",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 275.55,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2102",
      "gameKey": "10_2102",
      "name": "田田莲叶·一",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 334.03,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2103",
      "gameKey": "10_2103",
      "name": "田田莲叶·二",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 275.66,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2104",
      "gameKey": "10_2104",
      "name": "菡萏香莲",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 244.01,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2105",
      "gameKey": "10_2105",
      "name": "芰荷含苞",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 298.82,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2106",
      "gameKey": "10_2106",
      "name": "独支莲叶·一",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 239.82,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2107",
      "gameKey": "10_2107",
      "name": "独支莲叶·二",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 222.03,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2230",
      "gameKey": "10_2230",
      "name": "暮春落花·二",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 254.55,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2231",
      "gameKey": "10_2231",
      "name": "暮春落花·三",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 249.91,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2232",
      "gameKey": "10_2232",
      "name": "暮春落花·四",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 245.03,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1780",
      "gameKey": "10_1780",
      "name": "絮语飘铃",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 470.41,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1879",
      "gameKey": "10_1879",
      "name": "绀云霞照毯",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1553.32,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1895",
      "gameKey": "10_1895",
      "name": "槿花茵·二",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 121.66,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1896",
      "gameKey": "10_1896",
      "name": "槿花茵·三",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 90.23,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1897",
      "gameKey": "10_1897",
      "name": "槿花茵·四",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 74.91,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1898",
      "gameKey": "10_1898",
      "name": "槿花茵·五",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 111.22,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_1881",
      "gameKey": "10_1881",
      "name": "彩饰宝幢",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1300.45,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2029",
      "gameKey": "10_2029",
      "name": "飞燕纸鸢",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3100.13,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2030",
      "gameKey": "10_2030",
      "name": "要努力纸鸢",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 3398.66,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2031",
      "gameKey": "10_2031",
      "name": "大眼萌纸鸢",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 694.55,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2032",
      "gameKey": "10_2032",
      "name": "刚买的纸鸢",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 397.73,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2033",
      "gameKey": "10_2033",
      "name": "一串纸鸢",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 399.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2035",
      "gameKey": "10_2035",
      "name": "大满格",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1300.55,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2233",
      "gameKey": "10_2233",
      "name": "暮春落花·五",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 288.02,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2234",
      "gameKey": "10_2234",
      "name": "报春花落·一",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 248.43,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2235",
      "gameKey": "10_2235",
      "name": "报春花落·二",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 245.62,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2236",
      "gameKey": "10_2236",
      "name": "报春花落·三",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 254.21,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2237",
      "gameKey": "10_2237",
      "name": "报春花落·四",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 242.51,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2238",
      "gameKey": "10_2238",
      "name": "报春花落·五",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 200.22,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2242",
      "gameKey": "10_2242",
      "name": "云雷槽纹方柱",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 1982.23,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2243",
      "gameKey": "10_2243",
      "name": "兽座槽纹圆柱",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2255.22,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_10_2244",
      "gameKey": "10_2244",
      "name": "云纹莲座圆柱",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 4,
      "source": "制造",
      "base": 2264.55,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87875",
      "gameKey": "5_87875",
      "name": "拼布灰7补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 449.94,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87874",
      "gameKey": "5_87874",
      "name": "拼布灰5补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 333.73,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87873",
      "gameKey": "5_87873",
      "name": "拼布灰4补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 447.75,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87872",
      "gameKey": "5_87872",
      "name": "拼布灰3补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 599.93,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87871",
      "gameKey": "5_87871",
      "name": "拼布灰2补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 409.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87870",
      "gameKey": "5_87870",
      "name": "拼布灰1补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 380.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87869",
      "gameKey": "5_87869",
      "name": "拼布褐13补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 580.54,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87868",
      "gameKey": "5_87868",
      "name": "拼布褐9补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 570.4,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87867",
      "gameKey": "5_87867",
      "name": "拼布褐8补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 500.01,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87866",
      "gameKey": "5_87866",
      "name": "拼布褐7补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 700.83,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87865",
      "gameKey": "5_87865",
      "name": "拼布褐5补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 429.63,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87864",
      "gameKey": "5_87864",
      "name": "拼布褐3补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 550.45,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87863",
      "gameKey": "5_87863",
      "name": "拼布褐2补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 644.53,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87862",
      "gameKey": "5_87862",
      "name": "拼布褐1补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 580.2,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87861",
      "gameKey": "5_87861",
      "name": "拼布红13补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 500,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87860",
      "gameKey": "5_87860",
      "name": "拼布红10补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 600.33,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87859",
      "gameKey": "5_87859",
      "name": "拼布红8补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 500,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87858",
      "gameKey": "5_87858",
      "name": "拼布红7补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 800.69,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87857",
      "gameKey": "5_87857",
      "name": "拼布红5补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 500,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87856",
      "gameKey": "5_87856",
      "name": "拼布粉13补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 570,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87855",
      "gameKey": "5_87855",
      "name": "拼布粉12补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 500,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87854",
      "gameKey": "5_87854",
      "name": "拼布粉8补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 2280.9,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87853",
      "gameKey": "5_87853",
      "name": "拼布粉7补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 600.45,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87852",
      "gameKey": "5_87852",
      "name": "拼布粉5补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 2200.15,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87851",
      "gameKey": "5_87851",
      "name": "拼布粉4补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 580.52,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87850",
      "gameKey": "5_87850",
      "name": "拼布粉3补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 545.5,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87849",
      "gameKey": "5_87849",
      "name": "拼布粉2补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 570.53,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87848",
      "gameKey": "5_87848",
      "name": "拼布粉1补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 580.53,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87847",
      "gameKey": "5_87847",
      "name": "拼布紫21补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 570.15,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87846",
      "gameKey": "5_87846",
      "name": "拼布紫20补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 980.13,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87845",
      "gameKey": "5_87845",
      "name": "拼布紫19补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 400.48,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87844",
      "gameKey": "5_87844",
      "name": "拼布紫18补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 1198,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87843",
      "gameKey": "5_87843",
      "name": "拼布紫16补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 580.1,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87842",
      "gameKey": "5_87842",
      "name": "拼布紫15补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 580,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87841",
      "gameKey": "5_87841",
      "name": "拼布紫14补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 639.18,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87840",
      "gameKey": "5_87840",
      "name": "拼布紫13补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 599.93,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87839",
      "gameKey": "5_87839",
      "name": "拼布紫12补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 943.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87838",
      "gameKey": "5_87838",
      "name": "拼布紫11补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 600.05,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87837",
      "gameKey": "5_87837",
      "name": "拼布紫9补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 659.16,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87836",
      "gameKey": "5_87836",
      "name": "拼布紫8补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 800.58,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87835",
      "gameKey": "5_87835",
      "name": "拼布紫7补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 800.4,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87834",
      "gameKey": "5_87834",
      "name": "拼布紫6补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 600.05,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87833",
      "gameKey": "5_87833",
      "name": "拼布紫3补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 565,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87832",
      "gameKey": "5_87832",
      "name": "拼布紫2补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 697.43,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87831",
      "gameKey": "5_87831",
      "name": "拼布蓝16补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 258.27,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87830",
      "gameKey": "5_87830",
      "name": "拼布蓝13补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 600.36,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87829",
      "gameKey": "5_87829",
      "name": "拼布蓝11补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 450,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87828",
      "gameKey": "5_87828",
      "name": "拼布蓝10补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 700.35,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87827",
      "gameKey": "5_87827",
      "name": "拼布蓝8补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 560.33,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87826",
      "gameKey": "5_87826",
      "name": "拼布蓝7补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 555,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87825",
      "gameKey": "5_87825",
      "name": "拼布蓝6补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 400,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87824",
      "gameKey": "5_87824",
      "name": "拼布蓝5补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 580,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87823",
      "gameKey": "5_87823",
      "name": "拼布蓝3补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 600.17,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87822",
      "gameKey": "5_87822",
      "name": "拼布蓝2补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 379.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87821",
      "gameKey": "5_87821",
      "name": "拼布绿20补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 520.19,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87820",
      "gameKey": "5_87820",
      "name": "拼布绿19补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 500.21,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87819",
      "gameKey": "5_87819",
      "name": "拼布绿18补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 700.64,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87818",
      "gameKey": "5_87818",
      "name": "拼布绿17补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 560.32,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87817",
      "gameKey": "5_87817",
      "name": "拼布绿14补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 980.89,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87816",
      "gameKey": "5_87816",
      "name": "拼布绿12补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 480.03,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87815",
      "gameKey": "5_87815",
      "name": "拼布绿10补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 580.86,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87814",
      "gameKey": "5_87814",
      "name": "拼布绿8补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 450.42,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87813",
      "gameKey": "5_87813",
      "name": "拼布绿7补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 750,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87812",
      "gameKey": "5_87812",
      "name": "拼布绿5补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 800.27,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87811",
      "gameKey": "5_87811",
      "name": "拼布绿3补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 950,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87810",
      "gameKey": "5_87810",
      "name": "拼布黄13补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 580,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87809",
      "gameKey": "5_87809",
      "name": "拼布黄11补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 796,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87808",
      "gameKey": "5_87808",
      "name": "拼布黄10补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 695.45,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87807",
      "gameKey": "5_87807",
      "name": "拼布黄7补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 600.05,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87806",
      "gameKey": "5_87806",
      "name": "拼布黄6补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 520,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87805",
      "gameKey": "5_87805",
      "name": "拼布黄4补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 524.18,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_87804",
      "gameKey": "5_87804",
      "name": "拼布黄3补充包",
      "category": "homeland",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 693,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_90212",
      "gameKey": "5_90212",
      "name": "黑山伪装",
      "category": "other",
      "life": false,
      "kind": "product",
      "skillId": "",
      "tier": 3,
      "source": "制造",
      "base": 152.38,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31983",
      "gameKey": "5_31983",
      "name": "青菜",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "pengren",
      "tier": 1,
      "source": "交易行",
      "base": 0.69,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_1830",
      "gameKey": "5_1830",
      "name": "郎官清",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "pengren",
      "tier": 2,
      "source": "交易行",
      "base": 12.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31975",
      "gameKey": "5_31975",
      "name": "白糖",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "pengren",
      "tier": 1,
      "source": "交易行",
      "base": 0.66,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_1832",
      "gameKey": "5_1832",
      "name": "富水",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "pengren",
      "tier": 3,
      "source": "交易行",
      "base": 9995,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31979",
      "gameKey": "5_31979",
      "name": "青瓜",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "pengren",
      "tier": 1,
      "source": "交易行",
      "base": 0.61,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31981",
      "gameKey": "5_31981",
      "name": "红萝卜",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "pengren",
      "tier": 1,
      "source": "交易行",
      "base": 0.39,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31971",
      "gameKey": "5_31971",
      "name": "莲藕",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "pengren",
      "tier": 1,
      "source": "交易行",
      "base": 0.69,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_32007",
      "gameKey": "5_32007",
      "name": "黄酒",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "pengren",
      "tier": 1,
      "source": "交易行",
      "base": 0.66,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_32008",
      "gameKey": "5_32008",
      "name": "秋露白",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "pengren",
      "tier": 1,
      "source": "交易行",
      "base": 5,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_32010",
      "gameKey": "5_32010",
      "name": "土窟春",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "pengren",
      "tier": 1,
      "source": "交易行",
      "base": 1,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_32011",
      "gameKey": "5_32011",
      "name": "新丰酒",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "pengren",
      "tier": 1,
      "source": "交易行",
      "base": 0.66,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_32012",
      "gameKey": "5_32012",
      "name": "若下",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "pengren",
      "tier": 1,
      "source": "交易行",
      "base": 5,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31980",
      "gameKey": "5_31980",
      "name": "粟米",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "pengren",
      "tier": 1,
      "source": "交易行",
      "base": 0.63,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_31982",
      "gameKey": "5_31982",
      "name": "蒜苗",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "pengren",
      "tier": 1,
      "source": "交易行",
      "base": 0.66,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_34184",
      "gameKey": "5_34184",
      "name": "连金泥",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 4,
      "source": "交易行",
      "base": 2.9,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_35786",
      "gameKey": "5_35786",
      "name": "观日玉",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 4,
      "source": "交易行",
      "base": 2,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_36491",
      "gameKey": "5_36491",
      "name": "流波玉",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 4,
      "source": "交易行",
      "base": 2.33,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_39235",
      "gameKey": "5_39235",
      "name": "五元砂",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 4,
      "source": "交易行",
      "base": 4,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_41556",
      "gameKey": "5_41556",
      "name": "雷墨砂",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 4,
      "source": "交易行",
      "base": 0.99,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_44402",
      "gameKey": "5_44402",
      "name": "龙堂砂",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 4,
      "source": "交易行",
      "base": 0.49,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_47758",
      "gameKey": "5_47758",
      "name": "星汉砂",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 4,
      "source": "交易行",
      "base": 2.88,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_50736",
      "gameKey": "5_50736",
      "name": "玄黄砂",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 4,
      "source": "交易行",
      "base": 15,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_54059",
      "gameKey": "5_54059",
      "name": "泣麟砂",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 4,
      "source": "交易行",
      "base": 1.22,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_68121",
      "gameKey": "5_68121",
      "name": "龙朔砂",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 4,
      "source": "交易行",
      "base": 20000,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_71402",
      "gameKey": "5_71402",
      "name": "阳燧珠",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 4,
      "source": "交易行",
      "base": 6.66,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_78164",
      "gameKey": "5_78164",
      "name": "玉龙子",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 4,
      "source": "交易行",
      "base": 9.77,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_81662",
      "gameKey": "5_81662",
      "name": "天山碧髓",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 4,
      "source": "交易行",
      "base": 1.15,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_85795",
      "gameKey": "5_85795",
      "name": "阆风炎魄",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 4,
      "source": "交易行",
      "base": 1500.5,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_40562",
      "gameKey": "5_40562",
      "name": "砭石",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "zhiyao",
      "tier": 3,
      "source": "交易行",
      "base": 50,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_6250",
      "gameKey": "5_6250",
      "name": "锡制钥匙模",
      "category": "treasure",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 1,
      "source": "交易行",
      "base": 0.66,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_6251",
      "gameKey": "5_6251",
      "name": "精铁钥匙模",
      "category": "treasure",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 1,
      "source": "交易行",
      "base": 1.95,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_10030",
      "gameKey": "5_10030",
      "name": "鎏金钥匙模",
      "category": "treasure",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 1,
      "source": "交易行",
      "base": 12.93,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_35780",
      "gameKey": "5_35780",
      "name": "密陀油",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 2,
      "source": "交易行",
      "base": 11.11,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_2871",
      "gameKey": "5_2871",
      "name": "五彩墨",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 2,
      "source": "交易行",
      "base": 2.28,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_3573",
      "gameKey": "5_3573",
      "name": "水纹纸",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 1,
      "source": "交易行",
      "base": 0.3,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_3843",
      "gameKey": "5_3843",
      "name": "徽墨",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 2,
      "source": "交易行",
      "base": 1.35,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_3574",
      "gameKey": "5_3574",
      "name": "浣花笺",
      "category": "material",
      "life": false,
      "kind": "material",
      "skillId": "",
      "tier": 2,
      "source": "交易行",
      "base": 0.41,
      "priceSource": "auction",
      "verified": true,
      "origin": "JX3BOX 行情目录 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_x_5_32009",
      "gameKey": "5_32009",
      "name": "干和",
      "category": "material",
      "life": true,
      "kind": "material",
      "skillId": "pengren",
      "tier": 1,
      "source": "交易行",
      "base": 0,
      "verified": true,
      "origin": "JX3BOX 烹饪配方 · 2026-11-22",
      "custom": false
    }
  ],
  "recipes": [
    {
      "id": "m_tailoring_1480",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元星平衫",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "xuan_yuan_shan",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "fengwangjiang",
          "qty": 10
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "qicaixian",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1486",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元星平鞋",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "xuan_yuan_xie",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "fengwangjiang",
          "qty": 10
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "qicaixian",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1492",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元星平护腕",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "xuan_yuan_wan",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "fengwangjiang",
          "qty": 10
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "qicaixian",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1384",
      "kind": "craft",
      "skillId": "fengren",
      "name": "风语·衣·绣（气血）",
      "level": 30,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "fengyu_yi",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30852",
          "qty": 5
        },
        {
          "item": "m_m_5_30853",
          "qty": 5
        },
        {
          "item": "m_m_5_30828",
          "qty": 10
        },
        {
          "item": "m_m_5_89165",
          "qty": 10
        },
        {
          "item": "m_m_5_32000",
          "qty": 20
        }
      ],
      "note": "刺绣 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_519",
      "kind": "craft",
      "skillId": "fengren",
      "name": "挂件包·背部",
      "level": 1,
      "tier": 3,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "guajian_bei",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "baihua_bu",
          "qty": 1
        },
        {
          "item": "bairanxian",
          "qty": 2
        },
        {
          "item": "m_m_5_32000",
          "qty": 5
        }
      ],
      "note": "背包 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_520",
      "kind": "craft",
      "skillId": "fengren",
      "name": "挂件包·腰部",
      "level": 1,
      "tier": 3,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "guajian_yao",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "shuran_bu",
          "qty": 1
        },
        {
          "item": "bairanxian",
          "qty": 2
        },
        {
          "item": "m_m_5_32001",
          "qty": 5
        }
      ],
      "note": "背包 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_694",
      "kind": "craft",
      "skillId": "fengren",
      "name": "蜀染布包",
      "level": 14,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "shuran_bag",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "shuran_bu",
          "qty": 1
        },
        {
          "item": "m_m_5_10173",
          "qty": 1
        },
        {
          "item": "bairanxian",
          "qty": 3
        }
      ],
      "note": "背包 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_1497",
      "kind": "craft",
      "skillId": "fengren",
      "name": "锦缝春山囊",
      "level": 50,
      "tier": 4,
      "energy": 150,
      "fee": 0,
      "outputs": [
        {
          "item": "jinfeng_bag",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "shuran_bu",
          "qty": 10
        },
        {
          "item": "wuseshi",
          "qty": 10
        },
        {
          "item": "m_m_5_30856",
          "qty": 6
        },
        {
          "item": "m_m_5_30855",
          "qty": 6
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1432",
      "kind": "craft",
      "skillId": "fengren",
      "name": "隔音帐",
      "level": 10,
      "tier": 4,
      "energy": 100,
      "fee": 0,
      "outputs": [
        {
          "item": "geyin_zhang",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_10173",
          "qty": 4
        },
        {
          "item": "m_m_5_30852",
          "qty": 2
        },
        {
          "item": "bairanxian",
          "qty": 10
        }
      ],
      "note": "制品 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_1289",
      "kind": "craft",
      "skillId": "fengren",
      "name": "七彩线",
      "level": 9,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "qicaixian",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89298",
          "qty": 5
        },
        {
          "item": "m_m_5_30679",
          "qty": 2
        },
        {
          "item": "m_m_5_10173",
          "qty": 1
        },
        {
          "item": "bairanxian",
          "qty": 10
        },
        {
          "item": "m_m_5_32004",
          "qty": 10
        }
      ],
      "note": "制品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_1286",
      "kind": "craft",
      "skillId": "fengren",
      "name": "蜀染布",
      "level": 1,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "shuran_bu",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89298",
          "qty": 5
        },
        {
          "item": "m_m_5_30847",
          "qty": 2
        },
        {
          "item": "m_m_5_10173",
          "qty": 1
        },
        {
          "item": "bairanxian",
          "qty": 10
        },
        {
          "item": "m_m_5_32001",
          "qty": 10
        }
      ],
      "note": "制品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_1285",
      "kind": "craft",
      "skillId": "fengren",
      "name": "百花布",
      "level": 1,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "baihua_bu",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89298",
          "qty": 5
        },
        {
          "item": "m_m_5_30846",
          "qty": 2
        },
        {
          "item": "m_m_5_10173",
          "qty": 1
        },
        {
          "item": "bairanxian",
          "qty": 10
        },
        {
          "item": "m_m_5_32000",
          "qty": 10
        }
      ],
      "note": "制品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_1288",
      "kind": "craft",
      "skillId": "fengren",
      "name": "银丝缎",
      "level": 8,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "yinsi_duan",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89298",
          "qty": 5
        },
        {
          "item": "m_m_5_30828",
          "qty": 2
        },
        {
          "item": "m_m_5_10173",
          "qty": 1
        },
        {
          "item": "bairanxian",
          "qty": 10
        },
        {
          "item": "m_m_5_32003",
          "qty": 10
        }
      ],
      "note": "制品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_1287",
      "kind": "craft",
      "skillId": "fengren",
      "name": "五色石",
      "level": 7,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "wuseshi",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89298",
          "qty": 5
        },
        {
          "item": "m_m_5_30848",
          "qty": 2
        },
        {
          "item": "m_m_5_10173",
          "qty": 1
        },
        {
          "item": "bairanxian",
          "qty": 10
        },
        {
          "item": "m_m_5_32002",
          "qty": 10
        }
      ],
      "note": "制品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_1478",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元木声衫",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_7_112589",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 10
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "wuseshi",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1479",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元松绿衫",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_7_112588",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30853",
          "qty": 10
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "yinsi_duan",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1222",
      "kind": "craft",
      "skillId": "fengren",
      "name": "绝世上衣·【寒】",
      "level": 9,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_31231",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_31397",
          "qty": 1
        },
        {
          "item": "m_m_5_30855",
          "qty": 10
        },
        {
          "item": "m_m_5_30847",
          "qty": 20
        },
        {
          "item": "wuseshi",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "上衣 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_1446",
      "kind": "craft",
      "skillId": "fengren",
      "name": "苍生·蜀锦绣·腕（身法）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89433",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89447",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30855",
          "qty": 6
        },
        {
          "item": "m_m_5_30853",
          "qty": 5
        },
        {
          "item": "m_m_5_30850",
          "qty": 10
        },
        {
          "item": "yinsi_duan",
          "qty": 10
        },
        {
          "item": "m_m_5_32003",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1448",
      "kind": "craft",
      "skillId": "fengren",
      "name": "苍生·蜀锦绣·腕（力道）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89435",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89449",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30856",
          "qty": 6
        },
        {
          "item": "m_m_5_30855",
          "qty": 5
        },
        {
          "item": "m_m_5_30845",
          "qty": 10
        },
        {
          "item": "qicaixian",
          "qty": 10
        },
        {
          "item": "m_m_5_32004",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1236",
      "kind": "craft",
      "skillId": "fengren",
      "name": "寻踪觅宝·护腕",
      "level": 15,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_31253",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30848",
          "qty": 1
        },
        {
          "item": "yinsi_duan",
          "qty": 1
        },
        {
          "item": "bairanxian",
          "qty": 10
        },
        {
          "item": "m_m_5_32001",
          "qty": 20
        }
      ],
      "note": "刺绣 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_1493",
      "kind": "craft",
      "skillId": "fengren",
      "name": "同袍营幡",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "tongpao_fan",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "baihua_bu",
          "qty": 6
        },
        {
          "item": "shoupijiao",
          "qty": 4
        },
        {
          "item": "m_m_5_30844",
          "qty": 10
        },
        {
          "item": "m_m_5_89165",
          "qty": 6
        },
        {
          "item": "m_m_5_89166",
          "qty": 2
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1498",
      "kind": "craft",
      "skillId": "fengren",
      "name": "璧·苍生",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89568",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 10
        },
        {
          "item": "m_m_5_30828",
          "qty": 20
        },
        {
          "item": "qicaixian",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1482",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元烽火鞋",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_7_112569",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.7600002288818359
        },
        {
          "item": "m_x_7_112792",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112793_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112794_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_114862_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114863_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114864",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30853",
          "qty": 10
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "yinsi_duan",
          "qty": 20
        },
        {
          "item": "m_m_5_90338",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1481",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元赤地鞋",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_7_112568",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.7600002288818359
        },
        {
          "item": "m_x_7_112789",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112790_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112791_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_114859_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114860_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114861",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 10
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "wuseshi",
          "qty": 20
        },
        {
          "item": "m_m_5_90338",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1230",
      "kind": "craft",
      "skillId": "fengren",
      "name": "绝世鞋子·【寒】",
      "level": 9,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_31239",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_31397",
          "qty": 1
        },
        {
          "item": "m_m_5_30853",
          "qty": 10
        },
        {
          "item": "m_m_5_30828",
          "qty": 20
        },
        {
          "item": "qicaixian",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "鞋 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_1487",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元赤地护腕",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_7_112556",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 10
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "wuseshi",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1488",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元烽火护腕",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_7_112557",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30853",
          "qty": 10
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "yinsi_duan",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1226",
      "kind": "craft",
      "skillId": "fengren",
      "name": "绝世护腕·【寒】",
      "level": 9,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_31235",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_31397",
          "qty": 1
        },
        {
          "item": "m_m_5_30852",
          "qty": 10
        },
        {
          "item": "m_m_5_30848",
          "qty": 20
        },
        {
          "item": "yinsi_duan",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "护手 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_1495",
      "kind": "craft",
      "skillId": "fengren",
      "name": "驾驾伪装",
      "level": 45,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_90210",
          "qty": 8,
          "qtyMin": 7,
          "qtyMax": 9
        }
      ],
      "materials": [
        {
          "item": "m_m_5_35718",
          "qty": 2
        },
        {
          "item": "m_m_5_35719",
          "qty": 2
        },
        {
          "item": "m_m_5_30873",
          "qty": 4
        }
      ],
      "note": "其他 · JX3BOX 当前版本配方 · 产出 7~9",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_1494",
      "kind": "craft",
      "skillId": "fengren",
      "name": "哼唧伪装",
      "level": 35,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_90205",
          "qty": 8,
          "qtyMin": 7,
          "qtyMax": 9
        }
      ],
      "materials": [
        {
          "item": "m_m_5_35718",
          "qty": 2
        },
        {
          "item": "m_m_5_35719",
          "qty": 2
        },
        {
          "item": "m_m_5_30873",
          "qty": 4
        }
      ],
      "note": "其他 · JX3BOX 当前版本配方 · 产出 7~9",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_13",
      "kind": "craft",
      "skillId": "fengren",
      "name": "灯笼",
      "level": 1,
      "tier": 1,
      "energy": 100,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_8_614",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "baihua_bu",
          "qty": 5
        },
        {
          "item": "m_m_5_10173",
          "qty": 5
        },
        {
          "item": "m_m_5_32002",
          "qty": 10
        }
      ],
      "note": "其他 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_183",
      "kind": "craft",
      "skillId": "fengren",
      "name": "山水刺绣手绢",
      "level": 11,
      "tier": 2,
      "energy": 27,
      "fee": 0,
      "outputs": [
        {
          "item": "shanshui_juan",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "wuseshi",
          "qty": 2
        },
        {
          "item": "bairanxian",
          "qty": 8
        },
        {
          "item": "m_m_5_32004",
          "qty": 20
        }
      ],
      "note": "礼品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_143",
      "kind": "craft",
      "skillId": "fengren",
      "name": "刺绣手绢",
      "level": 10,
      "tier": 2,
      "energy": 21,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_3819",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "qicaixian",
          "qty": 1
        },
        {
          "item": "bairanxian",
          "qty": 8
        },
        {
          "item": "m_m_5_32001",
          "qty": 20
        }
      ],
      "note": "礼品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_9",
      "kind": "craft",
      "skillId": "fengren",
      "name": "小香包",
      "level": 1,
      "tier": 1,
      "energy": 6,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_3779",
          "qty": 5,
          "qtyMin": 4,
          "qtyMax": 6
        }
      ],
      "materials": [
        {
          "item": "baihua_bu",
          "qty": 1
        },
        {
          "item": "bairanxian",
          "qty": 2
        },
        {
          "item": "m_m_5_32000",
          "qty": 5
        }
      ],
      "note": "礼品 · JX3BOX 当前版本配方 · 产出 4~6",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_1437",
      "kind": "craft",
      "skillId": "fengren",
      "name": "彩缕花绫包",
      "level": 30,
      "tier": 3,
      "energy": 150,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_8_36148",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "shuran_bu",
          "qty": 10
        },
        {
          "item": "baihua_bu",
          "qty": 10
        },
        {
          "item": "m_m_5_30852",
          "qty": 6
        },
        {
          "item": "m_m_5_30853",
          "qty": 6
        }
      ],
      "note": "背包 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_19",
      "kind": "craft",
      "skillId": "fengren",
      "name": "棉布包",
      "level": 2,
      "tier": 1,
      "energy": 15,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_8_19",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32000",
          "qty": 5
        },
        {
          "item": "m_m_5_32003",
          "qty": 5
        }
      ],
      "note": "背包 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_1474",
      "kind": "craft",
      "skillId": "fengren",
      "name": "苍生·河洛纹·鞋（跑速）",
      "level": 46,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89475",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "shoupijiao",
          "qty": 5
        },
        {
          "item": "wuseshi",
          "qty": 5
        },
        {
          "item": "bairanxian",
          "qty": 10
        },
        {
          "item": "m_m_5_32002",
          "qty": 20
        }
      ],
      "note": "印染 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_1473",
      "kind": "craft",
      "skillId": "fengren",
      "name": "苍生·河洛纹·衣（御劲）",
      "level": 44,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89474",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "shoupijiao",
          "qty": 5
        },
        {
          "item": "yinsi_duan",
          "qty": 5
        },
        {
          "item": "bairanxian",
          "qty": 10
        },
        {
          "item": "m_m_5_32003",
          "qty": 20
        }
      ],
      "note": "印染 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_tailoring_146",
      "kind": "craft",
      "skillId": "fengren",
      "name": "丹青染布画",
      "level": 10,
      "tier": 2,
      "energy": 21,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_3820",
          "qty": 5,
          "qtyMin": 4,
          "qtyMax": 6
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89165",
          "qty": 1
        },
        {
          "item": "bairanxian",
          "qty": 8
        },
        {
          "item": "m_m_5_32001",
          "qty": 20
        }
      ],
      "note": "印染 · JX3BOX 当前版本配方 · 产出 4~6",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_cooking_417",
      "kind": "craft",
      "skillId": "pengren",
      "name": "百炼水煮鱼",
      "level": 20,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "shuizhuyu",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30827",
          "qty": 20
        },
        {
          "item": "m_m_5_89970",
          "qty": 15
        },
        {
          "item": "m_m_5_32014",
          "qty": 1
        },
        {
          "item": "m_m_5_31978",
          "qty": 20
        },
        {
          "item": "m_m_5_31985",
          "qty": 20
        }
      ],
      "note": "烹饪 · 20级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_418",
      "kind": "craft",
      "skillId": "pengren",
      "name": "路菜",
      "level": 1,
      "tier": 3,
      "energy": 100,
      "fee": 0,
      "outputs": [
        {
          "item": "lucai",
          "qty": 11.5,
          "qtyMin": 10,
          "qtyMax": 13
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89298",
          "qty": 2
        },
        {
          "item": "m_m_5_1831",
          "qty": 5
        },
        {
          "item": "m_m_5_31973",
          "qty": 20
        },
        {
          "item": "m_m_5_30849",
          "qty": 5
        },
        {
          "item": "m_m_5_30827",
          "qty": 10
        }
      ],
      "note": "烹饪 · 1级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_409",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·老火骨汤",
      "level": 30,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_71293",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30826",
          "qty": 5
        },
        {
          "item": "m_m_5_30825",
          "qty": 5
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31974",
          "qty": 5
        },
        {
          "item": "m_m_5_31968",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_408",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·三鲜汤",
      "level": 30,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_71292",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30824",
          "qty": 5
        },
        {
          "item": "m_m_5_30826",
          "qty": 5
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31968",
          "qty": 5
        },
        {
          "item": "m_m_5_31967",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_397",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·鲜肉包子",
      "level": 30,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_71281",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9499998092651367
        },
        {
          "item": "m_x_5_3485",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.05000019073486328
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30823",
          "qty": 5
        },
        {
          "item": "m_m_5_30825",
          "qty": 5
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31973",
          "qty": 5
        },
        {
          "item": "m_m_5_31969",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_393",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·水煮肉片",
      "level": 30,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_71277",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30824",
          "qty": 5
        },
        {
          "item": "m_m_5_30827",
          "qty": 5
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31974",
          "qty": 5
        },
        {
          "item": "m_m_5_31985",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_431",
      "kind": "craft",
      "skillId": "pengren",
      "name": "苍生·云中珍馐宴（通用）",
      "level": 18,
      "tier": 3,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89315",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_1829",
          "qty": 10
        },
        {
          "item": "m_m_5_89969",
          "qty": 7
        },
        {
          "item": "m_m_5_30827",
          "qty": 10
        },
        {
          "item": "m_m_5_30845",
          "qty": 1
        },
        {
          "item": "m_m_5_31976",
          "qty": 20
        }
      ],
      "note": "烹饪 · 18级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_419",
      "kind": "craft",
      "skillId": "pengren",
      "name": "苍生·巴渝珍馐宴（通用）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89303",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89309",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32014",
          "qty": 2
        },
        {
          "item": "m_m_5_89971",
          "qty": 15
        },
        {
          "item": "m_m_5_30853",
          "qty": 2
        },
        {
          "item": "m_m_5_30827",
          "qty": 20
        },
        {
          "item": "m_m_5_31976",
          "qty": 20
        }
      ],
      "note": "烹饪 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_363",
      "kind": "craft",
      "skillId": "pengren",
      "name": "馅料",
      "level": 5,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89969",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "lushui",
          "qty": 2
        },
        {
          "item": "m_m_5_89298",
          "qty": 6
        },
        {
          "item": "m_m_5_30844",
          "qty": 5
        },
        {
          "item": "m_m_5_30875",
          "qty": 5
        },
        {
          "item": "m_m_5_30829",
          "qty": 20
        }
      ],
      "note": "烹饪 · 5级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_362",
      "kind": "craft",
      "skillId": "pengren",
      "name": "酱料",
      "level": 3,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89970",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "lushui",
          "qty": 2
        },
        {
          "item": "m_m_5_89298",
          "qty": 6
        },
        {
          "item": "m_m_5_30843",
          "qty": 5
        },
        {
          "item": "m_m_5_30874",
          "qty": 5
        },
        {
          "item": "m_m_5_31985",
          "qty": 20
        }
      ],
      "note": "烹饪 · 3级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_361",
      "kind": "craft",
      "skillId": "pengren",
      "name": "卤料",
      "level": 4,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89971",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "lushui",
          "qty": 2
        },
        {
          "item": "m_m_5_89298",
          "qty": 6
        },
        {
          "item": "m_m_5_30842",
          "qty": 5
        },
        {
          "item": "m_m_5_30873",
          "qty": 5
        },
        {
          "item": "m_m_5_31976",
          "qty": 20
        }
      ],
      "note": "烹饪 · 4级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_121",
      "kind": "craft",
      "skillId": "pengren",
      "name": "饺子馅",
      "level": 2,
      "tier": 1,
      "energy": 7,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_5270",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30823",
          "qty": 1
        },
        {
          "item": "m_m_5_31970",
          "qty": 1
        },
        {
          "item": "m_m_5_31976",
          "qty": 1
        }
      ],
      "note": "烹饪 · 2级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_120",
      "kind": "craft",
      "skillId": "pengren",
      "name": "饺子皮",
      "level": 1,
      "tier": 1,
      "energy": 7,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_5269",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_31973",
          "qty": 1
        },
        {
          "item": "m_m_5_31977",
          "qty": 1
        }
      ],
      "note": "烹饪 · 1级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_329",
      "kind": "craft",
      "skillId": "pengren",
      "name": "转神餐",
      "level": 9,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_31013",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89171",
          "qty": 2
        },
        {
          "item": "m_m_5_31976",
          "qty": 15
        },
        {
          "item": "m_m_5_30845",
          "qty": 2
        },
        {
          "item": "gancao",
          "qty": 3
        }
      ],
      "note": "烹饪 · 9级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_328",
      "kind": "craft",
      "skillId": "pengren",
      "name": "佛跳墙",
      "level": 9,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_31012",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "m_m_5_30827",
          "qty": 15
        },
        {
          "item": "m_m_5_89971",
          "qty": 3
        },
        {
          "item": "m_m_5_31976",
          "qty": 10
        },
        {
          "item": "m_m_5_31974",
          "qty": 10
        }
      ],
      "note": "烹饪 · 9级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_451",
      "kind": "craft",
      "skillId": "pengren",
      "name": "安营炊鼎",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_90034",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89971",
          "qty": 4
        },
        {
          "item": "m_m_5_30845",
          "qty": 4
        },
        {
          "item": "m_m_5_30843",
          "qty": 10
        },
        {
          "item": "m_m_5_30873",
          "qty": 8
        },
        {
          "item": "m_m_5_89172",
          "qty": 4
        },
        {
          "item": "m_m_5_89171",
          "qty": 4
        }
      ],
      "note": "烹饪 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_420",
      "kind": "craft",
      "skillId": "pengren",
      "name": "苍生·巴山夜雨宴（外攻）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89304",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89310",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32014",
          "qty": 2
        },
        {
          "item": "m_m_5_89971",
          "qty": 15
        },
        {
          "item": "m_m_5_30856",
          "qty": 2
        },
        {
          "item": "m_m_5_30874",
          "qty": 20
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        }
      ],
      "note": "烹饪 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_302",
      "kind": "craft",
      "skillId": "pengren",
      "name": "炼狱水煮鱼",
      "level": 5,
      "tier": 4,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_24212",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30827",
          "qty": 10
        },
        {
          "item": "m_m_5_89970",
          "qty": 5
        },
        {
          "item": "m_m_5_31976",
          "qty": 10
        },
        {
          "item": "m_m_5_31978",
          "qty": 10
        },
        {
          "item": "m_m_5_31985",
          "qty": 10
        }
      ],
      "note": "烹饪 · 5级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_452",
      "kind": "craft",
      "skillId": "pengren",
      "name": "膘然心动",
      "level": 50,
      "tier": 4,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_26057",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89969",
          "qty": 3
        },
        {
          "item": "m_m_5_89172",
          "qty": 2
        },
        {
          "item": "m_m_5_89171",
          "qty": 2
        },
        {
          "item": "m_m_5_30874",
          "qty": 5
        },
        {
          "item": "m_m_5_30845",
          "qty": 1
        },
        {
          "item": "m_m_5_30843",
          "qty": 3
        }
      ],
      "note": "烹饪 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_358",
      "kind": "craft",
      "skillId": "pengren",
      "name": "如意饺",
      "level": 3,
      "tier": 3,
      "energy": 37,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_26231",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.6499996185302734
        },
        {
          "item": "m_x_5_26232",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.35000038146972656
        }
      ],
      "materials": [
        {
          "item": "m_m_5_5269",
          "qty": 2
        },
        {
          "item": "m_m_5_5270",
          "qty": 2
        },
        {
          "item": "m_m_5_31976",
          "qty": 2
        }
      ],
      "note": "烹饪 · 3级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_441",
      "kind": "craft",
      "skillId": "pengren",
      "name": "苍生·云州刀削面",
      "level": 50,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89352",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89358",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30874",
          "qty": 15
        },
        {
          "item": "m_m_5_89969",
          "qty": 3
        },
        {
          "item": "m_m_5_31973",
          "qty": 10
        },
        {
          "item": "m_m_5_31976",
          "qty": 10
        }
      ],
      "note": "烹饪 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_439",
      "kind": "craft",
      "skillId": "pengren",
      "name": "苍生·山城毛血旺",
      "level": 50,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89350",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89356",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30875",
          "qty": 15
        },
        {
          "item": "m_m_5_89971",
          "qty": 3
        },
        {
          "item": "m_m_5_31976",
          "qty": 10
        },
        {
          "item": "m_m_5_31974",
          "qty": 10
        }
      ],
      "note": "烹饪 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_385",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·红烧排骨",
      "level": 30,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_71269",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30826",
          "qty": 15
        },
        {
          "item": "m_m_5_89171",
          "qty": 3
        },
        {
          "item": "m_m_5_31976",
          "qty": 10
        },
        {
          "item": "m_m_5_31970",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_437",
      "kind": "craft",
      "skillId": "pengren",
      "name": "苍生·云芝竹沥羹",
      "level": 50,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89346",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89347",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "m_m_5_30845",
          "qty": 3
        },
        {
          "item": "m_m_5_89970",
          "qty": 3
        },
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_31984",
          "qty": 10
        }
      ],
      "note": "烹饪 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_444",
      "kind": "craft",
      "skillId": "pengren",
      "name": "苍生·开锅豆腐",
      "level": 36,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89348",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30845",
          "qty": 2
        },
        {
          "item": "m_m_5_30842",
          "qty": 4
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31984",
          "qty": 18
        }
      ],
      "note": "烹饪 · 36级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_401",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·杂锦鱼球粥",
      "level": 30,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_71285",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "m_m_5_30827",
          "qty": 15
        },
        {
          "item": "m_m_5_89171",
          "qty": 3
        },
        {
          "item": "m_m_5_31978",
          "qty": 10
        },
        {
          "item": "m_m_5_31984",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_353",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "截元丹",
      "level": 8,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "jieyuan_dan",
          "qty": 1.5,
          "qtyMin": 1,
          "qtyMax": 2
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30836",
          "qty": 5
        },
        {
          "item": "m_m_5_30832",
          "qty": 5
        },
        {
          "item": "m_m_5_30833",
          "qty": 10
        },
        {
          "item": "m_m_5_30847",
          "qty": 1
        },
        {
          "item": "m_m_5_31997",
          "qty": 10
        }
      ],
      "note": "制药 · 8级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_401",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "苍生·竹沥凝心饮",
      "level": 18,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89324",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "gancao",
          "qty": 5
        },
        {
          "item": "m_m_5_30831",
          "qty": 5
        },
        {
          "item": "m_m_5_30832",
          "qty": 10
        },
        {
          "item": "m_m_5_89973",
          "qty": 1
        },
        {
          "item": "m_m_5_31996",
          "qty": 10
        }
      ],
      "note": "制药 · 18级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_366",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·中品万灵丹",
      "level": 30,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_71241",
          "qty": 3.5,
          "qtyMin": 3,
          "qtyMax": 4
        }
      ],
      "materials": [
        {
          "item": "gancao",
          "qty": 5
        },
        {
          "item": "m_m_5_30831",
          "qty": 5
        },
        {
          "item": "m_m_5_30832",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_31996",
          "qty": 10
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_365",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·上品万灵丹",
      "level": 30,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_71240",
          "qty": 3.5,
          "qtyMin": 3,
          "qtyMax": 4
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "m_m_5_30831",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 4
        },
        {
          "item": "m_m_5_31995",
          "qty": 20
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_391",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·中品大力丸",
      "level": 30,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_71266",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30832",
          "qty": 5
        },
        {
          "item": "m_m_5_30838",
          "qty": 5
        },
        {
          "item": "shanhu",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_6646",
          "qty": 10
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_400",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "苍生·云州固阵丹",
      "level": 50,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89333",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89339",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30855",
          "qty": 1
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "m_m_5_30835",
          "qty": 4
        },
        {
          "item": "m_m_5_89974",
          "qty": 5
        },
        {
          "item": "m_m_5_6648",
          "qty": 20
        }
      ],
      "note": "制药 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_392",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·中品静心丸",
      "level": 30,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_71267",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30833",
          "qty": 5
        },
        {
          "item": "shanhu",
          "qty": 5
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_6648",
          "qty": 10
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_410",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "回神丹",
      "level": 45,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_90029",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89167",
          "qty": 2
        },
        {
          "item": "m_m_5_89168",
          "qty": 2
        },
        {
          "item": "m_m_5_30842",
          "qty": 6
        },
        {
          "item": "m_m_5_30844",
          "qty": 6
        },
        {
          "item": "yaoyin",
          "qty": 1
        }
      ],
      "note": "制药 · 45级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_352",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "金针·影",
      "level": 7,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_31100",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30835",
          "qty": 5
        },
        {
          "item": "m_m_5_30831",
          "qty": 5
        },
        {
          "item": "m_m_5_30832",
          "qty": 10
        },
        {
          "item": "m_m_5_30849",
          "qty": 1
        },
        {
          "item": "m_m_5_31996",
          "qty": 10
        }
      ],
      "note": "制药 · 7级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_362",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "药丸",
      "level": 3,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89973",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30848",
          "qty": 2
        },
        {
          "item": "m_m_5_30845",
          "qty": 1
        },
        {
          "item": "m_m_5_31996",
          "qty": 10
        },
        {
          "item": "m_m_5_31995",
          "qty": 10
        },
        {
          "item": "m_m_5_89298",
          "qty": 5
        }
      ],
      "note": "制药 · 3级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_363",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "药膏",
      "level": 4,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89974",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30849",
          "qty": 2
        },
        {
          "item": "m_m_5_30845",
          "qty": 1
        },
        {
          "item": "m_m_5_31996",
          "qty": 10
        },
        {
          "item": "m_m_5_31995",
          "qty": 10
        },
        {
          "item": "m_m_5_89298",
          "qty": 5
        }
      ],
      "note": "制药 · 4级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_361",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "药引",
      "level": 2,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "yaoyin",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30847",
          "qty": 2
        },
        {
          "item": "m_m_5_30845",
          "qty": 1
        },
        {
          "item": "m_m_5_31996",
          "qty": 10
        },
        {
          "item": "m_m_5_31995",
          "qty": 10
        },
        {
          "item": "m_m_5_89298",
          "qty": 5
        }
      ],
      "note": "制药 · 2级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_393",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "苍生·竹沥清心露",
      "level": 50,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89322",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89323",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "shaoyao",
          "qty": 3
        },
        {
          "item": "m_m_5_89973",
          "qty": 4
        },
        {
          "item": "m_m_5_31995",
          "qty": 20
        }
      ],
      "note": "制药 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_412",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "踏波露",
      "level": 48,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_90206",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_89168",
          "qty": 1
        },
        {
          "item": "m_m_5_30842",
          "qty": 4
        }
      ],
      "note": "制药 · 48级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_354",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "飞鱼丸",
      "level": 1,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_31102",
          "qty": 7.5,
          "qtyMin": 5,
          "qtyMax": 10
        }
      ],
      "materials": [
        {
          "item": "shaoyao",
          "qty": 5
        },
        {
          "item": "m_m_5_30833",
          "qty": 5
        },
        {
          "item": "m_m_5_30834",
          "qty": 10
        },
        {
          "item": "lushui",
          "qty": 1
        },
        {
          "item": "m_m_5_31998",
          "qty": 10
        }
      ],
      "note": "制药 · 1级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_411",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "定魂丹砂",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_90035",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "yaoyin",
          "qty": 4
        },
        {
          "item": "m_m_5_30842",
          "qty": 10
        },
        {
          "item": "m_m_5_30845",
          "qty": 4
        },
        {
          "item": "m_m_5_89167",
          "qty": 10
        },
        {
          "item": "m_m_5_89168",
          "qty": 10
        }
      ],
      "note": "制药 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_395",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "苍生·巴山凝神丹",
      "level": 50,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89328",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89334",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "m_m_5_30835",
          "qty": 4
        },
        {
          "item": "yaoyin",
          "qty": 5
        },
        {
          "item": "m_m_5_31995",
          "qty": 20
        }
      ],
      "note": "制药 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_399",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "苍生·河洛生息丹",
      "level": 50,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89332",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89338",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "m_m_5_30835",
          "qty": 4
        },
        {
          "item": "m_m_5_89973",
          "qty": 5
        },
        {
          "item": "m_m_5_6646",
          "qty": 20
        }
      ],
      "note": "制药 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_403",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "苍生·巴山凝神散",
      "level": 25,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89340",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "gancao",
          "qty": 5
        },
        {
          "item": "m_m_5_30835",
          "qty": 2
        },
        {
          "item": "shaoyao",
          "qty": 10
        },
        {
          "item": "yaoyin",
          "qty": 1
        },
        {
          "item": "m_m_5_31998",
          "qty": 10
        }
      ],
      "note": "制药 · 25级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_394",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "苍生·五气归元丹",
      "level": 50,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89325",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89326",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "m_m_5_30835",
          "qty": 4
        },
        {
          "item": "yaoyin",
          "qty": 5
        },
        {
          "item": "m_m_5_31995",
          "qty": 20
        }
      ],
      "note": "制药 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_383",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·上品健体丸",
      "level": 30,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_71258",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30855",
          "qty": 1
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "m_m_5_30831",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 4
        },
        {
          "item": "m_m_5_31999",
          "qty": 20
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_402",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "苍生·五气培元丸",
      "level": 22,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89327",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "gancao",
          "qty": 5
        },
        {
          "item": "m_m_5_30835",
          "qty": 12
        },
        {
          "item": "yaoyin",
          "qty": 1
        },
        {
          "item": "m_m_5_6646",
          "qty": 10
        }
      ],
      "note": "制药 · 22级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_founding_1282",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·巨灵磨石（仇恨）",
      "level": 50,
      "tier": 3,
      "energy": 30,
      "fee": 0,
      "outputs": [
        {
          "item": "juling_chou",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30850",
          "qty": 1
        },
        {
          "item": "m_m_5_89966",
          "qty": 1
        },
        {
          "item": "m_m_5_10176",
          "qty": 5
        },
        {
          "item": "m_m_5_31991",
          "qty": 10
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1281",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·絮泊磨石（疗伤）",
      "level": 48,
      "tier": 3,
      "energy": 30,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89377",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "shoupijiao",
          "qty": 1
        },
        {
          "item": "m_m_5_89968",
          "qty": 1
        },
        {
          "item": "m_m_5_10176",
          "qty": 5
        },
        {
          "item": "m_m_5_31993",
          "qty": 10
        }
      ],
      "note": "消耗品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1280",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·坠宵磨石（攻击）",
      "level": 46,
      "tier": 3,
      "energy": 30,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89376",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30845",
          "qty": 1
        },
        {
          "item": "m_m_5_89965",
          "qty": 1
        },
        {
          "item": "m_m_5_10176",
          "qty": 5
        },
        {
          "item": "m_m_5_31992",
          "qty": 10
        }
      ],
      "note": "消耗品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1279",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·瀑沙磨石（武伤）",
      "level": 44,
      "tier": 3,
      "energy": 30,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89375",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30850",
          "qty": 1
        },
        {
          "item": "m_m_5_89963",
          "qty": 1
        },
        {
          "item": "m_m_5_10176",
          "qty": 5
        },
        {
          "item": "m_m_5_31991",
          "qty": 10
        }
      ],
      "note": "消耗品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1278",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·巨灵熔锭（仇恨）",
      "level": 50,
      "tier": 4,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89370",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89374",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30856",
          "qty": 1
        },
        {
          "item": "m_m_5_30850",
          "qty": 5
        },
        {
          "item": "m_m_5_89966",
          "qty": 5
        },
        {
          "item": "m_m_5_31991",
          "qty": 10
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1245",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "风语·巨灵磨石（仇恨）",
      "level": 30,
      "tier": 3,
      "energy": 30,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_71192",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30846",
          "qty": 1
        },
        {
          "item": "m_m_5_89169",
          "qty": 1
        },
        {
          "item": "m_m_5_10176",
          "qty": 5
        },
        {
          "item": "m_m_5_31991",
          "qty": 10
        }
      ],
      "note": "消耗品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1241",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "风语·兵·甲（仇恨）",
      "level": 30,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_71188",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30846",
          "qty": 5
        },
        {
          "item": "m_m_5_89169",
          "qty": 5
        },
        {
          "item": "m_m_5_10176",
          "qty": 10
        },
        {
          "item": "m_m_5_31994",
          "qty": 20
        }
      ],
      "note": "消耗品 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1324",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元星平帽",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_7_112584",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "fengwangjiang",
          "qty": 10
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "m_m_5_89962",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1330",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元星平护腰",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_7_112566",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "fengwangjiang",
          "qty": 10
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "m_m_5_89962",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1336",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元星平裤",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_7_112578",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "fengwangjiang",
          "qty": 10
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "m_m_5_89962",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1007",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "龙血磨石",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_31139",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30856",
          "qty": 7
        },
        {
          "item": "fengwangjiang",
          "qty": 7
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "m_m_5_89964",
          "qty": 20
        },
        {
          "item": "m_m_5_31994",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_458",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "素银钥匙",
      "level": 8,
      "tier": 2,
      "energy": 10,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_10027",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89961",
          "qty": 1
        },
        {
          "item": "m_m_5_10029",
          "qty": 1
        },
        {
          "item": "m_m_5_31992",
          "qty": 1
        },
        {
          "item": "m_m_5_10176",
          "qty": 5
        }
      ],
      "note": "消耗品 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1157",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "镔铁锭",
      "level": 7,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89966",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89298",
          "qty": 5
        },
        {
          "item": "m_m_5_30679",
          "qty": 2
        },
        {
          "item": "tiekuang",
          "qty": 5
        },
        {
          "item": "m_m_5_30676",
          "qty": 5
        },
        {
          "item": "m_m_5_31994",
          "qty": 20
        }
      ],
      "note": "制品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1153",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "密银锭",
      "level": 8,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89962",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89298",
          "qty": 5
        },
        {
          "item": "m_m_5_30679",
          "qty": 2
        },
        {
          "item": "m_m_5_30678",
          "qty": 10
        },
        {
          "item": "m_m_5_31993",
          "qty": 20
        }
      ],
      "note": "制品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1152",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "熟铁锭",
      "level": 7,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89961",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89298",
          "qty": 5
        },
        {
          "item": "m_m_5_30679",
          "qty": 2
        },
        {
          "item": "tiekuang",
          "qty": 5
        },
        {
          "item": "m_m_5_31992",
          "qty": 20
        }
      ],
      "note": "制品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1155",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "青铜锭",
      "level": 2,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89964",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89298",
          "qty": 5
        },
        {
          "item": "m_m_5_30679",
          "qty": 2
        },
        {
          "item": "m_m_5_30674",
          "qty": 5
        },
        {
          "item": "m_m_5_30675",
          "qty": 5
        },
        {
          "item": "m_m_5_31991",
          "qty": 20
        }
      ],
      "note": "制品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1156",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "锡锭",
      "level": 2,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89965",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89298",
          "qty": 5
        },
        {
          "item": "m_m_5_30679",
          "qty": 2
        },
        {
          "item": "m_m_5_30675",
          "qty": 10
        },
        {
          "item": "m_m_5_31993",
          "qty": 20
        }
      ],
      "note": "制品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1154",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "黄铜锭",
      "level": 4,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89963",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89298",
          "qty": 5
        },
        {
          "item": "m_m_5_30679",
          "qty": 2
        },
        {
          "item": "m_m_5_30674",
          "qty": 5
        },
        {
          "item": "m_m_5_30676",
          "qty": 5
        },
        {
          "item": "m_m_5_31992",
          "qty": 20
        }
      ],
      "note": "制品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1159",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "铅锭",
      "level": 4,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89968",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89298",
          "qty": 5
        },
        {
          "item": "m_m_5_30679",
          "qty": 2
        },
        {
          "item": "m_m_5_30676",
          "qty": 10
        },
        {
          "item": "m_m_5_31994",
          "qty": 20
        }
      ],
      "note": "制品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1158",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "生铁锭",
      "level": 6,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89967",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89298",
          "qty": 5
        },
        {
          "item": "m_m_5_30679",
          "qty": 2
        },
        {
          "item": "tiekuang",
          "qty": 5
        },
        {
          "item": "m_m_5_31991",
          "qty": 20
        }
      ],
      "note": "制品 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1275",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·瀑沙熔锭（武伤）",
      "level": 50,
      "tier": 4,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89367",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89371",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30856",
          "qty": 1
        },
        {
          "item": "m_m_5_30850",
          "qty": 5
        },
        {
          "item": "m_m_5_89963",
          "qty": 5
        },
        {
          "item": "m_m_5_31991",
          "qty": 10
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_268",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "青铜钥匙",
      "level": 1,
      "tier": 2,
      "energy": 4,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_6246",
          "qty": 4.5,
          "qtyMin": 4,
          "qtyMax": 5
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30674",
          "qty": 1
        },
        {
          "item": "m_m_5_6249",
          "qty": 1
        },
        {
          "item": "m_m_5_31992",
          "qty": 1
        }
      ],
      "note": "消耗品 · JX3BOX 当前版本配方 · 产出 4~5",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1332",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元烽火裤",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_7_112575",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30853",
          "qty": 10
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "m_m_5_89965",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1333",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元风鹤裤",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_7_112573",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "fengwangjiang",
          "qty": 10
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "m_m_5_89968",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1076",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "绝世下装·【兹】",
      "level": 9,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_31209",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32787",
          "qty": 1
        },
        {
          "item": "m_m_5_30855",
          "qty": 10
        },
        {
          "item": "m_m_5_30847",
          "qty": 20
        },
        {
          "item": "m_m_5_89963",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "裤子 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1329",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元松绿护腰",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_7_112564",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30853",
          "qty": 10
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "m_m_5_89967",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1327",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元风鹤护腰",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_7_112561",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "fengwangjiang",
          "qty": 10
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "m_m_5_89968",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1078",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "绝世腰带·【兹】",
      "level": 9,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_31211",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32787",
          "qty": 1
        },
        {
          "item": "m_m_5_30853",
          "qty": 10
        },
        {
          "item": "m_m_5_30828",
          "qty": 20
        },
        {
          "item": "m_m_5_89968",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "腰带 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1169",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "寄青荷",
      "level": 16,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_8_25762",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30841",
          "qty": 10
        },
        {
          "item": "m_m_5_10172",
          "qty": 2
        },
        {
          "item": "m_m_5_35708",
          "qty": 5
        },
        {
          "item": "m_m_5_30675",
          "qty": 10
        }
      ],
      "note": "马具 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_164",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "银龙笼套",
      "level": 15,
      "tier": 2,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_8_17541",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89967",
          "qty": 5
        },
        {
          "item": "m_m_5_89962",
          "qty": 5
        },
        {
          "item": "m_m_5_10176",
          "qty": 10
        },
        {
          "item": "m_m_5_31993",
          "qty": 10
        }
      ],
      "note": "马具 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_103",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "铁制鞍具",
      "level": 7,
      "tier": 2,
      "energy": 30,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_8_17538",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89967",
          "qty": 1
        },
        {
          "item": "m_m_5_89968",
          "qty": 1
        },
        {
          "item": "m_m_5_10176",
          "qty": 5
        },
        {
          "item": "m_m_5_31994",
          "qty": 10
        }
      ],
      "note": "马具 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1323",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元松绿帽",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_7_112582",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.7600002288818359
        },
        {
          "item": "m_x_7_112786",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112787_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112788_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_114856_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114857_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114858",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30853",
          "qty": 10
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "m_m_5_89967",
          "qty": 20
        },
        {
          "item": "m_m_5_90338",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1322",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元木声帽",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_7_112583",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 10
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "m_m_5_89966",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1077",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "绝世头饰·【兹】",
      "level": 9,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_31210",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32787",
          "qty": 1
        },
        {
          "item": "m_m_5_30852",
          "qty": 10
        },
        {
          "item": "m_m_5_30848",
          "qty": 20
        },
        {
          "item": "m_m_5_89965",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "帽子 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1337",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "定营铁桩",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_90032",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89961",
          "qty": 8
        },
        {
          "item": "m_m_5_30850",
          "qty": 4
        },
        {
          "item": "m_m_5_89169",
          "qty": 5
        },
        {
          "item": "m_m_5_89170",
          "qty": 3
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1343",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "珠·苍生",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89567",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 10
        },
        {
          "item": "m_m_5_30847",
          "qty": 20
        },
        {
          "item": "m_m_5_89966",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_120",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄武腰刀",
      "level": 9,
      "tier": 2,
      "energy": 100,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_8_632",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89967",
          "qty": 5
        },
        {
          "item": "m_m_5_89962",
          "qty": 5
        },
        {
          "item": "m_m_5_10172",
          "qty": 2
        },
        {
          "item": "m_m_5_31993",
          "qty": 10
        }
      ],
      "note": "挂件 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_146",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "青龙腰刀",
      "level": 9,
      "tier": 2,
      "energy": 100,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_8_634",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89962",
          "qty": 5
        },
        {
          "item": "m_m_5_89963",
          "qty": 5
        },
        {
          "item": "m_m_5_10172",
          "qty": 2
        },
        {
          "item": "m_m_5_31991",
          "qty": 10
        }
      ],
      "note": "挂件 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_163",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "麒麟腰刀",
      "level": 3,
      "tier": 2,
      "energy": 100,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_8_636",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89964",
          "qty": 5
        },
        {
          "item": "m_m_5_89965",
          "qty": 5
        },
        {
          "item": "m_m_5_10172",
          "qty": 2
        },
        {
          "item": "m_m_5_31993",
          "qty": 10
        }
      ],
      "note": "挂件 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_1340",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "同门饕餮鼎",
      "level": 50,
      "tier": 4,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_90353",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30856",
          "qty": 5
        },
        {
          "item": "m_m_5_89166",
          "qty": 8
        },
        {
          "item": "m_m_5_89169",
          "qty": 8
        },
        {
          "item": "m_m_5_89963",
          "qty": 4
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1339",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "飞高高",
      "level": 45,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_90257",
          "qty": 8,
          "qtyMin": 7,
          "qtyMax": 9
        }
      ],
      "materials": [
        {
          "item": "m_m_5_35718",
          "qty": 4
        },
        {
          "item": "m_m_5_35719",
          "qty": 2
        },
        {
          "item": "m_m_5_30850",
          "qty": 2
        }
      ],
      "note": "礼品 · JX3BOX 当前版本配方 · 产出 7~9",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_5",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "铜偶",
      "level": 7,
      "tier": 1,
      "energy": 6,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_2578",
          "qty": 5,
          "qtyMin": 4,
          "qtyMax": 6
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89963",
          "qty": 1
        },
        {
          "item": "m_m_5_10176",
          "qty": 2
        },
        {
          "item": "m_m_5_31994",
          "qty": 5
        }
      ],
      "note": "礼品 · JX3BOX 当前版本配方 · 产出 4~6",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_263",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "鞭炮",
      "level": 9,
      "tier": 2,
      "energy": 2,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_6072",
          "qty": 1.5,
          "qtyMin": 1,
          "qtyMax": 2
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30678",
          "qty": 2
        },
        {
          "item": "m_m_5_32004",
          "qty": 2
        },
        {
          "item": "m_m_5_31992",
          "qty": 2
        }
      ],
      "note": "烟火 · JX3BOX 当前版本配方 · 产出 1~2",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_262",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "龙凤呈祥",
      "level": 7,
      "tier": 2,
      "energy": 2,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_6068",
          "qty": 1.5,
          "qtyMin": 1,
          "qtyMax": 2
        }
      ],
      "materials": [
        {
          "item": "tiekuang",
          "qty": 2
        },
        {
          "item": "m_m_5_32003",
          "qty": 2
        },
        {
          "item": "m_m_5_31992",
          "qty": 2
        }
      ],
      "note": "烟火 · JX3BOX 当前版本配方 · 产出 1~2",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_founding_259",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "元宝灯",
      "level": 1,
      "tier": 2,
      "energy": 2,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_6066",
          "qty": 1.5,
          "qtyMin": 1,
          "qtyMax": 2
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30674",
          "qty": 2
        },
        {
          "item": "m_m_5_32000",
          "qty": 2
        },
        {
          "item": "m_m_5_31992",
          "qty": 2
        }
      ],
      "note": "烟火 · JX3BOX 当前版本配方 · 产出 1~2",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_58",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "木板",
      "level": 1,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "muban",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "muliao",
          "qty": 5
        },
        {
          "item": "m_m_5_35707",
          "qty": 5
        },
        {
          "item": "m_m_5_35703",
          "qty": 5
        }
      ],
      "note": "材料 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_203",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "器物令",
      "level": 1,
      "tier": 3,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "qiwuling",
          "qty": 3,
          "qtyMin": 3,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "tiekuang",
          "qty": 15
        },
        {
          "item": "shanhu",
          "qty": 15
        }
      ],
      "note": "材料 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_62",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "鱼胶",
      "level": 5,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_35716",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30827",
          "qty": 5
        },
        {
          "item": "m_m_5_35708",
          "qty": 5
        },
        {
          "item": "m_m_5_35702",
          "qty": 5
        }
      ],
      "note": "材料 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_61",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "篾条",
      "level": 1,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_35715",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "zhuzi",
          "qty": 5
        },
        {
          "item": "m_m_5_35567",
          "qty": 5
        },
        {
          "item": "m_m_5_35704",
          "qty": 5
        }
      ],
      "note": "材料 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_60",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "雕花",
      "level": 5,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_35714",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "muliao",
          "qty": 5
        },
        {
          "item": "m_m_5_35707",
          "qty": 5
        },
        {
          "item": "m_m_5_35701",
          "qty": 5
        }
      ],
      "note": "材料 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_59",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "卯榫",
      "level": 5,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_35713",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "muliao",
          "qty": 5
        },
        {
          "item": "zhuzi",
          "qty": 5
        },
        {
          "item": "m_m_5_35705",
          "qty": 5
        }
      ],
      "note": "材料 · JX3BOX 当前版本配方 · 产出 2~3",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_301",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "清漆药柜",
      "level": 20,
      "tier": 3,
      "energy": 57,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_10_1778",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "muban",
          "qty": 20
        },
        {
          "item": "m_m_5_35713",
          "qty": 10
        },
        {
          "item": "m_m_5_30848",
          "qty": 5
        },
        {
          "item": "m_m_5_35707",
          "qty": 20
        }
      ],
      "note": "家具 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_232",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "简素椅",
      "level": 16,
      "tier": 4,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_10_948",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_35716",
          "qty": 5
        },
        {
          "item": "muban",
          "qty": 5
        }
      ],
      "note": "家具 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_425",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "归营旌",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_89260",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_90032",
          "qty": 1
        },
        {
          "item": "tongpao_fan",
          "qty": 1
        },
        {
          "item": "m_m_5_90034",
          "qty": 1
        },
        {
          "item": "m_m_5_90035",
          "qty": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 5
        }
      ],
      "note": "梓匠 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_furniture_302",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "锻炉",
      "level": 20,
      "tier": 4,
      "energy": 69,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_10_1779",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30852",
          "qty": 20
        },
        {
          "item": "m_m_5_30679",
          "qty": 10
        }
      ],
      "note": "景观 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_305",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "残烛柜架",
      "level": 30,
      "tier": 4,
      "energy": 57,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_10_1880",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "muban",
          "qty": 20
        },
        {
          "item": "m_m_5_35714",
          "qty": 20
        },
        {
          "item": "m_m_5_30848",
          "qty": 5
        }
      ],
      "note": "家具 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_319",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "矩形回纹格",
      "level": 27,
      "tier": 4,
      "energy": 57,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_10_2034",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "muban",
          "qty": 10
        },
        {
          "item": "m_m_5_35714",
          "qty": 10
        },
        {
          "item": "m_m_5_35713",
          "qty": 10
        },
        {
          "item": "m_m_5_30855",
          "qty": 2
        }
      ],
      "note": "家具 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_63",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "葵草席",
      "level": 6,
      "tier": 1,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_10_93",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_35715",
          "qty": 1
        },
        {
          "item": "m_m_5_35567",
          "qty": 1
        }
      ],
      "note": "家具 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_312",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "禅心悬旗",
      "level": 30,
      "tier": 4,
      "energy": 69,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_10_1882",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_35717",
          "qty": 1
        },
        {
          "item": "m_m_5_30853",
          "qty": 10
        },
        {
          "item": "m_m_5_35713",
          "qty": 15
        },
        {
          "item": "m_m_5_10172",
          "qty": 10
        }
      ],
      "note": "景观 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_322",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "铜雕踩球对狮·右",
      "level": 29,
      "tier": 4,
      "energy": 69,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_10_2037",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_35717",
          "qty": 10
        },
        {
          "item": "m_m_5_30852",
          "qty": 20
        },
        {
          "item": "m_m_5_35713",
          "qty": 20
        },
        {
          "item": "m_m_5_30674",
          "qty": 20
        },
        {
          "item": "m_m_5_30679",
          "qty": 10
        }
      ],
      "note": "景观 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_134",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "素髹桑木灯檠",
      "level": 6,
      "tier": 1,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_10_164",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_35715",
          "qty": 1
        },
        {
          "item": "muban",
          "qty": 1
        },
        {
          "item": "m_m_5_35704",
          "qty": 5
        }
      ],
      "note": "景观 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_281",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "地下室·8米木质标准包",
      "level": 20,
      "tier": 4,
      "energy": 350,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_52337",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_35717",
          "qty": 1
        },
        {
          "item": "m_m_5_35713",
          "qty": 6
        },
        {
          "item": "m_m_5_35715",
          "qty": 6
        },
        {
          "item": "muban",
          "qty": 10
        },
        {
          "item": "m_m_5_30679",
          "qty": 10
        }
      ],
      "note": "建筑 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_204",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "竹篾篱·套件",
      "level": 18,
      "tier": 4,
      "energy": 800,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_40232",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "muban",
          "qty": 20
        },
        {
          "item": "m_m_5_35716",
          "qty": 20
        },
        {
          "item": "m_m_5_30855",
          "qty": 5
        },
        {
          "item": "m_m_5_30679",
          "qty": 20
        },
        {
          "item": "m_m_5_35715",
          "qty": 20
        }
      ],
      "note": "建筑 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_54",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "兖石地墁·套件",
      "level": 11,
      "tier": 4,
      "energy": 800,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_35772",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "muliao",
          "qty": 20
        },
        {
          "item": "zhuzi",
          "qty": 20
        },
        {
          "item": "muban",
          "qty": 10
        },
        {
          "item": "m_m_5_35701",
          "qty": 20
        }
      ],
      "note": "建筑 · JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_426",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "飞毛腿伪装",
      "level": 45,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_90211",
          "qty": 8,
          "qtyMin": 7,
          "qtyMax": 9
        }
      ],
      "materials": [
        {
          "item": "m_m_5_35718",
          "qty": 2
        },
        {
          "item": "m_m_5_35719",
          "qty": 2
        },
        {
          "item": "m_m_5_30873",
          "qty": 4
        }
      ],
      "note": "材料 · JX3BOX 当前版本配方 · 产出 7~9",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_423",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "拼布自选包",
      "level": 1,
      "tier": 4,
      "energy": 100,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_87917",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_10173",
          "qty": 2
        },
        {
          "item": "m_m_5_35715",
          "qty": 3
        },
        {
          "item": "zhuzi",
          "qty": 10
        },
        {
          "item": "m_m_5_45721",
          "qty": 5
        }
      ],
      "note": "JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "m_furniture_424",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "拼布72色全包",
      "level": 1,
      "tier": 4,
      "energy": 100,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_87881",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30855",
          "qty": 15
        },
        {
          "item": "m_m_5_30853",
          "qty": 15
        },
        {
          "item": "fengwangjiang",
          "qty": 15
        },
        {
          "item": "m_m_5_10173",
          "qty": 20
        },
        {
          "item": "zhuzi",
          "qty": 20
        }
      ],
      "note": "JX3BOX 当前版本配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-18",
      "custom": false
    },
    {
      "id": "r_g_sn_zisu",
      "kind": "gather",
      "skillId": "shennong",
      "name": "神农·紫苏",
      "level": 45,
      "tier": 4,
      "energy": 45,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_30842",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "m_m_5_30845",
          "qty": 1,
          "chance": 0.02
        },
        {
          "item": "m_m_5_30856",
          "qty": 1,
          "chance": 0.01
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_sn_huanghuacai",
      "kind": "gather",
      "skillId": "shennong",
      "name": "神农·黄花菜",
      "level": 50,
      "tier": 4,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_30844",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "m_m_5_30845",
          "qty": 1,
          "chance": 0.02
        },
        {
          "item": "m_m_5_30856",
          "qty": 1,
          "chance": 0.01
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_sn_yuxingcao",
      "kind": "gather",
      "skillId": "shennong",
      "name": "神农·鱼腥草",
      "level": 50,
      "tier": 4,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_30843",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "m_m_5_30845",
          "qty": 1,
          "chance": 0.02
        },
        {
          "item": "m_m_5_30856",
          "qty": 1,
          "chance": 0.01
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_sn_chongcao",
      "kind": "gather",
      "skillId": "shennong",
      "name": "神农·虫草",
      "level": 50,
      "tier": 4,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_30836",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "m_m_5_30845",
          "qty": 1,
          "chance": 0.02
        },
        {
          "item": "m_m_5_30856",
          "qty": 1,
          "chance": 0.01
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_sn_gancao",
      "kind": "gather",
      "skillId": "shennong",
      "name": "神农·甘草",
      "level": 10,
      "tier": 3,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "gancao",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "lushui",
          "qty": 1,
          "chance": 0.2
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_sn_shaoyao",
      "kind": "gather",
      "skillId": "shennong",
      "name": "神农·芍药",
      "level": 15,
      "tier": 3,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "shaoyao",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "lushui",
          "qty": 1,
          "chance": 0.2
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_sn_shanhu",
      "kind": "gather",
      "skillId": "shennong",
      "name": "神农·珊瑚",
      "level": 1,
      "tier": 3,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "shanhu",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "lushui",
          "qty": 1,
          "chance": 0.2
        },
        {
          "item": "m_m_5_30845",
          "qty": 1,
          "chance": 0.01
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_cj_huishi",
      "kind": "gather",
      "skillId": "caijin",
      "name": "采金·辉石",
      "level": 50,
      "tier": 4,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_30850",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 1,
          "chance": 0.01
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_cj_tiekuang",
      "kind": "gather",
      "skillId": "caijin",
      "name": "采金·铁矿",
      "level": 20,
      "tier": 4,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "tiekuang",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "m_m_5_30850",
          "qty": 1,
          "chance": 0.01
        },
        {
          "item": "m_m_5_30856",
          "qty": 1,
          "chance": 0.005
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_cj_tongkuang",
      "kind": "gather",
      "skillId": "caijin",
      "name": "采金·铜矿",
      "level": 20,
      "tier": 4,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_30674",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "m_m_5_30850",
          "qty": 1,
          "chance": 0.01
        },
        {
          "item": "m_m_5_30856",
          "qty": 1,
          "chance": 0.005
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_cj_xikuang",
      "kind": "gather",
      "skillId": "caijin",
      "name": "采金·锡矿",
      "level": 30,
      "tier": 4,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_30675",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "m_m_5_30850",
          "qty": 1,
          "chance": 0.01
        },
        {
          "item": "m_m_5_30856",
          "qty": 1,
          "chance": 0.005
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_cj_qianxinkuang",
      "kind": "gather",
      "skillId": "caijin",
      "name": "采金·铅锌矿",
      "level": 35,
      "tier": 4,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_30676",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "m_m_5_30850",
          "qty": 1,
          "chance": 0.01
        },
        {
          "item": "m_m_5_30856",
          "qty": 1,
          "chance": 0.005
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_cj_jinsha",
      "kind": "gather",
      "skillId": "caijin",
      "name": "采金·金沙",
      "level": 40,
      "tier": 4,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "g_5_30681",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "m_m_5_30850",
          "qty": 1,
          "chance": 0.01
        },
        {
          "item": "m_m_5_30856",
          "qty": 1,
          "chance": 0.005
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_cj_qingshi",
      "kind": "gather",
      "skillId": "caijin",
      "name": "采金·青石",
      "level": 25,
      "tier": 3,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "g_5_30680",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "m_m_5_30850",
          "qty": 1,
          "chance": 0.01
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_pd_heishanyang",
      "kind": "gather",
      "skillId": "paoding",
      "name": "庖丁·黑山羊",
      "level": 50,
      "tier": 2,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_30874",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "m_m_5_30875",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "m_m_5_30873",
          "qty": 1,
          "chance": 1
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_pd_shanye",
      "kind": "gather",
      "skillId": "paoding",
      "name": "庖丁·山野野兽",
      "level": 30,
      "tier": 2,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_30824",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "m_m_5_30826",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "m_m_5_30825",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "zasui",
          "qty": 1,
          "chance": 1
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_g_pd_hexian",
      "kind": "gather",
      "skillId": "paoding",
      "name": "庖丁·河鲜",
      "level": 20,
      "tier": 2,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "m_m_5_30827",
          "qty": 1,
          "chance": 1
        },
        {
          "item": "zasui",
          "qty": 1,
          "chance": 1
        }
      ],
      "materials": [],
      "note": "等级/精力按当前采集材料；稀有掉率为示例，产值按掉率折算",
      "verified": true,
      "origin": "JX3BOX 物品百科 · 采集产物 / 掉率为示例",
      "custom": false
    },
    {
      "id": "r_shennong_baimaigen",
      "name": "神农·百脉根",
      "skillId": "shennong",
      "kind": "gather",
      "level": 1,
      "tier": 1,
      "energy": 40,
      "fee": 0,
      "materials": [],
      "outputs": [
        {
          "item": "g_ma_baimaigen",
          "qty": 1,
          "chance": 1
        }
      ],
      "verified": true,
      "note": "马草"
    },
    {
      "id": "r_shennong_zihuamuxu",
      "name": "神农·紫花苜蓿",
      "skillId": "shennong",
      "kind": "gather",
      "level": 1,
      "tier": 2,
      "energy": 40,
      "fee": 0,
      "materials": [],
      "outputs": [
        {
          "item": "g_ma_zihuamuxu",
          "qty": 1,
          "chance": 1
        }
      ],
      "verified": true,
      "note": "马草"
    },
    {
      "id": "r_shennong_tianxiangcao",
      "name": "神农·甜象草",
      "skillId": "shennong",
      "kind": "gather",
      "level": 1,
      "tier": 3,
      "energy": 40,
      "fee": 0,
      "materials": [],
      "outputs": [
        {
          "item": "g_ma_tianxiangcao",
          "qty": 1,
          "chance": 1
        }
      ],
      "verified": true,
      "note": "马草"
    },
    {
      "id": "r_shennong_huangzhucao",
      "name": "神农·皇竹草",
      "skillId": "shennong",
      "kind": "gather",
      "level": 1,
      "tier": 4,
      "energy": 40,
      "fee": 0,
      "materials": [],
      "outputs": [
        {
          "item": "g_ma_huangzhucao",
          "qty": 1,
          "chance": 1
        }
      ],
      "verified": true,
      "note": "马草"
    },
    {
      "id": "m_cooking_442",
      "kind": "craft",
      "skillId": "pengren",
      "name": "苍生·酥油烧饼",
      "level": 50,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89353",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89359",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30842",
          "qty": 15
        },
        {
          "item": "m_m_5_89969",
          "qty": 3
        },
        {
          "item": "m_m_5_89172",
          "qty": 1
        },
        {
          "item": "m_m_5_31973",
          "qty": 10
        }
      ],
      "note": "烹饪 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_443",
      "kind": "craft",
      "skillId": "pengren",
      "name": "苍生·菹菜拌腱肉",
      "level": 50,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89354",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89360",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30874",
          "qty": 15
        },
        {
          "item": "m_m_5_89971",
          "qty": 3
        },
        {
          "item": "m_m_5_30843",
          "qty": 1
        },
        {
          "item": "m_m_5_31976",
          "qty": 10
        }
      ],
      "note": "烹饪 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_421",
      "kind": "craft",
      "skillId": "pengren",
      "name": "苍生·嘉陵月夜宴（内攻）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89305",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89311",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32014",
          "qty": 2
        },
        {
          "item": "m_m_5_89970",
          "qty": 15
        },
        {
          "item": "m_m_5_30853",
          "qty": 2
        },
        {
          "item": "m_m_5_30827",
          "qty": 20
        },
        {
          "item": "m_m_5_31974",
          "qty": 20
        }
      ],
      "note": "烹饪 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_422",
      "kind": "craft",
      "skillId": "pengren",
      "name": "苍生·椒香暖玉宴（治疗）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89306",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89312",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32014",
          "qty": 2
        },
        {
          "item": "m_m_5_89970",
          "qty": 15
        },
        {
          "item": "fengwangjiang",
          "qty": 2
        },
        {
          "item": "m_m_5_30874",
          "qty": 20
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        }
      ],
      "note": "烹饪 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_423",
      "kind": "craft",
      "skillId": "pengren",
      "name": "苍生·红汤沸鼎宴（仇恨）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89307",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89313",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32014",
          "qty": 2
        },
        {
          "item": "m_m_5_89971",
          "qty": 15
        },
        {
          "item": "m_m_5_30853",
          "qty": 2
        },
        {
          "item": "m_m_5_30875",
          "qty": 20
        },
        {
          "item": "m_m_5_31985",
          "qty": 20
        }
      ],
      "note": "烹饪 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_424",
      "kind": "craft",
      "skillId": "pengren",
      "name": "苍生·朝天门宴（防御）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89308",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89314",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32014",
          "qty": 2
        },
        {
          "item": "m_m_5_89971",
          "qty": 15
        },
        {
          "item": "m_m_5_30856",
          "qty": 2
        },
        {
          "item": "m_m_5_30874",
          "qty": 20
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        }
      ],
      "note": "烹饪 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_438",
      "kind": "craft",
      "skillId": "pengren",
      "name": "苍生·渝州小面",
      "level": 50,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89349",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89355",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30874",
          "qty": 15
        },
        {
          "item": "m_m_5_89970",
          "qty": 3
        },
        {
          "item": "m_m_5_31973",
          "qty": 10
        },
        {
          "item": "m_m_5_31976",
          "qty": 10
        }
      ],
      "note": "烹饪 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_440",
      "kind": "craft",
      "skillId": "pengren",
      "name": "苍生·藤椒鱼片",
      "level": 50,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89351",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89357",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "m_m_5_30827",
          "qty": 15
        },
        {
          "item": "m_m_5_89970",
          "qty": 3
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31974",
          "qty": 10
        }
      ],
      "note": "烹饪 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_tailoring_1447",
      "kind": "craft",
      "skillId": "fengren",
      "name": "苍生·蜀锦绣·腕（元气）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89434",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89448",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30856",
          "qty": 6
        },
        {
          "item": "m_m_5_30853",
          "qty": 5
        },
        {
          "item": "m_m_5_30845",
          "qty": 10
        },
        {
          "item": "baihua_bu",
          "qty": 10
        },
        {
          "item": "m_m_5_32000",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1449",
      "kind": "craft",
      "skillId": "fengren",
      "name": "苍生·蜀锦绣·腕（根骨）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89436",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89450",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 6
        },
        {
          "item": "m_m_5_30855",
          "qty": 5
        },
        {
          "item": "m_m_5_30845",
          "qty": 10
        },
        {
          "item": "qicaixian",
          "qty": 10
        },
        {
          "item": "m_m_5_32004",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1450",
      "kind": "craft",
      "skillId": "fengren",
      "name": "苍生·蜀锦绣·腕（仇恨）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89437",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89451",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30855",
          "qty": 6
        },
        {
          "item": "m_m_5_30856",
          "qty": 5
        },
        {
          "item": "m_m_5_30850",
          "qty": 10
        },
        {
          "item": "wuseshi",
          "qty": 10
        },
        {
          "item": "m_m_5_32002",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1451",
      "kind": "craft",
      "skillId": "fengren",
      "name": "苍生·蜀锦绣·腕（破防）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89438",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89452",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 6
        },
        {
          "item": "m_m_5_30855",
          "qty": 5
        },
        {
          "item": "m_m_5_30845",
          "qty": 10
        },
        {
          "item": "yinsi_duan",
          "qty": 10
        },
        {
          "item": "m_m_5_32003",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1452",
      "kind": "craft",
      "skillId": "fengren",
      "name": "苍生·蜀锦绣·腕（会心）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89439",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89453",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 6
        },
        {
          "item": "m_m_5_30856",
          "qty": 5
        },
        {
          "item": "m_m_5_30850",
          "qty": 10
        },
        {
          "item": "yinsi_duan",
          "qty": 10
        },
        {
          "item": "m_m_5_32003",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1453",
      "kind": "craft",
      "skillId": "fengren",
      "name": "苍生·蜀锦绣·腕（无双）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89440",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89454",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30855",
          "qty": 6
        },
        {
          "item": "m_m_5_30853",
          "qty": 5
        },
        {
          "item": "shoupijiao",
          "qty": 10
        },
        {
          "item": "baihua_bu",
          "qty": 10
        },
        {
          "item": "m_m_5_32000",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1454",
      "kind": "craft",
      "skillId": "fengren",
      "name": "苍生·蜀锦绣·鞋（攻击）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89441",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89455",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 6
        },
        {
          "item": "m_m_5_30855",
          "qty": 5
        },
        {
          "item": "m_m_5_30850",
          "qty": 10
        },
        {
          "item": "qicaixian",
          "qty": 10
        },
        {
          "item": "m_m_5_32004",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1455",
      "kind": "craft",
      "skillId": "fengren",
      "name": "苍生·蜀锦绣·鞋（治疗）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89442",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89456",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30856",
          "qty": 6
        },
        {
          "item": "m_m_5_30853",
          "qty": 5
        },
        {
          "item": "m_m_5_30845",
          "qty": 10
        },
        {
          "item": "baihua_bu",
          "qty": 10
        },
        {
          "item": "m_m_5_32000",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1456",
      "kind": "craft",
      "skillId": "fengren",
      "name": "苍生·蜀锦绣·鞋（加速）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89443",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89457",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30855",
          "qty": 6
        },
        {
          "item": "fengwangjiang",
          "qty": 5
        },
        {
          "item": "m_m_5_30845",
          "qty": 10
        },
        {
          "item": "yinsi_duan",
          "qty": 10
        },
        {
          "item": "m_m_5_32003",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1457",
      "kind": "craft",
      "skillId": "fengren",
      "name": "苍生·蜀锦绣·衣（体质）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89444",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89458",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 6
        },
        {
          "item": "fengwangjiang",
          "qty": 5
        },
        {
          "item": "m_m_5_30845",
          "qty": 10
        },
        {
          "item": "baihua_bu",
          "qty": 10
        },
        {
          "item": "m_m_5_32000",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1458",
      "kind": "craft",
      "skillId": "fengren",
      "name": "苍生·蜀锦绣·衣（化劲）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89445",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89459",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30855",
          "qty": 6
        },
        {
          "item": "fengwangjiang",
          "qty": 5
        },
        {
          "item": "m_m_5_30845",
          "qty": 10
        },
        {
          "item": "shuran_bu",
          "qty": 10
        },
        {
          "item": "m_m_5_32001",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1459",
      "kind": "craft",
      "skillId": "fengren",
      "name": "苍生·蜀锦绣·衣（御劲）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89446",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89460",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30856",
          "qty": 6
        },
        {
          "item": "m_m_5_30855",
          "qty": 5
        },
        {
          "item": "shoupijiao",
          "qty": 10
        },
        {
          "item": "yinsi_duan",
          "qty": 10
        },
        {
          "item": "m_m_5_32003",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1475",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元赤地衫",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112586",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 10
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "wuseshi",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1476",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元烽火衫",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112587",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30853",
          "qty": 10
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "yinsi_duan",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1477",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元风鹤衫",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112585",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "fengwangjiang",
          "qty": 10
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "qicaixian",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1483",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元风鹤鞋",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112567",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.7600002288818359
        },
        {
          "item": "m_x_7_112789",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112790_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112791_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_114859_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114860_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114861",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "fengwangjiang",
          "qty": 10
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "qicaixian",
          "qty": 20
        },
        {
          "item": "m_m_5_90338",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1484",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元木声鞋",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112571",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 10
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "wuseshi",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1485",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元松绿鞋",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112570",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.7600002288818359
        },
        {
          "item": "m_x_7_112792",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112793_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112794_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_114862_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114863_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114864",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30853",
          "qty": 10
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "yinsi_duan",
          "qty": 20
        },
        {
          "item": "m_m_5_90338",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1489",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元风鹤护腕",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112555",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "fengwangjiang",
          "qty": 10
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "qicaixian",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1490",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元木声护腕",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112559",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 10
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "wuseshi",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_tailoring_1491",
      "kind": "craft",
      "skillId": "fengren",
      "name": "玄元松绿护腕",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112558",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30853",
          "qty": 10
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "yinsi_duan",
          "qty": 20
        },
        {
          "item": "bairanxian",
          "qty": 20
        }
      ],
      "note": "缝纫 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_medicine_396",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "苍生·渝州摧锋丹",
      "level": 50,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89329",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89335",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "m_m_5_30835",
          "qty": 4
        },
        {
          "item": "m_m_5_89973",
          "qty": 5
        },
        {
          "item": "m_m_5_6646",
          "qty": 20
        }
      ],
      "note": "制药 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_397",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "苍生·函谷疾咏丹",
      "level": 50,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89330",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89336",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30855",
          "qty": 1
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "m_m_5_30835",
          "qty": 4
        },
        {
          "item": "m_m_5_89974",
          "qty": 5
        },
        {
          "item": "m_m_5_6648",
          "qty": 20
        }
      ],
      "note": "制药 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_398",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "苍生·中原破阵丹",
      "level": 50,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89331",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89337",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "m_m_5_30835",
          "qty": 4
        },
        {
          "item": "yaoyin",
          "qty": 5
        },
        {
          "item": "m_m_5_31995",
          "qty": 20
        }
      ],
      "note": "制药 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_founding_1276",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·坠宵熔锭（攻击）",
      "level": 50,
      "tier": 4,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89368",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89372",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "m_m_5_30845",
          "qty": 5
        },
        {
          "item": "m_m_5_89965",
          "qty": 5
        },
        {
          "item": "m_m_5_31992",
          "qty": 10
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1277",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·絮泊熔锭（疗伤）",
      "level": 50,
      "tier": 4,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89369",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89373",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "shoupijiao",
          "qty": 5
        },
        {
          "item": "m_m_5_89968",
          "qty": 5
        },
        {
          "item": "m_m_5_31993",
          "qty": 10
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1283",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·峡金铸·兵（攻击）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89379",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89397",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 6
        },
        {
          "item": "m_m_5_30856",
          "qty": 5
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "m_x_5_90436",
          "qty": 4
        },
        {
          "item": "m_m_5_31991",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1284",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·峡金铸·兵（疗伤）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89380",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89398",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 6
        },
        {
          "item": "m_m_5_30855",
          "qty": 5
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "m_m_5_89961",
          "qty": 4
        },
        {
          "item": "m_m_5_31991",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1285",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·峡金铸·兵（武伤）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89381",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89399",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 6
        },
        {
          "item": "m_m_5_30856",
          "qty": 5
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "m_x_5_90437",
          "qty": 2
        },
        {
          "item": "m_m_5_31992",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1286",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·峡金铸·兵（仇恨）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89382",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89400",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30855",
          "qty": 6
        },
        {
          "item": "m_m_5_30856",
          "qty": 5
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "m_m_5_89963",
          "qty": 4
        },
        {
          "item": "m_m_5_31993",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1287",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·峡金铸·裤（身法）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89383",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89401",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 6
        },
        {
          "item": "m_m_5_30855",
          "qty": 5
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "m_m_5_89961",
          "qty": 4
        },
        {
          "item": "m_m_5_31991",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1288",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·峡金铸·裤（元气）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89384",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89402",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 6
        },
        {
          "item": "m_m_5_30853",
          "qty": 5
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "m_m_5_89962",
          "qty": 4
        },
        {
          "item": "m_m_5_31992",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1289",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·峡金铸·裤（力道）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89385",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89403",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 6
        },
        {
          "item": "m_m_5_30853",
          "qty": 5
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "m_x_5_90436",
          "qty": 4
        },
        {
          "item": "m_m_5_31992",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1290",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·峡金铸·裤（根骨）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89386",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89404",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30856",
          "qty": 6
        },
        {
          "item": "m_m_5_30853",
          "qty": 5
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "m_m_5_89968",
          "qty": 4
        },
        {
          "item": "m_m_5_31994",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1291",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·峡金铸·裤（仇恨）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89387",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89405",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 6
        },
        {
          "item": "m_m_5_30856",
          "qty": 5
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "m_x_5_90437",
          "qty": 2
        },
        {
          "item": "m_m_5_31991",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1292",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·峡金铸·裤（破防）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89388",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89406",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30856",
          "qty": 6
        },
        {
          "item": "m_m_5_30853",
          "qty": 5
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "m_m_5_89968",
          "qty": 4
        },
        {
          "item": "m_m_5_31994",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1293",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·峡金铸·裤（会心）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89389",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89407",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30856",
          "qty": 6
        },
        {
          "item": "m_m_5_30853",
          "qty": 5
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "m_m_5_89968",
          "qty": 4
        },
        {
          "item": "m_m_5_31994",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1294",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·峡金铸·裤（无双）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89390",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89408",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 6
        },
        {
          "item": "fengwangjiang",
          "qty": 5
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "m_m_5_89965",
          "qty": 4
        },
        {
          "item": "m_m_5_31991",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1295",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·峡金铸·头（攻击）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89391",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89409",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30856",
          "qty": 6
        },
        {
          "item": "m_m_5_30855",
          "qty": 5
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "m_x_5_90436",
          "qty": 4
        },
        {
          "item": "m_m_5_31994",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1296",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·峡金铸·头（治疗）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89392",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89410",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 6
        },
        {
          "item": "fengwangjiang",
          "qty": 5
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "m_m_5_89965",
          "qty": 4
        },
        {
          "item": "m_m_5_31991",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1297",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·峡金铸·头（加速）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89393",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89411",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 6
        },
        {
          "item": "m_m_5_30855",
          "qty": 5
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "m_x_5_90437",
          "qty": 2
        },
        {
          "item": "m_m_5_31992",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1298",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·峡金铸·腰（体质）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89394",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89412",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 6
        },
        {
          "item": "m_m_5_30853",
          "qty": 5
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "m_m_5_89966",
          "qty": 4
        },
        {
          "item": "m_m_5_31992",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1299",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·峡金铸·腰（御劲）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89395",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89413",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30856",
          "qty": 6
        },
        {
          "item": "fengwangjiang",
          "qty": 5
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "m_m_5_89964",
          "qty": 4
        },
        {
          "item": "m_m_5_31994",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1300",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·峡金铸·腰（化劲）",
      "level": 50,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89396",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9600000381469727
        },
        {
          "item": "m_x_5_89414",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.039999961853027344
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30855",
          "qty": 6
        },
        {
          "item": "fengwangjiang",
          "qty": 5
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "m_m_5_89967",
          "qty": 4
        },
        {
          "item": "m_m_5_31993",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1318",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·云冈石·兵（仇恨）",
      "level": 50,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89432",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "shoupijiao",
          "qty": 5
        },
        {
          "item": "m_m_5_89965",
          "qty": 5
        },
        {
          "item": "m_m_5_10176",
          "qty": 10
        },
        {
          "item": "m_m_5_31991",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1319",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元赤地帽",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112580",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.7600002288818359
        },
        {
          "item": "m_x_7_112783",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112784_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112785_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_114853_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114854_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114855",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 10
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "m_m_5_89963",
          "qty": 20
        },
        {
          "item": "m_m_5_90338",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1320",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元烽火帽",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112581",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.7600002288818359
        },
        {
          "item": "m_x_7_112786",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112787_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112788_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_114856_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114857_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114858",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30853",
          "qty": 10
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "m_m_5_89965",
          "qty": 20
        },
        {
          "item": "m_m_5_90338",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1321",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元风鹤帽",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112579",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.7600002288818359
        },
        {
          "item": "m_x_7_112783",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112784_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_112785_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.013333320617675781
        },
        {
          "item": "m_x_7_114853_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114854_2",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        },
        {
          "item": "m_x_7_114855",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.0666666030883789
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "fengwangjiang",
          "qty": 10
        },
        {
          "item": "shoupijiao",
          "qty": 20
        },
        {
          "item": "m_m_5_89968",
          "qty": 20
        },
        {
          "item": "m_m_5_90338",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1325",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元赤地护腰",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112562",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 10
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "m_m_5_89963",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1326",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元烽火护腰",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112563",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30853",
          "qty": 10
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "m_m_5_89965",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1328",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元木声护腰",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112565",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 10
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "m_m_5_89966",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1331",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元赤地裤",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112574",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 10
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "m_m_5_89963",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1334",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元木声裤",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112577",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30856",
          "qty": 10
        },
        {
          "item": "m_m_5_30850",
          "qty": 20
        },
        {
          "item": "m_m_5_89966",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1335",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "玄元松绿裤",
      "level": 50,
      "tier": 4,
      "energy": 200,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_7_112576",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "dimai",
          "qty": 1
        },
        {
          "item": "m_m_5_30853",
          "qty": 10
        },
        {
          "item": "m_m_5_30845",
          "qty": 20
        },
        {
          "item": "m_m_5_89967",
          "qty": 20
        },
        {
          "item": "m_m_5_10176",
          "qty": 20
        }
      ],
      "note": "锻造 · 50级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_furniture_127",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "邢窑白瓷罗合",
      "level": 12,
      "tier": 3,
      "energy": 126,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_10_157",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "wuseshi",
          "qty": 5
        },
        {
          "item": "m_m_5_35707",
          "qty": 10
        },
        {
          "item": "m_m_5_35702",
          "qty": 20
        }
      ],
      "note": "梓匠 · 12级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_cooking_356",
      "kind": "craft",
      "skillId": "pengren",
      "name": "咸鱼",
      "level": 13,
      "tier": 4,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_20971",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30827",
          "qty": 10
        },
        {
          "item": "m_m_5_31976",
          "qty": 10
        }
      ],
      "note": "烹饪 · 13级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_furniture_198",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "积木·木质标准弧料包",
      "level": 17,
      "tier": 4,
      "energy": 400,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_38122",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_35717",
          "qty": 1
        },
        {
          "item": "m_m_5_35713",
          "qty": 6
        },
        {
          "item": "m_m_5_35716",
          "qty": 6
        },
        {
          "item": "muban",
          "qty": 10
        },
        {
          "item": "m_m_5_30679",
          "qty": 10
        }
      ],
      "note": "梓匠 · 17级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_furniture_261",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "匾额·布坊",
      "level": 19,
      "tier": 4,
      "energy": 69,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_10_1281",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30852",
          "qty": 5
        },
        {
          "item": "m_m_5_35717",
          "qty": 1
        },
        {
          "item": "m_m_5_35714",
          "qty": 1
        }
      ],
      "note": "梓匠 · 19级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_furniture_306",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "槿花茵·一",
      "level": 21,
      "tier": 4,
      "energy": 69,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_10_1894",
          "qty": 1.5,
          "qtyMin": 1,
          "qtyMax": 2
        }
      ],
      "materials": [
        {
          "item": "m_m_5_35717",
          "qty": 3
        },
        {
          "item": "m_m_5_30852",
          "qty": 1
        },
        {
          "item": "m_x_5_35026",
          "qty": 20
        }
      ],
      "note": "梓匠 · 21级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_furniture_337",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "暮春落花·一",
      "level": 23,
      "tier": 4,
      "energy": 69,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_10_2229",
          "qty": 1.5,
          "qtyMin": 1,
          "qtyMax": 2
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30841",
          "qty": 10
        },
        {
          "item": "m_m_5_30852",
          "qty": 5
        },
        {
          "item": "m_x_5_35025",
          "qty": 20
        }
      ],
      "note": "梓匠 · 23级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_cooking_433",
      "kind": "craft",
      "skillId": "pengren",
      "name": "苍生·胡笳月夜宴（内攻）",
      "level": 24,
      "tier": 3,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89317",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_1829",
          "qty": 10
        },
        {
          "item": "m_m_5_89970",
          "qty": 7
        },
        {
          "item": "m_m_5_30827",
          "qty": 10
        },
        {
          "item": "m_m_5_30843",
          "qty": 5
        },
        {
          "item": "m_m_5_31974",
          "qty": 20
        }
      ],
      "note": "烹饪 · 24级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_furniture_313",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "鹰鳐纸鸢",
      "level": 26,
      "tier": 4,
      "energy": 57,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_10_2028",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_35717",
          "qty": 4
        },
        {
          "item": "m_m_5_35715",
          "qty": 10
        },
        {
          "item": "m_m_5_35716",
          "qty": 5
        },
        {
          "item": "m_m_5_10173",
          "qty": 10
        },
        {
          "item": "m_m_5_35704",
          "qty": 10
        }
      ],
      "note": "梓匠 · 26级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_furniture_347",
      "kind": "craft",
      "skillId": "zijiang",
      "name": "须弥座方柱",
      "level": 28,
      "tier": 4,
      "energy": 69,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_10_2241",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_35717",
          "qty": 10
        },
        {
          "item": "m_m_5_30853",
          "qty": 5
        },
        {
          "item": "m_m_5_35713",
          "qty": 20
        },
        {
          "item": "m_m_5_35701",
          "qty": 20
        }
      ],
      "note": "梓匠 · 28级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_cooking_435",
      "kind": "craft",
      "skillId": "pengren",
      "name": "苍生·黄云牧火宴（仇恨）",
      "level": 32,
      "tier": 3,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89319",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_1829",
          "qty": 10
        },
        {
          "item": "m_m_5_89971",
          "qty": 7
        },
        {
          "item": "m_m_5_30875",
          "qty": 10
        },
        {
          "item": "m_m_5_30845",
          "qty": 1
        },
        {
          "item": "m_m_5_31985",
          "qty": 20
        }
      ],
      "note": "烹饪 · 32级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_436",
      "kind": "craft",
      "skillId": "pengren",
      "name": "苍生·云中关宴（防御）",
      "level": 34,
      "tier": 3,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89320",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_1829",
          "qty": 10
        },
        {
          "item": "m_m_5_89971",
          "qty": 7
        },
        {
          "item": "m_m_5_30875",
          "qty": 10
        },
        {
          "item": "m_m_5_30842",
          "qty": 5
        },
        {
          "item": "m_m_5_31976",
          "qty": 20
        }
      ],
      "note": "烹饪 · 34级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_founding_1312",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·云冈石·腰（体质）",
      "level": 38,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89426",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30845",
          "qty": 5
        },
        {
          "item": "m_m_5_89962",
          "qty": 5
        },
        {
          "item": "m_m_5_10176",
          "qty": 10
        },
        {
          "item": "m_m_5_31992",
          "qty": 20
        }
      ],
      "note": "锻造 · 38级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1313",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·云冈石·腰（御劲）",
      "level": 40,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89427",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30850",
          "qty": 5
        },
        {
          "item": "m_m_5_89964",
          "qty": 5
        },
        {
          "item": "m_m_5_10176",
          "qty": 10
        },
        {
          "item": "m_m_5_31994",
          "qty": 20
        }
      ],
      "note": "锻造 · 40级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_founding_1314",
      "kind": "craft",
      "skillId": "duanzao",
      "name": "苍生·云冈石·腰（化劲）",
      "level": 42,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89428",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30845",
          "qty": 5
        },
        {
          "item": "m_m_5_89967",
          "qty": 5
        },
        {
          "item": "m_m_5_10176",
          "qty": 10
        },
        {
          "item": "m_m_5_31993",
          "qty": 20
        }
      ],
      "note": "锻造 · 42级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-21",
      "custom": false
    },
    {
      "id": "m_cooking_357",
      "kind": "craft",
      "skillId": "pengren",
      "name": "辣酱肉片",
      "level": 15,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_11521",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30824",
          "qty": 4
        },
        {
          "item": "m_m_5_31985",
          "qty": 1
        },
        {
          "item": "m_m_5_31976",
          "qty": 1
        }
      ],
      "note": "烹饪 · 15级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_359",
      "kind": "craft",
      "skillId": "pengren",
      "name": "戏凤饺",
      "level": 3,
      "tier": 3,
      "energy": 37,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_5232",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.6499996185302734
        },
        {
          "item": "m_x_5_5231",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.35000038146972656
        }
      ],
      "materials": [
        {
          "item": "m_m_5_5269",
          "qty": 1
        },
        {
          "item": "m_m_5_5270",
          "qty": 1
        },
        {
          "item": "m_m_5_31976",
          "qty": 1
        }
      ],
      "note": "烹饪 · 3级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_360",
      "kind": "craft",
      "skillId": "pengren",
      "name": "盘龙饺",
      "level": 3,
      "tier": 3,
      "energy": 37,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_5230",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.6499996185302734
        },
        {
          "item": "m_x_5_5229",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.35000038146972656
        }
      ],
      "materials": [
        {
          "item": "m_m_5_5269",
          "qty": 1
        },
        {
          "item": "m_m_5_5270",
          "qty": 1
        },
        {
          "item": "m_m_5_31976",
          "qty": 1
        }
      ],
      "note": "烹饪 · 3级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_371",
      "kind": "craft",
      "skillId": "pengren",
      "name": "百味宴",
      "level": 15,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31050",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9499998092651367
        },
        {
          "item": "m_x_5_2304",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.05000019073486328
        }
      ],
      "materials": [
        {
          "item": "m_m_5_1829",
          "qty": 10
        },
        {
          "item": "m_m_5_89171",
          "qty": 5
        },
        {
          "item": "m_m_5_30824",
          "qty": 10
        },
        {
          "item": "m_m_5_31973",
          "qty": 10
        },
        {
          "item": "m_x_5_31983",
          "qty": 10
        }
      ],
      "note": "烹饪 · 15级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_372",
      "kind": "craft",
      "skillId": "pengren",
      "name": "山河宴",
      "level": 15,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31051",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_x_5_1830",
          "qty": 10
        },
        {
          "item": "m_m_5_89171",
          "qty": 5
        },
        {
          "item": "m_m_5_30825",
          "qty": 10
        },
        {
          "item": "m_m_5_31974",
          "qty": 10
        },
        {
          "item": "m_m_5_31984",
          "qty": 10
        }
      ],
      "note": "烹饪 · 15级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_373",
      "kind": "craft",
      "skillId": "pengren",
      "name": "汉宫宴",
      "level": 15,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31052",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_1831",
          "qty": 10
        },
        {
          "item": "m_m_5_89171",
          "qty": 5
        },
        {
          "item": "m_m_5_30826",
          "qty": 10
        },
        {
          "item": "m_x_5_31975",
          "qty": 10
        },
        {
          "item": "m_m_5_31967",
          "qty": 10
        }
      ],
      "note": "烹饪 · 15级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_374",
      "kind": "craft",
      "skillId": "pengren",
      "name": "南山宴",
      "level": 15,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31053",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_x_5_1832",
          "qty": 10
        },
        {
          "item": "m_m_5_89171",
          "qty": 5
        },
        {
          "item": "m_m_5_30827",
          "qty": 10
        },
        {
          "item": "m_m_5_31976",
          "qty": 10
        },
        {
          "item": "m_m_5_31968",
          "qty": 10
        }
      ],
      "note": "烹饪 · 15级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_375",
      "kind": "craft",
      "skillId": "pengren",
      "name": "东海宴",
      "level": 15,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31054",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_1829",
          "qty": 10
        },
        {
          "item": "m_m_5_89171",
          "qty": 5
        },
        {
          "item": "zasui",
          "qty": 10
        },
        {
          "item": "m_m_5_31977",
          "qty": 10
        },
        {
          "item": "m_x_5_31979",
          "qty": 10
        }
      ],
      "note": "烹饪 · 15级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_376",
      "kind": "craft",
      "skillId": "pengren",
      "name": "任侠宴",
      "level": 15,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31055",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9499998092651367
        },
        {
          "item": "m_x_5_2299",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.05000019073486328
        }
      ],
      "materials": [
        {
          "item": "m_x_5_1830",
          "qty": 10
        },
        {
          "item": "m_m_5_89171",
          "qty": 5
        },
        {
          "item": "m_m_5_30823",
          "qty": 10
        },
        {
          "item": "m_m_5_31978",
          "qty": 10
        },
        {
          "item": "m_x_5_31981",
          "qty": 10
        }
      ],
      "note": "烹饪 · 15级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_377",
      "kind": "craft",
      "skillId": "pengren",
      "name": "兄弟宴",
      "level": 15,
      "tier": 3,
      "energy": 80,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31056",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9499998092651367
        },
        {
          "item": "m_x_5_2300",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.05000019073486328
        }
      ],
      "materials": [
        {
          "item": "m_m_5_1831",
          "qty": 10
        },
        {
          "item": "m_m_5_89171",
          "qty": 5
        },
        {
          "item": "m_m_5_30824",
          "qty": 10
        },
        {
          "item": "m_m_5_31985",
          "qty": 5
        },
        {
          "item": "m_x_5_31971",
          "qty": 5
        }
      ],
      "note": "烹饪 · 15级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_378",
      "kind": "craft",
      "skillId": "pengren",
      "name": "贵妃宴",
      "level": 9,
      "tier": 2,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31057",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_x_5_32007",
          "qty": 10
        },
        {
          "item": "m_m_5_89171",
          "qty": 2
        },
        {
          "item": "m_m_5_30825",
          "qty": 10
        },
        {
          "item": "m_m_5_31973",
          "qty": 5
        },
        {
          "item": "m_x_5_31983",
          "qty": 5
        }
      ],
      "note": "烹饪 · 9级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_379",
      "kind": "craft",
      "skillId": "pengren",
      "name": "欢庆宴",
      "level": 9,
      "tier": 2,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31058",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_x_5_32008",
          "qty": 10
        },
        {
          "item": "m_m_5_89171",
          "qty": 2
        },
        {
          "item": "m_m_5_30826",
          "qty": 10
        },
        {
          "item": "m_m_5_31974",
          "qty": 5
        },
        {
          "item": "m_m_5_31984",
          "qty": 5
        }
      ],
      "note": "烹饪 · 9级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_380",
      "kind": "craft",
      "skillId": "pengren",
      "name": "三头宴",
      "level": 9,
      "tier": 2,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31059",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9499998092651367
        },
        {
          "item": "m_x_5_2305",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.05000019073486328
        }
      ],
      "materials": [
        {
          "item": "m_x_5_32009",
          "qty": 10
        },
        {
          "item": "m_m_5_89171",
          "qty": 2
        },
        {
          "item": "m_m_5_30827",
          "qty": 10
        },
        {
          "item": "m_x_5_31975",
          "qty": 5
        },
        {
          "item": "m_m_5_31967",
          "qty": 5
        }
      ],
      "note": "烹饪 · 9级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_381",
      "kind": "craft",
      "skillId": "pengren",
      "name": "洗尘宴",
      "level": 9,
      "tier": 2,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31060",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_x_5_32010",
          "qty": 10
        },
        {
          "item": "m_m_5_89171",
          "qty": 2
        },
        {
          "item": "zasui",
          "qty": 10
        },
        {
          "item": "m_m_5_31976",
          "qty": 5
        },
        {
          "item": "m_m_5_31968",
          "qty": 5
        }
      ],
      "note": "烹饪 · 9级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_382",
      "kind": "craft",
      "skillId": "pengren",
      "name": "迎客宴",
      "level": 9,
      "tier": 2,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31061",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_x_5_32011",
          "qty": 10
        },
        {
          "item": "m_m_5_89171",
          "qty": 2
        },
        {
          "item": "m_m_5_30823",
          "qty": 10
        },
        {
          "item": "m_m_5_31977",
          "qty": 5
        },
        {
          "item": "m_x_5_31979",
          "qty": 5
        }
      ],
      "note": "烹饪 · 9级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_383",
      "kind": "craft",
      "skillId": "pengren",
      "name": "结缘宴",
      "level": 9,
      "tier": 2,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31062",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_x_5_32012",
          "qty": 10
        },
        {
          "item": "m_m_5_89171",
          "qty": 2
        },
        {
          "item": "m_m_5_30824",
          "qty": 10
        },
        {
          "item": "m_m_5_31978",
          "qty": 5
        },
        {
          "item": "m_x_5_31981",
          "qty": 5
        }
      ],
      "note": "烹饪 · 9级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_384",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·酸菜鱼",
      "level": 30,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71268",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30827",
          "qty": 15
        },
        {
          "item": "m_m_5_89171",
          "qty": 3
        },
        {
          "item": "m_m_5_31985",
          "qty": 10
        },
        {
          "item": "m_m_5_31969",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_386",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·白肉血肠",
      "level": 30,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71270",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9499998092651367
        },
        {
          "item": "m_x_5_2302",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.05000019073486328
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30825",
          "qty": 15
        },
        {
          "item": "m_m_5_89171",
          "qty": 3
        },
        {
          "item": "m_m_5_31985",
          "qty": 10
        },
        {
          "item": "m_m_5_31978",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_387",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·红烧扣肉",
      "level": 30,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71271",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30824",
          "qty": 15
        },
        {
          "item": "m_m_5_89171",
          "qty": 3
        },
        {
          "item": "m_m_5_31978",
          "qty": 10
        },
        {
          "item": "m_x_5_31975",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_388",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·太后饼",
      "level": 30,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71272",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30823",
          "qty": 15
        },
        {
          "item": "m_m_5_89171",
          "qty": 3
        },
        {
          "item": "m_m_5_31973",
          "qty": 10
        },
        {
          "item": "m_m_5_30829",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_389",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·灌汤包",
      "level": 30,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71273",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30823",
          "qty": 15
        },
        {
          "item": "m_m_5_89171",
          "qty": 3
        },
        {
          "item": "m_m_5_31973",
          "qty": 10
        },
        {
          "item": "m_m_5_31977",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_390",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·骨肉相连",
      "level": 30,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71274",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30826",
          "qty": 15
        },
        {
          "item": "m_m_5_89171",
          "qty": 3
        },
        {
          "item": "m_m_5_31974",
          "qty": 10
        },
        {
          "item": "m_m_5_31976",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_391",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·炸酱面",
      "level": 30,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71275",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "zasui",
          "qty": 15
        },
        {
          "item": "m_m_5_89171",
          "qty": 3
        },
        {
          "item": "m_m_5_31973",
          "qty": 10
        },
        {
          "item": "m_m_5_31976",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_392",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·鱼香肉丝",
      "level": 30,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71276",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30827",
          "qty": 5
        },
        {
          "item": "m_m_5_30826",
          "qty": 5
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31976",
          "qty": 5
        },
        {
          "item": "m_m_5_31985",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_394",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·毛血旺",
      "level": 30,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71278",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30825",
          "qty": 5
        },
        {
          "item": "zasui",
          "qty": 5
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31978",
          "qty": 5
        },
        {
          "item": "m_m_5_31976",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_395",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·栗子烧肉",
      "level": 30,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71279",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9499998092651367
        },
        {
          "item": "m_x_5_3505",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.05000019073486328
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30824",
          "qty": 5
        },
        {
          "item": "m_m_5_30823",
          "qty": 5
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31976",
          "qty": 5
        },
        {
          "item": "m_x_5_31980",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_396",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·煎饼果子",
      "level": 30,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71280",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30823",
          "qty": 5
        },
        {
          "item": "m_m_5_30824",
          "qty": 5
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31973",
          "qty": 5
        },
        {
          "item": "m_m_5_31968",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_398",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·白汁芦筋",
      "level": 30,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71282",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9499998092651367
        },
        {
          "item": "m_x_5_3236",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.05000019073486328
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30826",
          "qty": 5
        },
        {
          "item": "zasui",
          "qty": 5
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_x_5_31975",
          "qty": 5
        },
        {
          "item": "m_m_5_31970",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_399",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·杂碎面",
      "level": 30,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71283",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3,
          "chance": 0.9499998092651367
        },
        {
          "item": "m_x_5_2292",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.05000019073486328
        }
      ],
      "materials": [
        {
          "item": "zasui",
          "qty": 5
        },
        {
          "item": "m_m_5_30827",
          "qty": 5
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31976",
          "qty": 5
        },
        {
          "item": "m_m_5_31973",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_400",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·皮蛋瘦肉粥",
      "level": 30,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71284",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "m_m_5_30824",
          "qty": 15
        },
        {
          "item": "m_m_5_89171",
          "qty": 3
        },
        {
          "item": "m_m_5_31977",
          "qty": 10
        },
        {
          "item": "m_m_5_30829",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_402",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·鱼片砂锅粥",
      "level": 30,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71286",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "m_m_5_30827",
          "qty": 15
        },
        {
          "item": "m_m_5_89171",
          "qty": 3
        },
        {
          "item": "m_m_5_31976",
          "qty": 10
        },
        {
          "item": "m_m_5_31969",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_403",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·三鲜粥",
      "level": 30,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71287",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "zasui",
          "qty": 15
        },
        {
          "item": "m_m_5_89171",
          "qty": 3
        },
        {
          "item": "m_m_5_31969",
          "qty": 10
        },
        {
          "item": "m_m_5_31977",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_404",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·咸骨粥",
      "level": 30,
      "tier": 4,
      "energy": 75,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71288",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "m_m_5_30826",
          "qty": 15
        },
        {
          "item": "m_m_5_89171",
          "qty": 3
        },
        {
          "item": "m_m_5_31974",
          "qty": 10
        },
        {
          "item": "m_x_5_31982",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_405",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·贡丸汤",
      "level": 30,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71289",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30823",
          "qty": 5
        },
        {
          "item": "m_m_5_30827",
          "qty": 5
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31973",
          "qty": 5
        },
        {
          "item": "m_x_5_31983",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_406",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·杂碎汤",
      "level": 30,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71290",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "zasui",
          "qty": 5
        },
        {
          "item": "m_m_5_30823",
          "qty": 5
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31976",
          "qty": 5
        },
        {
          "item": "m_m_5_31984",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_407",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·鱼头豆腐汤",
      "level": 30,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71291",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30827",
          "qty": 5
        },
        {
          "item": "m_m_5_30823",
          "qty": 5
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31977",
          "qty": 5
        },
        {
          "item": "m_m_5_31984",
          "qty": 10
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_410",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·水晶芙蓉宴",
      "level": 30,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71294",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32014",
          "qty": 2
        },
        {
          "item": "m_m_5_89171",
          "qty": 15
        },
        {
          "item": "m_m_5_30823",
          "qty": 20
        },
        {
          "item": "zasui",
          "qty": 20
        },
        {
          "item": "m_x_5_31983",
          "qty": 20
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_411",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·玉笛谁家听落梅",
      "level": 30,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71295",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32014",
          "qty": 2
        },
        {
          "item": "m_m_5_89171",
          "qty": 15
        },
        {
          "item": "m_m_5_30824",
          "qty": 20
        },
        {
          "item": "m_m_5_30823",
          "qty": 20
        },
        {
          "item": "m_m_5_31984",
          "qty": 20
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_412",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·二十四桥明月夜",
      "level": 30,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71296",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32014",
          "qty": 2
        },
        {
          "item": "m_m_5_89171",
          "qty": 15
        },
        {
          "item": "m_m_5_30825",
          "qty": 20
        },
        {
          "item": "m_m_5_30824",
          "qty": 20
        },
        {
          "item": "m_m_5_31967",
          "qty": 20
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_413",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·鸳鸯烩珍宴",
      "level": 30,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71297",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32014",
          "qty": 2
        },
        {
          "item": "m_m_5_89171",
          "qty": 15
        },
        {
          "item": "m_m_5_30826",
          "qty": 20
        },
        {
          "item": "m_m_5_30825",
          "qty": 20
        },
        {
          "item": "m_m_5_31968",
          "qty": 20
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_414",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·蜀味烘焙宴",
      "level": 30,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71298",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32014",
          "qty": 2
        },
        {
          "item": "m_m_5_89171",
          "qty": 15
        },
        {
          "item": "m_m_5_30827",
          "qty": 20
        },
        {
          "item": "m_m_5_30826",
          "qty": 20
        },
        {
          "item": "m_x_5_31979",
          "qty": 20
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_415",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·鸿门宴",
      "level": 30,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71299",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.9499998092651367
        },
        {
          "item": "m_x_5_2303",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1,
          "chance": 0.05000019073486328
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32014",
          "qty": 2
        },
        {
          "item": "m_m_5_89171",
          "qty": 15
        },
        {
          "item": "zasui",
          "qty": 20
        },
        {
          "item": "m_m_5_30827",
          "qty": 20
        },
        {
          "item": "m_x_5_31981",
          "qty": 20
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_416",
      "kind": "craft",
      "skillId": "pengren",
      "name": "风语·团圆宴",
      "level": 30,
      "tier": 4,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71300",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_32014",
          "qty": 2
        },
        {
          "item": "m_m_5_89171",
          "qty": 15
        },
        {
          "item": "m_m_5_30823",
          "qty": 20
        },
        {
          "item": "zasui",
          "qty": 20
        },
        {
          "item": "m_x_5_31971",
          "qty": 20
        }
      ],
      "note": "烹饪 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_432",
      "kind": "craft",
      "skillId": "pengren",
      "name": "苍生·雁门猎风宴（外攻）",
      "level": 21,
      "tier": 3,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89316",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_1829",
          "qty": 10
        },
        {
          "item": "m_m_5_89971",
          "qty": 7
        },
        {
          "item": "m_m_5_30874",
          "qty": 10
        },
        {
          "item": "m_m_5_30842",
          "qty": 5
        },
        {
          "item": "m_m_5_31978",
          "qty": 20
        }
      ],
      "note": "烹饪 · 21级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_434",
      "kind": "craft",
      "skillId": "pengren",
      "name": "苍生·塞外暖羊宴（治疗）",
      "level": 27,
      "tier": 3,
      "energy": 120,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89318",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_m_5_1829",
          "qty": 10
        },
        {
          "item": "m_m_5_89971",
          "qty": 7
        },
        {
          "item": "m_m_5_30874",
          "qty": 10
        },
        {
          "item": "m_m_5_30844",
          "qty": 5
        },
        {
          "item": "m_m_5_31974",
          "qty": 20
        }
      ],
      "note": "烹饪 · 27级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_445",
      "kind": "craft",
      "skillId": "pengren",
      "name": "苍生·渝州酸辣粉",
      "level": 38,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89361",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "lushui",
          "qty": 2
        },
        {
          "item": "m_m_5_30843",
          "qty": 4
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31973",
          "qty": 18
        }
      ],
      "note": "烹饪 · 38级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_446",
      "kind": "craft",
      "skillId": "pengren",
      "name": "苍生·灵宝羊肉汤",
      "level": 40,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89362",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89168",
          "qty": 2
        },
        {
          "item": "m_m_5_31973",
          "qty": 15
        },
        {
          "item": "m_m_5_30875",
          "qty": 10
        },
        {
          "item": "m_m_5_30874",
          "qty": 1
        }
      ],
      "note": "烹饪 · 40级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_447",
      "kind": "craft",
      "skillId": "pengren",
      "name": "苍生·蒸河鱼",
      "level": 42,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89363",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89171",
          "qty": 2
        },
        {
          "item": "m_m_5_31974",
          "qty": 15
        },
        {
          "item": "lushui",
          "qty": 2
        },
        {
          "item": "m_m_5_30827",
          "qty": 3
        }
      ],
      "note": "烹饪 · 42级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_448",
      "kind": "craft",
      "skillId": "pengren",
      "name": "苍生·羊肉烩面",
      "level": 44,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89364",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "lushui",
          "qty": 2
        },
        {
          "item": "m_m_5_30874",
          "qty": 4
        },
        {
          "item": "m_m_5_89171",
          "qty": 1
        },
        {
          "item": "m_m_5_31973",
          "qty": 18
        }
      ],
      "note": "烹饪 · 44级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_449",
      "kind": "craft",
      "skillId": "pengren",
      "name": "苍生·酥油烙馍",
      "level": 46,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89365",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89172",
          "qty": 2
        },
        {
          "item": "m_m_5_31973",
          "qty": 15
        },
        {
          "item": "m_m_5_30845",
          "qty": 2
        },
        {
          "item": "m_m_5_30842",
          "qty": 1
        }
      ],
      "note": "烹饪 · 46级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_cooking_450",
      "kind": "craft",
      "skillId": "pengren",
      "name": "苍生·曲香蒸肉",
      "level": 48,
      "tier": 3,
      "energy": 50,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89366",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89168",
          "qty": 2
        },
        {
          "item": "m_m_5_31974",
          "qty": 15
        },
        {
          "item": "lushui",
          "qty": 2
        },
        {
          "item": "m_m_5_30824",
          "qty": 1
        }
      ],
      "note": "烹饪 · 48级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_364",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "鉴影散",
      "level": 6,
      "tier": 4,
      "energy": 40,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_40538",
          "qty": 1,
          "qtyMin": 1,
          "qtyMax": 1
        }
      ],
      "materials": [
        {
          "item": "m_x_5_40562",
          "qty": 1
        },
        {
          "item": "m_m_5_30835",
          "qty": 10
        }
      ],
      "note": "制药 · 6级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_367",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·上品玉璃散",
      "level": 30,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71242",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "m_m_5_30834",
          "qty": 10
        },
        {
          "item": "m_m_5_30835",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 4
        },
        {
          "item": "m_m_5_31997",
          "qty": 20
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_368",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·上品破秽散",
      "level": 30,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71243",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30835",
          "qty": 10
        },
        {
          "item": "m_m_5_30836",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 4
        },
        {
          "item": "m_m_5_31998",
          "qty": 20
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_369",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·上品凝神散",
      "level": 30,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71244",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30855",
          "qty": 1
        },
        {
          "item": "m_m_5_30836",
          "qty": 10
        },
        {
          "item": "shaoyao",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 4
        },
        {
          "item": "m_m_5_31999",
          "qty": 20
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_370",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·上品活气散",
      "level": 30,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71245",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "shaoyao",
          "qty": 10
        },
        {
          "item": "m_m_5_30838",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 4
        },
        {
          "item": "m_m_5_6646",
          "qty": 20
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_371",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·上品亢龙散",
      "level": 30,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71246",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30838",
          "qty": 10
        },
        {
          "item": "shanhu",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 4
        },
        {
          "item": "m_m_5_6648",
          "qty": 20
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_372",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·上品展凤散",
      "level": 30,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71247",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30855",
          "qty": 1
        },
        {
          "item": "shanhu",
          "qty": 10
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 4
        },
        {
          "item": "m_m_5_31995",
          "qty": 20
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_373",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·上品益气散",
      "level": 30,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71248",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "m_m_5_30831",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 4
        },
        {
          "item": "m_m_5_31996",
          "qty": 20
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_374",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·上品长恨散",
      "level": 30,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71249",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30831",
          "qty": 10
        },
        {
          "item": "m_m_5_30832",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 4
        },
        {
          "item": "m_m_5_31997",
          "qty": 20
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_375",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·中品玉璃散",
      "level": 30,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71250",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30831",
          "qty": 5
        },
        {
          "item": "m_m_5_30832",
          "qty": 5
        },
        {
          "item": "m_m_5_30833",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_31998",
          "qty": 10
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_376",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·中品破秽散",
      "level": 30,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71251",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30832",
          "qty": 5
        },
        {
          "item": "m_m_5_30833",
          "qty": 5
        },
        {
          "item": "m_m_5_30834",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_31999",
          "qty": 10
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_377",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·中品凝神散",
      "level": 30,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71252",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30833",
          "qty": 5
        },
        {
          "item": "m_m_5_30834",
          "qty": 5
        },
        {
          "item": "m_m_5_30835",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_6646",
          "qty": 10
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_378",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·中品活气散",
      "level": 30,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71253",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30834",
          "qty": 5
        },
        {
          "item": "m_m_5_30835",
          "qty": 5
        },
        {
          "item": "m_m_5_30836",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_6648",
          "qty": 10
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_379",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·中品亢龙散",
      "level": 30,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71254",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30835",
          "qty": 5
        },
        {
          "item": "m_m_5_30836",
          "qty": 5
        },
        {
          "item": "shaoyao",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_31995",
          "qty": 10
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_380",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·中品展凤散",
      "level": 30,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71255",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30836",
          "qty": 5
        },
        {
          "item": "shaoyao",
          "qty": 5
        },
        {
          "item": "m_m_5_30838",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_31996",
          "qty": 10
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_404",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "苍生·渝州摧锋散",
      "level": 42,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89341",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "gancao",
          "qty": 5
        },
        {
          "item": "m_m_5_30835",
          "qty": 2
        },
        {
          "item": "m_m_5_30838",
          "qty": 10
        },
        {
          "item": "m_m_5_89973",
          "qty": 1
        },
        {
          "item": "m_m_5_31999",
          "qty": 10
        }
      ],
      "note": "制药 · 42级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_405",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "苍生·函谷疾咏散",
      "level": 32,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89342",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "gancao",
          "qty": 5
        },
        {
          "item": "m_m_5_30835",
          "qty": 2
        },
        {
          "item": "shanhu",
          "qty": 10
        },
        {
          "item": "m_m_5_89974",
          "qty": 1
        },
        {
          "item": "m_m_5_6646",
          "qty": 10
        }
      ],
      "note": "制药 · 32级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_406",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "苍生·中原破阵散",
      "level": 38,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89343",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30842",
          "qty": 5
        },
        {
          "item": "m_m_5_30835",
          "qty": 2
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "yaoyin",
          "qty": 1
        },
        {
          "item": "m_m_5_6648",
          "qty": 10
        }
      ],
      "note": "制药 · 38级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_407",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "苍生·河洛生息散",
      "level": 40,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89344",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "gancao",
          "qty": 5
        },
        {
          "item": "m_m_5_30835",
          "qty": 2
        },
        {
          "item": "m_m_5_30832",
          "qty": 10
        },
        {
          "item": "m_m_5_89973",
          "qty": 1
        },
        {
          "item": "m_m_5_31996",
          "qty": 10
        }
      ],
      "note": "制药 · 40级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_408",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "苍生·云州固阵散",
      "level": 28,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89345",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "gancao",
          "qty": 5
        },
        {
          "item": "m_m_5_30835",
          "qty": 2
        },
        {
          "item": "m_m_5_30833",
          "qty": 10
        },
        {
          "item": "m_m_5_89973",
          "qty": 1
        },
        {
          "item": "m_m_5_31998",
          "qty": 10
        }
      ],
      "note": "制药 · 28级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_409",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "引元丹",
      "level": 35,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_89724",
          "qty": 4,
          "qtyMin": 3,
          "qtyMax": 5
        }
      ],
      "materials": [
        {
          "item": "m_m_5_89167",
          "qty": 4
        },
        {
          "item": "m_m_5_89168",
          "qty": 4
        },
        {
          "item": "m_m_5_30842",
          "qty": 6
        },
        {
          "item": "m_m_5_30843",
          "qty": 6
        },
        {
          "item": "yaoyin",
          "qty": 2
        }
      ],
      "note": "制药 · 35级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_381",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·中品益气散",
      "level": 30,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71256",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "shaoyao",
          "qty": 5
        },
        {
          "item": "m_m_5_30838",
          "qty": 5
        },
        {
          "item": "shanhu",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_31997",
          "qty": 10
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_382",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·中品长恨散",
      "level": 30,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71257",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30838",
          "qty": 5
        },
        {
          "item": "shanhu",
          "qty": 5
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_31998",
          "qty": 10
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_384",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·上品轻身丹",
      "level": 30,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71259",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "m_m_5_30831",
          "qty": 10
        },
        {
          "item": "m_m_5_30832",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 4
        },
        {
          "item": "m_m_5_6646",
          "qty": 20
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_385",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·上品聚魂丹",
      "level": 30,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71260",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "fengwangjiang",
          "qty": 1
        },
        {
          "item": "m_m_5_30832",
          "qty": 10
        },
        {
          "item": "m_m_5_30833",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 4
        },
        {
          "item": "m_m_5_6648",
          "qty": 20
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_386",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·上品大力丸",
      "level": 30,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71261",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30855",
          "qty": 1
        },
        {
          "item": "m_m_5_30833",
          "qty": 10
        },
        {
          "item": "m_m_5_30834",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 4
        },
        {
          "item": "m_m_5_31995",
          "qty": 20
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_387",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·上品静心丸",
      "level": 30,
      "tier": 4,
      "energy": 90,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71262",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30853",
          "qty": 1
        },
        {
          "item": "m_m_5_30834",
          "qty": 10
        },
        {
          "item": "m_m_5_30835",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 4
        },
        {
          "item": "m_m_5_31996",
          "qty": 20
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_388",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·中品健体丸",
      "level": 30,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71263",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "shanhu",
          "qty": 5
        },
        {
          "item": "m_m_5_30835",
          "qty": 5
        },
        {
          "item": "m_m_5_30836",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_31997",
          "qty": 10
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_389",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·中品轻身丹",
      "level": 30,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71264",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "gancao",
          "qty": 5
        },
        {
          "item": "m_m_5_30836",
          "qty": 5
        },
        {
          "item": "shaoyao",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_31998",
          "qty": 10
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_390",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风语·中品聚魂丹",
      "level": 30,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_71265",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30831",
          "qty": 5
        },
        {
          "item": "shaoyao",
          "qty": 5
        },
        {
          "item": "m_m_5_30838",
          "qty": 10
        },
        {
          "item": "m_m_5_89167",
          "qty": 1
        },
        {
          "item": "m_m_5_31999",
          "qty": 10
        }
      ],
      "note": "制药 · 30级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_351",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "金针·烟",
      "level": 6,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31099",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30834",
          "qty": 5
        },
        {
          "item": "gancao",
          "qty": 5
        },
        {
          "item": "m_m_5_30831",
          "qty": 10
        },
        {
          "item": "m_m_5_30849",
          "qty": 1
        },
        {
          "item": "m_m_5_31995",
          "qty": 10
        }
      ],
      "note": "制药 · 6级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_355",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "佳·纳元丹",
      "level": 5,
      "tier": 3,
      "energy": 20,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31103",
          "qty": 7,
          "qtyMin": 6,
          "qtyMax": 8
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30838",
          "qty": 5
        },
        {
          "item": "m_m_5_30834",
          "qty": 5
        },
        {
          "item": "m_m_5_30835",
          "qty": 10
        },
        {
          "item": "m_m_5_89974",
          "qty": 1
        },
        {
          "item": "m_m_5_31999",
          "qty": 10
        }
      ],
      "note": "制药 · 5级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_356",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "逍遥散",
      "level": 9,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31104",
          "qty": 1.5,
          "qtyMin": 1,
          "qtyMax": 2
        }
      ],
      "materials": [
        {
          "item": "shanhu",
          "qty": 5
        },
        {
          "item": "m_m_5_30835",
          "qty": 5
        },
        {
          "item": "m_m_5_30836",
          "qty": 10
        },
        {
          "item": "m_m_5_30849",
          "qty": 1
        },
        {
          "item": "m_m_5_6646",
          "qty": 10
        }
      ],
      "note": "制药 · 9级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_357",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "风身丸",
      "level": 10,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31105",
          "qty": 1.5,
          "qtyMin": 1,
          "qtyMax": 2
        }
      ],
      "materials": [
        {
          "item": "gancao",
          "qty": 5
        },
        {
          "item": "m_m_5_30836",
          "qty": 5
        },
        {
          "item": "shaoyao",
          "qty": 10
        },
        {
          "item": "m_m_5_89973",
          "qty": 1
        },
        {
          "item": "m_m_5_6648",
          "qty": 10
        }
      ],
      "note": "制药 · 10级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_358",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "忘情水",
      "level": 11,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31106",
          "qty": 1.5,
          "qtyMin": 1,
          "qtyMax": 2
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30831",
          "qty": 5
        },
        {
          "item": "shaoyao",
          "qty": 5
        },
        {
          "item": "m_m_5_30838",
          "qty": 10
        },
        {
          "item": "m_m_5_30849",
          "qty": 1
        },
        {
          "item": "m_m_5_31995",
          "qty": 10
        }
      ],
      "note": "制药 · 11级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_359",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "化功散",
      "level": 13,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31107",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30832",
          "qty": 5
        },
        {
          "item": "m_m_5_30838",
          "qty": 5
        },
        {
          "item": "shanhu",
          "qty": 10
        },
        {
          "item": "m_m_5_30847",
          "qty": 1
        },
        {
          "item": "m_m_5_31996",
          "qty": 10
        }
      ],
      "note": "制药 · 13级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    },
    {
      "id": "m_medicine_360",
      "kind": "craft",
      "skillId": "zhiyao",
      "name": "健胃散",
      "level": 15,
      "tier": 3,
      "energy": 60,
      "fee": 0,
      "outputs": [
        {
          "item": "m_x_5_31108",
          "qty": 2.5,
          "qtyMin": 2,
          "qtyMax": 3
        }
      ],
      "materials": [
        {
          "item": "m_m_5_30833",
          "qty": 5
        },
        {
          "item": "shanhu",
          "qty": 5
        },
        {
          "item": "gancao",
          "qty": 10
        },
        {
          "item": "m_m_5_30848",
          "qty": 1
        },
        {
          "item": "m_m_5_31997",
          "qty": 10
        }
      ],
      "note": "制药 · 15级 · JX3BOX 当前赛季配方",
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 2026-11-22",
      "custom": false
    }
  ],
  "servers": [
    {
      "id": "s_mengjiangnan",
      "name": "梦江南",
      "region": "电信一区"
    },
    {
      "id": "s_pozhenzi",
      "name": "破阵子",
      "region": "双线一区"
    },
    {
      "id": "s_dielianhua",
      "name": "蝶恋花",
      "region": "双线一区"
    },
    {
      "id": "s_jiandan",
      "name": "剑胆琴心",
      "region": "双线一区"
    },
    {
      "id": "s_youyuelun",
      "name": "幽月轮",
      "region": "双线一区"
    },
    {
      "id": "s_longzheng",
      "name": "龙争虎斗",
      "region": "双线二区"
    },
    {
      "id": "s_changancheng",
      "name": "长安城",
      "region": "双线二区"
    },
    {
      "id": "s_douzhuang",
      "name": "斗转星移",
      "region": "电信一区"
    },
    {
      "id": "s_qiankun",
      "name": "乾坤一掷",
      "region": "电信一区"
    },
    {
      "id": "s_weiwo",
      "name": "唯我独尊",
      "region": "电信一区"
    },
    {
      "id": "s_juedai",
      "name": "绝代天骄",
      "region": "电信五区"
    },
    {
      "id": "s_tianeping",
      "name": "天鹅坪",
      "region": "电信五区"
    },
    {
      "id": "s_feilong",
      "name": "飞龙在天",
      "region": "双线二区"
    },
    {
      "id": "s_jiutian",
      "name": "九天",
      "region": "电信新区"
    },
    {
      "id": "s_meijianxue",
      "name": "眉间雪",
      "region": "电信五区"
    },
    {
      "id": "s_shanhai",
      "name": "山海相逢",
      "region": "电信五区"
    },
    {
      "id": "s_aoxue",
      "name": "傲血戰意",
      "region": "双线三区"
    }
  ],
  "serverPrices": {
    "s_mengjiangnan": {
      "fengwangjiang": 162.27,
      "shoupijiao": 51.28,
      "qicaixian": 87.02,
      "bairanxian": 3.12,
      "fengyu_yi": 1188,
      "m_m_5_30852": 17.74,
      "m_m_5_30853": 125,
      "m_m_5_30828": 4.1,
      "m_m_5_89165": 10.73,
      "m_m_5_32000": 0.59,
      "guajian_bei": 57.98,
      "baihua_bu": 50.5,
      "guajian_yao": 89.19,
      "shuran_bu": 68.71,
      "m_m_5_32001": 0.66,
      "shuran_bag": 39.99,
      "m_m_5_10173": 30,
      "jinfeng_bag": 5333.63,
      "wuseshi": 87,
      "m_m_5_30856": 16.24,
      "m_m_5_30855": 158,
      "geyin_zhang": 155.03,
      "m_m_5_89298": 21.02,
      "m_m_5_30679": 15.14,
      "m_m_5_32004": 3.74,
      "m_m_5_30847": 9.5,
      "m_m_5_30846": 2.15,
      "yinsi_duan": 89,
      "m_m_5_32003": 0.59,
      "m_m_5_30848": 18.28,
      "m_m_5_32002": 0.59,
      "m_m_5_30850": 106.83,
      "m_m_5_30845": 112.3,
      "m_m_5_31397": 1.12,
      "m_m_5_89433": 3499.3,
      "m_m_5_89435": 3090.65,
      "m_m_5_31253": 197.88,
      "tongpao_fan": 1999.7,
      "m_m_5_30844": 0.21,
      "m_m_7_112569": 30888,
      "m_m_5_90210": 50.47,
      "m_m_5_35718": 16.2,
      "m_m_5_35719": 32.25,
      "m_m_5_30873": 12.1,
      "m_m_5_90205": 15.55,
      "m_m_8_614": 366,
      "shanshui_juan": 169.57,
      "m_m_5_3819": 90.6,
      "m_m_5_3779": 9.98,
      "m_m_8_36148": 1055.51,
      "m_m_8_19": 0.1,
      "m_m_5_89475": 950.34,
      "m_m_5_89474": 1180.85,
      "m_m_5_3820": 2,
      "m_m_5_30827": 1.9,
      "m_m_5_89970": 101.01,
      "m_m_5_32014": 134.99,
      "m_m_5_31978": 0.66,
      "m_m_5_31985": 0.61,
      "lucai": 16.05,
      "m_m_5_1831": 50.3,
      "m_m_5_31973": 0.6,
      "m_m_5_30849": 6.26,
      "m_m_5_71293": 31.86,
      "m_m_5_30826": 0.48,
      "m_m_5_89171": 10.77,
      "m_m_5_31974": 0.62,
      "m_m_5_31968": 3.25,
      "m_m_5_71292": 88.13,
      "m_m_5_30824": 0.23,
      "m_m_5_31967": 0.18,
      "m_m_5_71281": 13.15,
      "m_m_5_30823": 0.3,
      "m_m_5_31969": 0.69,
      "m_m_5_71277": 15.45,
      "m_m_5_89315": 887.88,
      "m_m_5_89969": 77.79,
      "m_m_5_31976": 0.72,
      "m_m_5_89303": 1645.51,
      "m_m_5_89971": 101.18,
      "lushui": 13.59,
      "m_m_5_30875": 0.3,
      "m_m_5_30829": 3.65,
      "m_m_5_30843": 0.3,
      "m_m_5_30874": 14.12,
      "m_m_5_30842": 0.2,
      "m_m_5_5270": 0.15,
      "m_m_5_31970": 0.66,
      "m_m_5_5269": 0.01,
      "m_m_5_31977": 0.6,
      "m_m_5_31013": 111.66,
      "gancao": 3.83,
      "m_m_5_31012": 207.5,
      "m_m_5_90034": 2828.88,
      "m_m_5_89172": 22.37,
      "m_m_5_89304": 1391.55,
      "m_m_5_26057": 653,
      "m_m_5_26231": 2.03,
      "m_m_5_89352": 300.3,
      "m_m_5_89350": 243.98,
      "m_m_5_71269": 80.3,
      "m_m_5_89346": 333.49,
      "m_m_5_89167": 10.7,
      "m_m_5_89348": 115.95,
      "m_m_5_71285": 80.27,
      "jieyuan_dan": 45.14,
      "m_m_5_30836": 1.75,
      "m_m_5_30832": 1.99,
      "m_m_5_30833": 2.2,
      "m_m_5_31997": 0.69,
      "m_m_5_89324": 48.22,
      "m_m_5_30831": 0.99,
      "m_m_5_89973": 88.96,
      "m_m_5_31996": 0.6,
      "m_m_5_71241": 50.08,
      "m_m_5_31995": 0.61,
      "m_m_5_71266": 24.32,
      "m_m_5_30838": 0.8,
      "shanhu": 3.94,
      "m_m_5_6646": 3.7,
      "m_m_5_89333": 549.78,
      "m_m_5_30835": 3.05,
      "m_m_5_89974": 48.86,
      "m_m_5_71267": 80.43,
      "m_m_5_90029": 390.96,
      "m_m_5_89168": 22.99,
      "yaoyin": 80.8,
      "m_m_5_89322": 399,
      "shaoyao": 3.41,
      "m_m_5_90206": 128.14,
      "m_m_5_30834": 3.37,
      "m_m_5_31998": 3.63,
      "m_m_5_90035": 1500,
      "m_m_5_89328": 357.39,
      "m_m_5_89340": 56.41,
      "m_m_5_89325": 367.99,
      "m_m_5_71258": 49.34,
      "m_m_5_31999": 0.61,
      "m_m_5_89327": 60.08,
      "m_m_5_89966": 62.29,
      "m_m_5_10176": 3.79,
      "m_m_5_31991": 3.73,
      "m_m_5_89377": 230.61,
      "m_m_5_89968": 74.56,
      "m_m_5_31993": 3.81,
      "m_m_5_89376": 118.42,
      "m_m_5_89965": 83.1,
      "m_m_5_31992": 3.61,
      "m_m_5_89375": 80,
      "m_m_5_89963": 79.1,
      "m_m_5_89169": 10.75,
      "m_m_5_31994": 3.67,
      "m_m_5_89962": 42.5,
      "m_m_5_31139": 4400.98,
      "m_m_5_89964": 57.09,
      "m_m_5_10027": 58,
      "m_m_5_89961": 52.96,
      "tiekuang": 3.37,
      "m_m_5_30676": 5.54,
      "m_m_5_30678": 1.4,
      "m_m_5_30674": 3.03,
      "m_m_5_30675": 4.64,
      "m_m_5_89967": 66.1,
      "m_m_5_89367": 666.7,
      "m_m_5_6246": 0.03,
      "m_m_5_6249": 0.25,
      "m_m_5_32787": 50.66,
      "m_m_7_112561": 32398.98,
      "m_m_8_25762": 50.98,
      "m_m_5_30841": 3,
      "m_m_5_10172": 30.77,
      "m_m_5_35708": 5.99,
      "m_m_5_90032": 3222.96,
      "m_m_8_632": 243.66,
      "m_m_8_634": 380.33,
      "m_m_8_636": 73.1,
      "m_m_5_90257": 485,
      "m_m_5_2578": 11.99,
      "muban": 28.11,
      "muliao": 4.45,
      "m_m_5_35707": 6,
      "m_m_5_35703": 3.6,
      "qiwuling": 25.1,
      "m_m_5_35716": 9,
      "m_m_5_35702": 3.58,
      "m_m_5_35715": 18.64,
      "zhuzi": 2.87,
      "m_m_5_35567": 2.87,
      "m_m_5_35704": 3.59,
      "m_m_5_35714": 27.88,
      "m_m_5_35701": 0.64,
      "m_m_5_35713": 22.97,
      "m_m_5_35705": 3.61,
      "m_m_10_1778": 1100.12,
      "m_m_10_948": 299.51,
      "m_m_5_89260": 15550.49,
      "m_m_10_1779": 998.61,
      "m_m_10_1880": 1240.22,
      "m_m_10_2034": 1380.63,
      "m_m_10_93": 16.32,
      "m_m_10_1882": 2222.33,
      "m_m_5_35717": 1.95,
      "m_m_10_2037": 1442.66,
      "m_m_10_164": 80.71,
      "m_m_5_52337": 1139.76,
      "m_m_5_40232": 2499.52,
      "m_m_5_35772": 986.62,
      "m_m_5_87917": 242.78,
      "m_m_5_87881": 8900.48,
      "zasui": 0.3,
      "g_5_30681": 0.59,
      "g_5_30680": 0.25,
      "m_x_5_89353": 263,
      "m_x_5_89359": 1000.11,
      "m_x_5_89305": 1345.88,
      "m_x_5_89308": 2100.47,
      "m_x_5_89349": 315.16,
      "m_x_5_89355": 829.97,
      "m_x_5_89351": 218.85,
      "m_x_5_89357": 799.15,
      "m_x_5_89434": 2689.01,
      "m_x_5_89448": 16600,
      "m_x_5_89436": 3597.76,
      "m_x_5_89450": 16997.91,
      "m_x_5_89438": 2999.1,
      "m_x_5_89452": 19453.95,
      "m_x_5_89439": 2750.8,
      "m_x_5_89453": 16399.98,
      "m_x_5_89440": 2999.49,
      "m_x_5_89454": 10999.92,
      "m_x_5_89441": 3047.96,
      "m_x_5_89455": 18000.5,
      "m_x_5_89456": 11998.97,
      "m_x_5_89443": 3080.02,
      "m_x_5_89444": 3300.09,
      "m_x_5_89458": 19000.34,
      "m_x_5_89445": 2894.98,
      "m_x_5_89459": 19997.08,
      "m_x_5_89446": 2989.32,
      "m_x_5_89329": 399.16,
      "m_x_5_89335": 1087.53,
      "m_x_5_89330": 385.37,
      "m_x_5_89336": 1797.99,
      "m_x_5_89331": 364.83,
      "m_x_5_89337": 1030.41,
      "m_x_5_89368": 429.79,
      "m_x_5_89372": 2000.07,
      "m_x_5_89369": 381.02,
      "m_x_5_89373": 2490.66,
      "m_x_5_90436": 54.68,
      "m_x_5_89379": 3127.49,
      "m_x_5_89397": 17777.71,
      "m_x_5_89380": 3632,
      "m_x_5_90437": 23.79,
      "m_x_5_89381": 2997.4,
      "m_x_5_89399": 23651,
      "m_x_5_89383": 3449.82,
      "m_x_5_89384": 3792.39,
      "m_x_5_89385": 4888.68,
      "m_x_5_89403": 19800,
      "m_x_5_89386": 3387.94,
      "m_x_5_89404": 14500,
      "m_x_5_89388": 3071.83,
      "m_x_5_89406": 18779,
      "m_x_5_89389": 2897.17,
      "m_x_5_89407": 20787.16,
      "m_x_5_89390": 3207.24,
      "m_x_5_89391": 2859.99,
      "m_x_5_89409": 19489.89,
      "m_x_5_89392": 3099.26,
      "m_x_5_89393": 3100.41,
      "m_x_5_89411": 20000,
      "m_x_5_89394": 3878.6,
      "m_x_5_89395": 2887.63,
      "m_x_5_89413": 18992.08,
      "m_x_5_89396": 2766.05,
      "m_x_10_1281": 499.99,
      "m_x_10_1894": 55,
      "m_x_10_2229": 298.77,
      "m_x_5_89317": 470,
      "m_x_10_2028": 1600.66,
      "m_x_10_2241": 1190.3,
      "m_x_5_89319": 37.76,
      "m_x_5_89320": 280.12,
      "m_x_5_89426": 911.89,
      "m_x_5_89427": 1097.89,
      "m_x_5_89428": 1000.76,
      "m_x_5_89310": 11500.32,
      "m_x_5_89347": 475.65,
      "m_x_5_89356": 600.52,
      "m_x_5_89358": 545,
      "m_x_5_89323": 839,
      "m_x_5_89326": 758.4,
      "m_x_5_89334": 880,
      "m_x_5_89338": 879.91,
      "m_x_5_89339": 778,
      "m_x_5_89371": 1400.46,
      "m_x_5_26232": 3.45,
      "m_x_5_5232": 2,
      "m_x_5_5231": 3.99,
      "m_x_5_5230": 2.19,
      "m_x_5_5229": 2.63,
      "m_x_5_31050": 21,
      "m_x_5_2304": 15555,
      "m_x_5_31051": 349.99,
      "m_x_5_31052": 310.82,
      "m_x_5_31053": 453.93,
      "m_x_5_31054": 418.98,
      "m_x_5_31055": 3.52,
      "m_x_5_2299": 11345.16,
      "m_x_5_31056": 100.09,
      "m_x_5_2300": 7230,
      "m_x_5_31057": 85,
      "m_x_5_31059": 10000,
      "m_x_5_2305": 4231.1,
      "m_x_5_31061": 188.98,
      "m_x_5_31062": 200,
      "m_x_5_71268": 81.58,
      "m_x_5_71270": 91.5,
      "m_x_5_71271": 100.09,
      "m_x_5_71272": 80.23,
      "m_x_5_71273": 85.17,
      "m_x_5_71274": 80.18,
      "m_x_5_71275": 99.45,
      "m_x_5_71276": 27.9,
      "m_x_5_71278": 11.05,
      "m_x_5_71279": 34.31,
      "m_x_5_3505": 3000.02,
      "m_x_5_71280": 44.65,
      "m_x_5_71282": 55.07,
      "m_x_5_3236": 1006.11,
      "m_x_5_71283": 66.39,
      "m_x_5_2292": 3285.68,
      "m_x_5_71284": 80.32,
      "m_x_5_71286": 91.12,
      "m_x_5_71287": 90.06,
      "m_x_5_71288": 92.82,
      "m_x_5_71289": 35.54,
      "m_x_5_71290": 15.12,
      "m_x_5_71291": 30.69,
      "m_x_5_71294": 549.26,
      "m_x_5_71295": 284.94,
      "m_x_5_71296": 233.5,
      "m_x_5_71297": 188.19,
      "m_x_5_71298": 37.4,
      "m_x_5_71299": 371.5,
      "m_x_5_71300": 6.45,
      "m_x_5_89316": 1118.09,
      "m_x_5_89318": 1160.33,
      "m_x_5_89361": 42.8,
      "m_x_5_89362": 40.99,
      "m_x_5_89363": 45.55,
      "m_x_5_89364": 67.56,
      "m_x_5_89365": 209.99,
      "m_x_8_618": 366.66,
      "m_x_8_616": 400.11,
      "m_x_8_617": 388,
      "m_x_8_615": 398.99,
      "m_x_5_3810": 45.23,
      "m_x_8_25": 15.63,
      "m_x_8_21": 0.97,
      "m_x_5_3782": 1.21,
      "m_x_5_2433": 9.99,
      "m_x_8_625": 299,
      "m_x_8_22": 11.31,
      "m_x_8_23": 19.98,
      "m_x_8_626": 340.52,
      "m_x_5_2467": 12.27,
      "m_x_8_37": 35.47,
      "m_x_5_5245": 44.99,
      "m_x_5_5246": 47.07,
      "m_x_5_6077": 1,
      "m_x_8_31": 10.68,
      "m_x_8_69": 101.42,
      "m_x_8_70": 124.29,
      "m_x_5_22145": 65.79,
      "m_x_5_22917": 97,
      "m_x_5_22981": 133.35,
      "m_x_5_31252": 110,
      "m_x_5_31254": 175.73,
      "m_x_5_71194": 1850,
      "m_x_5_71195": 1545.03,
      "m_x_5_71196": 1074.24,
      "m_x_5_71198": 1346.51,
      "m_x_5_71199": 1160.58,
      "m_x_5_71200": 1844.44,
      "m_x_5_71201": 1239.86,
      "m_x_5_71202": 1080.84,
      "m_x_5_71203": 1880.88,
      "m_x_5_71204": 1186.86,
      "m_x_5_71205": 1098,
      "m_x_5_71206": 1842.64,
      "m_x_5_71207": 1400.32,
      "m_x_5_71211": 1700.62,
      "m_x_5_71212": 1900.91,
      "m_x_5_71214": 1140,
      "m_x_5_71215": 1900.1,
      "m_x_5_71216": 298.68,
      "m_x_5_71219": 298,
      "m_x_5_71220": 300.64,
      "m_x_5_71221": 299.5,
      "m_x_5_71222": 313.49,
      "m_x_5_71223": 354.13,
      "m_x_5_71224": 292.04,
      "m_x_5_71225": 288.96,
      "m_x_5_71226": 251.83,
      "m_x_5_71227": 336.79,
      "m_x_5_71228": 297.99,
      "m_x_5_71229": 268.34,
      "m_x_5_71230": 398.26,
      "m_x_5_71231": 252.97,
      "m_x_5_71235": 250,
      "m_x_5_71237": 266.9,
      "m_x_5_71239": 301,
      "m_x_5_85650": 900,
      "m_x_5_89461": 994.99,
      "m_x_5_89462": 949.99,
      "m_x_5_89463": 746,
      "m_x_5_89464": 1098.42,
      "m_x_5_89465": 832,
      "m_x_5_89466": 659.2,
      "m_x_5_89467": 879,
      "m_x_5_89468": 900.57,
      "m_x_5_89469": 990.02,
      "m_x_5_89470": 1069.75,
      "m_x_5_89471": 1147,
      "m_x_5_89472": 995.33,
      "m_x_5_89473": 1137,
      "m_x_5_90289": 333.33,
      "m_x_5_31099": 8.2,
      "m_x_5_31103": 10,
      "m_x_5_31104": 35.35,
      "m_x_5_31105": 260.3,
      "m_x_5_31106": 99.99,
      "m_x_5_31107": 44.71,
      "m_x_5_31108": 99.06,
      "m_x_5_40538": 54.99,
      "m_x_5_71242": 80,
      "m_x_5_71243": 80.17,
      "m_x_5_71244": 93,
      "m_x_5_71245": 55.51,
      "m_x_5_71246": 93.44,
      "m_x_5_71247": 97.34,
      "m_x_5_71248": 80.08,
      "m_x_5_71249": 399.99,
      "m_x_5_71250": 28.28,
      "m_x_5_71251": 49,
      "m_x_5_71252": 26.65,
      "m_x_5_71253": 60,
      "m_x_5_71254": 21.28,
      "m_x_5_71255": 29.23,
      "m_x_5_71256": 61,
      "m_x_5_71257": 56.73,
      "m_x_5_71259": 80.4,
      "m_x_5_71260": 80.7,
      "m_x_5_71261": 84.34,
      "m_x_5_71262": 113.25,
      "m_x_5_71263": 55.48,
      "m_x_5_71264": 29,
      "m_x_5_71265": 20,
      "m_x_5_89341": 72.8,
      "m_x_5_89342": 45.5,
      "m_x_5_89343": 78.42,
      "m_x_5_89344": 77.02,
      "m_x_5_89345": 35.81,
      "m_x_5_89724": 167.26,
      "m_x_5_2589": 7.88,
      "m_x_5_2631": 49.65,
      "m_x_8_629": 110.01,
      "m_x_8_630": 260.3,
      "m_x_8_631": 377.03,
      "m_x_5_2189": 8.55,
      "m_x_5_2594": 0.9,
      "m_x_5_2603": 19.99,
      "m_x_8_633": 273.68,
      "m_x_8_635": 260.8,
      "m_x_8_17542": 1688.19,
      "m_x_8_17544": 1308.57,
      "m_x_8_17545": 1003.78,
      "m_x_8_17546": 1329.01,
      "m_x_5_6024": 1,
      "m_x_5_6247": 2.84,
      "m_x_5_6248": 6.86,
      "m_x_5_10028": 58,
      "m_x_5_31140": 48,
      "m_x_5_31141": 140.3,
      "m_x_5_31142": 100.6,
      "m_x_5_31143": 145.93,
      "m_x_5_40539": 40.01,
      "m_x_5_71129": 91.2,
      "m_x_5_71130": 86.45,
      "m_x_5_71131": 117.1,
      "m_x_5_71132": 244,
      "m_x_5_71133": 1195.87,
      "m_x_5_71134": 2014.84,
      "m_x_5_71135": 1842.91,
      "m_x_5_71136": 1277.84,
      "m_x_5_71139": 1550.81,
      "m_x_5_71140": 1904.01,
      "m_x_5_71141": 1400,
      "m_x_5_71143": 1980.07,
      "m_x_5_71144": 1628,
      "m_x_5_71145": 1100.74,
      "m_x_5_71146": 2092.71,
      "m_x_5_71147": 1699.9,
      "m_x_5_71148": 1169.95,
      "m_x_5_71149": 2296,
      "m_x_5_71150": 1200.97,
      "m_x_5_71151": 1288.88,
      "m_x_5_71152": 2299.51,
      "m_x_5_71153": 1588.46,
      "m_x_5_71160": 1111.71,
      "m_x_5_71161": 339.31,
      "m_x_5_71163": 398.83,
      "m_x_5_71164": 296.19,
      "m_x_5_71165": 396.61,
      "m_x_5_71166": 304.76,
      "m_x_5_71167": 298.27,
      "m_x_5_71168": 241.4,
      "m_x_5_71169": 279.95,
      "m_x_5_71170": 285.91,
      "m_x_5_71171": 297.28,
      "m_x_5_71172": 276,
      "m_x_5_71173": 341.86,
      "m_x_5_71174": 296.95,
      "m_x_5_71175": 385.05,
      "m_x_5_71176": 379.99,
      "m_x_5_71182": 230.97,
      "m_x_5_71184": 299.29,
      "m_x_5_71185": 325.56,
      "m_x_5_71186": 329.88,
      "m_x_5_71187": 688.62,
      "m_x_5_71189": 45.02,
      "m_x_5_71190": 22.99,
      "m_x_5_71191": 39.99,
      "m_x_5_54537": 97.99,
      "m_x_5_89415": 635.25,
      "m_x_5_89416": 755,
      "m_x_5_89417": 635,
      "m_x_5_89418": 660.26,
      "m_x_5_89419": 966.65,
      "m_x_5_89420": 853,
      "m_x_5_89421": 700,
      "m_x_5_89422": 580,
      "m_x_5_89423": 678.97,
      "m_x_5_89424": 998,
      "m_x_5_89425": 800.83,
      "m_x_5_89429": 1489.29,
      "m_x_5_89430": 1200.91,
      "m_x_5_89431": 980,
      "m_x_5_90213": 15.65,
      "m_x_10_171": 3000,
      "m_x_10_172": 3900,
      "m_x_5_35004": 3.2,
      "m_x_5_35005": 2.59,
      "m_x_5_35006": 2.55,
      "m_x_5_35007": 2,
      "m_x_10_151": 2399.45,
      "m_x_10_153": 1187.22,
      "m_x_10_155": 1328.15,
      "m_x_10_156": 650.91,
      "m_x_10_160": 3389.11,
      "m_x_10_161": 3222.91,
      "m_x_10_163": 62.52,
      "m_x_10_165": 3222.02,
      "m_x_10_166": 2276.66,
      "m_x_10_167": 1066.01,
      "m_x_10_168": 3126.53,
      "m_x_10_169": 1710.21,
      "m_x_10_94": 80.5,
      "m_x_10_96": 80.51,
      "m_x_10_97": 89.55,
      "m_x_10_98": 146.33,
      "m_x_10_100": 94.66,
      "m_x_10_104": 282.12,
      "m_x_10_105": 109.53,
      "m_x_10_106": 66.01,
      "m_x_10_107": 178.72,
      "m_x_10_108": 177.65,
      "m_x_10_109": 79.45,
      "m_x_10_110": 68.02,
      "m_x_5_35771": 686.28,
      "m_x_5_35773": 330,
      "m_x_5_35774": 813.69,
      "m_x_5_35775": 889.39,
      "m_x_10_132": 888.02,
      "m_x_10_133": 999.33,
      "m_x_10_134": 666.31,
      "m_x_10_135": 1800.05,
      "m_x_10_136": 995,
      "m_x_10_137": 2100.66,
      "m_x_10_140": 777.93,
      "m_x_10_141": 2676.23,
      "m_x_10_146": 1500.83,
      "m_x_10_148": 6.46,
      "m_x_10_111": 70.12,
      "m_x_10_113": 11.64,
      "m_x_10_114": 400,
      "m_x_10_116": 1620.5,
      "m_x_10_117": 2938.22,
      "m_x_10_120": 140.13,
      "m_x_10_122": 258.15,
      "m_x_10_124": 1250.44,
      "m_x_10_125": 800.03,
      "m_x_10_126": 3344.12,
      "m_x_10_127": 927.21,
      "m_x_10_128": 999.43,
      "m_x_10_129": 3145.41,
      "m_x_10_436": 3976.52,
      "m_x_10_447": 2293.32,
      "m_x_10_450": 3575.11,
      "m_x_10_469": 1999.03,
      "m_x_10_471": 2165.47,
      "m_x_10_492": 2088.77,
      "m_x_5_38127": 1360.59,
      "m_x_5_38373": 3651,
      "m_x_5_38374": 1220.66,
      "m_x_5_38927": 5.25,
      "m_x_10_671": 550.11,
      "m_x_10_672": 2157.51,
      "m_x_10_673": 400.16,
      "m_x_10_674": 1418.55,
      "m_x_10_676": 810.52,
      "m_x_10_677": 1639.72,
      "m_x_10_678": 1222.51,
      "m_x_10_680": 1266.71,
      "m_x_10_681": 380.33,
      "m_x_10_683": 1222.9,
      "m_x_10_685": 2666.63,
      "m_x_10_686": 938.53,
      "m_x_10_1083": 510,
      "m_x_10_1085": 444.11,
      "m_x_10_1086": 444.91,
      "m_x_10_1087": 490.23,
      "m_x_10_1088": 587.11,
      "m_x_10_1090": 3385.55,
      "m_x_10_1277": 355,
      "m_x_10_1278": 355,
      "m_x_10_1279": 355,
      "m_x_10_1280": 355,
      "m_x_10_687": 1795.77,
      "m_x_10_943": 670.21,
      "m_x_10_944": 370.05,
      "m_x_10_950": 227.63,
      "m_x_10_952": 3297.23,
      "m_x_10_953": 2299.21,
      "m_x_10_956": 888,
      "m_x_10_1570": 440.01,
      "m_x_10_1571": 926.43,
      "m_x_10_1572": 1040.31,
      "m_x_10_1573": 662.82,
      "m_x_10_1574": 400,
      "m_x_10_1576": 499.24,
      "m_x_10_1577": 499.99,
      "m_x_10_1578": 499.98,
      "m_x_10_1587": 399,
      "m_x_10_1606": 3380,
      "m_x_10_1607": 3201.12,
      "m_x_10_1773": 2221.01,
      "m_x_10_1774": 9693.02,
      "m_x_10_1776": 2856.42,
      "m_x_10_1282": 499.99,
      "m_x_10_1283": 499.99,
      "m_x_10_1284": 499.99,
      "m_x_10_1285": 499.99,
      "m_x_10_1286": 499.88,
      "m_x_10_1453": 399,
      "m_x_10_1454": 27.24,
      "m_x_10_1455": 27.59,
      "m_x_10_1456": 28.98,
      "m_x_10_1457": 65.97,
      "m_x_10_1458": 35.34,
      "m_x_10_1459": 2281.3,
      "m_x_10_1460": 2205.83,
      "m_x_10_1461": 699.99,
      "m_x_10_1462": 699.99,
      "m_x_10_1463": 699,
      "m_x_10_1464": 699.99,
      "m_x_10_1465": 665.16,
      "m_x_10_2036": 1436,
      "m_x_10_2097": 797.77,
      "m_x_10_2098": 789.71,
      "m_x_10_2099": 817.77,
      "m_x_10_2100": 3200.02,
      "m_x_10_2101": 275.55,
      "m_x_10_2102": 334.03,
      "m_x_10_2103": 275.66,
      "m_x_10_2104": 244.01,
      "m_x_10_2105": 298.82,
      "m_x_10_2106": 239.82,
      "m_x_10_2107": 222.03,
      "m_x_10_2230": 254.55,
      "m_x_10_2231": 249.91,
      "m_x_10_2232": 245.03,
      "m_x_10_1780": 470.41,
      "m_x_10_1879": 1553.32,
      "m_x_10_1895": 121.66,
      "m_x_10_1896": 90.23,
      "m_x_10_1897": 74.91,
      "m_x_10_1898": 111.22,
      "m_x_10_1881": 1300.45,
      "m_x_10_2029": 3100.13,
      "m_x_10_2030": 3398.66,
      "m_x_10_2031": 694.55,
      "m_x_10_2032": 397.73,
      "m_x_10_2033": 399.99,
      "m_x_10_2035": 1300.55,
      "m_x_10_2233": 288.02,
      "m_x_10_2234": 248.43,
      "m_x_10_2235": 245.62,
      "m_x_10_2236": 254.21,
      "m_x_10_2237": 242.51,
      "m_x_10_2238": 200.22,
      "m_x_10_2242": 1982.23,
      "m_x_10_2243": 2255.22,
      "m_x_10_2244": 2264.55,
      "m_x_5_87875": 449.94,
      "m_x_5_87874": 333.73,
      "m_x_5_87873": 447.75,
      "m_x_5_87872": 599.93,
      "m_x_5_87871": 409.99,
      "m_x_5_87870": 380.99,
      "m_x_5_87867": 500.01,
      "m_x_5_87864": 550.45,
      "m_x_5_87863": 644.53,
      "m_x_5_87860": 600.33,
      "m_x_5_87851": 580.52,
      "m_x_5_87850": 545.5,
      "m_x_5_87848": 580.53,
      "m_x_5_87845": 400.48,
      "m_x_5_87841": 639.18,
      "m_x_5_87840": 599.93,
      "m_x_5_87836": 800.58,
      "m_x_5_87834": 600.05,
      "m_x_5_87833": 565,
      "m_x_5_87831": 258.27,
      "m_x_5_87822": 379.99,
      "m_x_5_87818": 560.32,
      "m_x_5_87816": 480.03,
      "m_x_5_87813": 750,
      "m_x_5_87809": 796,
      "m_x_5_87808": 695.45,
      "m_x_5_87804": 693,
      "m_x_5_90212": 152.38,
      "m_x_5_31983": 0.69,
      "m_x_5_1830": 12.99,
      "m_x_5_31975": 0.66,
      "m_x_5_31979": 0.61,
      "m_x_5_31971": 0.69,
      "m_x_5_32007": 0.66,
      "m_x_5_32008": 5,
      "m_x_5_32010": 1,
      "m_x_5_32011": 0.66,
      "m_x_5_31980": 0.63,
      "m_x_5_31982": 0.66,
      "m_x_5_34184": 2.9,
      "m_x_5_36491": 2.33,
      "m_x_5_39235": 4,
      "m_x_5_41556": 0.99,
      "m_x_5_47758": 2.88,
      "m_x_5_50736": 15,
      "m_x_5_54059": 1.22,
      "m_x_5_71402": 6.66,
      "m_x_5_85795": 1500.5,
      "m_x_5_40562": 50,
      "m_x_5_6250": 0.66,
      "m_x_5_6251": 1.95,
      "m_x_5_10030": 12.93,
      "m_x_5_35780": 11.11,
      "m_x_5_2871": 2.28,
      "m_x_5_3573": 0.3,
      "m_x_5_3843": 1.35,
      "m_x_5_3574": 0.41
    },
    "s_pozhenzi": {
      "fengwangjiang": 150.51,
      "shoupijiao": 50.08,
      "qicaixian": 94.85,
      "bairanxian": 3.2,
      "m_m_5_30852": 16.64,
      "m_m_5_30853": 109.89,
      "m_m_5_30828": 3.71,
      "m_m_5_32000": 0.87,
      "guajian_bei": 53.29,
      "baihua_bu": 60.98,
      "guajian_yao": 62.98,
      "shuran_bu": 64.28,
      "shuran_bag": 9.99,
      "wuseshi": 88.07,
      "m_m_5_30856": 17.96,
      "m_m_5_30855": 165.41,
      "geyin_zhang": 72.98,
      "m_m_5_89298": 20.13,
      "m_m_5_30679": 15.87,
      "m_m_5_30847": 9.7,
      "m_m_5_30846": 2.85,
      "yinsi_duan": 90.79,
      "m_m_5_32003": 1.4,
      "m_m_5_30848": 18.99,
      "m_m_5_30850": 115.66,
      "m_m_5_30845": 100.31,
      "m_m_5_31397": 1.77,
      "m_m_5_89433": 4500.02,
      "m_m_5_89435": 3999.09,
      "m_m_5_31253": 150.5,
      "m_m_5_30844": 0.27,
      "m_m_5_30873": 11.2,
      "m_m_5_90205": 8.99,
      "shanshui_juan": 120.13,
      "m_m_5_3779": 4.52,
      "m_m_8_36148": 500.12,
      "m_m_8_19": 0.49,
      "m_m_5_89474": 1399,
      "m_m_5_3820": 2,
      "m_m_5_30827": 1.7,
      "m_m_5_89970": 114.63,
      "m_m_5_32014": 292,
      "m_m_5_31978": 1.48,
      "m_m_5_31985": 0.99,
      "lucai": 15.49,
      "m_m_5_1831": 24.24,
      "m_m_5_31973": 0.92,
      "m_m_5_30849": 6.93,
      "m_m_5_71293": 28.33,
      "m_m_5_30826": 0.34,
      "m_m_5_30825": 0.02,
      "m_m_5_89171": 15.32,
      "m_m_5_31974": 2.6,
      "m_m_5_71292": 42.51,
      "m_m_5_30824": 0.21,
      "m_m_5_71281": 30,
      "m_m_5_30823": 1,
      "m_m_5_71277": 35.73,
      "m_m_5_89315": 870.74,
      "m_m_5_89969": 72.91,
      "m_m_5_89303": 2065.27,
      "m_m_5_89971": 106.09,
      "lushui": 13.2,
      "m_m_5_30875": 0.59,
      "m_m_5_30843": 0.27,
      "m_m_5_30874": 21,
      "m_m_5_30842": 0.27,
      "m_m_5_5270": 0.43,
      "m_m_5_31970": 0.7,
      "m_m_5_5269": 0.01,
      "m_m_5_31013": 115.46,
      "gancao": 3.67,
      "m_m_5_31012": 178,
      "m_m_5_89304": 1886.88,
      "m_m_5_26057": 999,
      "m_m_5_26231": 1.89,
      "m_m_5_89352": 384.82,
      "m_m_5_89350": 232.97,
      "m_m_5_71269": 88.17,
      "m_m_5_89346": 305.57,
      "m_m_5_89167": 20.65,
      "m_m_5_89348": 104.99,
      "m_m_5_71285": 97.19,
      "jieyuan_dan": 150.76,
      "m_m_5_30836": 2.45,
      "m_m_5_30832": 2.21,
      "m_m_5_30833": 2.33,
      "m_m_5_89324": 58.94,
      "m_m_5_30831": 1.99,
      "m_m_5_89973": 80.39,
      "m_m_5_31996": 0.79,
      "m_m_5_71241": 10,
      "m_m_5_31995": 0.76,
      "m_m_5_71266": 30.05,
      "m_m_5_30838": 1.85,
      "shanhu": 4.29,
      "m_m_5_6646": 3.34,
      "m_m_5_89333": 350.5,
      "m_m_5_30835": 4,
      "m_m_5_89974": 78.66,
      "m_m_5_71267": 65.46,
      "m_m_5_90029": 500,
      "yaoyin": 83.1,
      "shaoyao": 4.5,
      "m_m_5_90206": 33.32,
      "m_m_5_31102": 0.1,
      "m_m_5_30834": 3.5,
      "m_m_5_89340": 71.56,
      "m_m_5_89325": 399.98,
      "m_m_5_71258": 93.33,
      "m_m_5_31999": 1.48,
      "m_m_5_89327": 55.21,
      "m_m_5_89966": 56,
      "m_m_5_10176": 4.53,
      "m_m_5_89377": 266.4,
      "m_m_5_89968": 63,
      "m_m_5_89376": 174.01,
      "m_m_5_89965": 65.13,
      "m_m_5_31992": 1.82,
      "m_m_5_89963": 81.97,
      "m_m_5_71192": 20.57,
      "m_m_5_89962": 54.23,
      "m_m_5_31139": 4598.01,
      "m_m_5_89964": 99.03,
      "m_m_5_10027": 55.19,
      "m_m_5_89961": 50,
      "tiekuang": 3,
      "m_m_5_30676": 3.66,
      "m_m_5_30678": 1.83,
      "m_m_5_30674": 3.28,
      "m_m_5_30675": 4.32,
      "m_m_5_89967": 61.58,
      "m_m_5_6249": 0.54,
      "m_m_8_25762": 5,
      "m_m_5_30841": 2.88,
      "m_m_5_35708": 8.76,
      "m_m_8_632": 1666.66,
      "m_m_5_90353": 1490.87,
      "muban": 28.94,
      "muliao": 4.92,
      "qiwuling": 28.4,
      "m_m_5_35716": 9.99,
      "m_m_5_35715": 14,
      "zhuzi": 3.97,
      "m_m_5_35567": 3.29,
      "m_m_5_35704": 4,
      "m_m_5_35714": 23.29,
      "m_m_5_35701": 1.54,
      "m_m_5_35713": 29.67,
      "m_m_5_35705": 0.97,
      "m_m_10_948": 999.88,
      "m_m_10_93": 120.5,
      "m_m_5_35717": 1.06,
      "m_m_5_52337": 1399.89,
      "m_m_5_35772": 918.99,
      "m_m_5_87917": 249.89,
      "m_m_5_87881": 7400,
      "zasui": 0.2,
      "g_5_30681": 0.36,
      "g_5_30680": 0.5,
      "m_x_5_89353": 252,
      "m_x_5_89359": 800,
      "m_x_5_89305": 1999.98,
      "m_x_5_89308": 2200.77,
      "m_x_5_89349": 300.92,
      "m_x_5_89351": 369.88,
      "m_x_5_89434": 4299.73,
      "m_x_5_89436": 4631,
      "m_x_5_89450": 20666.51,
      "m_x_5_89438": 3997.53,
      "m_x_5_89439": 3596.88,
      "m_x_5_89440": 3498.66,
      "m_x_5_89454": 19995.78,
      "m_x_5_89441": 3490,
      "m_x_5_89455": 22996.07,
      "m_x_5_89443": 3600.99,
      "m_x_5_89444": 4400.71,
      "m_x_5_89445": 4000.92,
      "m_x_5_89459": 19999.27,
      "m_x_5_89329": 400.66,
      "m_x_5_89335": 649.98,
      "m_x_5_89330": 428.05,
      "m_x_5_89331": 340,
      "m_x_5_89337": 999.61,
      "m_x_5_89368": 399.83,
      "m_x_5_89372": 2666.86,
      "m_x_5_89369": 693.3,
      "m_x_5_89373": 1490.53,
      "m_x_5_90436": 51.99,
      "m_x_5_89379": 3699.06,
      "m_x_5_89380": 4500.09,
      "m_x_5_90437": 88.8,
      "m_x_5_89383": 4500,
      "m_x_5_89384": 4299.78,
      "m_x_5_89385": 4998.75,
      "m_x_5_89386": 4048.94,
      "m_x_5_89388": 3199.23,
      "m_x_5_89389": 5998.93,
      "m_x_5_89407": 21491.31,
      "m_x_5_89390": 3381.85,
      "m_x_5_89391": 3475.97,
      "m_x_5_89409": 22200,
      "m_x_5_89393": 4299.94,
      "m_x_5_89396": 3598.48,
      "m_x_5_89317": 499,
      "m_x_10_2241": 1999.29,
      "m_x_5_89320": 300.68,
      "m_x_5_89426": 1000,
      "m_x_5_89427": 1000.3,
      "m_x_5_89310": 7000.68,
      "m_x_5_89347": 666.25,
      "m_x_5_89356": 686,
      "m_x_5_89358": 788,
      "m_x_5_89326": 759.98,
      "m_x_5_89334": 1105.62,
      "m_x_5_89338": 2101,
      "m_x_5_26232": 0.99,
      "m_x_5_5232": 1.29,
      "m_x_5_5231": 2.13,
      "m_x_5_5230": 1.08,
      "m_x_5_5229": 1.13,
      "m_x_5_31050": 25.8,
      "m_x_5_2299": 13000,
      "m_x_5_31059": 50,
      "m_x_5_71268": 91.25,
      "m_x_5_2302": 497.31,
      "m_x_5_71271": 100.96,
      "m_x_5_71272": 99.49,
      "m_x_5_71273": 96.03,
      "m_x_5_71274": 81.9,
      "m_x_5_71275": 111.08,
      "m_x_5_71276": 35.7,
      "m_x_5_71279": 26.65,
      "m_x_5_71280": 30.07,
      "m_x_5_3485": 50.5,
      "m_x_5_71282": 67.38,
      "m_x_5_3236": 3332.98,
      "m_x_5_71283": 30.09,
      "m_x_5_71284": 140.66,
      "m_x_5_71286": 119.99,
      "m_x_5_71287": 138.88,
      "m_x_5_71288": 80.36,
      "m_x_5_71290": 28.88,
      "m_x_5_71294": 700.06,
      "m_x_5_71295": 275.14,
      "m_x_5_71296": 380.4,
      "m_x_5_71297": 141.58,
      "m_x_5_71298": 44.05,
      "m_x_5_71300": 14.21,
      "m_x_5_89316": 1280,
      "m_x_5_89318": 1285.28,
      "m_x_5_89361": 52.8,
      "m_x_5_89362": 63.02,
      "m_x_5_89363": 71.55,
      "m_x_5_89364": 92,
      "m_x_5_89365": 154,
      "m_x_8_618": 1666.66,
      "m_x_8_616": 300.84,
      "m_x_8_21": 1,
      "m_x_8_23": 36.18,
      "m_x_8_24": 1,
      "m_x_5_2467": 60.74,
      "m_x_8_37": 11.11,
      "m_x_5_5245": 80.2,
      "m_x_5_5246": 58.58,
      "m_x_5_6077": 8,
      "m_x_8_31": 4.06,
      "m_x_8_69": 69.99,
      "m_x_8_70": 103.4,
      "m_x_5_22145": 60.7,
      "m_x_5_22917": 166.66,
      "m_x_5_22981": 119.44,
      "m_x_5_31252": 183.94,
      "m_x_5_31254": 666.38,
      "m_x_5_71193": 800,
      "m_x_5_71196": 999.67,
      "m_x_5_71198": 1187,
      "m_x_5_71199": 1100.21,
      "m_x_5_71200": 1728.06,
      "m_x_5_71201": 1488.88,
      "m_x_5_71202": 1188.34,
      "m_x_5_71203": 1992.96,
      "m_x_5_71204": 1293.16,
      "m_x_5_71205": 1611.33,
      "m_x_5_71206": 1929.56,
      "m_x_5_71214": 1020.89,
      "m_x_5_71221": 333.32,
      "m_x_5_71222": 677.73,
      "m_x_5_71223": 462.68,
      "m_x_5_71224": 416.38,
      "m_x_5_71228": 462.46,
      "m_x_5_71229": 395.59,
      "m_x_5_71230": 999.94,
      "m_x_5_71231": 800.93,
      "m_x_5_71239": 760.08,
      "m_x_5_89461": 846.92,
      "m_x_5_89462": 1250.07,
      "m_x_5_89464": 719,
      "m_x_5_89466": 780.05,
      "m_x_5_89467": 865.24,
      "m_x_5_89468": 918.05,
      "m_x_5_89469": 830,
      "m_x_5_89470": 855,
      "m_x_5_89471": 1110.08,
      "m_x_5_89473": 1199.98,
      "m_x_5_90289": 530.15,
      "m_x_5_31099": 44.5,
      "m_x_5_31103": 15.91,
      "m_x_5_31104": 66.1,
      "m_x_5_31105": 77.79,
      "m_x_5_31106": 18.73,
      "m_x_5_31107": 160.4,
      "m_x_5_31108": 153.86,
      "m_x_5_40538": 88.9,
      "m_x_5_71242": 85.94,
      "m_x_5_71243": 81.66,
      "m_x_5_71244": 111,
      "m_x_5_71245": 74.84,
      "m_x_5_71246": 80.04,
      "m_x_5_71247": 80.17,
      "m_x_5_71248": 82.89,
      "m_x_5_71250": 27.75,
      "m_x_5_71251": 49.14,
      "m_x_5_71252": 53.49,
      "m_x_5_71253": 50,
      "m_x_5_71254": 53.88,
      "m_x_5_71255": 77.36,
      "m_x_5_71256": 80.06,
      "m_x_5_71259": 80,
      "m_x_5_71260": 134.62,
      "m_x_5_71261": 149,
      "m_x_5_71262": 99.27,
      "m_x_5_89341": 76,
      "m_x_5_89342": 60,
      "m_x_5_89344": 122.44,
      "m_x_5_89345": 110,
      "m_x_5_2631": 99.33,
      "m_x_8_629": 230.37,
      "m_x_8_630": 553.06,
      "m_x_8_633": 986,
      "m_x_8_635": 333.12,
      "m_x_5_6024": 5,
      "m_x_5_6073": 0.51,
      "m_x_5_6247": 1.3,
      "m_x_5_6248": 0.62,
      "m_x_5_10028": 59.5,
      "m_x_5_31143": 684.52,
      "m_x_5_71129": 95,
      "m_x_5_71130": 99.95,
      "m_x_5_71131": 135,
      "m_x_5_71133": 1199.97,
      "m_x_5_71134": 2060.08,
      "m_x_5_71135": 1648.98,
      "m_x_5_71139": 2000.71,
      "m_x_5_71141": 1752.08,
      "m_x_5_71143": 2050.05,
      "m_x_5_71144": 1600.01,
      "m_x_5_71145": 1174.97,
      "m_x_5_71146": 1948.26,
      "m_x_5_71147": 1742.45,
      "m_x_5_71148": 1149.79,
      "m_x_5_71149": 2104.31,
      "m_x_5_71150": 1365.8,
      "m_x_5_71151": 1288.21,
      "m_x_5_71155": 2999.82,
      "m_x_5_71160": 1161.36,
      "m_x_5_71166": 988.86,
      "m_x_5_71167": 703.93,
      "m_x_5_71168": 298.8,
      "m_x_5_71169": 459.12,
      "m_x_5_71173": 281.14,
      "m_x_5_71174": 498.97,
      "m_x_5_71176": 699.85,
      "m_x_5_71184": 483.44,
      "m_x_5_71185": 486.27,
      "m_x_5_71189": 59,
      "m_x_5_71190": 15,
      "m_x_5_71191": 28.82,
      "m_x_5_54537": 99.95,
      "m_x_5_89415": 888,
      "m_x_5_89416": 928,
      "m_x_5_89417": 871.13,
      "m_x_5_89418": 612.57,
      "m_x_5_89419": 999.98,
      "m_x_5_89420": 980.81,
      "m_x_5_89421": 738.97,
      "m_x_5_89422": 666.22,
      "m_x_5_89424": 859.6,
      "m_x_5_89425": 888.59,
      "m_x_5_89429": 1077.39,
      "m_x_5_89430": 999.17,
      "m_x_5_89431": 880.18,
      "m_x_5_90213": 6.33,
      "m_x_5_35004": 5.88,
      "m_x_5_35005": 5.88,
      "m_x_5_35006": 5.88,
      "m_x_5_35007": 3.32,
      "m_x_10_151": 2158.4,
      "m_x_10_154": 1294,
      "m_x_10_155": 1888.88,
      "m_x_10_156": 888,
      "m_x_10_161": 1888.99,
      "m_x_10_162": 4442.25,
      "m_x_10_168": 2452.48,
      "m_x_10_97": 477.88,
      "m_x_10_105": 100,
      "m_x_5_35771": 640.91,
      "m_x_5_35773": 180,
      "m_x_10_134": 800.88,
      "m_x_10_135": 1388.88,
      "m_x_10_140": 1000.88,
      "m_x_10_117": 2137.88,
      "m_x_10_124": 2481,
      "m_x_10_125": 2400.57,
      "m_x_10_126": 2477.98,
      "m_x_10_128": 2500.88,
      "m_x_10_129": 2282.21,
      "m_x_10_433": 999.88,
      "m_x_5_38127": 590.99,
      "m_x_5_38373": 2215.48,
      "m_x_5_38374": 1197.21,
      "m_x_5_38927": 10.99,
      "m_x_10_671": 887.49,
      "m_x_10_683": 1499.99,
      "m_x_10_1082": 888,
      "m_x_10_1084": 888,
      "m_x_10_949": 800.99,
      "m_x_10_1573": 999.99,
      "m_x_10_1574": 399.99,
      "m_x_10_1575": 599.99,
      "m_x_10_1576": 588.88,
      "m_x_10_1577": 399.99,
      "m_x_10_1578": 397.89,
      "m_x_10_1453": 1299,
      "m_x_10_1454": 48.85,
      "m_x_10_1455": 50,
      "m_x_10_1456": 49.92,
      "m_x_10_1457": 68.09,
      "m_x_10_1458": 46,
      "m_x_10_2097": 1500.1,
      "m_x_10_2098": 2000.65,
      "m_x_10_2099": 1600.02,
      "m_x_10_2100": 882.8,
      "m_x_10_2101": 400,
      "m_x_10_2102": 400.7,
      "m_x_10_2103": 425.26,
      "m_x_10_2104": 425.21,
      "m_x_10_2105": 455.01,
      "m_x_10_2106": 415.69,
      "m_x_10_2107": 424.85,
      "m_x_10_2230": 374.13,
      "m_x_10_2231": 245,
      "m_x_10_1897": 350.04,
      "m_x_10_1898": 235.52,
      "m_x_10_2033": 999.99,
      "m_x_10_2233": 245,
      "m_x_10_2234": 250,
      "m_x_10_2235": 400.06,
      "m_x_10_2236": 200.36,
      "m_x_10_2237": 308.15,
      "m_x_10_2238": 495.26,
      "m_x_10_2242": 1998.29,
      "m_x_10_2243": 1998.29,
      "m_x_10_2244": 1999.29,
      "m_x_5_87874": 888.66,
      "m_x_5_87873": 600,
      "m_x_5_87871": 888.66,
      "m_x_5_87870": 388.84,
      "m_x_5_87862": 750,
      "m_x_5_87856": 288.88,
      "m_x_5_90212": 300,
      "m_x_5_1830": 11.11,
      "m_x_5_32010": 0.69,
      "m_x_5_35786": 4,
      "m_x_5_36491": 2.37,
      "m_x_5_54059": 1.1,
      "m_x_5_6251": 1
    },
    "s_dielianhua": {
      "dimai": 25000.75,
      "fengwangjiang": 151.88,
      "shoupijiao": 52.1,
      "qicaixian": 98.92,
      "bairanxian": 3.79,
      "m_m_5_30852": 15.42,
      "m_m_5_30853": 115.77,
      "m_m_5_30828": 3.76,
      "m_m_5_89165": 10.64,
      "m_m_5_32000": 0.66,
      "guajian_bei": 56.29,
      "baihua_bu": 66.11,
      "guajian_yao": 59.23,
      "shuran_bu": 74.31,
      "shuran_bag": 66.93,
      "jinfeng_bag": 6666,
      "wuseshi": 99.67,
      "m_m_5_30856": 15.4,
      "m_m_5_30855": 152.63,
      "geyin_zhang": 139.6,
      "m_m_5_89298": 20,
      "m_m_5_30679": 15.18,
      "m_m_5_30847": 8.87,
      "m_m_5_30846": 2.7,
      "yinsi_duan": 84.73,
      "m_m_5_30848": 21.55,
      "m_m_5_30850": 133.23,
      "m_m_5_30845": 108.52,
      "m_m_5_89435": 3998.88,
      "m_m_5_30844": 0.21,
      "m_m_5_30873": 9.9,
      "m_m_5_90205": 10,
      "shanshui_juan": 200.58,
      "m_m_8_36148": 887,
      "m_m_5_89475": 1574.28,
      "m_m_5_89474": 954.34,
      "m_m_5_3820": 1,
      "m_m_5_30827": 1.99,
      "m_m_5_89970": 115.96,
      "m_m_5_32014": 128.98,
      "m_m_5_31978": 0.66,
      "m_m_5_31985": 0.68,
      "lucai": 16.07,
      "m_m_5_1831": 14.99,
      "m_m_5_31973": 0.67,
      "m_m_5_30849": 6,
      "m_m_5_71293": 35,
      "m_m_5_30826": 0.25,
      "m_m_5_30825": 0.02,
      "m_m_5_89171": 10.79,
      "m_m_5_31974": 0.65,
      "m_m_5_31968": 0.66,
      "m_m_5_71292": 23,
      "m_m_5_30824": 0.19,
      "m_m_5_31967": 0.66,
      "m_m_5_71281": 27.36,
      "m_m_5_30823": 0.24,
      "m_m_5_71277": 24.93,
      "m_m_5_89315": 950.75,
      "m_m_5_89969": 69.9,
      "m_m_5_31976": 0.64,
      "m_m_5_89303": 1900,
      "m_m_5_89971": 95.79,
      "lushui": 13.59,
      "m_m_5_30875": 0.21,
      "m_m_5_30829": 0.65,
      "m_m_5_30843": 0.43,
      "m_m_5_30874": 13.1,
      "m_m_5_30842": 0.18,
      "m_m_5_5270": 0.88,
      "m_m_5_31970": 0.67,
      "m_m_5_5269": 0.01,
      "m_m_5_31977": 0.66,
      "m_m_5_31013": 112.5,
      "gancao": 3.54,
      "m_m_5_31012": 207.48,
      "m_m_5_89172": 22.29,
      "m_m_5_89304": 1897.99,
      "m_m_5_26057": 2800,
      "m_m_5_26231": 2.01,
      "m_m_5_89352": 300,
      "m_m_5_89350": 389.4,
      "m_m_5_71269": 92.98,
      "m_m_5_89346": 355.97,
      "m_m_5_89167": 10.75,
      "m_m_5_89348": 124.95,
      "m_m_5_71285": 80.07,
      "jieyuan_dan": 39.99,
      "m_m_5_30836": 2.16,
      "m_m_5_30832": 2.73,
      "m_m_5_30833": 2,
      "m_m_5_89324": 45.04,
      "m_m_5_30831": 0.95,
      "m_m_5_89973": 100.57,
      "m_m_5_71240": 50.15,
      "m_m_5_30838": 0.99,
      "shanhu": 3.09,
      "m_m_5_6646": 1.93,
      "m_m_5_89333": 400.52,
      "m_m_5_30835": 3.3,
      "m_m_5_89974": 71.41,
      "m_m_5_71267": 47.8,
      "yaoyin": 83.66,
      "m_m_5_89322": 755,
      "shaoyao": 3.44,
      "m_m_5_90206": 130.66,
      "m_m_5_30834": 2.52,
      "m_m_5_89332": 688.84,
      "m_m_5_89340": 50.1,
      "m_m_5_89325": 403.93,
      "m_m_5_71258": 44.88,
      "m_m_5_89327": 54.09,
      "m_m_5_89966": 63.46,
      "m_m_5_10176": 3.8,
      "m_m_5_89968": 58.99,
      "m_m_5_31993": 0.68,
      "m_m_5_89376": 150.76,
      "m_m_5_89965": 65.12,
      "m_m_5_31992": 0.68,
      "m_m_5_89963": 70.35,
      "m_m_5_89962": 57.31,
      "m_m_5_31139": 5000,
      "m_m_5_89964": 64.63,
      "m_m_5_10027": 48.89,
      "m_m_5_89961": 61.22,
      "tiekuang": 3.38,
      "m_m_5_30676": 3.39,
      "m_m_5_30678": 2.93,
      "m_m_5_30674": 3.31,
      "m_m_5_30675": 3.1,
      "m_m_5_89967": 61.99,
      "m_m_5_6246": 0.04,
      "m_m_5_6249": 0.45,
      "m_m_8_25762": 94.65,
      "m_m_5_30841": 3.38,
      "m_m_5_2578": 6.65,
      "muban": 33,
      "muliao": 4.02,
      "qiwuling": 32.21,
      "m_m_5_35716": 11.99,
      "m_m_5_35702": 0.67,
      "m_m_5_35715": 19.98,
      "zhuzi": 3,
      "m_m_5_35567": 3.85,
      "m_m_5_35704": 0.65,
      "m_m_5_35714": 26.15,
      "m_m_5_35701": 0.67,
      "m_m_5_35713": 26.91,
      "m_m_5_35705": 0.67,
      "m_m_10_1778": 911.01,
      "m_m_5_35717": 1.5,
      "m_m_10_164": 199.99,
      "m_m_5_52337": 1099.98,
      "m_m_5_35772": 949.18,
      "m_m_5_87917": 250.01,
      "m_m_5_87881": 10887.55,
      "zasui": 1.2,
      "g_5_30681": 0.89,
      "g_5_30680": 0.42,
      "m_x_5_89353": 440.2,
      "m_x_5_89305": 2000,
      "m_x_5_89349": 367.05,
      "m_x_5_89355": 1333.34,
      "m_x_5_89351": 429.14,
      "m_x_5_89357": 1467.3,
      "m_x_5_89434": 3988.66,
      "m_x_5_89436": 3666,
      "m_x_5_89450": 18005.55,
      "m_x_5_89438": 3435.45,
      "m_x_5_89439": 2799.95,
      "m_x_5_89440": 3069.84,
      "m_x_5_89441": 3068.32,
      "m_x_5_89443": 3205.3,
      "m_x_5_89444": 3093.49,
      "m_x_5_89445": 3032.5,
      "m_x_5_89446": 2401.14,
      "m_x_5_89329": 517.31,
      "m_x_5_89335": 1469.15,
      "m_x_5_89330": 484.92,
      "m_x_5_89331": 396.16,
      "m_x_5_89337": 979.2,
      "m_x_5_89368": 484.74,
      "m_x_5_89372": 4500,
      "m_x_5_89369": 991.13,
      "m_x_5_90436": 53.72,
      "m_x_5_89379": 2801.09,
      "m_x_5_89397": 16177.41,
      "m_x_5_89380": 3494.08,
      "m_x_5_90437": 52.17,
      "m_x_5_89383": 4000,
      "m_x_5_89386": 3783.03,
      "m_x_5_89388": 2880.11,
      "m_x_5_89389": 3030.76,
      "m_x_5_89407": 18721,
      "m_x_5_89390": 2997.13,
      "m_x_5_89391": 3000.97,
      "m_x_5_89392": 2935.14,
      "m_x_5_89393": 3912.42,
      "m_x_5_89395": 4851.34,
      "m_x_5_89396": 2855.01,
      "m_x_10_2229": 599.99,
      "m_x_5_89317": 675,
      "m_x_10_2241": 1376,
      "m_x_5_89319": 32.77,
      "m_x_5_89426": 915.32,
      "m_x_5_89427": 1182.98,
      "m_x_5_89428": 973.11,
      "m_x_5_89347": 634.2,
      "m_x_5_89356": 1099.32,
      "m_x_5_89358": 630.9,
      "m_x_5_89326": 1199.88,
      "m_x_5_89334": 1661.25,
      "m_x_5_26232": 1.15,
      "m_x_5_5232": 1.43,
      "m_x_5_5231": 2.69,
      "m_x_5_5230": 2.08,
      "m_x_5_5229": 1.14,
      "m_x_5_31058": 4.11,
      "m_x_5_71268": 211.44,
      "m_x_5_71270": 78.3,
      "m_x_5_71271": 127.69,
      "m_x_5_71272": 81.25,
      "m_x_5_71273": 80.11,
      "m_x_5_71274": 80.08,
      "m_x_5_71276": 24,
      "m_x_5_71278": 50.33,
      "m_x_5_3505": 3321.74,
      "m_x_5_71282": 13.53,
      "m_x_5_3236": 554.48,
      "m_x_5_71286": 171,
      "m_x_5_71287": 190.28,
      "m_x_5_71288": 104.99,
      "m_x_5_71290": 43.59,
      "m_x_5_71294": 444.86,
      "m_x_5_71295": 411,
      "m_x_5_71296": 365,
      "m_x_5_71297": 87.58,
      "m_x_5_71298": 199.99,
      "m_x_5_71299": 1300,
      "m_x_5_2303": 36666.88,
      "m_x_5_71300": 15,
      "m_x_5_89316": 1024.83,
      "m_x_5_89318": 1240,
      "m_x_5_89361": 47.8,
      "m_x_5_89362": 55,
      "m_x_5_89364": 87.99,
      "m_x_8_616": 250,
      "m_x_5_3810": 80.56,
      "m_x_8_25": 33.99,
      "m_x_8_22": 32.96,
      "m_x_8_23": 31.59,
      "m_x_5_2467": 60.19,
      "m_x_8_37": 50.27,
      "m_x_5_5245": 66,
      "m_x_5_5246": 50,
      "m_x_8_69": 138.06,
      "m_x_8_70": 139.98,
      "m_x_5_22145": 88.87,
      "m_x_5_22917": 96.98,
      "m_x_5_22981": 128.26,
      "m_x_5_31254": 150.88,
      "m_x_5_71193": 1188,
      "m_x_5_71194": 1187,
      "m_x_5_71196": 1712.86,
      "m_x_5_71199": 1729.84,
      "m_x_5_71201": 1301.96,
      "m_x_5_71202": 1175.99,
      "m_x_5_71203": 1989.22,
      "m_x_5_71206": 2275,
      "m_x_5_71214": 1410.44,
      "m_x_5_71220": 712.39,
      "m_x_5_71221": 448.06,
      "m_x_5_71222": 315.19,
      "m_x_5_71225": 236.03,
      "m_x_5_71226": 281.83,
      "m_x_5_71229": 237.86,
      "m_x_5_71230": 391.89,
      "m_x_5_71239": 380.92,
      "m_x_5_89461": 850.01,
      "m_x_5_89462": 914,
      "m_x_5_89463": 1288.92,
      "m_x_5_89464": 694.88,
      "m_x_5_89465": 898.88,
      "m_x_5_89466": 746.01,
      "m_x_5_89467": 842.89,
      "m_x_5_89468": 813.47,
      "m_x_5_89469": 811.03,
      "m_x_5_89470": 804.34,
      "m_x_5_89471": 1011.86,
      "m_x_5_89472": 784.54,
      "m_x_5_89473": 1114.25,
      "m_x_5_90289": 666,
      "m_x_5_31103": 12.06,
      "m_x_5_31104": 42.99,
      "m_x_5_31105": 73.61,
      "m_x_5_31106": 24.99,
      "m_x_5_31107": 126.16,
      "m_x_5_31108": 134.96,
      "m_x_5_40538": 145.04,
      "m_x_5_71242": 80.04,
      "m_x_5_71243": 120.9,
      "m_x_5_71244": 98.21,
      "m_x_5_71245": 46.9,
      "m_x_5_71246": 84.42,
      "m_x_5_71247": 83.54,
      "m_x_5_71248": 160.05,
      "m_x_5_71251": 25.66,
      "m_x_5_71252": 46.29,
      "m_x_5_71253": 80.68,
      "m_x_5_71254": 25.89,
      "m_x_5_71255": 23,
      "m_x_5_71259": 70.06,
      "m_x_5_71260": 100.57,
      "m_x_5_71261": 75.53,
      "m_x_5_71262": 75.63,
      "m_x_5_71264": 21.26,
      "m_x_5_71265": 23.06,
      "m_x_5_89341": 43.89,
      "m_x_5_89342": 45.06,
      "m_x_5_89343": 55.08,
      "m_x_5_89344": 80.78,
      "m_x_5_89345": 50.18,
      "m_x_5_89724": 90,
      "m_x_8_631": 558,
      "m_x_8_633": 200,
      "m_x_5_6247": 1.49,
      "m_x_5_6248": 0.57,
      "m_x_5_10028": 63.36,
      "m_x_5_31140": 243.34,
      "m_x_5_31142": 614.99,
      "m_x_5_31143": 330.92,
      "m_x_5_40539": 299.44,
      "m_x_5_71129": 98.5,
      "m_x_5_71130": 117.54,
      "m_x_5_71131": 108.65,
      "m_x_5_71132": 153.93,
      "m_x_5_71133": 1268.14,
      "m_x_5_71134": 2054.14,
      "m_x_5_71136": 1100.74,
      "m_x_5_71143": 1902.92,
      "m_x_5_71144": 1627.22,
      "m_x_5_71145": 978,
      "m_x_5_71146": 1600.52,
      "m_x_5_71148": 1281.44,
      "m_x_5_71149": 1612.94,
      "m_x_5_71150": 1132.35,
      "m_x_5_71151": 1593.22,
      "m_x_5_71159": 1959.42,
      "m_x_5_71160": 1390.41,
      "m_x_5_71164": 224.94,
      "m_x_5_71167": 239.7,
      "m_x_5_71168": 244.46,
      "m_x_5_71169": 253,
      "m_x_5_71170": 221.01,
      "m_x_5_71171": 421.32,
      "m_x_5_71173": 266.44,
      "m_x_5_71174": 316.21,
      "m_x_5_71175": 773.11,
      "m_x_5_71184": 238,
      "m_x_5_71185": 407.48,
      "m_x_5_71186": 591.18,
      "m_x_5_71189": 23.85,
      "m_x_5_71190": 44.36,
      "m_x_5_54537": 8,
      "m_x_5_89415": 870.47,
      "m_x_5_89416": 999.63,
      "m_x_5_89417": 961,
      "m_x_5_89418": 599.2,
      "m_x_5_89419": 951.28,
      "m_x_5_89420": 830.64,
      "m_x_5_89421": 660.38,
      "m_x_5_89422": 620,
      "m_x_5_89423": 720.24,
      "m_x_5_89424": 937.02,
      "m_x_5_89425": 932.3,
      "m_x_5_89429": 950.95,
      "m_x_5_89430": 1000,
      "m_x_5_89431": 899.16,
      "m_x_5_90213": 8.08,
      "m_x_5_35004": 3.65,
      "m_x_5_35005": 2.07,
      "m_x_5_35006": 3.38,
      "m_x_5_35007": 3.38,
      "m_x_10_163": 199.99,
      "m_x_10_95": 199.99,
      "m_x_10_97": 199.99,
      "m_x_10_98": 199.99,
      "m_x_10_104": 199.99,
      "m_x_10_106": 199.99,
      "m_x_10_108": 266.99,
      "m_x_10_109": 199.99,
      "m_x_10_110": 199.99,
      "m_x_5_35771": 570.95,
      "m_x_5_35773": 298,
      "m_x_10_133": 390,
      "m_x_10_134": 430,
      "m_x_10_111": 199.99,
      "m_x_10_122": 499.99,
      "m_x_10_433": 449.17,
      "m_x_5_38927": 7.2,
      "m_x_10_1083": 495,
      "m_x_10_1085": 256.66,
      "m_x_10_1089": 313.72,
      "m_x_10_688": 722.9,
      "m_x_10_947": 973.78,
      "m_x_10_954": 969.95,
      "m_x_10_955": 897.38,
      "m_x_10_1576": 288.01,
      "m_x_10_1454": 32.45,
      "m_x_10_1455": 59.99,
      "m_x_10_1456": 58.47,
      "m_x_10_1457": 199.99,
      "m_x_10_1458": 32.74,
      "m_x_10_2097": 363.82,
      "m_x_10_2098": 367.78,
      "m_x_10_2099": 364.02,
      "m_x_10_2100": 364.68,
      "m_x_10_2230": 599.99,
      "m_x_10_2231": 599.99,
      "m_x_10_1895": 65,
      "m_x_10_1898": 65,
      "m_x_10_2233": 599.99,
      "m_x_10_2234": 195,
      "m_x_10_2236": 599.99,
      "m_x_10_2238": 599.99,
      "m_x_10_2242": 1379,
      "m_x_10_2243": 1394.49,
      "m_x_10_2244": 1443,
      "m_x_5_87875": 300,
      "m_x_5_87863": 200,
      "m_x_5_87849": 200,
      "m_x_5_87807": 300,
      "m_x_5_1830": 20.71,
      "m_x_5_32007": 0.78,
      "m_x_5_6250": 0.88,
      "m_x_5_35780": 6.44
    },
    "s_jiandan": {
      "fengwangjiang": 162.39,
      "shoupijiao": 50.08,
      "qicaixian": 96.96,
      "bairanxian": 3.8,
      "m_m_5_30852": 16.69,
      "m_m_5_30853": 113.94,
      "m_m_5_30828": 4.11,
      "m_m_5_89165": 10.75,
      "m_m_5_32000": 0.65,
      "guajian_bei": 54.36,
      "baihua_bu": 51,
      "guajian_yao": 88.6,
      "shuran_bu": 72.69,
      "m_m_5_32001": 0.68,
      "shuran_bag": 20.18,
      "m_m_5_10173": 32.99,
      "jinfeng_bag": 9999.71,
      "wuseshi": 109.88,
      "m_m_5_30856": 16,
      "m_m_5_30855": 150.07,
      "geyin_zhang": 195.49,
      "m_m_5_89298": 20.2,
      "m_m_5_30679": 14.95,
      "m_m_5_32004": 0.69,
      "m_m_5_30847": 20.52,
      "m_m_5_30846": 3.33,
      "yinsi_duan": 86.9,
      "m_m_5_32003": 0.68,
      "m_m_5_30848": 28.85,
      "m_m_5_32002": 0.68,
      "m_m_5_30850": 100.38,
      "m_m_5_30845": 100.01,
      "m_m_5_31397": 0.82,
      "m_m_5_89433": 3500,
      "m_m_5_89435": 3000.43,
      "m_m_5_30844": 0.76,
      "m_m_5_90210": 182.52,
      "m_m_5_30873": 10.2,
      "m_m_5_90205": 5,
      "shanshui_juan": 199,
      "m_m_8_36148": 1300.86,
      "m_m_5_30827": 1.18,
      "m_m_5_89970": 96.98,
      "m_m_5_32014": 119.39,
      "m_m_5_31978": 0.66,
      "lucai": 14.42,
      "m_m_5_1831": 15.99,
      "m_m_5_31973": 0.68,
      "m_m_5_30849": 6.03,
      "m_m_5_71293": 40.46,
      "m_m_5_30826": 1.38,
      "m_m_5_89171": 10.79,
      "m_m_5_31974": 0.55,
      "m_m_5_31968": 0.68,
      "m_m_5_30824": 0.13,
      "m_m_5_30823": 0.3,
      "m_m_5_31969": 0.66,
      "m_m_5_71277": 41,
      "m_m_5_89315": 966.19,
      "m_m_5_89969": 73,
      "m_m_5_31976": 0.67,
      "m_m_5_89303": 1877.01,
      "m_m_5_89971": 99.98,
      "lushui": 13.09,
      "m_m_5_30875": 0.3,
      "m_m_5_30843": 0.35,
      "m_m_5_30874": 14.94,
      "m_m_5_30842": 0.38,
      "m_m_5_5270": 0.5,
      "m_m_5_31970": 0.68,
      "m_m_5_5269": 0.02,
      "m_m_5_31977": 0.68,
      "m_m_5_31013": 108.33,
      "gancao": 3.45,
      "m_m_5_31012": 189.82,
      "m_m_5_89172": 22.38,
      "m_m_5_89304": 1999.07,
      "m_m_5_26057": 1499.62,
      "m_m_5_26231": 2,
      "m_m_5_89352": 284.61,
      "m_m_5_89350": 250.98,
      "m_m_5_71269": 80.05,
      "m_m_5_89346": 300,
      "m_m_5_89167": 10.69,
      "m_m_5_89348": 109.98,
      "m_m_5_71285": 80,
      "jieyuan_dan": 153.11,
      "m_m_5_30836": 3.13,
      "m_m_5_30832": 3,
      "m_m_5_30833": 3.88,
      "m_m_5_89324": 75.85,
      "m_m_5_30831": 2.23,
      "m_m_5_89973": 81,
      "m_m_5_31996": 0.66,
      "m_m_5_71240": 77.88,
      "m_m_5_31995": 0.64,
      "m_m_5_71266": 51.14,
      "m_m_5_30838": 0.96,
      "shanhu": 3.79,
      "m_m_5_6646": 0.68,
      "m_m_5_30835": 2.85,
      "m_m_5_89974": 46,
      "m_m_5_90029": 220.23,
      "m_m_5_89168": 21.89,
      "yaoyin": 78.55,
      "m_m_5_89322": 481.52,
      "shaoyao": 3.85,
      "m_m_5_90206": 59.41,
      "m_m_5_30834": 3.27,
      "m_m_5_31998": 0.67,
      "m_m_5_89340": 64.33,
      "m_m_5_89325": 372,
      "m_m_5_71258": 106.91,
      "m_m_5_31999": 0.66,
      "m_m_5_89327": 73.96,
      "m_m_5_89966": 105.93,
      "m_m_5_31991": 0.67,
      "m_m_5_89968": 65.6,
      "m_m_5_31993": 0.71,
      "m_m_5_89376": 260.48,
      "m_m_5_89965": 63.12,
      "m_m_5_31992": 1.66,
      "m_m_5_89375": 197.43,
      "m_m_5_89963": 80,
      "m_m_5_71192": 81,
      "m_m_5_31994": 0.68,
      "m_m_5_89962": 115.88,
      "m_m_5_31139": 4262.81,
      "m_m_5_89964": 73.65,
      "m_m_5_10027": 53.29,
      "m_m_5_89961": 54.74,
      "tiekuang": 2.52,
      "m_m_5_30676": 3.98,
      "m_m_5_30678": 2.26,
      "m_m_5_30674": 3.44,
      "m_m_5_30675": 3.88,
      "m_m_5_89967": 65,
      "m_m_8_25762": 50.99,
      "m_m_5_30841": 3.02,
      "m_m_5_10172": 33.99,
      "m_m_5_35708": 6.49,
      "m_m_8_636": 266.11,
      "muban": 29.7,
      "muliao": 3.95,
      "m_m_5_35707": 6.47,
      "m_m_5_35703": 0.69,
      "qiwuling": 150.99,
      "m_m_5_35716": 18.98,
      "m_m_5_35702": 0.65,
      "m_m_5_35715": 20.21,
      "zhuzi": 3.34,
      "m_m_5_35567": 2.51,
      "m_m_5_35704": 0.7,
      "m_m_5_35714": 23.9,
      "m_m_5_35713": 27.84,
      "m_m_5_35705": 0.7,
      "m_m_5_89260": 18888,
      "m_m_10_1880": 1357.7,
      "m_m_10_93": 50.04,
      "m_m_5_35717": 1.4,
      "m_m_5_52337": 1141.38,
      "m_m_5_35772": 1800.77,
      "m_m_5_87917": 290.92,
      "m_m_5_87881": 9500,
      "g_5_30681": 0.41,
      "g_5_30680": 0.35,
      "m_x_5_89353": 388.89,
      "m_x_5_89305": 1500.18,
      "m_x_5_89349": 325.59,
      "m_x_5_89355": 588.87,
      "m_x_5_89351": 276.99,
      "m_x_5_89434": 2764.62,
      "m_x_5_89436": 3889.15,
      "m_x_5_89450": 16000.28,
      "m_x_5_89438": 3998.92,
      "m_x_5_89452": 16999.96,
      "m_x_5_89439": 3261.07,
      "m_x_5_89440": 3190.09,
      "m_x_5_89441": 3222.22,
      "m_x_5_89455": 22649.17,
      "m_x_5_89443": 3850.08,
      "m_x_5_89444": 3209.04,
      "m_x_5_89458": 19111.93,
      "m_x_5_89445": 3400,
      "m_x_5_89446": 2489.74,
      "m_x_5_89329": 399,
      "m_x_5_89335": 865.65,
      "m_x_5_89331": 346.03,
      "m_x_5_89337": 1000.41,
      "m_x_5_89368": 366.03,
      "m_x_5_89372": 1987.5,
      "m_x_5_89369": 644.12,
      "m_x_5_90436": 49.9,
      "m_x_5_89379": 3122.97,
      "m_x_5_89397": 17888.69,
      "m_x_5_89380": 4634.3,
      "m_x_5_90437": 55,
      "m_x_5_89381": 3553.82,
      "m_x_5_89383": 6635.02,
      "m_x_5_89384": 2988.64,
      "m_x_5_89386": 3168.84,
      "m_x_5_89388": 2800,
      "m_x_5_89406": 16998,
      "m_x_5_89389": 3552.38,
      "m_x_5_89390": 3064.92,
      "m_x_5_89408": 11999.31,
      "m_x_5_89391": 3094.22,
      "m_x_5_89409": 18999,
      "m_x_5_89392": 3000.96,
      "m_x_5_89393": 4000.69,
      "m_x_5_89394": 4562,
      "m_x_5_89395": 2500.61,
      "m_x_5_89396": 3193.7,
      "m_x_10_157": 800,
      "m_x_10_1894": 288,
      "m_x_5_89317": 630,
      "m_x_10_2241": 1333,
      "m_x_5_89319": 70,
      "m_x_5_89320": 500.63,
      "m_x_5_89426": 1299.07,
      "m_x_5_89428": 1813.29,
      "m_x_5_89310": 14999.49,
      "m_x_5_89347": 799,
      "m_x_5_89356": 947.43,
      "m_x_5_89358": 1166.66,
      "m_x_5_89323": 2999,
      "m_x_5_89326": 888.52,
      "m_x_5_89334": 1100.61,
      "m_x_5_26232": 2,
      "m_x_5_5232": 1.89,
      "m_x_5_5231": 1.72,
      "m_x_5_5230": 1,
      "m_x_5_5229": 1,
      "m_x_5_31050": 3.45,
      "m_x_5_31055": 20.99,
      "m_x_5_31062": 99,
      "m_x_5_71268": 80.03,
      "m_x_5_71270": 112,
      "m_x_5_2302": 1870.22,
      "m_x_5_71271": 84.98,
      "m_x_5_71272": 80,
      "m_x_5_71273": 80.05,
      "m_x_5_71274": 80,
      "m_x_5_71278": 30.45,
      "m_x_5_71279": 20,
      "m_x_5_3505": 2799.77,
      "m_x_5_71282": 30.44,
      "m_x_5_3236": 1900.8,
      "m_x_5_71283": 30.43,
      "m_x_5_71284": 117,
      "m_x_5_71286": 80,
      "m_x_5_71287": 79.9,
      "m_x_5_71288": 79.87,
      "m_x_5_71290": 30.44,
      "m_x_5_71294": 650.99,
      "m_x_5_71295": 300,
      "m_x_5_71296": 350.94,
      "m_x_5_71297": 228.76,
      "m_x_5_71299": 300.48,
      "m_x_5_89316": 1230,
      "m_x_5_89318": 1900.54,
      "m_x_5_89361": 58.83,
      "m_x_5_89362": 63.08,
      "m_x_5_89363": 100.96,
      "m_x_5_89364": 82.51,
      "m_x_5_89365": 200.48,
      "m_x_5_3810": 70.5,
      "m_x_5_2433": 10.99,
      "m_x_5_2467": 10.95,
      "m_x_8_37": 4.97,
      "m_x_5_5245": 58.89,
      "m_x_5_5246": 64.9,
      "m_x_8_31": 49.97,
      "m_x_8_69": 142.16,
      "m_x_8_70": 177.17,
      "m_x_5_22145": 60,
      "m_x_5_22917": 80.1,
      "m_x_5_22981": 118.66,
      "m_x_5_31252": 100.7,
      "m_x_5_71193": 1000.1,
      "m_x_5_71195": 1099.32,
      "m_x_5_71196": 1555.69,
      "m_x_5_71198": 1287.66,
      "m_x_5_71199": 1241.53,
      "m_x_5_71201": 1099.24,
      "m_x_5_71202": 1137.18,
      "m_x_5_71203": 1888.17,
      "m_x_5_71204": 1599.51,
      "m_x_5_71206": 1500.84,
      "m_x_5_71214": 1011.78,
      "m_x_5_71221": 659.86,
      "m_x_5_71222": 621.56,
      "m_x_5_71224": 500.08,
      "m_x_5_71225": 650.24,
      "m_x_5_71226": 775.25,
      "m_x_5_71228": 738.61,
      "m_x_5_71229": 199.97,
      "m_x_5_71237": 665.94,
      "m_x_5_71239": 462.12,
      "m_x_5_89461": 999.12,
      "m_x_5_89462": 1288.39,
      "m_x_5_89463": 970.65,
      "m_x_5_89464": 1005.44,
      "m_x_5_89465": 997.67,
      "m_x_5_89466": 980.62,
      "m_x_5_89467": 1038.68,
      "m_x_5_89468": 1107.3,
      "m_x_5_89469": 1088.65,
      "m_x_5_89470": 1827.5,
      "m_x_5_89471": 1349.77,
      "m_x_5_89472": 1437.55,
      "m_x_5_89473": 1385.84,
      "m_x_5_90289": 447.07,
      "m_x_5_31103": 9.58,
      "m_x_5_31104": 50,
      "m_x_5_31107": 150.65,
      "m_x_5_40538": 153.91,
      "m_x_5_71242": 115.83,
      "m_x_5_71243": 80.09,
      "m_x_5_71245": 80.9,
      "m_x_5_71246": 80,
      "m_x_5_71247": 116.2,
      "m_x_5_71248": 100.01,
      "m_x_5_71251": 60,
      "m_x_5_71259": 79.98,
      "m_x_5_71260": 80,
      "m_x_5_71261": 80,
      "m_x_5_71262": 100.81,
      "m_x_5_71265": 40.07,
      "m_x_5_89341": 108.18,
      "m_x_5_89342": 75.71,
      "m_x_5_89343": 140.45,
      "m_x_5_89344": 125,
      "m_x_5_89345": 58.93,
      "m_x_5_89724": 200.39,
      "m_x_5_2589": 8.87,
      "m_x_5_2631": 20,
      "m_x_5_2603": 26.3,
      "m_x_8_17545": 380.04,
      "m_x_5_6069": 0.11,
      "m_x_5_6247": 1.61,
      "m_x_5_6248": 1.88,
      "m_x_5_10028": 62.99,
      "m_x_5_31140": 50,
      "m_x_5_31142": 548.19,
      "m_x_5_71129": 99.58,
      "m_x_5_71130": 84,
      "m_x_5_71131": 199.33,
      "m_x_5_71134": 1987.53,
      "m_x_5_71135": 1299.33,
      "m_x_5_71138": 2120.56,
      "m_x_5_71140": 1600.46,
      "m_x_5_71144": 1888.49,
      "m_x_5_71146": 1461.25,
      "m_x_5_71147": 1599.33,
      "m_x_5_71148": 1189.83,
      "m_x_5_71150": 1999.53,
      "m_x_5_71151": 1443.84,
      "m_x_5_71160": 1186.04,
      "m_x_5_71164": 688.42,
      "m_x_5_71166": 698.59,
      "m_x_5_71168": 600.79,
      "m_x_5_71169": 449.89,
      "m_x_5_71170": 770.93,
      "m_x_5_71171": 544.32,
      "m_x_5_71172": 699.76,
      "m_x_5_71174": 699.83,
      "m_x_5_71182": 748.79,
      "m_x_5_71184": 327.05,
      "m_x_5_71187": 447.17,
      "m_x_5_71189": 36.79,
      "m_x_5_71190": 49.81,
      "m_x_5_71191": 111,
      "m_x_5_54537": 99.66,
      "m_x_5_89415": 920.4,
      "m_x_5_89416": 938,
      "m_x_5_89417": 1400.16,
      "m_x_5_89418": 879,
      "m_x_5_89419": 1199.86,
      "m_x_5_89420": 800,
      "m_x_5_89421": 755.19,
      "m_x_5_89422": 1034.2,
      "m_x_5_89423": 778.33,
      "m_x_5_89424": 1097.88,
      "m_x_5_89429": 1584.39,
      "m_x_5_89430": 1222.03,
      "m_x_5_90213": 21.3,
      "m_x_5_35004": 2.67,
      "m_x_5_35005": 3.83,
      "m_x_5_35006": 2.2,
      "m_x_5_35007": 3.68,
      "m_x_10_153": 900,
      "m_x_10_156": 400,
      "m_x_10_163": 76.04,
      "m_x_10_97": 99.73,
      "m_x_10_103": 110,
      "m_x_10_108": 79.88,
      "m_x_5_35771": 697.93,
      "m_x_5_35773": 180.53,
      "m_x_5_35774": 787.59,
      "m_x_5_35775": 333.5,
      "m_x_10_113": 60,
      "m_x_10_120": 240,
      "m_x_10_122": 199.3,
      "m_x_5_38127": 658.99,
      "m_x_5_38927": 6.86,
      "m_x_10_681": 259.79,
      "m_x_10_683": 596.9,
      "m_x_10_1085": 450,
      "m_x_10_955": 940,
      "m_x_10_1573": 296.86,
      "m_x_10_1453": 666,
      "m_x_10_1454": 29.11,
      "m_x_10_1455": 26.47,
      "m_x_10_1456": 25.67,
      "m_x_10_1458": 24,
      "m_x_10_2097": 390,
      "m_x_10_2098": 390,
      "m_x_10_2100": 390,
      "m_x_10_2101": 229,
      "m_x_10_2102": 245,
      "m_x_10_2103": 245,
      "m_x_10_2104": 245,
      "m_x_10_2105": 245,
      "m_x_10_2106": 245,
      "m_x_10_2107": 245,
      "m_x_10_1879": 484.88,
      "m_x_10_1895": 292,
      "m_x_10_1896": 300,
      "m_x_10_1897": 276.12,
      "m_x_10_1898": 188.88,
      "m_x_10_1881": 1100,
      "m_x_10_2236": 249.7,
      "m_x_10_2242": 1317,
      "m_x_10_2243": 1201.76,
      "m_x_10_2244": 1396,
      "m_x_5_87835": 485,
      "m_x_5_87822": 221.88,
      "m_x_5_90212": 108.88,
      "m_x_5_1830": 23.05,
      "m_x_5_31979": 0.69,
      "m_x_5_31980": 0.55,
      "m_x_5_41556": 5.92,
      "m_x_5_6250": 0.74,
      "m_x_5_6251": 0.92,
      "m_x_5_10030": 16.98,
      "m_x_5_35780": 6.48,
      "m_x_5_3574": 1.82
    },
    "s_youyuelun": {
      "dimai": 24999.99,
      "fengwangjiang": 169.79,
      "shoupijiao": 50.48,
      "qicaixian": 97.76,
      "bairanxian": 3.85,
      "fengyu_yi": 1273.7,
      "m_m_5_30852": 19.02,
      "m_m_5_30853": 111.76,
      "m_m_5_30828": 5.53,
      "m_m_5_89165": 10.75,
      "m_m_5_32000": 0.67,
      "guajian_bei": 58.67,
      "baihua_bu": 69,
      "guajian_yao": 98.76,
      "shuran_bu": 68.87,
      "shuran_bag": 19.32,
      "wuseshi": 90.66,
      "m_m_5_30856": 18.31,
      "m_m_5_30855": 150.21,
      "geyin_zhang": 134.43,
      "m_m_5_89298": 20.16,
      "m_m_5_30679": 15.07,
      "m_m_5_32004": 0.69,
      "m_m_5_30847": 10.39,
      "m_m_5_30846": 2.03,
      "yinsi_duan": 76.32,
      "m_m_5_30848": 20.55,
      "m_m_5_32002": 0.7,
      "m_m_5_30850": 100.09,
      "m_m_5_30845": 105.3,
      "m_m_5_89433": 3779.9,
      "m_m_5_89435": 3286.11,
      "tongpao_fan": 4999.93,
      "m_m_5_30844": 0.21,
      "m_m_5_90210": 200,
      "m_m_5_35719": 32.49,
      "m_m_5_30873": 15.87,
      "m_m_5_90205": 80.24,
      "m_m_8_614": 588.88,
      "shanshui_juan": 179.46,
      "m_m_5_3779": 2.6,
      "m_m_8_36148": 1400.95,
      "m_m_5_89474": 1223.16,
      "m_m_5_3820": 5.23,
      "m_m_5_30827": 1.6,
      "m_m_5_89970": 127.99,
      "m_m_5_32014": 128.99,
      "m_m_5_31978": 0.66,
      "m_m_5_31985": 0.63,
      "lucai": 16.14,
      "m_m_5_1831": 16.98,
      "m_m_5_31973": 1.99,
      "m_m_5_30849": 7.14,
      "m_m_5_71293": 46.99,
      "m_m_5_30826": 1.38,
      "m_m_5_30825": 0.01,
      "m_m_5_89171": 10.79,
      "m_m_5_31974": 0.66,
      "m_m_5_30824": 0.15,
      "m_m_5_71281": 25.85,
      "m_m_5_30823": 0.63,
      "m_m_5_31969": 0.66,
      "m_m_5_89315": 1023,
      "m_m_5_89969": 75.36,
      "m_m_5_31976": 0.69,
      "m_m_5_89303": 1848.84,
      "m_m_5_89971": 106.65,
      "lushui": 13,
      "m_m_5_30875": 0.38,
      "m_m_5_30829": 0.99,
      "m_m_5_30843": 0.22,
      "m_m_5_30874": 17.76,
      "m_m_5_30842": 0.4,
      "m_m_5_5270": 0.67,
      "m_m_5_31970": 0.67,
      "m_m_5_5269": 0.01,
      "m_m_5_31977": 0.67,
      "m_m_5_31013": 120.38,
      "gancao": 4.96,
      "m_m_5_31012": 211.66,
      "m_m_5_90034": 3199.53,
      "m_m_5_89172": 22.49,
      "m_m_5_89304": 1989.8,
      "m_m_5_26057": 1524.44,
      "m_m_5_89352": 414.84,
      "m_m_5_89350": 274,
      "m_m_5_71269": 80.1,
      "m_m_5_89346": 340,
      "m_m_5_89167": 10.75,
      "m_m_5_89348": 133.48,
      "m_m_5_71285": 97.44,
      "jieyuan_dan": 153.01,
      "m_m_5_30836": 1.28,
      "m_m_5_30832": 2.37,
      "m_m_5_30833": 3,
      "m_m_5_31997": 0.7,
      "m_m_5_89324": 50.93,
      "m_m_5_30831": 2.08,
      "m_m_5_89973": 110,
      "m_m_5_31996": 0.68,
      "m_m_5_71241": 65.43,
      "m_m_5_71240": 64.52,
      "m_m_5_31995": 0.67,
      "m_m_5_71266": 59.58,
      "m_m_5_30838": 2,
      "shanhu": 3.83,
      "m_m_5_30835": 4.25,
      "m_m_5_89974": 45.99,
      "m_m_5_6648": 3.98,
      "m_m_5_71267": 60.48,
      "m_m_5_90029": 333,
      "m_m_5_89168": 22.48,
      "yaoyin": 77.5,
      "m_m_5_31100": 29.5,
      "m_m_5_89322": 1893.67,
      "shaoyao": 4.28,
      "m_m_5_90206": 56.94,
      "m_m_5_30834": 3.89,
      "m_m_5_31998": 0.67,
      "m_m_5_90035": 3680.44,
      "m_m_5_89328": 392.41,
      "m_m_5_89332": 550,
      "m_m_5_89340": 63,
      "m_m_5_89325": 363.59,
      "m_m_5_71258": 46.11,
      "m_m_5_31999": 0.65,
      "m_m_5_89327": 57.8,
      "m_m_5_89966": 49.02,
      "m_m_5_10176": 3.8,
      "m_m_5_31991": 1.68,
      "m_m_5_89968": 66.91,
      "m_m_5_31993": 0.7,
      "m_m_5_89376": 170.19,
      "m_m_5_89965": 64.96,
      "m_m_5_31992": 1,
      "m_m_5_89375": 199,
      "m_m_5_89963": 81.29,
      "m_m_5_89370": 1200,
      "m_m_5_89169": 10.69,
      "m_m_5_31994": 0.69,
      "m_m_5_89962": 140.14,
      "m_m_5_31139": 5000,
      "m_m_5_89964": 69.3,
      "m_m_5_10027": 53,
      "m_m_5_89961": 60.09,
      "tiekuang": 4,
      "m_m_5_30676": 4.41,
      "m_m_5_30678": 2.19,
      "m_m_5_30674": 4.18,
      "m_m_5_30675": 4.6,
      "m_m_5_89967": 79.96,
      "m_m_5_89367": 1257.27,
      "m_m_5_6246": 0.03,
      "m_m_5_6249": 0.59,
      "m_m_5_32787": 9.93,
      "m_m_5_30841": 3,
      "m_m_5_10172": 32.98,
      "m_m_5_35708": 6.46,
      "m_m_7_112582": 49999,
      "m_m_5_90032": 3999.91,
      "m_m_8_632": 855.55,
      "m_m_8_634": 600.5,
      "muban": 25.1,
      "muliao": 4.02,
      "m_m_5_35707": 6.99,
      "m_m_5_35703": 0.66,
      "qiwuling": 33.02,
      "m_m_5_35716": 12.99,
      "m_m_5_35702": 0.66,
      "m_m_5_35715": 18.99,
      "zhuzi": 4.82,
      "m_m_5_35567": 2.59,
      "m_m_5_35704": 0.67,
      "m_m_5_35714": 41.98,
      "m_m_5_35701": 0.67,
      "m_m_5_35713": 23.08,
      "m_m_5_35705": 0.66,
      "m_m_10_948": 245,
      "m_m_5_89260": 39999.99,
      "m_m_10_93": 74.94,
      "m_m_5_35717": 2.44,
      "m_m_5_52337": 1040.89,
      "m_m_5_35772": 945,
      "m_m_5_87917": 200,
      "m_m_5_87881": 8222.38,
      "zasui": 0.28,
      "g_5_30681": 0.6,
      "g_5_30680": 0.77,
      "m_x_5_89353": 385.89,
      "m_x_5_89359": 555.13,
      "m_x_5_89305": 2000.98,
      "m_x_5_89308": 2500,
      "m_x_5_89349": 350.08,
      "m_x_5_89355": 620.07,
      "m_x_5_89351": 388.87,
      "m_x_5_89357": 890.41,
      "m_x_5_89434": 3982.46,
      "m_x_5_89436": 3832.17,
      "m_x_5_89438": 3919.05,
      "m_x_5_89452": 14186.62,
      "m_x_5_89439": 2987.57,
      "m_x_5_89440": 3668.22,
      "m_x_5_89454": 13328.14,
      "m_x_5_89441": 3398.67,
      "m_x_5_89455": 14999.63,
      "m_x_5_89443": 3599.37,
      "m_x_5_89445": 3993.99,
      "m_x_5_89446": 3393.56,
      "m_x_5_89329": 439.37,
      "m_x_5_89335": 649,
      "m_x_5_89330": 999.36,
      "m_x_5_89336": 1500,
      "m_x_5_89331": 394.03,
      "m_x_5_89337": 1000.73,
      "m_x_5_89368": 420.03,
      "m_x_5_89372": 2300.2,
      "m_x_5_89369": 687.98,
      "m_x_5_89373": 2599.6,
      "m_x_5_90436": 56.95,
      "m_x_5_89379": 3000.3,
      "m_x_5_89380": 4505.95,
      "m_x_5_90437": 17.13,
      "m_x_5_89381": 3410,
      "m_x_5_89383": 4430.08,
      "m_x_5_89384": 4181.04,
      "m_x_5_89385": 3000.14,
      "m_x_5_89386": 3750.02,
      "m_x_5_89404": 31012.07,
      "m_x_5_89388": 3799.01,
      "m_x_5_89406": 17884.6,
      "m_x_5_89389": 3327.04,
      "m_x_5_89390": 3966,
      "m_x_5_89391": 3199.15,
      "m_x_5_89392": 2998.1,
      "m_x_5_89393": 3800.23,
      "m_x_5_89394": 5689.56,
      "m_x_5_89412": 19399.98,
      "m_x_5_89395": 2664.31,
      "m_x_5_89396": 3661.29,
      "m_x_10_2229": 432.21,
      "m_x_5_89317": 650,
      "m_x_10_2241": 1390,
      "m_x_5_89320": 300,
      "m_x_5_89426": 1700.56,
      "m_x_5_89427": 979.99,
      "m_x_5_89428": 1261.78,
      "m_x_5_89310": 8000,
      "m_x_5_89347": 427,
      "m_x_5_89356": 414.18,
      "m_x_5_89358": 777.96,
      "m_x_5_89323": 1878,
      "m_x_5_89326": 788.45,
      "m_x_5_89334": 780,
      "m_x_5_89338": 620,
      "m_x_5_26232": 0.83,
      "m_x_5_5232": 1.29,
      "m_x_5_5231": 1.1,
      "m_x_5_5230": 0.97,
      "m_x_5_5229": 0.99,
      "m_x_5_31053": 322.83,
      "m_x_5_31055": 1,
      "m_x_5_2300": 18888.6,
      "m_x_5_31058": 4.99,
      "m_x_5_31059": 10000,
      "m_x_5_2305": 5218.45,
      "m_x_5_31062": 222.73,
      "m_x_5_71268": 80.3,
      "m_x_5_71270": 70.34,
      "m_x_5_2302": 799.97,
      "m_x_5_71271": 80,
      "m_x_5_71272": 110.95,
      "m_x_5_71273": 80.03,
      "m_x_5_71274": 145.99,
      "m_x_5_71276": 44.02,
      "m_x_5_71278": 28.42,
      "m_x_5_71279": 31.14,
      "m_x_5_3505": 999,
      "m_x_5_71280": 44.5,
      "m_x_5_3485": 155.24,
      "m_x_5_71282": 35.13,
      "m_x_5_3236": 1999.98,
      "m_x_5_71283": 29.02,
      "m_x_5_2292": 2200.41,
      "m_x_5_71284": 200.41,
      "m_x_5_71286": 80.05,
      "m_x_5_71287": 80.01,
      "m_x_5_71288": 113.63,
      "m_x_5_71289": 23,
      "m_x_5_71290": 24,
      "m_x_5_71291": 28.84,
      "m_x_5_71294": 500.59,
      "m_x_5_71295": 299.48,
      "m_x_5_71296": 266.51,
      "m_x_5_71297": 255,
      "m_x_5_71298": 42.8,
      "m_x_5_71299": 312.05,
      "m_x_5_71300": 5.74,
      "m_x_5_89316": 1100.58,
      "m_x_5_89318": 1482.38,
      "m_x_5_89361": 53.29,
      "m_x_5_89362": 80,
      "m_x_5_89363": 63.63,
      "m_x_5_89364": 72.97,
      "m_x_5_89365": 200,
      "m_x_5_89366": 50,
      "m_x_8_616": 999.5,
      "m_x_8_617": 800.57,
      "m_x_5_3810": 80,
      "m_x_8_621": 588,
      "m_x_8_23": 33.71,
      "m_x_8_30": 51.95,
      "m_x_8_37": 19.87,
      "m_x_8_38": 17,
      "m_x_5_5245": 54.2,
      "m_x_5_5246": 56.5,
      "m_x_5_6077": 1,
      "m_x_8_31": 25.83,
      "m_x_8_69": 95.75,
      "m_x_8_70": 103.81,
      "m_x_5_22145": 64,
      "m_x_5_22917": 85,
      "m_x_5_22981": 114,
      "m_x_5_71194": 1812.02,
      "m_x_5_71196": 2054.25,
      "m_x_5_71198": 1286.57,
      "m_x_5_71199": 1393.41,
      "m_x_5_71200": 1906.98,
      "m_x_5_71202": 1099.11,
      "m_x_5_71203": 1932.03,
      "m_x_5_71204": 1140.07,
      "m_x_5_71205": 1000.22,
      "m_x_5_71206": 1601.53,
      "m_x_5_71207": 1488.05,
      "m_x_5_71214": 1280.18,
      "m_x_5_71215": 2050.73,
      "m_x_5_71219": 264.99,
      "m_x_5_71221": 587.97,
      "m_x_5_71222": 367.92,
      "m_x_5_71223": 269.88,
      "m_x_5_71224": 303.41,
      "m_x_5_71225": 230,
      "m_x_5_71226": 898.95,
      "m_x_5_71227": 397.99,
      "m_x_5_71228": 298.99,
      "m_x_5_71229": 218.21,
      "m_x_5_71230": 233,
      "m_x_5_71231": 160.05,
      "m_x_5_71237": 207.93,
      "m_x_5_71239": 344.08,
      "m_x_5_89461": 990.59,
      "m_x_5_89462": 1288.35,
      "m_x_5_89463": 900,
      "m_x_5_89464": 788.84,
      "m_x_5_89465": 1244.31,
      "m_x_5_89466": 790.46,
      "m_x_5_89467": 1000.45,
      "m_x_5_89468": 1133.66,
      "m_x_5_89469": 799.46,
      "m_x_5_89470": 1000.74,
      "m_x_5_89471": 1100.09,
      "m_x_5_89472": 1000.37,
      "m_x_5_89473": 1088.67,
      "m_x_5_90289": 900.18,
      "m_x_5_31099": 24.09,
      "m_x_5_31103": 19.7,
      "m_x_5_31104": 31,
      "m_x_5_31105": 95.99,
      "m_x_5_31106": 17,
      "m_x_5_31107": 130.88,
      "m_x_5_31108": 99.48,
      "m_x_5_40538": 60,
      "m_x_5_71242": 80.05,
      "m_x_5_71243": 80.08,
      "m_x_5_71244": 75.06,
      "m_x_5_71245": 90.14,
      "m_x_5_71246": 116.13,
      "m_x_5_71247": 111.6,
      "m_x_5_71248": 183.55,
      "m_x_5_71249": 79.87,
      "m_x_5_71250": 43.57,
      "m_x_5_71251": 63.31,
      "m_x_5_71255": 58.02,
      "m_x_5_71256": 97,
      "m_x_5_71257": 59,
      "m_x_5_71259": 95.4,
      "m_x_5_71260": 90.41,
      "m_x_5_71261": 89.22,
      "m_x_5_71262": 112.4,
      "m_x_5_71263": 65.44,
      "m_x_5_71264": 68.74,
      "m_x_5_71265": 44.17,
      "m_x_5_89341": 70,
      "m_x_5_89342": 59,
      "m_x_5_89343": 81.83,
      "m_x_5_89344": 189.98,
      "m_x_5_89345": 71.96,
      "m_x_5_89724": 237,
      "m_x_5_2589": 13.98,
      "m_x_5_2631": 49.17,
      "m_x_8_629": 666,
      "m_x_8_631": 375,
      "m_x_5_2603": 12.78,
      "m_x_8_633": 688,
      "m_x_8_635": 699,
      "m_x_8_17547": 3715.07,
      "m_x_8_17548": 1709.21,
      "m_x_5_6024": 0.2,
      "m_x_5_6247": 0.78,
      "m_x_5_6248": 0.73,
      "m_x_5_10028": 77.6,
      "m_x_5_71129": 147.83,
      "m_x_5_71130": 118.44,
      "m_x_5_71131": 133.18,
      "m_x_5_71132": 80.32,
      "m_x_5_71133": 1279.57,
      "m_x_5_71134": 2040.72,
      "m_x_5_71135": 1736.97,
      "m_x_5_71141": 1929.22,
      "m_x_5_71143": 1830.38,
      "m_x_5_71144": 1561.27,
      "m_x_5_71145": 1100.48,
      "m_x_5_71147": 1767.74,
      "m_x_5_71148": 1250.49,
      "m_x_5_71149": 1828.33,
      "m_x_5_71150": 1245.27,
      "m_x_5_71151": 1442.7,
      "m_x_5_71160": 1385.63,
      "m_x_5_71164": 318,
      "m_x_5_71165": 525.72,
      "m_x_5_71166": 275.97,
      "m_x_5_71167": 358.95,
      "m_x_5_71168": 181.76,
      "m_x_5_71169": 281.92,
      "m_x_5_71170": 199.99,
      "m_x_5_71171": 419.95,
      "m_x_5_71172": 218.93,
      "m_x_5_71174": 419.84,
      "m_x_5_71175": 265.08,
      "m_x_5_71176": 168.33,
      "m_x_5_71182": 277.95,
      "m_x_5_71184": 669.95,
      "m_x_5_71186": 239.54,
      "m_x_5_71187": 155.49,
      "m_x_5_71189": 121.88,
      "m_x_5_71190": 44.17,
      "m_x_5_71191": 59.28,
      "m_x_5_54537": 39.98,
      "m_x_5_89415": 1377,
      "m_x_5_89416": 1400.99,
      "m_x_5_89417": 919.06,
      "m_x_5_89418": 850.84,
      "m_x_5_89419": 955.88,
      "m_x_5_89420": 969,
      "m_x_5_89421": 1312.96,
      "m_x_5_89422": 967.99,
      "m_x_5_89423": 813,
      "m_x_5_89424": 886.03,
      "m_x_5_89425": 1175,
      "m_x_5_89429": 1498,
      "m_x_5_89430": 1480,
      "m_x_5_90213": 18.98,
      "m_x_5_35004": 3.28,
      "m_x_5_35005": 4.21,
      "m_x_5_35006": 4.22,
      "m_x_5_35007": 3.14,
      "m_x_10_151": 1300,
      "m_x_10_163": 87.32,
      "m_x_10_170": 25,
      "m_x_10_94": 99,
      "m_x_10_100": 99.45,
      "m_x_10_108": 99.23,
      "m_x_10_109": 99.99,
      "m_x_5_35771": 598.37,
      "m_x_5_35773": 349.44,
      "m_x_5_35774": 1000.8,
      "m_x_5_35775": 1800.68,
      "m_x_10_140": 750,
      "m_x_10_148": 11.88,
      "m_x_10_122": 298.77,
      "m_x_5_38127": 990.93,
      "m_x_5_38373": 2156.58,
      "m_x_5_38927": 4.98,
      "m_x_10_957": 888,
      "m_x_10_945": 999.75,
      "m_x_10_950": 399.99,
      "m_x_10_951": 399.99,
      "m_x_10_955": 1100,
      "m_x_10_1453": 320,
      "m_x_10_1454": 48.18,
      "m_x_10_1455": 50.92,
      "m_x_10_1456": 49,
      "m_x_10_1457": 40.08,
      "m_x_10_1458": 48.94,
      "m_x_10_2036": 1299,
      "m_x_10_2097": 420,
      "m_x_10_2100": 425,
      "m_x_10_2101": 299,
      "m_x_10_2102": 299,
      "m_x_10_2103": 299,
      "m_x_10_2105": 299,
      "m_x_10_2106": 290,
      "m_x_10_2107": 299,
      "m_x_10_2230": 326.55,
      "m_x_10_2231": 432.21,
      "m_x_10_2232": 432.18,
      "m_x_10_2233": 432.05,
      "m_x_10_2236": 250.08,
      "m_x_10_2237": 345.05,
      "m_x_10_2242": 1300.98,
      "m_x_5_87875": 360.72,
      "m_x_5_87805": 188,
      "m_x_5_90212": 300,
      "m_x_5_31983": 0.28,
      "m_x_5_1830": 11.61,
      "m_x_5_1832": 29,
      "m_x_5_32010": 0.83,
      "m_x_5_31982": 0.68,
      "m_x_5_34184": 1,
      "m_x_5_41556": 1.91,
      "m_x_5_6250": 0.99,
      "m_x_5_6251": 1.06,
      "m_x_5_10030": 18.48,
      "m_x_5_35780": 6.37,
      "m_x_5_2871": 3.2
    },
    "s_longzheng": {
      "dimai": 24499,
      "fengwangjiang": 173.41,
      "shoupijiao": 50,
      "qicaixian": 98.66,
      "bairanxian": 3.99,
      "fengyu_yi": 1465.42,
      "m_m_5_30852": 18.96,
      "m_m_5_30853": 115.21,
      "m_m_5_30828": 3.82,
      "m_m_5_32000": 0.67,
      "guajian_bei": 60.39,
      "baihua_bu": 65.98,
      "guajian_yao": 75.15,
      "shuran_bu": 79.91,
      "m_m_5_32001": 0.68,
      "shuran_bag": 49.96,
      "m_m_5_10173": 31.97,
      "jinfeng_bag": 6000,
      "wuseshi": 98,
      "m_m_5_30856": 15,
      "m_m_5_30855": 150.45,
      "geyin_zhang": 157.17,
      "m_m_5_89298": 20.15,
      "m_m_5_30679": 15.32,
      "m_m_5_32004": 0.69,
      "m_m_5_30847": 10.29,
      "m_m_5_30846": 2.63,
      "yinsi_duan": 80.97,
      "m_m_5_32003": 0.69,
      "m_m_5_30848": 23.86,
      "m_m_5_32002": 0.66,
      "m_m_5_30850": 102.41,
      "m_m_5_30845": 100.26,
      "m_m_5_31397": 1.79,
      "m_m_5_89433": 3495.01,
      "m_m_5_89435": 3000.94,
      "m_m_5_31253": 300.01,
      "tongpao_fan": 5500.01,
      "m_m_5_30844": 0.37,
      "m_m_5_90210": 104.24,
      "m_m_5_35718": 15.99,
      "m_m_5_30873": 9.77,
      "m_m_5_90205": 9.27,
      "m_m_8_614": 499.96,
      "shanshui_juan": 200.12,
      "m_m_5_3779": 5.96,
      "m_m_8_36148": 881.22,
      "m_m_5_89474": 948.85,
      "m_m_5_30827": 1.51,
      "m_m_5_89970": 104,
      "m_m_5_32014": 129.58,
      "m_m_5_31985": 0.68,
      "lucai": 16.38,
      "m_m_5_1831": 16,
      "m_m_5_31973": 0.66,
      "m_m_5_30849": 6.97,
      "m_m_5_71293": 29.89,
      "m_m_5_30826": 0.58,
      "m_m_5_89171": 10.74,
      "m_m_5_31974": 0.55,
      "m_m_5_71292": 33.41,
      "m_m_5_31967": 0.68,
      "m_m_5_71281": 25.7,
      "m_m_5_30823": 0.44,
      "m_m_5_71277": 23.06,
      "m_m_5_89315": 880.38,
      "m_m_5_89969": 82.95,
      "m_m_5_31976": 1.68,
      "m_m_5_89303": 1786.28,
      "m_m_5_89971": 99.02,
      "lushui": 13.5,
      "m_m_5_30875": 0.28,
      "m_m_5_30829": 0.94,
      "m_m_5_30843": 0.38,
      "m_m_5_30874": 12,
      "m_m_5_30842": 0.37,
      "m_m_5_5270": 0.3,
      "m_m_5_31970": 0.67,
      "m_m_5_5269": 0.01,
      "m_m_5_31977": 0.66,
      "m_m_5_31013": 104.73,
      "gancao": 3.26,
      "m_m_5_31012": 192,
      "m_m_5_90034": 1390,
      "m_m_5_89304": 2247.89,
      "m_m_5_26057": 1400.95,
      "m_m_5_26231": 6.4,
      "m_m_5_89352": 264.39,
      "m_m_5_89350": 244.99,
      "m_m_5_71269": 90.07,
      "m_m_5_89346": 307.88,
      "m_m_5_89167": 10.74,
      "m_m_5_89348": 108.88,
      "m_m_5_71285": 84.36,
      "jieyuan_dan": 66.59,
      "m_m_5_30836": 3.99,
      "m_m_5_30832": 3.1,
      "m_m_5_30833": 4.14,
      "m_m_5_89324": 59.89,
      "m_m_5_30831": 3.55,
      "m_m_5_89973": 80.52,
      "m_m_5_31996": 0.67,
      "m_m_5_31995": 0.67,
      "m_m_5_71266": 20.5,
      "m_m_5_30838": 1.25,
      "shanhu": 5.89,
      "m_m_5_6646": 1.89,
      "m_m_5_30835": 4.3,
      "m_m_5_89974": 49.41,
      "m_m_5_6648": 3.65,
      "m_m_5_71267": 48.5,
      "m_m_5_90029": 210,
      "m_m_5_89168": 25,
      "yaoyin": 84.49,
      "m_m_5_31100": 39,
      "m_m_5_89322": 425.01,
      "shaoyao": 5.38,
      "m_m_5_90206": 15.64,
      "m_m_5_30834": 3.5,
      "m_m_5_31998": 0.68,
      "m_m_5_90035": 3995.88,
      "m_m_5_89332": 445.8,
      "m_m_5_89340": 140.13,
      "m_m_5_89325": 355.88,
      "m_m_5_71258": 61.49,
      "m_m_5_31999": 0.67,
      "m_m_5_89327": 59.18,
      "m_m_5_89966": 64.77,
      "m_m_5_10176": 3.2,
      "m_m_5_31991": 0.67,
      "m_m_5_89377": 200.68,
      "m_m_5_89968": 74.88,
      "m_m_5_31993": 0.69,
      "m_m_5_89376": 95.05,
      "m_m_5_89965": 100,
      "m_m_5_31992": 0.67,
      "m_m_5_89375": 80.5,
      "m_m_5_89963": 72.65,
      "m_m_5_89370": 999,
      "m_m_5_89169": 10.79,
      "m_m_5_31994": 0.71,
      "m_m_5_89962": 80.24,
      "m_m_5_31139": 4155.99,
      "m_m_5_89964": 66.15,
      "m_m_5_10027": 50.66,
      "m_m_5_89961": 53.66,
      "tiekuang": 2.93,
      "m_m_5_30676": 4.95,
      "m_m_5_30678": 2,
      "m_m_5_30674": 3.3,
      "m_m_5_30675": 5.11,
      "m_m_5_89967": 74.93,
      "m_m_5_89367": 500.39,
      "m_m_5_6246": 0.05,
      "m_m_8_25762": 9.04,
      "m_m_5_30841": 3,
      "m_m_5_10172": 32.99,
      "m_m_5_35708": 6.49,
      "m_m_8_636": 88.88,
      "m_m_5_90353": 2299,
      "muban": 28.9,
      "muliao": 4.75,
      "m_m_5_35707": 6.49,
      "qiwuling": 28,
      "m_m_5_35716": 8.82,
      "m_m_5_35702": 0.66,
      "m_m_5_35715": 18.92,
      "zhuzi": 4.93,
      "m_m_5_35567": 2.23,
      "m_m_5_35704": 0.67,
      "m_m_5_35714": 24.82,
      "m_m_5_35701": 0.65,
      "m_m_5_35713": 19.97,
      "m_m_5_35705": 0.67,
      "m_m_10_93": 60,
      "m_m_10_1882": 1899,
      "m_m_5_35717": 1.16,
      "m_m_5_52337": 1070.2,
      "m_m_5_35772": 1200.42,
      "m_m_5_87917": 274.53,
      "m_m_5_87881": 7000,
      "zasui": 0.43,
      "g_5_30681": 1.51,
      "g_5_30680": 1.18,
      "m_x_5_89353": 235,
      "m_x_5_89359": 354.17,
      "m_x_5_89305": 1948.99,
      "m_x_5_89308": 3200.63,
      "m_x_5_89349": 250.28,
      "m_x_5_89355": 439.89,
      "m_x_5_89351": 287.85,
      "m_x_5_89357": 987.77,
      "m_x_5_89434": 2557.77,
      "m_x_5_89436": 4000.55,
      "m_x_5_89450": 18888.02,
      "m_x_5_89438": 3196.36,
      "m_x_5_89452": 22222,
      "m_x_5_89439": 2999,
      "m_x_5_89454": 14945.72,
      "m_x_5_89441": 3164.54,
      "m_x_5_89455": 17488.44,
      "m_x_5_89456": 17799.98,
      "m_x_5_89443": 3814.6,
      "m_x_5_89444": 2880.2,
      "m_x_5_89446": 2538.31,
      "m_x_5_89329": 413.88,
      "m_x_5_89335": 898,
      "m_x_5_89330": 402.74,
      "m_x_5_89336": 899.58,
      "m_x_5_89331": 419.88,
      "m_x_5_89337": 937.99,
      "m_x_5_89368": 500.67,
      "m_x_5_89372": 1500,
      "m_x_5_89369": 449.46,
      "m_x_5_89373": 998.96,
      "m_x_5_90436": 53.55,
      "m_x_5_89379": 2000,
      "m_x_5_89397": 19797,
      "m_x_5_89380": 3499.96,
      "m_x_5_90437": 30.41,
      "m_x_5_89381": 3999.01,
      "m_x_5_89383": 4240.26,
      "m_x_5_89384": 3743.73,
      "m_x_5_89385": 4767.92,
      "m_x_5_89386": 3333,
      "m_x_5_89404": 19455,
      "m_x_5_89388": 2500.36,
      "m_x_5_89406": 16666,
      "m_x_5_89389": 2900.99,
      "m_x_5_89390": 3500.87,
      "m_x_5_89391": 2942,
      "m_x_5_89409": 21111.15,
      "m_x_5_89393": 3298.92,
      "m_x_5_89394": 4077.85,
      "m_x_5_89412": 18995.11,
      "m_x_5_89395": 5541.12,
      "m_x_5_89396": 3050.99,
      "m_x_10_157": 686.55,
      "m_x_10_1894": 199.99,
      "m_x_10_2229": 199.41,
      "m_x_5_89317": 754,
      "m_x_10_2241": 1400,
      "m_x_5_89319": 54.76,
      "m_x_5_89426": 968.08,
      "m_x_5_89427": 999.94,
      "m_x_5_89428": 985,
      "m_x_5_89310": 9133,
      "m_x_5_89347": 459,
      "m_x_5_89356": 547.91,
      "m_x_5_89358": 480.66,
      "m_x_5_89447": 18888.88,
      "m_x_5_89323": 1280,
      "m_x_5_89326": 854.8,
      "m_x_5_89334": 668.51,
      "m_x_5_89338": 497.66,
      "m_x_5_89371": 1950,
      "m_x_5_26232": 4.3,
      "m_x_5_5232": 2.5,
      "m_x_5_5231": 2.47,
      "m_x_5_5230": 2.45,
      "m_x_5_5229": 2.2,
      "m_x_5_31053": 500.57,
      "m_x_5_2300": 13857.99,
      "m_x_5_31059": 50,
      "m_x_5_31061": 500.11,
      "m_x_5_31062": 300,
      "m_x_5_71268": 80.09,
      "m_x_5_71270": 98.57,
      "m_x_5_71271": 100.85,
      "m_x_5_71272": 100,
      "m_x_5_71273": 104.11,
      "m_x_5_71274": 162.94,
      "m_x_5_71276": 27.51,
      "m_x_5_71278": 20.3,
      "m_x_5_71279": 55.2,
      "m_x_5_71280": 30.07,
      "m_x_5_3485": 150.08,
      "m_x_5_71282": 29.02,
      "m_x_5_3236": 4999.99,
      "m_x_5_71283": 19.08,
      "m_x_5_2292": 2777.74,
      "m_x_5_71284": 78.01,
      "m_x_5_71286": 80.88,
      "m_x_5_71287": 80.05,
      "m_x_5_71288": 91.25,
      "m_x_5_71289": 15.52,
      "m_x_5_71290": 21.56,
      "m_x_5_71291": 23.25,
      "m_x_5_71294": 400.3,
      "m_x_5_71295": 451.87,
      "m_x_5_71296": 399.69,
      "m_x_5_71297": 180.01,
      "m_x_5_71298": 44.08,
      "m_x_5_71299": 407.27,
      "m_x_5_71300": 6.88,
      "m_x_5_89316": 1277.87,
      "m_x_5_89318": 1280.64,
      "m_x_5_89361": 55.69,
      "m_x_5_89362": 48.86,
      "m_x_5_89363": 45.66,
      "m_x_5_89364": 68.02,
      "m_x_5_89365": 190.76,
      "m_x_8_618": 299.97,
      "m_x_8_616": 600.06,
      "m_x_5_3810": 48.91,
      "m_x_8_21": 2.55,
      "m_x_8_624": 699.99,
      "m_x_8_625": 699.98,
      "m_x_8_22": 20,
      "m_x_8_626": 500,
      "m_x_8_627": 699.33,
      "m_x_5_2467": 60.76,
      "m_x_5_5245": 30.3,
      "m_x_5_5246": 65.78,
      "m_x_5_6077": 1,
      "m_x_8_31": 5.14,
      "m_x_8_69": 116.06,
      "m_x_8_70": 119.42,
      "m_x_5_22145": 75.15,
      "m_x_5_22917": 80,
      "m_x_5_22981": 126.6,
      "m_x_5_31252": 198.98,
      "m_x_5_31254": 160,
      "m_x_5_71193": 1155.95,
      "m_x_5_71195": 1654.56,
      "m_x_5_71196": 1160.58,
      "m_x_5_71197": 1999,
      "m_x_5_71198": 1689.18,
      "m_x_5_71199": 995.82,
      "m_x_5_71200": 1741.92,
      "m_x_5_71201": 1148.36,
      "m_x_5_71202": 992.43,
      "m_x_5_71203": 1788.88,
      "m_x_5_71204": 1199.9,
      "m_x_5_71205": 1359.86,
      "m_x_5_71206": 1774.28,
      "m_x_5_71214": 997.95,
      "m_x_5_71217": 487.99,
      "m_x_5_71219": 687,
      "m_x_5_71220": 488.79,
      "m_x_5_71222": 478.08,
      "m_x_5_71223": 440.58,
      "m_x_5_71224": 405.3,
      "m_x_5_71225": 350,
      "m_x_5_71226": 430.52,
      "m_x_5_71227": 268.8,
      "m_x_5_71229": 394.75,
      "m_x_5_71237": 446,
      "m_x_5_71239": 463.5,
      "m_x_5_89461": 966.67,
      "m_x_5_89462": 1231.99,
      "m_x_5_89463": 849.87,
      "m_x_5_89464": 800.81,
      "m_x_5_89465": 1061.75,
      "m_x_5_89466": 774.38,
      "m_x_5_89467": 1119.98,
      "m_x_5_89468": 995.6,
      "m_x_5_89469": 800.27,
      "m_x_5_89470": 1030.82,
      "m_x_5_89471": 1199.02,
      "m_x_5_89472": 937.8,
      "m_x_5_89473": 1203.54,
      "m_x_5_90289": 388.11,
      "m_x_5_31099": 30.18,
      "m_x_5_31103": 19.77,
      "m_x_5_31104": 50,
      "m_x_5_31105": 63.99,
      "m_x_5_31107": 89.83,
      "m_x_5_31108": 163.43,
      "m_x_5_40538": 153.74,
      "m_x_5_71242": 80.76,
      "m_x_5_71243": 80.82,
      "m_x_5_71244": 79.35,
      "m_x_5_71245": 58,
      "m_x_5_71246": 98.87,
      "m_x_5_71247": 90.65,
      "m_x_5_71248": 82.47,
      "m_x_5_71249": 105.2,
      "m_x_5_71250": 28.7,
      "m_x_5_71251": 29.98,
      "m_x_5_71252": 28.28,
      "m_x_5_71253": 40.22,
      "m_x_5_71254": 88.83,
      "m_x_5_71255": 20.21,
      "m_x_5_71256": 25.62,
      "m_x_5_71259": 82.36,
      "m_x_5_71260": 105,
      "m_x_5_71261": 82.57,
      "m_x_5_71262": 79,
      "m_x_5_71263": 73.94,
      "m_x_5_71264": 24.2,
      "m_x_5_71265": 38.88,
      "m_x_5_89341": 63.1,
      "m_x_5_89342": 54.8,
      "m_x_5_89343": 88.06,
      "m_x_5_89344": 77.38,
      "m_x_5_89345": 73.99,
      "m_x_5_89724": 149.94,
      "m_x_5_2631": 5.39,
      "m_x_8_17544": 1665.13,
      "m_x_5_6247": 1.19,
      "m_x_5_6248": 0.9,
      "m_x_5_10028": 48.12,
      "m_x_5_31141": 18.88,
      "m_x_5_31142": 200.79,
      "m_x_5_31143": 14.49,
      "m_x_5_40539": 222,
      "m_x_5_71129": 127,
      "m_x_5_71130": 180.39,
      "m_x_5_71131": 117,
      "m_x_5_71132": 200.61,
      "m_x_5_71133": 1180.38,
      "m_x_5_71134": 1885,
      "m_x_5_71135": 1796.62,
      "m_x_5_71137": 2185.38,
      "m_x_5_71141": 1666,
      "m_x_5_71145": 1244.8,
      "m_x_5_71147": 1988.42,
      "m_x_5_71148": 1000.75,
      "m_x_5_71149": 1800.99,
      "m_x_5_71150": 1400.95,
      "m_x_5_71151": 1391.76,
      "m_x_5_71152": 2328.37,
      "m_x_5_71153": 2597.11,
      "m_x_5_71159": 2057.6,
      "m_x_5_71160": 1263.4,
      "m_x_5_71161": 950.78,
      "m_x_5_71163": 832.98,
      "m_x_5_71164": 590,
      "m_x_5_71168": 495,
      "m_x_5_71169": 505.4,
      "m_x_5_71170": 498.96,
      "m_x_5_71171": 486.32,
      "m_x_5_71173": 260.19,
      "m_x_5_71174": 393.13,
      "m_x_5_71175": 600.98,
      "m_x_5_71184": 432.3,
      "m_x_5_71185": 700.31,
      "m_x_5_71189": 25.61,
      "m_x_5_71190": 55.88,
      "m_x_5_71191": 45,
      "m_x_5_54537": 19.99,
      "m_x_5_89415": 690.51,
      "m_x_5_89416": 949.53,
      "m_x_5_89417": 879.47,
      "m_x_5_89418": 690.48,
      "m_x_5_89419": 996.86,
      "m_x_5_89420": 720.19,
      "m_x_5_89421": 690.61,
      "m_x_5_89422": 749.96,
      "m_x_5_89423": 695.95,
      "m_x_5_89425": 920.38,
      "m_x_5_89429": 1099.64,
      "m_x_5_89430": 1227,
      "m_x_5_90213": 9.99,
      "m_x_10_171": 1888.55,
      "m_x_5_35004": 3.2,
      "m_x_5_35005": 4.98,
      "m_x_5_35006": 6.99,
      "m_x_5_35007": 1.88,
      "m_x_10_152": 994.02,
      "m_x_10_153": 699.91,
      "m_x_10_155": 1399.99,
      "m_x_10_158": 699.99,
      "m_x_10_165": 988.5,
      "m_x_10_166": 870.01,
      "m_x_10_170": 23.64,
      "m_x_10_105": 299.99,
      "m_x_10_106": 299.99,
      "m_x_5_35771": 579.98,
      "m_x_5_35773": 887.11,
      "m_x_5_35774": 700.56,
      "m_x_5_35775": 333.26,
      "m_x_10_132": 400.17,
      "m_x_10_137": 400,
      "m_x_10_145": 999.99,
      "m_x_10_146": 696.62,
      "m_x_10_147": 695.75,
      "m_x_10_130": 421.02,
      "m_x_10_118": 400,
      "m_x_10_120": 400,
      "m_x_10_121": 475.38,
      "m_x_5_38373": 1691.84,
      "m_x_5_38374": 1100.88,
      "m_x_5_38927": 5.03,
      "m_x_10_1083": 1199.99,
      "m_x_10_1085": 799.99,
      "m_x_10_1086": 499.86,
      "m_x_10_1087": 498.72,
      "m_x_10_1088": 499.9,
      "m_x_10_1089": 499.9,
      "m_x_10_1090": 499.85,
      "m_x_10_943": 1199.99,
      "m_x_10_944": 588.88,
      "m_x_10_951": 699.99,
      "m_x_10_952": 2199.99,
      "m_x_10_953": 1699.99,
      "m_x_10_956": 999.99,
      "m_x_10_1573": 699.99,
      "m_x_10_1776": 2199.95,
      "m_x_10_1454": 35.55,
      "m_x_10_1456": 35.88,
      "m_x_10_1457": 299.99,
      "m_x_10_1458": 34.96,
      "m_x_10_2036": 1275,
      "m_x_10_2097": 888.88,
      "m_x_10_2098": 888.88,
      "m_x_10_2099": 888.88,
      "m_x_10_2100": 888.88,
      "m_x_10_2101": 180,
      "m_x_10_2102": 599.99,
      "m_x_10_2103": 599.99,
      "m_x_10_2104": 180,
      "m_x_10_2105": 180,
      "m_x_10_2106": 599.99,
      "m_x_10_2107": 180,
      "m_x_10_2230": 199.09,
      "m_x_10_2231": 200,
      "m_x_10_2232": 198.15,
      "m_x_10_1897": 199.99,
      "m_x_10_2233": 200,
      "m_x_10_2234": 200,
      "m_x_10_2235": 200,
      "m_x_10_2236": 200,
      "m_x_10_2237": 200,
      "m_x_10_2238": 199.17,
      "m_x_10_2242": 1888.88,
      "m_x_10_2243": 1489,
      "m_x_10_2244": 1479,
      "m_x_5_31983": 0.66,
      "m_x_5_1830": 19.94,
      "m_x_5_31975": 0.66,
      "m_x_5_1832": 7.96,
      "m_x_5_31971": 0.67,
      "m_x_5_32010": 1.99,
      "m_x_5_31982": 0.66,
      "m_x_5_41556": 0.93,
      "m_x_5_47758": 5,
      "m_x_5_6250": 0.77,
      "m_x_5_6251": 1.35,
      "m_x_5_35780": 6.45
    },
    "s_changancheng": {
      "dimai": 23110.27,
      "fengwangjiang": 174,
      "shoupijiao": 73.99,
      "qicaixian": 85.87,
      "bairanxian": 3.8,
      "m_m_5_30852": 17.93,
      "m_m_5_30853": 119.99,
      "m_m_5_30828": 4.99,
      "m_m_5_89165": 10.8,
      "m_m_5_32000": 1.9,
      "guajian_bei": 58.29,
      "baihua_bu": 57.26,
      "guajian_yao": 72,
      "shuran_bu": 67.03,
      "m_m_5_32001": 0.67,
      "shuran_bag": 34,
      "m_m_5_10173": 31.79,
      "wuseshi": 103.14,
      "m_m_5_30856": 15,
      "m_m_5_30855": 149.99,
      "geyin_zhang": 99.98,
      "m_m_5_89298": 20.08,
      "m_m_5_30679": 14.89,
      "m_m_5_32004": 0.66,
      "m_m_5_30847": 8.18,
      "m_m_5_30846": 2.72,
      "yinsi_duan": 80,
      "m_m_5_32003": 0.69,
      "m_m_5_30848": 21.41,
      "m_m_5_32002": 0.68,
      "m_m_5_30850": 100.06,
      "m_m_5_30845": 102.59,
      "m_m_5_89435": 3999.73,
      "m_m_5_31253": 200,
      "m_m_5_30844": 0.24,
      "m_m_5_30873": 14.16,
      "m_m_5_90205": 40,
      "m_m_5_3779": 39.95,
      "m_m_8_36148": 900.14,
      "m_m_5_89475": 900.95,
      "m_m_5_89474": 1718.03,
      "m_m_5_30827": 1.98,
      "m_m_5_89970": 99.51,
      "m_m_5_32014": 128.88,
      "m_m_5_31978": 0.64,
      "m_m_5_31985": 0.65,
      "lucai": 20,
      "m_m_5_1831": 16,
      "m_m_5_31973": 0.67,
      "m_m_5_30849": 6.03,
      "m_m_5_71293": 89.63,
      "m_m_5_30826": 0.19,
      "m_m_5_30825": 0.02,
      "m_m_5_89171": 10.78,
      "m_m_5_31974": 0.67,
      "m_m_5_71292": 30.59,
      "m_m_5_30824": 0.18,
      "m_m_5_71281": 12.08,
      "m_m_5_30823": 1.8,
      "m_m_5_89315": 1018.99,
      "m_m_5_89969": 89.87,
      "m_m_5_31976": 0.66,
      "m_m_5_89303": 1689.33,
      "m_m_5_89971": 109.77,
      "lushui": 11.85,
      "m_m_5_30875": 0.28,
      "m_m_5_30829": 0.68,
      "m_m_5_30843": 0.46,
      "m_m_5_30874": 12.4,
      "m_m_5_30842": 0.33,
      "m_m_5_5270": 0.2,
      "m_m_5_31970": 0.65,
      "m_m_5_5269": 0.02,
      "m_m_5_31977": 0.64,
      "m_m_5_31013": 123.03,
      "gancao": 2.99,
      "m_m_5_31012": 215.05,
      "m_m_5_89172": 19.36,
      "m_m_5_89304": 2498.75,
      "m_m_5_26057": 950,
      "m_m_5_26231": 5.86,
      "m_m_5_89352": 370.52,
      "m_m_5_89350": 260.27,
      "m_m_5_71269": 83.63,
      "m_m_5_89346": 319.22,
      "m_m_5_89167": 10.69,
      "m_m_5_89348": 107.99,
      "m_m_5_71285": 80.01,
      "jieyuan_dan": 140.67,
      "m_m_5_30836": 1.5,
      "m_m_5_30832": 1.89,
      "m_m_5_30833": 1.9,
      "m_m_5_89324": 57.42,
      "m_m_5_30831": 1.75,
      "m_m_5_89973": 107,
      "m_m_5_31996": 0.67,
      "m_m_5_31995": 0.67,
      "m_m_5_71266": 43.44,
      "m_m_5_30838": 1.24,
      "shanhu": 3.25,
      "m_m_5_6646": 0.67,
      "m_m_5_30835": 5.1,
      "m_m_5_89974": 43.9,
      "m_m_5_6648": 2.98,
      "m_m_5_71267": 22.62,
      "m_m_5_90029": 400.05,
      "yaoyin": 78,
      "shaoyao": 2,
      "m_m_5_90206": 119.78,
      "m_m_5_31102": 0.21,
      "m_m_5_30834": 2.94,
      "m_m_5_31998": 0.64,
      "m_m_5_89328": 383.42,
      "m_m_5_89340": 55.47,
      "m_m_5_89325": 363.05,
      "m_m_5_71258": 149.78,
      "m_m_5_31999": 0.64,
      "m_m_5_89327": 60.22,
      "m_m_5_89966": 90.72,
      "m_m_5_10176": 3.79,
      "m_m_5_31991": 0.66,
      "m_m_5_89377": 505.55,
      "m_m_5_89968": 77.21,
      "m_m_5_31993": 0.7,
      "m_m_5_89376": 184.45,
      "m_m_5_89965": 104.96,
      "m_m_5_31992": 0.66,
      "m_m_5_89375": 518.88,
      "m_m_5_89963": 95,
      "m_m_5_89962": 57.91,
      "m_m_5_31139": 4748,
      "m_m_5_89964": 68.3,
      "m_m_5_10027": 41.96,
      "m_m_5_89961": 50.28,
      "tiekuang": 3.97,
      "m_m_5_30678": 2.63,
      "m_m_5_30674": 4.69,
      "m_m_5_30675": 4.02,
      "m_m_5_89967": 64.87,
      "m_m_5_89367": 1999.99,
      "m_m_5_6246": 0.1,
      "m_m_5_6249": 0.67,
      "m_m_8_25762": 8.78,
      "m_m_5_30841": 3.72,
      "m_m_5_35708": 6.48,
      "m_m_8_632": 480,
      "m_m_8_636": 485,
      "m_m_5_90353": 2999,
      "muban": 25.8,
      "muliao": 4.3,
      "m_m_5_35707": 6.49,
      "m_m_5_35703": 0.66,
      "qiwuling": 36.99,
      "m_m_5_35716": 8,
      "m_m_5_35715": 17.99,
      "zhuzi": 2.74,
      "m_m_5_35567": 2.36,
      "m_m_5_35704": 0.67,
      "m_m_5_35714": 89.98,
      "m_m_5_35701": 0.66,
      "m_m_5_35713": 18.88,
      "m_m_5_35705": 0.65,
      "m_m_10_1778": 925,
      "m_m_10_2034": 999,
      "m_m_5_35717": 9.98,
      "m_m_10_2037": 1599.99,
      "m_m_5_52337": 1105.07,
      "m_m_5_35772": 1170.32,
      "m_m_5_87917": 244.43,
      "m_m_5_87881": 9453.54,
      "zasui": 0.15,
      "g_5_30681": 0.37,
      "g_5_30680": 0.42,
      "m_x_5_89353": 388.18,
      "m_x_5_89359": 899,
      "m_x_5_89305": 2199.42,
      "m_x_5_89308": 2798.95,
      "m_x_5_89349": 422.6,
      "m_x_5_89355": 863.22,
      "m_x_5_89351": 400.22,
      "m_x_5_89434": 3999.64,
      "m_x_5_89436": 4479.84,
      "m_x_5_89438": 4096.67,
      "m_x_5_89439": 3888.93,
      "m_x_5_89440": 4500.5,
      "m_x_5_89454": 13536.16,
      "m_x_5_89441": 3450.17,
      "m_x_5_89443": 3750.36,
      "m_x_5_89444": 4566.29,
      "m_x_5_89445": 3799.34,
      "m_x_5_89446": 3665.87,
      "m_x_5_89460": 29999.99,
      "m_x_5_89329": 467.55,
      "m_x_5_89335": 971.38,
      "m_x_5_89331": 380.61,
      "m_x_5_89337": 916.34,
      "m_x_5_89368": 420.25,
      "m_x_5_89372": 1850.06,
      "m_x_5_89369": 450.6,
      "m_x_5_90436": 54.2,
      "m_x_5_89379": 3326.06,
      "m_x_5_89397": 19925.61,
      "m_x_5_89380": 4199.98,
      "m_x_5_90437": 56.28,
      "m_x_5_89381": 4179.97,
      "m_x_5_89384": 3999.76,
      "m_x_5_89385": 4488.74,
      "m_x_5_89386": 4000.19,
      "m_x_5_89388": 3588.18,
      "m_x_5_89406": 16288.65,
      "m_x_5_89389": 3199.98,
      "m_x_5_89390": 3866.66,
      "m_x_5_89391": 3299.86,
      "m_x_5_89409": 18554.69,
      "m_x_5_89393": 4188.47,
      "m_x_5_89394": 4397.66,
      "m_x_5_89412": 23309.99,
      "m_x_5_89396": 3600.3,
      "m_x_10_2229": 240,
      "m_x_5_89317": 552,
      "m_x_10_2028": 648.77,
      "m_x_10_2241": 1499.98,
      "m_x_5_89319": 100.33,
      "m_x_5_89320": 486.95,
      "m_x_5_89426": 1577,
      "m_x_5_89428": 1311.24,
      "m_x_5_89310": 7100,
      "m_x_5_89347": 595.37,
      "m_x_5_89356": 600.63,
      "m_x_5_89358": 900.36,
      "m_x_5_89326": 820.23,
      "m_x_5_89334": 585.62,
      "m_x_5_26232": 2.65,
      "m_x_5_5232": 1.39,
      "m_x_5_5231": 1.8,
      "m_x_5_5230": 1.15,
      "m_x_5_5229": 1.24,
      "m_x_5_2304": 17588,
      "m_x_5_31054": 449,
      "m_x_5_31056": 128.83,
      "m_x_5_31057": 128.99,
      "m_x_5_31059": 99,
      "m_x_5_2305": 3956.99,
      "m_x_5_31061": 329,
      "m_x_5_31062": 329.99,
      "m_x_5_71268": 93.07,
      "m_x_5_71270": 102.03,
      "m_x_5_71271": 80.05,
      "m_x_5_71272": 96.21,
      "m_x_5_71273": 98.93,
      "m_x_5_71274": 84.18,
      "m_x_5_71278": 11.28,
      "m_x_5_71279": 37.99,
      "m_x_5_3505": 1958,
      "m_x_5_71280": 18.22,
      "m_x_5_71282": 18.91,
      "m_x_5_71283": 49,
      "m_x_5_71284": 80,
      "m_x_5_71286": 148.93,
      "m_x_5_71287": 106.07,
      "m_x_5_71288": 83.92,
      "m_x_5_71289": 9.15,
      "m_x_5_71290": 11.26,
      "m_x_5_71291": 19.46,
      "m_x_5_71294": 680.35,
      "m_x_5_71295": 450.14,
      "m_x_5_71296": 399,
      "m_x_5_71297": 500,
      "m_x_5_71298": 44.54,
      "m_x_5_71300": 8.83,
      "m_x_5_89316": 1049.4,
      "m_x_5_89318": 1366.91,
      "m_x_5_89361": 66,
      "m_x_5_89362": 57.33,
      "m_x_5_89363": 60.23,
      "m_x_5_89364": 85.63,
      "m_x_8_616": 565.7,
      "m_x_5_3810": 44.1,
      "m_x_8_25": 26.99,
      "m_x_8_26": 27,
      "m_x_8_23": 23.7,
      "m_x_5_2467": 6.88,
      "m_x_8_38": 15.58,
      "m_x_5_5245": 45,
      "m_x_5_5246": 59.2,
      "m_x_8_31": 23.48,
      "m_x_8_69": 171,
      "m_x_8_70": 109.48,
      "m_x_5_22145": 69.88,
      "m_x_5_22981": 128.59,
      "m_x_5_71195": 2888.88,
      "m_x_5_71196": 1500.93,
      "m_x_5_71198": 1600.01,
      "m_x_5_71199": 1612.24,
      "m_x_5_71202": 1189,
      "m_x_5_71214": 1340.1,
      "m_x_5_71215": 1888,
      "m_x_5_71223": 880.96,
      "m_x_5_71226": 985.25,
      "m_x_5_71229": 438.81,
      "m_x_5_71230": 555.11,
      "m_x_5_71239": 463.87,
      "m_x_5_89461": 1275,
      "m_x_5_89462": 1289,
      "m_x_5_89463": 957,
      "m_x_5_89464": 899,
      "m_x_5_89466": 1285,
      "m_x_5_89467": 666,
      "m_x_5_89468": 1190,
      "m_x_5_89469": 1040,
      "m_x_5_89470": 1666.66,
      "m_x_5_89471": 1339.99,
      "m_x_5_89472": 1190.9,
      "m_x_5_89473": 1200.36,
      "m_x_5_90289": 599.95,
      "m_x_5_31099": 34.99,
      "m_x_5_31103": 19.99,
      "m_x_5_31104": 40.99,
      "m_x_5_31105": 74.19,
      "m_x_5_31106": 50,
      "m_x_5_31107": 124.15,
      "m_x_5_31108": 150.79,
      "m_x_5_40538": 166.8,
      "m_x_5_71242": 126.94,
      "m_x_5_71243": 125.99,
      "m_x_5_71244": 108.78,
      "m_x_5_71245": 41.12,
      "m_x_5_71246": 97.12,
      "m_x_5_71247": 84.19,
      "m_x_5_71248": 80,
      "m_x_5_71250": 20,
      "m_x_5_71252": 31.01,
      "m_x_5_71253": 60.65,
      "m_x_5_71254": 44.43,
      "m_x_5_71255": 33.67,
      "m_x_5_71256": 38.87,
      "m_x_5_71259": 98.04,
      "m_x_5_71260": 80.48,
      "m_x_5_71261": 95.25,
      "m_x_5_71262": 80.03,
      "m_x_5_71264": 44,
      "m_x_5_89341": 87.28,
      "m_x_5_89342": 61.22,
      "m_x_5_89343": 64.4,
      "m_x_5_89345": 56.94,
      "m_x_5_89724": 130,
      "m_x_5_2631": 55.53,
      "m_x_8_629": 202.84,
      "m_x_5_2189": 55,
      "m_x_8_633": 485,
      "m_x_5_6069": 0.35,
      "m_x_5_6247": 1.88,
      "m_x_5_6248": 0.83,
      "m_x_5_10028": 59.48,
      "m_x_5_31140": 98.55,
      "m_x_5_31141": 489.51,
      "m_x_5_31142": 555,
      "m_x_5_31143": 97,
      "m_x_5_71129": 113.89,
      "m_x_5_71130": 100.12,
      "m_x_5_71131": 118.36,
      "m_x_5_71132": 288.88,
      "m_x_5_71133": 1340.72,
      "m_x_5_71136": 1507.59,
      "m_x_5_71141": 1299.52,
      "m_x_5_71143": 2489.03,
      "m_x_5_71144": 1500.65,
      "m_x_5_71145": 1388.58,
      "m_x_5_71146": 1507.77,
      "m_x_5_71147": 2000.35,
      "m_x_5_71148": 1431.36,
      "m_x_5_71151": 1436.74,
      "m_x_5_71152": 1500,
      "m_x_5_71160": 1906.33,
      "m_x_5_71161": 788.88,
      "m_x_5_71164": 961,
      "m_x_5_71167": 787.12,
      "m_x_5_71168": 722,
      "m_x_5_71169": 551,
      "m_x_5_71170": 502.01,
      "m_x_5_71172": 860.01,
      "m_x_5_71174": 698.74,
      "m_x_5_71182": 911,
      "m_x_5_71183": 999.27,
      "m_x_5_71184": 881,
      "m_x_5_71185": 960.19,
      "m_x_5_71189": 38.02,
      "m_x_5_71190": 25.6,
      "m_x_5_54537": 58.48,
      "m_x_5_89415": 1267.77,
      "m_x_5_89416": 900.77,
      "m_x_5_89417": 1105.02,
      "m_x_5_89418": 600.3,
      "m_x_5_89419": 1087.99,
      "m_x_5_89420": 996.91,
      "m_x_5_89421": 877.04,
      "m_x_5_89422": 740,
      "m_x_5_89423": 737.01,
      "m_x_5_89424": 1379.15,
      "m_x_5_89425": 1290.39,
      "m_x_5_89429": 1788,
      "m_x_5_89430": 1766.44,
      "m_x_5_90213": 55,
      "m_x_10_171": 1599.75,
      "m_x_5_35004": 2.35,
      "m_x_5_35005": 1.99,
      "m_x_5_35006": 1.7,
      "m_x_5_35007": 1.69,
      "m_x_10_154": 1299.99,
      "m_x_10_156": 699.99,
      "m_x_10_167": 1199.99,
      "m_x_10_169": 1199.99,
      "m_x_10_98": 299.99,
      "m_x_5_35771": 560.17,
      "m_x_5_35773": 160.15,
      "m_x_10_140": 699.39,
      "m_x_10_141": 2888.88,
      "m_x_10_143": 699.99,
      "m_x_10_150": 1888.88,
      "m_x_10_120": 251,
      "m_x_10_434": 888.88,
      "m_x_10_469": 1999.99,
      "m_x_5_38127": 370.97,
      "m_x_5_38374": 1145.8,
      "m_x_5_38927": 4.68,
      "m_x_10_671": 1199.99,
      "m_x_10_957": 999.99,
      "m_x_10_955": 1299.99,
      "m_x_10_1570": 1099.99,
      "m_x_10_1571": 1999.99,
      "m_x_10_1572": 1095.9,
      "m_x_10_1573": 699.99,
      "m_x_10_1574": 699.99,
      "m_x_10_1575": 699.99,
      "m_x_10_1576": 699.99,
      "m_x_10_1577": 699.99,
      "m_x_10_1578": 699.99,
      "m_x_10_1587": 699.99,
      "m_x_10_1605": 1199.99,
      "m_x_10_1606": 887,
      "m_x_10_1607": 1599.99,
      "m_x_10_1774": 905,
      "m_x_10_1775": 1799,
      "m_x_10_1776": 2333.75,
      "m_x_10_1777": 1590.87,
      "m_x_10_1453": 699.99,
      "m_x_10_1454": 24.24,
      "m_x_10_1455": 26.99,
      "m_x_10_1456": 35.24,
      "m_x_10_1457": 299.99,
      "m_x_10_1458": 24.21,
      "m_x_10_1459": 799.99,
      "m_x_10_1460": 799.99,
      "m_x_10_1461": 566.99,
      "m_x_10_1462": 799.99,
      "m_x_10_1463": 699.99,
      "m_x_10_1464": 799.99,
      "m_x_10_1465": 697.95,
      "m_x_10_2036": 1599.99,
      "m_x_10_2099": 356.68,
      "m_x_10_2100": 345,
      "m_x_10_2101": 210,
      "m_x_10_2102": 210,
      "m_x_10_2103": 210,
      "m_x_10_2104": 210,
      "m_x_10_2105": 210,
      "m_x_10_2106": 210,
      "m_x_10_2107": 210,
      "m_x_10_2230": 240,
      "m_x_10_2231": 520,
      "m_x_10_2032": 385.78,
      "m_x_10_2033": 386.42,
      "m_x_10_2035": 999,
      "m_x_10_2233": 240,
      "m_x_10_2234": 420,
      "m_x_10_2235": 240,
      "m_x_10_2236": 540,
      "m_x_10_2237": 240,
      "m_x_10_2238": 195,
      "m_x_10_2242": 1599.96,
      "m_x_10_2243": 1448,
      "m_x_10_2244": 1428,
      "m_x_5_87875": 200,
      "m_x_5_90212": 200,
      "m_x_5_31983": 0.65,
      "m_x_5_1830": 17.08,
      "m_x_5_31975": 0.65,
      "m_x_5_31971": 0.64,
      "m_x_5_32007": 1.9,
      "m_x_5_32010": 3.99,
      "m_x_5_31980": 0.62,
      "m_x_5_35786": 0.74,
      "m_x_5_6250": 1.19,
      "m_x_5_6251": 1.16,
      "m_x_5_10030": 18,
      "m_x_5_35780": 6.99,
      "m_x_5_3573": 0.4,
      "m_x_5_3843": 2.5,
      "m_x_5_3574": 2.5
    },
    "s_douzhuang": {
      "fengwangjiang": 181.05,
      "shoupijiao": 50.49,
      "qicaixian": 90.99,
      "bairanxian": 3,
      "fengyu_yi": 985.89,
      "m_m_5_30852": 15.79,
      "m_m_5_30853": 117.4,
      "m_m_5_30828": 4.03,
      "m_m_5_89165": 10.75,
      "m_m_5_32000": 0.61,
      "guajian_bei": 50.89,
      "baihua_bu": 59.48,
      "guajian_yao": 68.9,
      "shuran_bu": 69.07,
      "m_m_5_32001": 0.67,
      "shuran_bag": 20,
      "m_m_5_10173": 31,
      "jinfeng_bag": 8888.96,
      "wuseshi": 79,
      "m_m_5_30856": 30.5,
      "m_m_5_30855": 152.96,
      "geyin_zhang": 180.66,
      "m_m_5_89298": 22.35,
      "m_m_5_30679": 30.51,
      "m_m_5_32004": 0.65,
      "m_m_5_30847": 10.1,
      "m_m_5_30846": 2.1,
      "yinsi_duan": 82,
      "m_m_5_32003": 0.69,
      "m_m_5_30848": 24.22,
      "m_m_5_32002": 0.66,
      "m_m_5_30850": 113.44,
      "m_m_5_30845": 116.29,
      "m_m_5_31397": 1,
      "m_m_5_89435": 4228.22,
      "m_m_5_30844": 0.48,
      "m_m_5_35718": 16.19,
      "m_m_5_35719": 32.48,
      "m_m_5_30873": 10.55,
      "m_m_5_90205": 9.12,
      "m_m_8_614": 565,
      "shanshui_juan": 199.98,
      "m_m_8_36148": 768.32,
      "m_m_5_89475": 1999,
      "m_m_5_89474": 1187,
      "m_m_5_3820": 12.48,
      "m_m_5_30827": 1.2,
      "m_m_5_89970": 104.69,
      "m_m_5_32014": 139.99,
      "m_m_5_31978": 0.67,
      "m_m_5_31985": 0.68,
      "lucai": 15.1,
      "m_m_5_1831": 16.7,
      "m_m_5_31973": 0.68,
      "m_m_5_30849": 7.15,
      "m_m_5_71293": 33.76,
      "m_m_5_30826": 0.7,
      "m_m_5_89171": 10.75,
      "m_m_5_31974": 0.68,
      "m_m_5_31968": 0.68,
      "m_m_5_71292": 17,
      "m_m_5_30824": 0.63,
      "m_m_5_31967": 0.65,
      "m_m_5_71281": 16.42,
      "m_m_5_30823": 0.99,
      "m_m_5_71277": 36.11,
      "m_m_5_89315": 830,
      "m_m_5_89969": 76,
      "m_m_5_31976": 0.65,
      "m_m_5_89303": 1899.73,
      "m_m_5_89971": 100.59,
      "lushui": 15.99,
      "m_m_5_30875": 0.53,
      "m_m_5_30829": 0.69,
      "m_m_5_30874": 12.97,
      "m_m_5_30842": 0.65,
      "m_m_5_5270": 0.34,
      "m_m_5_31970": 0.67,
      "m_m_5_31977": 0.67,
      "m_m_5_31013": 112.99,
      "gancao": 3.3,
      "m_m_5_31012": 200.91,
      "m_m_5_89172": 22.48,
      "m_m_5_89304": 1798,
      "m_m_5_26057": 977,
      "m_m_5_26231": 5.71,
      "m_m_5_89352": 271.2,
      "m_m_5_89350": 279.26,
      "m_m_5_71269": 97.94,
      "m_m_5_89346": 398.48,
      "m_m_5_89167": 10.79,
      "m_m_5_89348": 121.88,
      "m_m_5_71285": 80,
      "jieyuan_dan": 39.99,
      "m_m_5_30836": 1.7,
      "m_m_5_30832": 1.96,
      "m_m_5_30833": 2.59,
      "m_m_5_89324": 49.99,
      "m_m_5_30831": 2.69,
      "m_m_5_89973": 85,
      "m_m_5_31996": 0.68,
      "m_m_5_71240": 58.75,
      "m_m_5_31995": 0.68,
      "m_m_5_30838": 3.03,
      "shanhu": 3.11,
      "m_m_5_6646": 1.74,
      "m_m_5_30835": 2.9,
      "m_m_5_89974": 37.9,
      "m_m_5_6648": 3.88,
      "m_m_5_71267": 52.81,
      "m_m_5_90029": 958,
      "m_m_5_89168": 22.49,
      "yaoyin": 103.4,
      "m_m_5_31100": 39.99,
      "m_m_5_89322": 309.15,
      "shaoyao": 1.73,
      "m_m_5_90206": 24.97,
      "m_m_5_30834": 3.79,
      "m_m_5_31998": 0.55,
      "m_m_5_89328": 400.29,
      "m_m_5_89332": 683.58,
      "m_m_5_89340": 58.5,
      "m_m_5_89325": 390.95,
      "m_m_5_71258": 55.01,
      "m_m_5_31999": 0.65,
      "m_m_5_89327": 46.88,
      "m_m_5_89966": 59.95,
      "m_m_5_10176": 3.8,
      "m_m_5_31991": 0.66,
      "m_m_5_89377": 318.88,
      "m_m_5_89968": 69.8,
      "m_m_5_31993": 0.68,
      "m_m_5_89376": 101.16,
      "m_m_5_89965": 95.13,
      "m_m_5_31992": 0.68,
      "m_m_5_89375": 129.18,
      "m_m_5_89963": 64,
      "m_m_5_71192": 10.88,
      "m_m_5_89169": 10.75,
      "m_m_5_31994": 0.69,
      "m_m_5_89962": 47,
      "m_m_5_31139": 5200.98,
      "m_m_5_89964": 58.44,
      "m_m_5_10027": 68.41,
      "m_m_5_89961": 47.8,
      "tiekuang": 3.42,
      "m_m_5_30676": 3.88,
      "m_m_5_30678": 2.98,
      "m_m_5_30674": 3.28,
      "m_m_5_30675": 5.62,
      "m_m_5_89967": 69.95,
      "m_m_5_89367": 599.3,
      "m_m_5_6246": 0.1,
      "m_m_8_25762": 174,
      "m_m_5_30841": 3.34,
      "m_m_5_10172": 31.86,
      "m_m_5_35708": 6.49,
      "m_m_8_636": 299.18,
      "m_m_5_2578": 7.99,
      "m_m_5_6066": 0.07,
      "muban": 29.01,
      "muliao": 4,
      "m_m_5_35707": 6.47,
      "m_m_5_35703": 0.67,
      "qiwuling": 24,
      "m_m_5_35716": 10.38,
      "m_m_5_35702": 0.7,
      "m_m_5_35715": 15.21,
      "zhuzi": 4.67,
      "m_m_5_35567": 2.78,
      "m_m_5_35704": 0.67,
      "m_m_5_35714": 35,
      "m_m_5_35701": 0.67,
      "m_m_5_35713": 23.01,
      "m_m_5_35705": 1.67,
      "m_m_10_1779": 819.99,
      "m_m_10_1880": 1089.98,
      "m_m_10_2034": 1199.98,
      "m_m_10_93": 37.02,
      "m_m_5_35717": 1.97,
      "m_m_5_52337": 1146.19,
      "m_m_5_35772": 1300.15,
      "m_m_5_87917": 220.13,
      "m_m_5_87881": 9500,
      "g_5_30681": 0.25,
      "g_5_30680": 0.31,
      "m_x_5_89353": 355,
      "m_x_5_89359": 750.5,
      "m_x_5_89305": 2299.98,
      "m_x_5_89308": 4566.5,
      "m_x_5_89349": 369.3,
      "m_x_5_89355": 794,
      "m_x_5_89351": 310,
      "m_x_5_89357": 700.61,
      "m_x_5_89434": 3991.2,
      "m_x_5_89436": 3311.22,
      "m_x_5_89438": 3270.37,
      "m_x_5_89452": 15000,
      "m_x_5_89439": 2380.44,
      "m_x_5_89441": 2960,
      "m_x_5_89455": 16189.01,
      "m_x_5_89444": 2800.52,
      "m_x_5_89445": 2940.51,
      "m_x_5_89459": 17600,
      "m_x_5_89329": 440.33,
      "m_x_5_89335": 789.77,
      "m_x_5_89330": 483.84,
      "m_x_5_89331": 373.4,
      "m_x_5_89337": 799,
      "m_x_5_89368": 421.54,
      "m_x_5_89372": 1800,
      "m_x_5_89369": 530.14,
      "m_x_5_90436": 59.98,
      "m_x_5_89379": 2588,
      "m_x_5_89397": 14299.69,
      "m_x_5_89380": 3250.45,
      "m_x_5_90437": 27.99,
      "m_x_5_89381": 5080.42,
      "m_x_5_89383": 3600.07,
      "m_x_5_89384": 2800.16,
      "m_x_5_89385": 3966.23,
      "m_x_5_89386": 2890.93,
      "m_x_5_89404": 17056.84,
      "m_x_5_89388": 2650.27,
      "m_x_5_89389": 2650.62,
      "m_x_5_89390": 2580.24,
      "m_x_5_89391": 3039.25,
      "m_x_5_89409": 15000.42,
      "m_x_5_89392": 2570.92,
      "m_x_5_89393": 3370.98,
      "m_x_5_89396": 2670.99,
      "m_x_5_38122": 910.4,
      "m_x_10_1894": 99.94,
      "m_x_10_2229": 688.88,
      "m_x_5_89317": 400,
      "m_x_10_2028": 999,
      "m_x_10_2241": 1340,
      "m_x_5_89319": 30.65,
      "m_x_5_89320": 477.01,
      "m_x_5_89426": 1094.97,
      "m_x_5_89427": 1300.15,
      "m_x_5_89428": 1090,
      "m_x_5_89347": 415.99,
      "m_x_5_89356": 350,
      "m_x_5_89358": 649.85,
      "m_x_5_89323": 2222,
      "m_x_5_89326": 829,
      "m_x_5_89334": 750.64,
      "m_x_5_89338": 2386.1,
      "m_x_5_89371": 1000,
      "m_x_5_26232": 2.03,
      "m_x_5_5232": 1.22,
      "m_x_5_5231": 2.08,
      "m_x_5_5230": 1.8,
      "m_x_5_5229": 1.8,
      "m_x_5_31050": 5,
      "m_x_5_2304": 12222,
      "m_x_5_31051": 751.64,
      "m_x_5_31054": 370.27,
      "m_x_5_2299": 12900.14,
      "m_x_5_2300": 13333.26,
      "m_x_5_31057": 498.45,
      "m_x_5_31059": 11,
      "m_x_5_2305": 6999,
      "m_x_5_71268": 99.37,
      "m_x_5_71270": 100.86,
      "m_x_5_2302": 944.05,
      "m_x_5_71271": 99.79,
      "m_x_5_71272": 99.9,
      "m_x_5_71273": 123.45,
      "m_x_5_71274": 80.07,
      "m_x_5_71275": 80,
      "m_x_5_71278": 7.92,
      "m_x_5_71279": 8,
      "m_x_5_3505": 3333.74,
      "m_x_5_71282": 7.06,
      "m_x_5_3236": 1356.99,
      "m_x_5_71283": 15.18,
      "m_x_5_2292": 3000.67,
      "m_x_5_71284": 92.94,
      "m_x_5_71286": 105.54,
      "m_x_5_71287": 105.89,
      "m_x_5_71288": 85.41,
      "m_x_5_71290": 11.3,
      "m_x_5_71291": 8,
      "m_x_5_71294": 450.99,
      "m_x_5_71295": 452.59,
      "m_x_5_71296": 350.11,
      "m_x_5_71297": 289,
      "m_x_5_71298": 38.49,
      "m_x_5_71300": 8.99,
      "m_x_5_89316": 1249.76,
      "m_x_5_89318": 1200,
      "m_x_5_89361": 30.53,
      "m_x_5_89362": 43.07,
      "m_x_5_89363": 48.07,
      "m_x_5_89364": 77.87,
      "m_x_8_617": 300.12,
      "m_x_5_3810": 32.23,
      "m_x_8_26": 10.06,
      "m_x_8_621": 500,
      "m_x_8_24": 0.61,
      "m_x_8_627": 499.82,
      "m_x_5_2467": 1,
      "m_x_8_30": 20,
      "m_x_5_5245": 59.9,
      "m_x_5_5246": 55,
      "m_x_5_6077": 1,
      "m_x_8_31": 5.01,
      "m_x_8_69": 139.96,
      "m_x_8_70": 150,
      "m_x_5_22145": 222.88,
      "m_x_5_22917": 98.99,
      "m_x_5_22981": 134,
      "m_x_5_31252": 170.88,
      "m_x_5_31254": 188.82,
      "m_x_5_71194": 1887.49,
      "m_x_5_71195": 2295.02,
      "m_x_5_71196": 990.56,
      "m_x_5_71197": 2995.2,
      "m_x_5_71198": 1240.7,
      "m_x_5_71199": 1150.53,
      "m_x_5_71200": 1703,
      "m_x_5_71201": 1166.38,
      "m_x_5_71202": 1059.85,
      "m_x_5_71203": 1851.66,
      "m_x_5_71204": 1136.18,
      "m_x_5_71205": 951.95,
      "m_x_5_71206": 1777.76,
      "m_x_5_71214": 1060.11,
      "m_x_5_71216": 299.82,
      "m_x_5_71219": 191.55,
      "m_x_5_71221": 227.73,
      "m_x_5_71222": 272.99,
      "m_x_5_71223": 191.96,
      "m_x_5_71224": 180.2,
      "m_x_5_71225": 227.98,
      "m_x_5_71226": 265.88,
      "m_x_5_71228": 180.99,
      "m_x_5_71229": 228.47,
      "m_x_5_71231": 195.99,
      "m_x_5_71237": 217.88,
      "m_x_5_71239": 464.83,
      "m_x_5_85649": 900,
      "m_x_5_89461": 948.27,
      "m_x_5_89462": 1111.8,
      "m_x_5_89463": 911.4,
      "m_x_5_89464": 860.12,
      "m_x_5_89465": 989.53,
      "m_x_5_89466": 830.11,
      "m_x_5_89467": 994.57,
      "m_x_5_89468": 999.99,
      "m_x_5_89469": 885.8,
      "m_x_5_89470": 1300.2,
      "m_x_5_89471": 1579.2,
      "m_x_5_89472": 1300.59,
      "m_x_5_89473": 1105,
      "m_x_5_90289": 450.66,
      "m_x_5_31099": 39.99,
      "m_x_5_31103": 8.38,
      "m_x_5_31104": 40.62,
      "m_x_5_31105": 62.44,
      "m_x_5_31106": 19.99,
      "m_x_5_31107": 49.29,
      "m_x_5_31108": 98.03,
      "m_x_5_40538": 68.9,
      "m_x_5_71242": 88.92,
      "m_x_5_71243": 96.71,
      "m_x_5_71244": 170.5,
      "m_x_5_71245": 77.99,
      "m_x_5_71246": 88.93,
      "m_x_5_71247": 100.64,
      "m_x_5_71249": 60.16,
      "m_x_5_71250": 13,
      "m_x_5_71251": 62.99,
      "m_x_5_71252": 8.53,
      "m_x_5_71254": 44.88,
      "m_x_5_71255": 62.79,
      "m_x_5_71259": 79.99,
      "m_x_5_71260": 123.68,
      "m_x_5_71261": 89.88,
      "m_x_5_71262": 119.32,
      "m_x_5_71263": 60.45,
      "m_x_5_71264": 41.28,
      "m_x_5_71265": 100,
      "m_x_5_89341": 67.77,
      "m_x_5_89342": 30.8,
      "m_x_5_89343": 62.1,
      "m_x_5_89344": 80.1,
      "m_x_5_89345": 55.31,
      "m_x_5_89724": 135.87,
      "m_x_5_2589": 11.98,
      "m_x_5_2631": 89.59,
      "m_x_8_629": 300.93,
      "m_x_8_631": 350,
      "m_x_5_2189": 5,
      "m_x_5_2603": 5.21,
      "m_x_5_6076": 0.75,
      "m_x_5_6069": 0.01,
      "m_x_5_6073": 0.21,
      "m_x_5_6247": 0.6,
      "m_x_5_6248": 0.75,
      "m_x_5_10028": 60.37,
      "m_x_5_31143": 295.53,
      "m_x_5_40539": 160.78,
      "m_x_5_71129": 95.76,
      "m_x_5_71130": 119.75,
      "m_x_5_71131": 110.22,
      "m_x_5_71132": 280.88,
      "m_x_5_71133": 1100.69,
      "m_x_5_71134": 2008.35,
      "m_x_5_71135": 1600.51,
      "m_x_5_71136": 1040.13,
      "m_x_5_71139": 2200,
      "m_x_5_71140": 1998.23,
      "m_x_5_71141": 1905.3,
      "m_x_5_71144": 1488,
      "m_x_5_71145": 1080.73,
      "m_x_5_71146": 2086.6,
      "m_x_5_71147": 1640.85,
      "m_x_5_71148": 1140,
      "m_x_5_71150": 1400.48,
      "m_x_5_71151": 1290,
      "m_x_5_71152": 2466.87,
      "m_x_5_71153": 2163.51,
      "m_x_5_71160": 1130.99,
      "m_x_5_71162": 997,
      "m_x_5_71164": 200.66,
      "m_x_5_71167": 264.21,
      "m_x_5_71168": 191.69,
      "m_x_5_71169": 177.99,
      "m_x_5_71170": 227.66,
      "m_x_5_71171": 265.59,
      "m_x_5_71173": 180.71,
      "m_x_5_71174": 227.41,
      "m_x_5_71176": 195.57,
      "m_x_5_71184": 175.88,
      "m_x_5_71185": 227.54,
      "m_x_5_71186": 265.13,
      "m_x_5_71189": 58.63,
      "m_x_5_71190": 89.39,
      "m_x_5_71191": 80.01,
      "m_x_5_54537": 49.99,
      "m_x_5_89415": 884.6,
      "m_x_5_89416": 680.82,
      "m_x_5_89417": 1000.72,
      "m_x_5_89418": 678.08,
      "m_x_5_89419": 1535,
      "m_x_5_89420": 943.47,
      "m_x_5_89421": 799.99,
      "m_x_5_89422": 650.9,
      "m_x_5_89423": 785,
      "m_x_5_89424": 1055,
      "m_x_5_89425": 872,
      "m_x_5_89429": 1030,
      "m_x_5_89430": 999.65,
      "m_x_5_89431": 1400.97,
      "m_x_5_90213": 3.67,
      "m_x_5_35004": 2.99,
      "m_x_5_35005": 2.8,
      "m_x_5_35006": 2.97,
      "m_x_5_35007": 3.97,
      "m_x_5_35044": 0.02,
      "m_x_10_155": 1380,
      "m_x_10_168": 400,
      "m_x_10_169": 2888.55,
      "m_x_10_170": 30,
      "m_x_10_95": 99.65,
      "m_x_10_104": 888.12,
      "m_x_10_108": 888.33,
      "m_x_5_35771": 700.48,
      "m_x_5_35773": 49.92,
      "m_x_5_35774": 1467.58,
      "m_x_5_35775": 240.04,
      "m_x_10_133": 150.01,
      "m_x_10_135": 1888.97,
      "m_x_10_141": 3999.99,
      "m_x_10_113": 31.99,
      "m_x_10_114": 888,
      "m_x_10_120": 6.94,
      "m_x_10_126": 689.88,
      "m_x_10_128": 669.98,
      "m_x_10_429": 1400.99,
      "m_x_10_471": 1899.99,
      "m_x_5_38127": 850.95,
      "m_x_5_38373": 2299.31,
      "m_x_5_38374": 1499.49,
      "m_x_5_38927": 6.29,
      "m_x_10_671": 639.99,
      "m_x_10_674": 1269.98,
      "m_x_10_677": 1649.98,
      "m_x_10_680": 1229.99,
      "m_x_10_681": 555.6,
      "m_x_10_684": 1449.99,
      "m_x_10_685": 2819.99,
      "m_x_10_950": 555.9,
      "m_x_10_955": 779.65,
      "m_x_10_1570": 518.92,
      "m_x_10_1571": 1888.49,
      "m_x_10_1573": 888,
      "m_x_10_1574": 999,
      "m_x_10_1575": 339,
      "m_x_10_1576": 340,
      "m_x_10_1577": 345,
      "m_x_10_1578": 999,
      "m_x_10_1587": 214.87,
      "m_x_10_1605": 687.37,
      "m_x_10_1606": 683.47,
      "m_x_10_1774": 975,
      "m_x_10_1454": 29.71,
      "m_x_10_1455": 35.9,
      "m_x_10_1456": 29.07,
      "m_x_10_1458": 28.59,
      "m_x_10_2097": 399.9,
      "m_x_10_2098": 390,
      "m_x_10_2099": 888.46,
      "m_x_10_2100": 387.98,
      "m_x_10_2102": 240,
      "m_x_10_2103": 230,
      "m_x_10_2104": 230,
      "m_x_10_2105": 230,
      "m_x_10_2106": 220,
      "m_x_10_2107": 254.66,
      "m_x_10_2230": 376.73,
      "m_x_10_2231": 488.88,
      "m_x_10_2232": 359.55,
      "m_x_10_1879": 999.7,
      "m_x_10_1895": 132.98,
      "m_x_10_1898": 100.85,
      "m_x_10_1881": 930.57,
      "m_x_10_2030": 999.95,
      "m_x_10_2031": 999,
      "m_x_10_2033": 417.8,
      "m_x_10_2035": 1199.97,
      "m_x_10_2233": 289.14,
      "m_x_10_2234": 380.12,
      "m_x_10_2236": 311.51,
      "m_x_10_2242": 1340,
      "m_x_10_2243": 1340,
      "m_x_5_87875": 280.1,
      "m_x_5_87874": 280.09,
      "m_x_5_87873": 250.66,
      "m_x_5_87871": 250.91,
      "m_x_5_87870": 236.67,
      "m_x_5_87867": 399.87,
      "m_x_5_87863": 688.88,
      "m_x_5_87862": 688.88,
      "m_x_5_87809": 388.88,
      "m_x_5_87804": 188.88,
      "m_x_5_90212": 288.14,
      "m_x_5_31975": 0.65,
      "m_x_5_31979": 0.68,
      "m_x_5_32010": 1.76,
      "m_x_5_32012": 1.99,
      "m_x_5_31982": 0.66,
      "m_x_5_34184": 1.1,
      "m_x_5_47758": 19,
      "m_x_5_6250": 0.69,
      "m_x_5_6251": 1.93,
      "m_x_5_35780": 6.35,
      "m_x_5_2871": 3.9,
      "m_x_5_3573": 0.39,
      "m_x_5_3574": 0.6
    },
    "s_qiankun": {
      "dimai": 22488,
      "fengwangjiang": 156.72,
      "shoupijiao": 53.23,
      "qicaixian": 89.35,
      "bairanxian": 3.22,
      "fengyu_yi": 1497.6,
      "m_m_5_30852": 17,
      "m_m_5_30853": 118.1,
      "m_m_5_30828": 3.97,
      "m_m_5_89165": 10.8,
      "m_m_5_32000": 0.69,
      "guajian_bei": 51.69,
      "baihua_bu": 56.54,
      "guajian_yao": 71,
      "shuran_bu": 75.52,
      "m_m_5_32001": 0.66,
      "shuran_bag": 24.62,
      "m_m_5_10173": 32.93,
      "jinfeng_bag": 6599.3,
      "wuseshi": 90.5,
      "m_m_5_30856": 16.06,
      "m_m_5_30855": 156.22,
      "geyin_zhang": 125.27,
      "m_m_5_89298": 20.75,
      "m_m_5_30679": 15.29,
      "m_m_5_32004": 0.68,
      "m_m_5_30847": 9.78,
      "m_m_5_30846": 3.78,
      "yinsi_duan": 85.01,
      "m_m_5_32003": 0.7,
      "m_m_5_30848": 20,
      "m_m_5_32002": 0.68,
      "m_m_5_30850": 102.1,
      "m_m_5_30845": 114.84,
      "m_m_5_31397": 2.89,
      "m_m_5_89433": 4086,
      "m_m_5_89435": 2999,
      "m_m_5_31253": 200,
      "tongpao_fan": 6999.95,
      "m_m_5_30844": 0.24,
      "m_m_5_90210": 148.15,
      "m_m_5_35718": 16.29,
      "m_m_5_35719": 32.69,
      "m_m_5_30873": 11,
      "m_m_5_90205": 34.39,
      "m_m_8_614": 366.32,
      "shanshui_juan": 200.23,
      "m_m_5_3819": 85.93,
      "m_m_5_3779": 7.99,
      "m_m_8_36148": 790.39,
      "m_m_5_89474": 750.85,
      "m_m_5_3820": 2.11,
      "m_m_5_30827": 1.65,
      "m_m_5_89970": 101.62,
      "m_m_5_32014": 139.76,
      "m_m_5_31978": 0.67,
      "m_m_5_31985": 0.69,
      "lucai": 16.05,
      "m_m_5_1831": 13.88,
      "m_m_5_31973": 0.87,
      "m_m_5_30849": 6.11,
      "m_m_5_71293": 35.48,
      "m_m_5_30826": 0.3,
      "m_m_5_30825": 0.02,
      "m_m_5_89171": 10.89,
      "m_m_5_31974": 0.65,
      "m_m_5_31968": 0.67,
      "m_m_5_71292": 31.2,
      "m_m_5_30824": 0.19,
      "m_m_5_31967": 0.63,
      "m_m_5_71281": 26.5,
      "m_m_5_30823": 0.31,
      "m_m_5_31969": 0.64,
      "m_m_5_71277": 21.58,
      "m_m_5_89315": 960.49,
      "m_m_5_89969": 75.36,
      "m_m_5_31976": 0.66,
      "m_m_5_89303": 1800.43,
      "m_m_5_89971": 99.99,
      "lushui": 13.9,
      "m_m_5_30875": 0.29,
      "m_m_5_30829": 0.99,
      "m_m_5_30843": 0.4,
      "m_m_5_30874": 14.89,
      "m_m_5_30842": 0.29,
      "m_m_5_5270": 0.81,
      "m_m_5_31970": 0.64,
      "m_m_5_5269": 0.01,
      "m_m_5_31977": 0.58,
      "m_m_5_31013": 107.19,
      "gancao": 4.19,
      "m_m_5_31012": 204.79,
      "m_m_5_90034": 3776.5,
      "m_m_5_89172": 22.36,
      "m_m_5_89304": 1755.5,
      "m_m_5_26057": 745,
      "m_m_5_26231": 3,
      "m_m_5_89352": 298.03,
      "m_m_5_89350": 240.48,
      "m_m_5_71269": 80.07,
      "m_m_5_89346": 370.9,
      "m_m_5_89167": 10.71,
      "m_m_5_71285": 80.06,
      "jieyuan_dan": 135.28,
      "m_m_5_30836": 2.33,
      "m_m_5_30832": 2.05,
      "m_m_5_30833": 2.23,
      "m_m_5_89324": 64.9,
      "m_m_5_30831": 2.31,
      "m_m_5_89973": 80.12,
      "m_m_5_31996": 0.68,
      "m_m_5_71241": 79.04,
      "m_m_5_71240": 82.7,
      "m_m_5_31995": 0.68,
      "m_m_5_71266": 40.99,
      "m_m_5_30838": 2.77,
      "shanhu": 3.22,
      "m_m_5_6646": 1.99,
      "m_m_5_89333": 560.77,
      "m_m_5_30835": 3.8,
      "m_m_5_89974": 47.12,
      "m_m_5_6648": 4.33,
      "m_m_5_71267": 56.55,
      "m_m_5_90029": 365.41,
      "m_m_5_89168": 22.57,
      "yaoyin": 75.77,
      "m_m_5_31100": 20.36,
      "m_m_5_89322": 567.81,
      "shaoyao": 3.24,
      "m_m_5_90206": 66.46,
      "m_m_5_31102": 0.07,
      "m_m_5_30834": 3.7,
      "m_m_5_31998": 0.68,
      "m_m_5_89332": 437,
      "m_m_5_89340": 73.37,
      "m_m_5_89325": 420,
      "m_m_5_71258": 60.14,
      "m_m_5_31999": 0.66,
      "m_m_5_89327": 88.7,
      "m_m_5_89966": 55.5,
      "m_m_5_10176": 3.59,
      "m_m_5_31991": 0.68,
      "m_m_5_89377": 777.33,
      "m_m_5_89968": 69.62,
      "m_m_5_31993": 0.69,
      "m_m_5_89376": 118,
      "m_m_5_89965": 71.98,
      "m_m_5_31992": 0.7,
      "m_m_5_89963": 72.89,
      "m_m_5_89169": 10.84,
      "m_m_5_71188": 306.99,
      "m_m_5_31994": 0.63,
      "m_m_5_89962": 45.45,
      "m_m_5_31139": 4499.66,
      "m_m_5_89964": 63.88,
      "m_m_5_10027": 54.55,
      "m_m_5_89961": 63.82,
      "tiekuang": 4.93,
      "m_m_5_30676": 4.98,
      "m_m_5_30678": 1.63,
      "m_m_5_30674": 3.79,
      "m_m_5_30675": 10,
      "m_m_5_89967": 71.16,
      "m_m_5_89367": 290.01,
      "m_m_5_6246": 0.09,
      "m_m_5_6249": 0.42,
      "m_m_8_25762": 200,
      "m_m_5_30841": 10.91,
      "m_m_5_35708": 6.99,
      "m_m_5_90032": 4400,
      "m_m_8_632": 500.99,
      "m_m_8_634": 399.8,
      "m_m_8_636": 399.99,
      "m_m_5_90353": 1500,
      "m_m_5_2578": 9.99,
      "muban": 30.35,
      "muliao": 4.99,
      "m_m_5_35707": 6.49,
      "m_m_5_35703": 0.67,
      "qiwuling": 29.56,
      "m_m_5_35716": 18.16,
      "m_m_5_35702": 0.65,
      "m_m_5_35715": 16.05,
      "zhuzi": 3.39,
      "m_m_5_35567": 2.54,
      "m_m_5_35704": 0.67,
      "m_m_5_35714": 35.99,
      "m_m_5_35701": 0.67,
      "m_m_5_35713": 25.19,
      "m_m_5_35705": 5.59,
      "m_m_10_1778": 919.97,
      "m_m_10_948": 210.1,
      "m_m_5_89260": 49000,
      "m_m_10_93": 21.19,
      "m_m_10_1882": 2699.57,
      "m_m_5_35717": 1,
      "m_m_10_2037": 1301.34,
      "m_m_5_52337": 1099.9,
      "m_m_5_40232": 2925,
      "m_m_5_35772": 889.97,
      "m_m_5_87917": 273.3,
      "m_m_5_87881": 9500.41,
      "g_5_30681": 0.39,
      "g_5_30680": 1.22,
      "m_x_5_89353": 278.94,
      "m_x_5_89359": 699.92,
      "m_x_5_89354": 600.84,
      "m_x_5_89305": 1685.59,
      "m_x_5_89308": 2800.66,
      "m_x_5_89349": 355.49,
      "m_x_5_89355": 766.81,
      "m_x_5_89351": 249.89,
      "m_x_5_89357": 1000.7,
      "m_x_5_89434": 3699,
      "m_x_5_89448": 17000.26,
      "m_x_5_89450": 24294.99,
      "m_x_5_89438": 3550,
      "m_x_5_89452": 11999.45,
      "m_x_5_89453": 20567.97,
      "m_x_5_89440": 3454.42,
      "m_x_5_89454": 14666.61,
      "m_x_5_89441": 2987.87,
      "m_x_5_89455": 18500.14,
      "m_x_5_89456": 17999.31,
      "m_x_5_89443": 3774.86,
      "m_x_5_89444": 2987.02,
      "m_x_5_89445": 3100.81,
      "m_x_5_89446": 4470.37,
      "m_x_5_89460": 24905.83,
      "m_x_5_89329": 440.87,
      "m_x_5_89335": 981.99,
      "m_x_5_89330": 630.88,
      "m_x_5_89336": 1666.61,
      "m_x_5_89331": 384.9,
      "m_x_5_89337": 948.81,
      "m_x_5_89368": 438.36,
      "m_x_5_89372": 1664.3,
      "m_x_5_89369": 540.91,
      "m_x_5_89373": 1435.09,
      "m_x_5_90436": 50.54,
      "m_x_5_89379": 2960.93,
      "m_x_5_89397": 18887.21,
      "m_x_5_89380": 4097.02,
      "m_x_5_90437": 25.99,
      "m_x_5_89383": 3900.58,
      "m_x_5_89384": 3530,
      "m_x_5_89385": 4098.23,
      "m_x_5_89403": 22222.01,
      "m_x_5_89386": 3100,
      "m_x_5_89404": 20000,
      "m_x_5_89388": 3555.5,
      "m_x_5_89406": 12997.67,
      "m_x_5_89389": 3333.01,
      "m_x_5_89407": 19967.23,
      "m_x_5_89390": 3328.31,
      "m_x_5_89391": 3352.46,
      "m_x_5_89409": 14800.12,
      "m_x_5_89392": 2798,
      "m_x_5_89393": 3567.97,
      "m_x_5_89394": 3888.09,
      "m_x_5_89395": 4000,
      "m_x_5_89396": 2700.25,
      "m_x_10_157": 580.91,
      "m_x_5_38122": 884.55,
      "m_x_10_1281": 256.04,
      "m_x_10_1894": 90.74,
      "m_x_10_2229": 599.99,
      "m_x_5_89317": 977.6,
      "m_x_10_2028": 649.59,
      "m_x_5_89320": 300,
      "m_x_5_89426": 1140.1,
      "m_x_5_89427": 777.22,
      "m_x_5_89428": 1199.41,
      "m_x_5_89310": 12235.15,
      "m_x_5_89347": 570.2,
      "m_x_5_89356": 516.16,
      "m_x_5_89358": 660,
      "m_x_5_89326": 808.16,
      "m_x_5_89334": 1200,
      "m_x_5_89338": 700,
      "m_x_5_89339": 700,
      "m_x_5_89371": 2300,
      "m_x_5_26232": 3.26,
      "m_x_5_5232": 2.38,
      "m_x_5_5231": 3.4,
      "m_x_5_5230": 2.4,
      "m_x_5_5229": 2.39,
      "m_x_5_31050": 40.82,
      "m_x_5_2304": 7326.4,
      "m_x_5_31051": 193.37,
      "m_x_5_31052": 488.87,
      "m_x_5_31053": 350.5,
      "m_x_5_31054": 345.4,
      "m_x_5_2299": 8299.52,
      "m_x_5_31057": 231.98,
      "m_x_5_31058": 1,
      "m_x_5_31059": 8,
      "m_x_5_2305": 2500.91,
      "m_x_5_31061": 193.97,
      "m_x_5_31062": 266.32,
      "m_x_5_71268": 97.34,
      "m_x_5_71270": 80.47,
      "m_x_5_2302": 1111.11,
      "m_x_5_71271": 80,
      "m_x_5_71272": 91.33,
      "m_x_5_71273": 80.04,
      "m_x_5_71274": 97.79,
      "m_x_5_71275": 80,
      "m_x_5_71276": 39.56,
      "m_x_5_71278": 24.52,
      "m_x_5_71279": 42.47,
      "m_x_5_3505": 2401.72,
      "m_x_5_71280": 20.48,
      "m_x_5_3485": 106.99,
      "m_x_5_71282": 35.29,
      "m_x_5_71283": 55.97,
      "m_x_5_2292": 3585.98,
      "m_x_5_71284": 89.97,
      "m_x_5_71286": 91.29,
      "m_x_5_71287": 81.42,
      "m_x_5_71288": 93.91,
      "m_x_5_71291": 27.9,
      "m_x_5_71294": 570.23,
      "m_x_5_71295": 190.77,
      "m_x_5_71296": 277.39,
      "m_x_5_71297": 297.87,
      "m_x_5_71298": 30.97,
      "m_x_5_71299": 100.18,
      "m_x_5_2303": 16000.38,
      "m_x_5_71300": 8.87,
      "m_x_5_89316": 1200,
      "m_x_5_89318": 1346.32,
      "m_x_5_89361": 56.95,
      "m_x_5_89362": 59.73,
      "m_x_5_89363": 62.99,
      "m_x_5_89364": 86.55,
      "m_x_5_89365": 130.03,
      "m_x_8_616": 600.86,
      "m_x_8_617": 399,
      "m_x_5_3810": 75,
      "m_x_5_3811": 7.71,
      "m_x_8_21": 0.26,
      "m_x_5_2433": 10.99,
      "m_x_8_621": 499,
      "m_x_8_622": 410,
      "m_x_8_625": 500.09,
      "m_x_8_23": 33.99,
      "m_x_8_24": 0.55,
      "m_x_8_626": 599.99,
      "m_x_8_627": 399.99,
      "m_x_5_2467": 17.66,
      "m_x_8_37": 21.04,
      "m_x_5_5245": 49.9,
      "m_x_5_5246": 53.8,
      "m_x_8_31": 10.03,
      "m_x_8_69": 80.69,
      "m_x_8_70": 99.02,
      "m_x_5_22145": 55.06,
      "m_x_5_22917": 80.75,
      "m_x_5_22981": 130.88,
      "m_x_5_71193": 1299.82,
      "m_x_5_71194": 1850.09,
      "m_x_5_71195": 1501.1,
      "m_x_5_71196": 1249,
      "m_x_5_71198": 1399.98,
      "m_x_5_71199": 1466.85,
      "m_x_5_71200": 1974.41,
      "m_x_5_71201": 1800,
      "m_x_5_71202": 1150,
      "m_x_5_71203": 2006.5,
      "m_x_5_71204": 1200.06,
      "m_x_5_71205": 1000,
      "m_x_5_71206": 1970,
      "m_x_5_71207": 1400,
      "m_x_5_71214": 800,
      "m_x_5_71215": 2001.96,
      "m_x_5_71216": 372.66,
      "m_x_5_71218": 889.18,
      "m_x_5_71219": 371.43,
      "m_x_5_71220": 399.24,
      "m_x_5_71221": 592.59,
      "m_x_5_71223": 318.62,
      "m_x_5_71226": 788.95,
      "m_x_5_71227": 477.64,
      "m_x_5_71228": 595,
      "m_x_5_71229": 315,
      "m_x_5_71230": 395.77,
      "m_x_5_71231": 366.79,
      "m_x_5_71239": 396.33,
      "m_x_5_81655": 500,
      "m_x_5_89461": 1011.22,
      "m_x_5_89462": 1088,
      "m_x_5_89463": 1025.56,
      "m_x_5_89464": 930,
      "m_x_5_89465": 800.54,
      "m_x_5_89466": 748.88,
      "m_x_5_89467": 779,
      "m_x_5_89468": 900,
      "m_x_5_89469": 750,
      "m_x_5_89470": 748,
      "m_x_5_89471": 1296,
      "m_x_5_89472": 1000.88,
      "m_x_5_89473": 1139.86,
      "m_x_5_90289": 410.69,
      "m_x_5_31099": 40.18,
      "m_x_5_31103": 12.96,
      "m_x_5_31104": 145.15,
      "m_x_5_31105": 288.54,
      "m_x_5_31106": 99.99,
      "m_x_5_31107": 150.52,
      "m_x_5_31108": 153.26,
      "m_x_5_40538": 153.42,
      "m_x_5_71242": 99.52,
      "m_x_5_71243": 104.19,
      "m_x_5_71244": 70.65,
      "m_x_5_71245": 66.37,
      "m_x_5_71246": 108.06,
      "m_x_5_71247": 109.37,
      "m_x_5_71248": 80.05,
      "m_x_5_71250": 35.11,
      "m_x_5_71251": 54.61,
      "m_x_5_71252": 30,
      "m_x_5_71253": 64.87,
      "m_x_5_71254": 50.48,
      "m_x_5_71255": 33.57,
      "m_x_5_71256": 60.73,
      "m_x_5_71259": 80.06,
      "m_x_5_71260": 80.22,
      "m_x_5_71261": 107.56,
      "m_x_5_71262": 80.02,
      "m_x_5_71263": 59.75,
      "m_x_5_71264": 77.99,
      "m_x_5_71265": 66.53,
      "m_x_5_89341": 70,
      "m_x_5_89342": 66.5,
      "m_x_5_89343": 92.29,
      "m_x_5_89344": 120.57,
      "m_x_5_89345": 68.5,
      "m_x_5_89724": 156.42,
      "m_x_5_2631": 28.87,
      "m_x_8_629": 697,
      "m_x_8_630": 200,
      "m_x_8_631": 599.99,
      "m_x_5_2189": 7.07,
      "m_x_5_2603": 18.75,
      "m_x_8_635": 399,
      "m_x_5_6024": 0.22,
      "m_x_5_6076": 0.4,
      "m_x_5_6247": 0.9,
      "m_x_5_6248": 0.94,
      "m_x_5_10028": 61.5,
      "m_x_5_31140": 86.68,
      "m_x_5_31143": 20.15,
      "m_x_5_71129": 99.87,
      "m_x_5_71130": 97.74,
      "m_x_5_71131": 134.1,
      "m_x_5_71132": 135.78,
      "m_x_5_71133": 1465.78,
      "m_x_5_71134": 2050.01,
      "m_x_5_71135": 2054.77,
      "m_x_5_71136": 1250.5,
      "m_x_5_71139": 1490.8,
      "m_x_5_71140": 1694.83,
      "m_x_5_71141": 1200.03,
      "m_x_5_71143": 1899.12,
      "m_x_5_71144": 1598.98,
      "m_x_5_71145": 999,
      "m_x_5_71146": 1695.06,
      "m_x_5_71147": 1935.64,
      "m_x_5_71148": 1170.36,
      "m_x_5_71149": 1093.22,
      "m_x_5_71150": 1264.71,
      "m_x_5_71151": 1170.67,
      "m_x_5_71152": 1999.99,
      "m_x_5_71159": 1680,
      "m_x_5_71160": 1058.25,
      "m_x_5_71163": 500.02,
      "m_x_5_71164": 340,
      "m_x_5_71165": 294.93,
      "m_x_5_71167": 394.97,
      "m_x_5_71168": 388.04,
      "m_x_5_71169": 236.81,
      "m_x_5_71170": 333.24,
      "m_x_5_71171": 456.44,
      "m_x_5_71172": 497.01,
      "m_x_5_71173": 222.26,
      "m_x_5_71174": 312,
      "m_x_5_71175": 361,
      "m_x_5_71176": 378.74,
      "m_x_5_71183": 696.62,
      "m_x_5_71184": 339.81,
      "m_x_5_71185": 535.46,
      "m_x_5_71186": 413.62,
      "m_x_5_71189": 17.41,
      "m_x_5_71190": 28,
      "m_x_5_71191": 88.83,
      "m_x_5_54537": 99.12,
      "m_x_5_89415": 896.45,
      "m_x_5_89416": 750,
      "m_x_5_89417": 897.99,
      "m_x_5_89418": 554,
      "m_x_5_89419": 1209.61,
      "m_x_5_89421": 555.5,
      "m_x_5_89422": 594.88,
      "m_x_5_89423": 765.41,
      "m_x_5_89424": 764.98,
      "m_x_5_89425": 700.3,
      "m_x_5_89429": 1478.86,
      "m_x_5_89430": 1400.53,
      "m_x_5_89431": 1000.4,
      "m_x_5_90213": 18,
      "m_x_5_35004": 1.99,
      "m_x_5_35005": 2,
      "m_x_5_35006": 3.16,
      "m_x_5_35007": 1.55,
      "m_x_10_151": 1300,
      "m_x_10_155": 1299.95,
      "m_x_10_161": 1800,
      "m_x_10_162": 2990,
      "m_x_10_163": 94,
      "m_x_10_170": 200.93,
      "m_x_10_94": 92.06,
      "m_x_10_95": 90.75,
      "m_x_10_96": 82.08,
      "m_x_10_97": 94,
      "m_x_10_98": 90.75,
      "m_x_10_99": 94,
      "m_x_10_100": 94,
      "m_x_10_101": 92.07,
      "m_x_10_104": 94,
      "m_x_10_105": 52,
      "m_x_10_106": 94,
      "m_x_10_108": 93.66,
      "m_x_10_109": 59.78,
      "m_x_10_110": 70.88,
      "m_x_5_35771": 575,
      "m_x_5_35773": 180,
      "m_x_5_35774": 525,
      "m_x_5_35775": 405.89,
      "m_x_10_133": 181.25,
      "m_x_10_134": 227.65,
      "m_x_10_135": 678.58,
      "m_x_10_140": 680.36,
      "m_x_10_141": 2899,
      "m_x_10_150": 2999,
      "m_x_10_130": 193.66,
      "m_x_10_111": 90.75,
      "m_x_10_112": 85,
      "m_x_10_113": 45.68,
      "m_x_10_114": 210,
      "m_x_10_117": 1999,
      "m_x_10_120": 120.58,
      "m_x_10_122": 190.62,
      "m_x_10_124": 725.2,
      "m_x_10_125": 640.28,
      "m_x_10_126": 1899,
      "m_x_10_127": 1899,
      "m_x_10_128": 700.75,
      "m_x_10_129": 1899,
      "m_x_10_421": 1049.93,
      "m_x_10_427": 1299.82,
      "m_x_10_429": 439.93,
      "m_x_10_433": 420.6,
      "m_x_10_438": 1489.95,
      "m_x_10_444": 2200,
      "m_x_10_446": 1049.92,
      "m_x_10_447": 1049.92,
      "m_x_10_450": 1049.92,
      "m_x_10_471": 2899,
      "m_x_10_490": 2699,
      "m_x_10_492": 1589.99,
      "m_x_10_493": 2699,
      "m_x_5_38127": 658.19,
      "m_x_5_38373": 1700.91,
      "m_x_5_38927": 5,
      "m_x_10_671": 678.78,
      "m_x_10_673": 435.21,
      "m_x_10_674": 1300.8,
      "m_x_10_675": 973,
      "m_x_10_676": 687.97,
      "m_x_10_677": 1999.99,
      "m_x_10_679": 1271.99,
      "m_x_10_680": 1245.78,
      "m_x_10_681": 198,
      "m_x_10_682": 1690,
      "m_x_10_683": 418,
      "m_x_10_957": 888,
      "m_x_10_1083": 574.85,
      "m_x_10_1085": 209.94,
      "m_x_10_1086": 307,
      "m_x_10_1088": 307,
      "m_x_10_1089": 307,
      "m_x_10_1090": 309.84,
      "m_x_10_1277": 262.58,
      "m_x_10_1278": 273.91,
      "m_x_10_1279": 256.96,
      "m_x_10_1280": 259.86,
      "m_x_10_943": 650.6,
      "m_x_10_944": 315.35,
      "m_x_10_945": 898.97,
      "m_x_10_947": 890.9,
      "m_x_10_949": 473.82,
      "m_x_10_950": 230.5,
      "m_x_10_951": 188.65,
      "m_x_10_953": 1278.82,
      "m_x_10_954": 980.79,
      "m_x_10_955": 1000,
      "m_x_10_956": 888,
      "m_x_10_1570": 460.2,
      "m_x_10_1571": 990.74,
      "m_x_10_1572": 990.27,
      "m_x_10_1574": 299.44,
      "m_x_10_1575": 325.3,
      "m_x_10_1576": 310.33,
      "m_x_10_1578": 299.1,
      "m_x_10_1587": 200,
      "m_x_10_1605": 615.05,
      "m_x_10_1606": 569.06,
      "m_x_10_1772": 2060.81,
      "m_x_10_1776": 1849.99,
      "m_x_10_1777": 1849.97,
      "m_x_10_1282": 299.9,
      "m_x_10_1283": 250.38,
      "m_x_10_1284": 253.03,
      "m_x_10_1285": 288.57,
      "m_x_10_1286": 297.91,
      "m_x_10_1453": 199.97,
      "m_x_10_1454": 75.48,
      "m_x_10_1455": 75.45,
      "m_x_10_1456": 39,
      "m_x_10_1457": 100.27,
      "m_x_10_1458": 40.46,
      "m_x_10_1459": 465.1,
      "m_x_10_1460": 465.48,
      "m_x_10_1462": 409.97,
      "m_x_10_1463": 410,
      "m_x_10_1464": 450,
      "m_x_10_1465": 1499,
      "m_x_10_2036": 1301.77,
      "m_x_10_2097": 368.92,
      "m_x_10_2099": 370.92,
      "m_x_10_2230": 412.61,
      "m_x_10_2231": 428.3,
      "m_x_10_2232": 519.71,
      "m_x_10_1780": 800.19,
      "m_x_10_1879": 415.92,
      "m_x_10_1895": 90.69,
      "m_x_10_1881": 1799,
      "m_x_10_2029": 639.87,
      "m_x_10_2030": 649.98,
      "m_x_10_2032": 396.07,
      "m_x_10_2033": 397.85,
      "m_x_10_2233": 392.67,
      "m_x_10_2234": 339.08,
      "m_x_10_2235": 599.99,
      "m_x_10_2236": 382.5,
      "m_x_10_2237": 359.99,
      "m_x_10_2238": 340.38,
      "m_x_5_87875": 432.85,
      "m_x_5_87874": 400,
      "m_x_5_87871": 423.88,
      "m_x_5_87826": 188.4,
      "m_x_5_90212": 276.92,
      "m_x_5_31983": 0.64,
      "m_x_5_1830": 11.99,
      "m_x_5_31975": 0.65,
      "m_x_5_31979": 0.65,
      "m_x_5_31981": 0.64,
      "m_x_5_31971": 0.62,
      "m_x_5_32007": 1.67,
      "m_x_5_32008": 1,
      "m_x_5_32010": 1.9,
      "m_x_5_32011": 1.78,
      "m_x_5_32012": 3,
      "m_x_5_31980": 0.67,
      "m_x_5_31982": 0.64,
      "m_x_5_41556": 1.01,
      "m_x_5_71402": 8,
      "m_x_5_40562": 59.98,
      "m_x_5_6250": 0.66,
      "m_x_5_6251": 2.08,
      "m_x_5_10030": 14.98,
      "m_x_5_35780": 6.99,
      "m_x_5_2871": 3.38,
      "m_x_5_3573": 0.73,
      "m_x_5_3843": 2.56,
      "m_x_5_32009": 1
    },
    "s_weiwo": {
      "dimai": 24400,
      "fengwangjiang": 164.37,
      "shoupijiao": 54.58,
      "qicaixian": 92.85,
      "bairanxian": 3.43,
      "fengyu_yi": 1102.82,
      "m_m_5_30852": 18.59,
      "m_m_5_30853": 119.38,
      "m_m_5_30828": 9.4,
      "m_m_5_89165": 10.74,
      "m_m_5_32000": 0.69,
      "guajian_bei": 60.41,
      "baihua_bu": 60.56,
      "guajian_yao": 75.63,
      "shuran_bu": 72,
      "m_m_5_32001": 0.69,
      "shuran_bag": 21.16,
      "m_m_5_10173": 31.79,
      "jinfeng_bag": 3800,
      "wuseshi": 95.98,
      "m_m_5_30856": 15.99,
      "m_m_5_30855": 162.02,
      "geyin_zhang": 133.52,
      "m_m_5_89298": 20.7,
      "m_m_5_30679": 15.07,
      "m_m_5_32004": 0.61,
      "m_m_5_30847": 9.55,
      "m_m_5_30846": 2.11,
      "yinsi_duan": 86.21,
      "m_m_5_32003": 0.63,
      "m_m_5_30848": 21.59,
      "m_m_5_32002": 0.61,
      "m_m_5_30850": 106.51,
      "m_m_5_30845": 109.8,
      "m_m_5_89433": 2888,
      "m_m_5_89435": 3495.8,
      "m_m_5_31253": 288.1,
      "m_m_5_30844": 0.44,
      "m_m_5_90210": 44,
      "m_m_5_35718": 16.19,
      "m_m_5_35719": 32.99,
      "m_m_5_30873": 12.08,
      "m_m_5_90205": 9.3,
      "m_m_8_614": 1099.99,
      "shanshui_juan": 210.78,
      "m_m_5_3819": 15,
      "m_m_8_36148": 817.27,
      "m_m_8_19": 0.07,
      "m_m_5_89474": 700,
      "m_m_5_3820": 7.21,
      "m_m_5_30827": 1.88,
      "m_m_5_89970": 101.95,
      "m_m_5_32014": 149.03,
      "m_m_5_31978": 0.53,
      "m_m_5_31985": 0.65,
      "lucai": 16.41,
      "m_m_5_1831": 13.1,
      "m_m_5_31973": 0.65,
      "m_m_5_30849": 6.11,
      "m_m_5_71293": 19.28,
      "m_m_5_30826": 0.98,
      "m_m_5_30825": 0.05,
      "m_m_5_89171": 10.75,
      "m_m_5_31974": 0.69,
      "m_m_5_31968": 0.66,
      "m_m_5_71292": 42.45,
      "m_m_5_30824": 0.16,
      "m_m_5_31967": 0.45,
      "m_m_5_71281": 18.71,
      "m_m_5_30823": 0.9,
      "m_m_5_31969": 0.69,
      "m_m_5_71277": 29.54,
      "m_m_5_89315": 884.98,
      "m_m_5_89969": 76.48,
      "m_m_5_31976": 0.64,
      "m_m_5_89303": 1650.5,
      "m_m_5_89971": 99.8,
      "lushui": 14,
      "m_m_5_30875": 0.2,
      "m_m_5_30829": 0.75,
      "m_m_5_30843": 0.28,
      "m_m_5_30874": 14.58,
      "m_m_5_30842": 0.3,
      "m_m_5_5270": 0.2,
      "m_m_5_31970": 0.62,
      "m_m_5_5269": 0.01,
      "m_m_5_31977": 0.64,
      "m_m_5_31013": 115.08,
      "gancao": 3.58,
      "m_m_5_31012": 210.28,
      "m_m_5_90034": 1700.44,
      "m_m_5_89172": 22.39,
      "m_m_5_89304": 1632.48,
      "m_m_5_26057": 989.99,
      "m_m_5_26231": 3.2,
      "m_m_5_89352": 269.99,
      "m_m_5_89350": 368.44,
      "m_m_5_71269": 105.53,
      "m_m_5_89346": 320.8,
      "m_m_5_89167": 10.74,
      "m_m_5_89348": 134.66,
      "m_m_5_71285": 84.26,
      "jieyuan_dan": 38.95,
      "m_m_5_30836": 1.08,
      "m_m_5_30832": 1.57,
      "m_m_5_30833": 2.19,
      "m_m_5_89324": 63.8,
      "m_m_5_30831": 2.85,
      "m_m_5_89973": 87.99,
      "m_m_5_31996": 0.6,
      "m_m_5_71241": 19.96,
      "m_m_5_71240": 92.17,
      "m_m_5_71266": 33,
      "m_m_5_30838": 0.9,
      "shanhu": 4.25,
      "m_m_5_6646": 0.4,
      "m_m_5_89333": 410.24,
      "m_m_5_30835": 3.64,
      "m_m_5_89974": 45.2,
      "m_m_5_6648": 2.92,
      "m_m_5_71267": 38.03,
      "m_m_5_90029": 372,
      "m_m_5_89168": 22.3,
      "yaoyin": 86,
      "m_m_5_31100": 8.21,
      "m_m_5_89322": 495.69,
      "shaoyao": 3,
      "m_m_5_90206": 48.2,
      "m_m_5_30834": 4.18,
      "m_m_5_31998": 0.72,
      "m_m_5_89328": 362,
      "m_m_5_89332": 430,
      "m_m_5_89340": 60.78,
      "m_m_5_89325": 368.42,
      "m_m_5_71258": 91.92,
      "m_m_5_31999": 0.57,
      "m_m_5_89327": 60.75,
      "juling_chou": 600,
      "m_m_5_89966": 68.87,
      "m_m_5_10176": 3.35,
      "m_m_5_31991": 0.66,
      "m_m_5_89377": 271.4,
      "m_m_5_89968": 65.38,
      "m_m_5_31993": 0.69,
      "m_m_5_89376": 150,
      "m_m_5_89965": 69.49,
      "m_m_5_31992": 0.72,
      "m_m_5_89375": 125,
      "m_m_5_89963": 67,
      "m_m_5_89370": 600.33,
      "m_m_5_71192": 40.15,
      "m_m_5_89169": 10.74,
      "m_m_5_71188": 300,
      "m_m_5_31994": 0.6,
      "m_m_5_89962": 54,
      "m_m_5_31139": 4500.45,
      "m_m_5_89964": 71,
      "m_m_5_10027": 51.3,
      "m_m_5_89961": 51.2,
      "tiekuang": 3.23,
      "m_m_5_30676": 3.44,
      "m_m_5_30678": 3.99,
      "m_m_5_30674": 3.77,
      "m_m_5_30675": 4.66,
      "m_m_5_89967": 67.87,
      "m_m_5_89367": 550.82,
      "m_m_5_6246": 0.08,
      "m_m_5_6249": 0.18,
      "m_m_8_25762": 8.37,
      "m_m_5_30841": 3.63,
      "m_m_5_35708": 6.58,
      "m_m_5_90032": 2500,
      "m_m_8_632": 1599.99,
      "m_m_8_634": 333.18,
      "m_m_5_90353": 3832,
      "m_m_5_90257": 88.61,
      "muban": 26.5,
      "muliao": 4,
      "m_m_5_35707": 6.99,
      "m_m_5_35703": 0.62,
      "qiwuling": 29.94,
      "m_m_5_35716": 12.92,
      "m_m_5_35702": 0.64,
      "m_m_5_35715": 17.97,
      "zhuzi": 3.99,
      "m_m_5_35567": 2.99,
      "m_m_5_35704": 0.64,
      "m_m_5_35714": 26.45,
      "m_m_5_35701": 0.64,
      "m_m_5_35705": 0.59,
      "m_m_10_1778": 2196.13,
      "m_m_10_948": 247.21,
      "m_m_5_89260": 13000,
      "m_m_10_1779": 700,
      "m_m_10_1880": 1666.94,
      "m_m_10_93": 40,
      "m_m_10_1882": 2998.44,
      "m_m_5_35717": 1.11,
      "m_m_10_2037": 1399.75,
      "m_m_10_164": 100,
      "m_m_5_52337": 1240.1,
      "m_m_5_35772": 999,
      "m_m_5_87917": 245.25,
      "m_m_5_87881": 9444.42,
      "zasui": 0.17,
      "g_5_30681": 0.33,
      "g_5_30680": 0.3,
      "m_x_5_89353": 309,
      "m_x_5_89359": 675.5,
      "m_x_5_89354": 550.53,
      "m_x_5_89305": 1777.52,
      "m_x_5_89308": 2730.99,
      "m_x_5_89349": 403.75,
      "m_x_5_89355": 399,
      "m_x_5_89351": 239.65,
      "m_x_5_89434": 3866.83,
      "m_x_5_89448": 18886.3,
      "m_x_5_89436": 3333.92,
      "m_x_5_89450": 13500,
      "m_x_5_89438": 3200.67,
      "m_x_5_89452": 17965,
      "m_x_5_89439": 2299,
      "m_x_5_89453": 18666,
      "m_x_5_89440": 2999.57,
      "m_x_5_89454": 9869.99,
      "m_x_5_89441": 2980.82,
      "m_x_5_89455": 16000.31,
      "m_x_5_89443": 2997.98,
      "m_x_5_89444": 3498,
      "m_x_5_89445": 3405.75,
      "m_x_5_89459": 19978,
      "m_x_5_89446": 2099.21,
      "m_x_5_89460": 19844.87,
      "m_x_5_89329": 436.83,
      "m_x_5_89335": 540.13,
      "m_x_5_89330": 592.34,
      "m_x_5_89336": 750,
      "m_x_5_89331": 374.43,
      "m_x_5_89337": 995,
      "m_x_5_89368": 420.13,
      "m_x_5_89372": 2488.78,
      "m_x_5_89369": 400,
      "m_x_5_89373": 940,
      "m_x_5_90436": 58.58,
      "m_x_5_89379": 2680.28,
      "m_x_5_89397": 17450.02,
      "m_x_5_89380": 3342,
      "m_x_5_90437": 26,
      "m_x_5_89381": 2800,
      "m_x_5_89384": 2999.45,
      "m_x_5_89385": 3298.73,
      "m_x_5_89386": 2999.96,
      "m_x_5_89404": 16000.4,
      "m_x_5_89388": 2897.94,
      "m_x_5_89406": 17780.77,
      "m_x_5_89389": 2777.8,
      "m_x_5_89407": 17999.68,
      "m_x_5_89390": 3636.63,
      "m_x_5_89391": 2998,
      "m_x_5_89409": 22511.5,
      "m_x_5_89392": 2882.48,
      "m_x_5_89393": 3600.99,
      "m_x_5_89394": 4299.81,
      "m_x_5_89412": 15666.49,
      "m_x_5_89395": 3199,
      "m_x_5_89413": 19558.46,
      "m_x_5_89396": 3321.01,
      "m_x_5_38122": 1000,
      "m_x_10_1281": 499.24,
      "m_x_10_1894": 98.8,
      "m_x_10_2229": 299.7,
      "m_x_5_89317": 622.58,
      "m_x_10_2028": 699.8,
      "m_x_10_2241": 1199.88,
      "m_x_5_89319": 55.34,
      "m_x_5_89320": 150.63,
      "m_x_5_89426": 1109.98,
      "m_x_5_89427": 1351.67,
      "m_x_5_89428": 780.99,
      "m_x_5_89347": 470.76,
      "m_x_5_89356": 430,
      "m_x_5_89358": 550.01,
      "m_x_5_89323": 1500.8,
      "m_x_5_89326": 825.53,
      "m_x_5_89334": 595.74,
      "m_x_5_89338": 1132.66,
      "m_x_5_89371": 1542,
      "m_x_5_26232": 3.47,
      "m_x_5_5232": 3,
      "m_x_5_5231": 4,
      "m_x_5_5230": 2.99,
      "m_x_5_5229": 3.24,
      "m_x_5_31050": 14,
      "m_x_5_2304": 9590.41,
      "m_x_5_31051": 454.41,
      "m_x_5_31052": 433.31,
      "m_x_5_31053": 100,
      "m_x_5_31054": 414.44,
      "m_x_5_2299": 10000,
      "m_x_5_2300": 8848.39,
      "m_x_5_31059": 10000,
      "m_x_5_2305": 3020.33,
      "m_x_5_31062": 249.98,
      "m_x_5_71268": 98.79,
      "m_x_5_71270": 136.88,
      "m_x_5_2302": 1280.68,
      "m_x_5_71271": 96.07,
      "m_x_5_71272": 110,
      "m_x_5_71273": 98.15,
      "m_x_5_71274": 263.96,
      "m_x_5_71275": 139.3,
      "m_x_5_71276": 20.99,
      "m_x_5_71278": 28.43,
      "m_x_5_71279": 17.14,
      "m_x_5_3505": 2444.91,
      "m_x_5_71280": 25.55,
      "m_x_5_3485": 202.99,
      "m_x_5_71282": 17.63,
      "m_x_5_3236": 6080.91,
      "m_x_5_71283": 17.9,
      "m_x_5_2292": 2112.03,
      "m_x_5_71284": 98.43,
      "m_x_5_71286": 113,
      "m_x_5_71287": 88.23,
      "m_x_5_71288": 80.11,
      "m_x_5_71289": 19.71,
      "m_x_5_71290": 18.2,
      "m_x_5_71291": 23.63,
      "m_x_5_71294": 520,
      "m_x_5_71295": 120,
      "m_x_5_71296": 219.29,
      "m_x_5_71297": 255,
      "m_x_5_71298": 89.97,
      "m_x_5_71299": 229.58,
      "m_x_5_89316": 1077.01,
      "m_x_5_89318": 1234.89,
      "m_x_5_89362": 45.74,
      "m_x_5_89363": 80.38,
      "m_x_5_89364": 76,
      "m_x_5_89365": 143.88,
      "m_x_5_89366": 180.19,
      "m_x_8_618": 1599.99,
      "m_x_8_616": 1599.88,
      "m_x_8_617": 1599.99,
      "m_x_8_615": 1599.99,
      "m_x_5_3810": 57.32,
      "m_x_8_25": 21.11,
      "m_x_8_26": 25.07,
      "m_x_8_21": 0.39,
      "m_x_5_2433": 6.99,
      "m_x_8_20": 0.05,
      "m_x_8_621": 1599.99,
      "m_x_8_625": 1599.99,
      "m_x_8_22": 20.28,
      "m_x_8_23": 26.47,
      "m_x_8_24": 0.32,
      "m_x_8_626": 1599.99,
      "m_x_8_627": 1599.99,
      "m_x_8_37": 17.81,
      "m_x_8_38": 40.97,
      "m_x_5_5245": 42.4,
      "m_x_5_5246": 42.9,
      "m_x_8_31": 2.01,
      "m_x_8_69": 109.06,
      "m_x_8_70": 138.02,
      "m_x_5_22145": 59,
      "m_x_5_22917": 98,
      "m_x_5_22981": 132.11,
      "m_x_5_31252": 118.99,
      "m_x_5_31254": 181.21,
      "m_x_5_71194": 1880.36,
      "m_x_5_71195": 1500.19,
      "m_x_5_71196": 1220.06,
      "m_x_5_71198": 1379.8,
      "m_x_5_71199": 1130,
      "m_x_5_71200": 1850,
      "m_x_5_71201": 1192,
      "m_x_5_71202": 1122.82,
      "m_x_5_71203": 2002.27,
      "m_x_5_71204": 1100.24,
      "m_x_5_71205": 1190.3,
      "m_x_5_71206": 1889.98,
      "m_x_5_71207": 1598,
      "m_x_5_71212": 1899.99,
      "m_x_5_71214": 1050.99,
      "m_x_5_71215": 1996.36,
      "m_x_5_71216": 199.66,
      "m_x_5_71217": 329.07,
      "m_x_5_71219": 391.99,
      "m_x_5_71221": 318.53,
      "m_x_5_71222": 309.77,
      "m_x_5_71223": 308.05,
      "m_x_5_71224": 329.12,
      "m_x_5_71225": 300.3,
      "m_x_5_71226": 232.21,
      "m_x_5_71227": 300.79,
      "m_x_5_71228": 447.85,
      "m_x_5_71229": 263,
      "m_x_5_71230": 349,
      "m_x_5_71231": 429.53,
      "m_x_5_71237": 315,
      "m_x_5_71238": 374.9,
      "m_x_5_71239": 445,
      "m_x_5_89461": 999.91,
      "m_x_5_89462": 1230.25,
      "m_x_5_89463": 899.39,
      "m_x_5_89464": 860,
      "m_x_5_89465": 890.25,
      "m_x_5_89466": 720.09,
      "m_x_5_89467": 1099,
      "m_x_5_89468": 964.19,
      "m_x_5_89469": 900.89,
      "m_x_5_89470": 798.15,
      "m_x_5_89471": 1569.8,
      "m_x_5_89472": 1080.65,
      "m_x_5_89473": 799,
      "m_x_5_90289": 366.68,
      "m_x_5_31099": 29.99,
      "m_x_5_31103": 19.47,
      "m_x_5_31104": 43,
      "m_x_5_31105": 277.53,
      "m_x_5_31106": 99.87,
      "m_x_5_31107": 153.94,
      "m_x_5_31108": 153.45,
      "m_x_5_40538": 41.99,
      "m_x_5_71242": 87.53,
      "m_x_5_71243": 83.43,
      "m_x_5_71244": 339.99,
      "m_x_5_71245": 54.09,
      "m_x_5_71246": 81.95,
      "m_x_5_71247": 90.93,
      "m_x_5_71248": 101.65,
      "m_x_5_71249": 149.22,
      "m_x_5_71250": 24.23,
      "m_x_5_71251": 43.51,
      "m_x_5_71252": 30.01,
      "m_x_5_71253": 65.55,
      "m_x_5_71254": 66.21,
      "m_x_5_71255": 54,
      "m_x_5_71256": 53,
      "m_x_5_71257": 55.99,
      "m_x_5_71259": 80.34,
      "m_x_5_71260": 82.76,
      "m_x_5_71261": 85.24,
      "m_x_5_71262": 140.1,
      "m_x_5_71263": 34.12,
      "m_x_5_71264": 26.65,
      "m_x_5_71265": 38.22,
      "m_x_5_89341": 58,
      "m_x_5_89342": 52,
      "m_x_5_89343": 66.08,
      "m_x_5_89344": 80.82,
      "m_x_5_89345": 55.27,
      "m_x_5_89724": 147.33,
      "m_x_5_2589": 10.46,
      "m_x_5_2631": 49.37,
      "m_x_8_630": 1599.99,
      "m_x_8_631": 1099.99,
      "m_x_5_2189": 31.42,
      "m_x_5_2603": 12,
      "m_x_8_633": 1599.99,
      "m_x_8_635": 1599.99,
      "m_x_8_17544": 1099.99,
      "m_x_5_5044": 5.05,
      "m_x_8_17549": 1099.92,
      "m_x_5_6076": 0.52,
      "m_x_5_6247": 1.9,
      "m_x_5_10028": 65.27,
      "m_x_5_31141": 428.01,
      "m_x_5_31142": 410.58,
      "m_x_5_31143": 88.13,
      "m_x_5_40539": 35.32,
      "m_x_5_71129": 110.57,
      "m_x_5_71130": 108.88,
      "m_x_5_71131": 151.24,
      "m_x_5_71132": 299.99,
      "m_x_5_71133": 1098.95,
      "m_x_5_71134": 2059.7,
      "m_x_5_71135": 1739.02,
      "m_x_5_71136": 1076.42,
      "m_x_5_71137": 2396.19,
      "m_x_5_71139": 1575,
      "m_x_5_71140": 1878.42,
      "m_x_5_71141": 1574.12,
      "m_x_5_71143": 1892.54,
      "m_x_5_71144": 1522.09,
      "m_x_5_71145": 1081.6,
      "m_x_5_71146": 1640,
      "m_x_5_71147": 1712.38,
      "m_x_5_71148": 1196.02,
      "m_x_5_71149": 2303.25,
      "m_x_5_71150": 1199.14,
      "m_x_5_71151": 1378,
      "m_x_5_71153": 1499.16,
      "m_x_5_71160": 1262.02,
      "m_x_5_71161": 260.74,
      "m_x_5_71162": 300,
      "m_x_5_71164": 240.48,
      "m_x_5_71166": 295.57,
      "m_x_5_71167": 315.02,
      "m_x_5_71168": 320.19,
      "m_x_5_71169": 265.57,
      "m_x_5_71170": 282.5,
      "m_x_5_71171": 329.78,
      "m_x_5_71172": 290.96,
      "m_x_5_71173": 324.18,
      "m_x_5_71174": 257.99,
      "m_x_5_71175": 350.25,
      "m_x_5_71176": 365.51,
      "m_x_5_71181": 287,
      "m_x_5_71182": 240.09,
      "m_x_5_71184": 320.07,
      "m_x_5_71185": 329.97,
      "m_x_5_71186": 280.7,
      "m_x_5_71187": 301.02,
      "m_x_5_71189": 50.08,
      "m_x_5_71190": 30,
      "m_x_5_71191": 88.66,
      "m_x_5_54537": 255.49,
      "m_x_5_81656": 499.5,
      "m_x_5_89415": 698.6,
      "m_x_5_89416": 878.22,
      "m_x_5_89417": 990.57,
      "m_x_5_89418": 776.64,
      "m_x_5_89419": 1100.89,
      "m_x_5_89420": 1000.79,
      "m_x_5_89421": 698.22,
      "m_x_5_89422": 779.32,
      "m_x_5_89423": 800.88,
      "m_x_5_89424": 950.41,
      "m_x_5_89425": 1210.97,
      "m_x_5_89429": 1447.91,
      "m_x_5_89430": 1300.1,
      "m_x_5_89431": 798.39,
      "m_x_5_90213": 13.33,
      "m_x_10_172": 3399.99,
      "m_x_5_35004": 2.6,
      "m_x_5_35005": 2,
      "m_x_5_35006": 2.74,
      "m_x_5_35007": 3.55,
      "m_x_5_35044": 0.07,
      "m_x_10_151": 2660.34,
      "m_x_10_154": 1600,
      "m_x_10_155": 2697.88,
      "m_x_10_156": 250,
      "m_x_10_159": 2197.93,
      "m_x_10_160": 5999.99,
      "m_x_10_161": 4859,
      "m_x_10_163": 32,
      "m_x_10_167": 2198.73,
      "m_x_10_169": 1396.92,
      "m_x_10_170": 200,
      "m_x_10_94": 49.84,
      "m_x_10_98": 496.3,
      "m_x_10_100": 153.67,
      "m_x_10_104": 50,
      "m_x_10_105": 47.69,
      "m_x_10_106": 49.84,
      "m_x_10_107": 60,
      "m_x_10_108": 100.34,
      "m_x_10_109": 50,
      "m_x_10_110": 50,
      "m_x_5_35771": 634.86,
      "m_x_5_35773": 69.99,
      "m_x_5_35775": 400,
      "m_x_10_131": 200,
      "m_x_10_133": 190.3,
      "m_x_10_134": 200,
      "m_x_10_135": 750.55,
      "m_x_10_140": 1988.98,
      "m_x_10_141": 3286.28,
      "m_x_10_148": 39.99,
      "m_x_10_150": 3399.99,
      "m_x_10_114": 170.11,
      "m_x_10_116": 554.03,
      "m_x_10_117": 1996.82,
      "m_x_10_120": 40.46,
      "m_x_10_122": 250,
      "m_x_10_124": 1296.26,
      "m_x_10_125": 1638.85,
      "m_x_10_126": 1693.23,
      "m_x_10_127": 1699.99,
      "m_x_10_128": 1868.64,
      "m_x_10_129": 1693.22,
      "m_x_10_421": 2188.77,
      "m_x_10_427": 1400,
      "m_x_10_429": 400,
      "m_x_10_433": 885.4,
      "m_x_10_436": 2384.02,
      "m_x_10_437": 2288.4,
      "m_x_10_438": 2190.6,
      "m_x_10_444": 3396.32,
      "m_x_10_446": 2255.67,
      "m_x_10_447": 2697.04,
      "m_x_10_450": 2693.22,
      "m_x_10_469": 2688.94,
      "m_x_10_471": 2680.71,
      "m_x_10_478": 9999.99,
      "m_x_10_479": 9999.99,
      "m_x_10_490": 2180.64,
      "m_x_10_492": 1999.76,
      "m_x_10_504": 2690.41,
      "m_x_5_38127": 999.99,
      "m_x_5_38373": 3800.93,
      "m_x_5_38374": 1311.7,
      "m_x_5_38927": 6.35,
      "m_x_10_671": 750,
      "m_x_10_672": 2147.57,
      "m_x_10_673": 479.02,
      "m_x_10_674": 1263.56,
      "m_x_10_675": 498,
      "m_x_10_676": 700,
      "m_x_10_677": 2688.53,
      "m_x_10_679": 850,
      "m_x_10_680": 1300,
      "m_x_10_681": 290,
      "m_x_10_682": 2899,
      "m_x_10_683": 450,
      "m_x_10_685": 3396.73,
      "m_x_10_686": 900,
      "m_x_10_957": 888,
      "m_x_10_1083": 540,
      "m_x_10_1085": 400,
      "m_x_10_1277": 399.74,
      "m_x_10_1278": 399.74,
      "m_x_10_1279": 399.74,
      "m_x_10_1280": 399.74,
      "m_x_10_945": 900,
      "m_x_10_946": 500,
      "m_x_10_947": 900,
      "m_x_10_949": 460,
      "m_x_10_950": 250,
      "m_x_10_951": 229.14,
      "m_x_10_952": 2191.81,
      "m_x_10_955": 690,
      "m_x_10_956": 700,
      "m_x_10_1571": 999.88,
      "m_x_10_1572": 999.88,
      "m_x_10_1573": 289.59,
      "m_x_10_1574": 289.59,
      "m_x_10_1575": 400.74,
      "m_x_10_1576": 289.59,
      "m_x_10_1577": 400.74,
      "m_x_10_1578": 400.74,
      "m_x_10_1587": 399,
      "m_x_10_1605": 599.85,
      "m_x_10_1606": 599.85,
      "m_x_10_1607": 1699.17,
      "m_x_10_1772": 2200.67,
      "m_x_10_1773": 2200.73,
      "m_x_10_1774": 1999.5,
      "m_x_10_1775": 2000,
      "m_x_10_1776": 2000,
      "m_x_10_1777": 1999.86,
      "m_x_10_1282": 499.69,
      "m_x_10_1283": 499.74,
      "m_x_10_1284": 499.78,
      "m_x_10_1285": 499.74,
      "m_x_10_1286": 499.98,
      "m_x_10_1453": 399,
      "m_x_10_1454": 40.81,
      "m_x_10_1455": 60,
      "m_x_10_1456": 29.11,
      "m_x_10_1457": 120,
      "m_x_10_1458": 40.6,
      "m_x_10_1459": 550,
      "m_x_10_1460": 549.83,
      "m_x_10_1461": 699.99,
      "m_x_10_1462": 450,
      "m_x_10_1463": 450,
      "m_x_10_1464": 699.99,
      "m_x_10_1465": 650,
      "m_x_10_2036": 1399.75,
      "m_x_10_2097": 499.81,
      "m_x_10_2098": 499.82,
      "m_x_10_2099": 499.79,
      "m_x_10_2100": 499.82,
      "m_x_10_2101": 300,
      "m_x_10_2102": 300,
      "m_x_10_2103": 300,
      "m_x_10_2104": 299,
      "m_x_10_2105": 300,
      "m_x_10_2106": 300,
      "m_x_10_2107": 300,
      "m_x_10_2230": 274.12,
      "m_x_10_2231": 299.83,
      "m_x_10_2232": 294.23,
      "m_x_10_1780": 900,
      "m_x_10_1879": 400,
      "m_x_10_1895": 98.84,
      "m_x_10_1896": 96.81,
      "m_x_10_1897": 98.2,
      "m_x_10_1898": 90,
      "m_x_10_2029": 699.8,
      "m_x_10_2030": 699.81,
      "m_x_10_2031": 699.8,
      "m_x_10_2032": 429.82,
      "m_x_10_2033": 429.82,
      "m_x_10_2035": 2699.18,
      "m_x_10_2233": 298.18,
      "m_x_10_2234": 254.52,
      "m_x_10_2235": 299.84,
      "m_x_10_2236": 299.81,
      "m_x_10_2237": 299,
      "m_x_10_2238": 273.29,
      "m_x_10_2242": 1199.07,
      "m_x_10_2243": 1199.85,
      "m_x_10_2244": 1199.98,
      "m_x_5_87875": 288.78,
      "m_x_5_87874": 300.22,
      "m_x_5_87873": 310,
      "m_x_5_87871": 240,
      "m_x_5_87870": 320.24,
      "m_x_5_87868": 356.25,
      "m_x_5_87867": 330.33,
      "m_x_5_87866": 340.55,
      "m_x_5_87863": 323.45,
      "m_x_5_87862": 320.99,
      "m_x_5_87861": 290.29,
      "m_x_5_87859": 290.01,
      "m_x_5_87857": 340.11,
      "m_x_5_87855": 380.53,
      "m_x_5_87853": 300,
      "m_x_5_87848": 350.37,
      "m_x_5_87844": 350.93,
      "m_x_5_87843": 421,
      "m_x_5_87839": 340.17,
      "m_x_5_87836": 350.61,
      "m_x_5_87826": 320.54,
      "m_x_5_87824": 275.08,
      "m_x_5_87821": 350.43,
      "m_x_5_87820": 280.33,
      "m_x_5_87815": 285.63,
      "m_x_5_87814": 321.46,
      "m_x_5_87810": 300.91,
      "m_x_5_87809": 361.2,
      "m_x_5_87806": 320.32,
      "m_x_5_87804": 253.55,
      "m_x_5_90212": 39.99,
      "m_x_5_31983": 0.59,
      "m_x_5_1830": 13,
      "m_x_5_31975": 0.66,
      "m_x_5_31979": 0.64,
      "m_x_5_31981": 0.64,
      "m_x_5_31971": 0.69,
      "m_x_5_32007": 0.64,
      "m_x_5_32010": 0.99,
      "m_x_5_32011": 0.66,
      "m_x_5_31980": 0.64,
      "m_x_5_31982": 0.66,
      "m_x_5_35786": 6.5,
      "m_x_5_36491": 7.35,
      "m_x_5_41556": 1.79,
      "m_x_5_78164": 50,
      "m_x_5_6250": 0.69,
      "m_x_5_6251": 1.03,
      "m_x_5_10030": 12.99,
      "m_x_5_35780": 5.91,
      "m_x_5_2871": 3.99,
      "m_x_5_3573": 0.16,
      "m_x_5_3843": 2,
      "m_x_5_3574": 1.55,
      "m_x_5_32009": 0.64
    },
    "s_juedai": {
      "fengwangjiang": 180.3,
      "shoupijiao": 49,
      "qicaixian": 90.19,
      "bairanxian": 3.87,
      "fengyu_yi": 1799.69,
      "m_m_5_30852": 14.99,
      "m_m_5_30853": 119.01,
      "m_m_5_30828": 3.85,
      "m_m_5_89165": 10.79,
      "m_m_5_32000": 0.66,
      "guajian_bei": 55.43,
      "baihua_bu": 68.64,
      "guajian_yao": 81.26,
      "shuran_bu": 85.03,
      "m_m_5_32001": 0.61,
      "shuran_bag": 30.39,
      "m_m_5_10173": 32.96,
      "jinfeng_bag": 5000.65,
      "wuseshi": 79,
      "m_m_5_30856": 16.15,
      "m_m_5_30855": 157.5,
      "geyin_zhang": 289.97,
      "m_m_5_89298": 21.83,
      "m_m_5_30679": 15.26,
      "m_m_5_32004": 0.69,
      "m_m_5_30847": 10,
      "m_m_5_30846": 1.74,
      "yinsi_duan": 81.99,
      "m_m_5_32003": 0.61,
      "m_m_5_30848": 21.11,
      "m_m_5_32002": 0.65,
      "m_m_5_30850": 110.37,
      "m_m_5_30845": 109.38,
      "m_m_5_89433": 4241.98,
      "m_m_5_89435": 3488.62,
      "m_m_5_31253": 140.26,
      "m_m_5_30844": 0.21,
      "m_m_5_90210": 88.78,
      "m_m_5_30873": 11,
      "m_m_5_90205": 8.08,
      "m_m_8_614": 500.67,
      "shanshui_juan": 200.6,
      "m_m_5_3779": 2.44,
      "m_m_8_36148": 1234.56,
      "m_m_5_89475": 1598,
      "m_m_5_89474": 1248.3,
      "m_m_5_3820": 1.98,
      "m_m_5_30827": 1.25,
      "m_m_5_89970": 100,
      "m_m_5_31978": 0.54,
      "m_m_5_31985": 0.62,
      "lucai": 14.84,
      "m_m_5_1831": 12,
      "m_m_5_31973": 0.61,
      "m_m_5_30849": 6.5,
      "m_m_5_71293": 28.86,
      "m_m_5_30826": 0.28,
      "m_m_5_30825": 0.01,
      "m_m_5_89171": 10.79,
      "m_m_5_31974": 0.69,
      "m_m_5_31968": 0.43,
      "m_m_5_71292": 38,
      "m_m_5_30824": 0.21,
      "m_m_5_31967": 0.65,
      "m_m_5_71281": 15.64,
      "m_m_5_30823": 0.25,
      "m_m_5_31969": 0.62,
      "m_m_5_71277": 33,
      "m_m_5_89315": 938,
      "m_m_5_89969": 79.85,
      "m_m_5_31976": 0.69,
      "m_m_5_89303": 1722.85,
      "m_m_5_89971": 95.75,
      "lushui": 13,
      "m_m_5_30875": 0.49,
      "m_m_5_30829": 0.67,
      "m_m_5_30843": 0.31,
      "m_m_5_30874": 16.47,
      "m_m_5_30842": 0.27,
      "m_m_5_5270": 0.41,
      "m_m_5_31970": 0.64,
      "m_m_5_5269": 0.01,
      "m_m_5_31977": 0.63,
      "m_m_5_31013": 104,
      "gancao": 3.43,
      "m_m_5_31012": 190.85,
      "m_m_5_89172": 22.38,
      "m_m_5_89304": 1666.97,
      "m_m_5_26057": 998.82,
      "m_m_5_26231": 5.1,
      "m_m_5_89352": 266.65,
      "m_m_5_89350": 219,
      "m_m_5_71269": 91.03,
      "m_m_5_89346": 316.77,
      "m_m_5_89167": 10.75,
      "m_m_5_89348": 109,
      "m_m_5_71285": 80.22,
      "jieyuan_dan": 149.99,
      "m_m_5_30836": 1.01,
      "m_m_5_30832": 2.48,
      "m_m_5_30833": 1.3,
      "m_m_5_89324": 63.33,
      "m_m_5_30831": 1.29,
      "m_m_5_89973": 96.49,
      "m_m_5_31996": 0.68,
      "m_m_5_71240": 59.1,
      "m_m_5_31995": 0.65,
      "m_m_5_71266": 48.42,
      "m_m_5_30838": 1.16,
      "shanhu": 2.94,
      "m_m_5_6646": 0.89,
      "m_m_5_30835": 4.73,
      "m_m_5_89974": 42,
      "m_m_5_6648": 3.65,
      "m_m_5_71267": 53.19,
      "m_m_5_90029": 288.15,
      "m_m_5_89168": 23.82,
      "yaoyin": 80.99,
      "m_m_5_31100": 35.94,
      "shaoyao": 3.43,
      "m_m_5_90206": 55.02,
      "m_m_5_31102": 0.11,
      "m_m_5_30834": 3.23,
      "m_m_5_31998": 0.69,
      "m_m_5_89328": 395.59,
      "m_m_5_89332": 739.99,
      "m_m_5_89340": 78.92,
      "m_m_5_89325": 401.77,
      "m_m_5_71258": 57.77,
      "m_m_5_31999": 0.67,
      "m_m_5_89327": 70,
      "m_m_5_89966": 55.59,
      "m_m_5_31991": 0.67,
      "m_m_5_89377": 177.94,
      "m_m_5_89968": 65.1,
      "m_m_5_31993": 0.69,
      "m_m_5_89376": 134.4,
      "m_m_5_89965": 75.27,
      "m_m_5_31992": 0.69,
      "m_m_5_89375": 150,
      "m_m_5_89963": 67.84,
      "m_m_5_71192": 3.38,
      "m_m_5_89169": 10.75,
      "m_m_5_71188": 399,
      "m_m_5_31994": 0.6,
      "m_m_5_89962": 42.97,
      "m_m_5_31139": 4333.73,
      "m_m_5_89964": 61.98,
      "m_m_5_10027": 56.63,
      "m_m_5_89961": 62.59,
      "tiekuang": 4.19,
      "m_m_5_30676": 3.93,
      "m_m_5_30678": 2.69,
      "m_m_5_30674": 4,
      "m_m_5_30675": 4.2,
      "m_m_5_89967": 66.51,
      "m_m_5_89367": 800.02,
      "m_m_5_6249": 0.47,
      "m_m_8_25762": 10.09,
      "m_m_5_30841": 3.6,
      "m_m_5_35708": 6.49,
      "m_m_8_636": 9,
      "m_m_5_90257": 315,
      "m_m_5_2578": 4.99,
      "m_m_5_6066": 0.02,
      "muban": 27.03,
      "muliao": 4.68,
      "m_m_5_35707": 6.5,
      "m_m_5_35703": 0.6,
      "qiwuling": 27.85,
      "m_m_5_35702": 0.66,
      "m_m_5_35715": 23.28,
      "zhuzi": 4.96,
      "m_m_5_35567": 3.34,
      "m_m_5_35704": 0.62,
      "m_m_5_35714": 23.5,
      "m_m_5_35701": 0.68,
      "m_m_5_35713": 29.47,
      "m_m_5_35705": 0.68,
      "m_m_10_1880": 1168.96,
      "m_m_10_93": 7.38,
      "m_m_10_1882": 2599,
      "m_m_5_35717": 1.46,
      "m_m_10_164": 82.97,
      "m_m_5_52337": 1225.15,
      "m_m_5_40232": 2598.91,
      "m_m_5_35772": 949.89,
      "m_m_5_87917": 229.66,
      "m_m_5_87881": 10000,
      "zasui": 0.29,
      "g_5_30681": 0.3,
      "g_5_30680": 0.35,
      "m_x_5_89353": 198.99,
      "m_x_5_89359": 580.59,
      "m_x_5_89354": 500,
      "m_x_5_89305": 1688.3,
      "m_x_5_89308": 1500,
      "m_x_5_89349": 336.25,
      "m_x_5_89355": 500.5,
      "m_x_5_89351": 249.95,
      "m_x_5_89357": 963,
      "m_x_5_89434": 2888.18,
      "m_x_5_89436": 3899.28,
      "m_x_5_89438": 4896.31,
      "m_x_5_89439": 3295.31,
      "m_x_5_89453": 25928.96,
      "m_x_5_89440": 3238.7,
      "m_x_5_89454": 10888.08,
      "m_x_5_89441": 3700,
      "m_x_5_89443": 3988.98,
      "m_x_5_89444": 3379.96,
      "m_x_5_89458": 22320,
      "m_x_5_89445": 3888.47,
      "m_x_5_89446": 3459.36,
      "m_x_5_89460": 33873.92,
      "m_x_5_89329": 633.64,
      "m_x_5_89335": 655,
      "m_x_5_89330": 344.4,
      "m_x_5_89331": 390,
      "m_x_5_89337": 788.11,
      "m_x_5_89368": 377.49,
      "m_x_5_89372": 1887.94,
      "m_x_5_89369": 490.39,
      "m_x_5_89373": 1688.77,
      "m_x_5_90436": 58,
      "m_x_5_89379": 3100.32,
      "m_x_5_89397": 19499.5,
      "m_x_5_89380": 3999.2,
      "m_x_5_90437": 39.21,
      "m_x_5_89381": 2926.3,
      "m_x_5_89383": 3644,
      "m_x_5_89384": 3191.65,
      "m_x_5_89385": 4000.81,
      "m_x_5_89386": 3638,
      "m_x_5_89388": 2954.38,
      "m_x_5_89389": 3769.7,
      "m_x_5_89407": 19999.91,
      "m_x_5_89390": 2700.26,
      "m_x_5_89408": 15775.04,
      "m_x_5_89391": 2770.09,
      "m_x_5_89409": 17665,
      "m_x_5_89392": 2997.01,
      "m_x_5_89393": 3779.01,
      "m_x_5_89411": 18886,
      "m_x_5_89395": 3900.9,
      "m_x_5_89396": 3780.2,
      "m_x_5_38122": 892.97,
      "m_x_10_2229": 256.99,
      "m_x_5_89317": 600.35,
      "m_x_5_89319": 48.32,
      "m_x_5_89320": 200,
      "m_x_5_89426": 980,
      "m_x_5_89427": 887.79,
      "m_x_5_89428": 700.4,
      "m_x_5_89310": 11555.01,
      "m_x_5_89347": 445.66,
      "m_x_5_89356": 375,
      "m_x_5_89358": 580,
      "m_x_5_89447": 26999.11,
      "m_x_5_89326": 774.11,
      "m_x_5_89334": 1680.77,
      "m_x_5_89338": 3444.15,
      "m_x_5_26232": 5,
      "m_x_5_5232": 1.3,
      "m_x_5_5231": 11.31,
      "m_x_5_5230": 1.19,
      "m_x_5_5229": 1.32,
      "m_x_5_31050": 12.29,
      "m_x_5_2304": 9999.99,
      "m_x_5_31051": 1888,
      "m_x_5_31052": 303.59,
      "m_x_5_2299": 7891.4,
      "m_x_5_2300": 7773,
      "m_x_5_31057": 179.93,
      "m_x_5_31059": 22.8,
      "m_x_5_2305": 3800.29,
      "m_x_5_31060": 139.94,
      "m_x_5_71268": 139,
      "m_x_5_71270": 99.15,
      "m_x_5_2302": 1985.44,
      "m_x_5_71271": 96.76,
      "m_x_5_71272": 99,
      "m_x_5_71273": 82.76,
      "m_x_5_71274": 87.6,
      "m_x_5_71275": 80,
      "m_x_5_71276": 28.76,
      "m_x_5_71278": 37.92,
      "m_x_5_71279": 44.47,
      "m_x_5_3505": 1999.99,
      "m_x_5_71280": 32.78,
      "m_x_5_3485": 111.43,
      "m_x_5_71282": 15.98,
      "m_x_5_3236": 1500.29,
      "m_x_5_71283": 10.16,
      "m_x_5_2292": 2700.19,
      "m_x_5_71284": 109,
      "m_x_5_71286": 80,
      "m_x_5_71287": 82.19,
      "m_x_5_71288": 90.07,
      "m_x_5_71289": 18.44,
      "m_x_5_71290": 22,
      "m_x_5_71291": 28.13,
      "m_x_5_71294": 520.28,
      "m_x_5_71295": 188.8,
      "m_x_5_71296": 256.8,
      "m_x_5_71297": 60.2,
      "m_x_5_71298": 27.99,
      "m_x_5_71300": 48.29,
      "m_x_5_89316": 1245.95,
      "m_x_5_89318": 1199.99,
      "m_x_5_89361": 52.06,
      "m_x_5_89362": 45.13,
      "m_x_5_89363": 58.21,
      "m_x_5_89364": 72.68,
      "m_x_5_89365": 119.25,
      "m_x_5_89366": 175,
      "m_x_8_616": 655.49,
      "m_x_8_615": 128.82,
      "m_x_5_3810": 40.01,
      "m_x_8_25": 19.99,
      "m_x_8_21": 0.15,
      "m_x_5_2433": 9.88,
      "m_x_8_22": 25.97,
      "m_x_8_23": 24.18,
      "m_x_8_24": 1,
      "m_x_8_626": 955.88,
      "m_x_5_2467": 60.41,
      "m_x_8_38": 10.4,
      "m_x_5_5245": 49,
      "m_x_5_5246": 49.95,
      "m_x_8_31": 5.08,
      "m_x_8_69": 88.3,
      "m_x_8_70": 126.74,
      "m_x_5_22145": 64.87,
      "m_x_5_22917": 83,
      "m_x_5_22981": 119.56,
      "m_x_5_31252": 555,
      "m_x_5_31254": 320,
      "m_x_5_71196": 1550.03,
      "m_x_5_71198": 1287,
      "m_x_5_71199": 1822.23,
      "m_x_5_71200": 1999.21,
      "m_x_5_71201": 1898,
      "m_x_5_71202": 1122.22,
      "m_x_5_71203": 1900.65,
      "m_x_5_71204": 2842.14,
      "m_x_5_71205": 1193.57,
      "m_x_5_71206": 2049.09,
      "m_x_5_71207": 2291,
      "m_x_5_71214": 2275.98,
      "m_x_5_71215": 1800.49,
      "m_x_5_71221": 389.4,
      "m_x_5_71222": 344.24,
      "m_x_5_71223": 349.37,
      "m_x_5_71224": 349.58,
      "m_x_5_71225": 350.92,
      "m_x_5_71226": 502.34,
      "m_x_5_71228": 630.02,
      "m_x_5_71229": 319.98,
      "m_x_5_71237": 366.84,
      "m_x_5_71239": 310,
      "m_x_5_89461": 895.21,
      "m_x_5_89462": 958.58,
      "m_x_5_89463": 809.41,
      "m_x_5_89464": 800.35,
      "m_x_5_89465": 985.78,
      "m_x_5_89466": 750.83,
      "m_x_5_89467": 999.97,
      "m_x_5_89468": 809.71,
      "m_x_5_89469": 817.71,
      "m_x_5_89470": 886.22,
      "m_x_5_89471": 1908.77,
      "m_x_5_89472": 950.27,
      "m_x_5_90289": 440,
      "m_x_5_31103": 12.88,
      "m_x_5_31104": 88.5,
      "m_x_5_31105": 86.44,
      "m_x_5_31106": 8.31,
      "m_x_5_31107": 130.99,
      "m_x_5_31108": 150.98,
      "m_x_5_40538": 58.74,
      "m_x_5_71242": 98.25,
      "m_x_5_71243": 82.48,
      "m_x_5_71244": 82,
      "m_x_5_71245": 65,
      "m_x_5_71246": 120.44,
      "m_x_5_71247": 124.97,
      "m_x_5_71248": 84.19,
      "m_x_5_71250": 68.67,
      "m_x_5_71251": 38.91,
      "m_x_5_71252": 22.01,
      "m_x_5_71254": 98,
      "m_x_5_71255": 29.31,
      "m_x_5_71256": 150,
      "m_x_5_71257": 49.88,
      "m_x_5_71259": 80,
      "m_x_5_71260": 107.64,
      "m_x_5_71261": 108.42,
      "m_x_5_71262": 85.49,
      "m_x_5_71264": 60.07,
      "m_x_5_71265": 60,
      "m_x_5_89341": 90.3,
      "m_x_5_89342": 53.05,
      "m_x_5_89343": 60,
      "m_x_5_89344": 78,
      "m_x_5_89724": 97.05,
      "m_x_5_2589": 7.2,
      "m_x_5_2631": 36.99,
      "m_x_8_629": 588.04,
      "m_x_8_633": 1255.8,
      "m_x_5_6247": 1.05,
      "m_x_5_6248": 0.95,
      "m_x_5_10028": 52.88,
      "m_x_5_31140": 188.99,
      "m_x_5_31143": 100,
      "m_x_5_71129": 98.68,
      "m_x_5_71130": 96.88,
      "m_x_5_71131": 89.95,
      "m_x_5_71132": 188.28,
      "m_x_5_71133": 1747.99,
      "m_x_5_71134": 2400.06,
      "m_x_5_71135": 1666.09,
      "m_x_5_71136": 1015.29,
      "m_x_5_71139": 1555.18,
      "m_x_5_71141": 1864.14,
      "m_x_5_71143": 1855.24,
      "m_x_5_71144": 1599.99,
      "m_x_5_71145": 1197.99,
      "m_x_5_71146": 2052.91,
      "m_x_5_71147": 2311.07,
      "m_x_5_71148": 1400.93,
      "m_x_5_71149": 2444.19,
      "m_x_5_71150": 1698.47,
      "m_x_5_71151": 1950.78,
      "m_x_5_71152": 2200,
      "m_x_5_71153": 2194.21,
      "m_x_5_71160": 1401,
      "m_x_5_71166": 456.88,
      "m_x_5_71167": 480,
      "m_x_5_71168": 699.72,
      "m_x_5_71169": 350.8,
      "m_x_5_71171": 609.99,
      "m_x_5_71172": 355.02,
      "m_x_5_71174": 380.6,
      "m_x_5_71175": 984.82,
      "m_x_5_71182": 554.14,
      "m_x_5_71184": 482.8,
      "m_x_5_71185": 441.81,
      "m_x_5_71186": 445.18,
      "m_x_5_71189": 33.87,
      "m_x_5_71190": 30.2,
      "m_x_5_71191": 43.33,
      "m_x_5_54537": 76.72,
      "m_x_5_89415": 810.73,
      "m_x_5_89416": 808,
      "m_x_5_89417": 965.39,
      "m_x_5_89418": 897.89,
      "m_x_5_89419": 996.15,
      "m_x_5_89420": 879.8,
      "m_x_5_89421": 720,
      "m_x_5_89422": 799.08,
      "m_x_5_89423": 785.05,
      "m_x_5_89424": 750.07,
      "m_x_5_89425": 990.48,
      "m_x_5_89429": 1246.88,
      "m_x_5_89430": 1388.75,
      "m_x_5_89431": 1000,
      "m_x_5_90213": 5.96,
      "m_x_10_172": 1499.99,
      "m_x_5_35004": 3.11,
      "m_x_5_35005": 2.44,
      "m_x_5_35006": 1.67,
      "m_x_5_35007": 1.9,
      "m_x_10_155": 1238.96,
      "m_x_10_159": 598,
      "m_x_10_160": 3199.92,
      "m_x_10_163": 53.73,
      "m_x_10_168": 720,
      "m_x_10_169": 2199,
      "m_x_10_170": 35.95,
      "m_x_10_103": 74.92,
      "m_x_10_105": 79.32,
      "m_x_10_106": 75.75,
      "m_x_5_35771": 555.95,
      "m_x_5_35773": 160.18,
      "m_x_5_35774": 546.87,
      "m_x_5_35775": 50.88,
      "m_x_10_136": 632.45,
      "m_x_10_146": 519.92,
      "m_x_10_112": 99,
      "m_x_10_122": 197.98,
      "m_x_10_124": 670.31,
      "m_x_10_444": 3699,
      "m_x_5_38127": 688.14,
      "m_x_5_38373": 1695.89,
      "m_x_5_38374": 1227.95,
      "m_x_5_38927": 4.88,
      "m_x_10_1088": 318.2,
      "m_x_10_688": 764.64,
      "m_x_10_943": 708.97,
      "m_x_10_947": 798.83,
      "m_x_10_950": 603.27,
      "m_x_10_1570": 519.96,
      "m_x_10_1571": 930.86,
      "m_x_10_1282": 299.34,
      "m_x_10_1286": 284.04,
      "m_x_10_1454": 60.67,
      "m_x_10_1455": 60.29,
      "m_x_10_1456": 39.33,
      "m_x_10_1458": 60.47,
      "m_x_10_1460": 676.96,
      "m_x_10_2101": 240,
      "m_x_10_2102": 235,
      "m_x_10_2103": 245,
      "m_x_10_2104": 245,
      "m_x_10_2106": 245,
      "m_x_10_2107": 235,
      "m_x_10_2230": 600.7,
      "m_x_10_2231": 300.17,
      "m_x_10_2232": 887.49,
      "m_x_10_1780": 2599,
      "m_x_10_1879": 488.92,
      "m_x_10_1895": 267.62,
      "m_x_10_1898": 300.29,
      "m_x_10_1881": 1799,
      "m_x_10_2233": 323.23,
      "m_x_10_2235": 302.66,
      "m_x_10_2236": 500,
      "m_x_10_2237": 357.95,
      "m_x_10_2238": 310.1,
      "m_x_10_2244": 1379.99,
      "m_x_5_87873": 399.14,
      "m_x_5_87871": 498.05,
      "m_x_5_87830": 188.88,
      "m_x_5_90212": 210.29,
      "m_x_5_31983": 0.59,
      "m_x_5_31975": 0.67,
      "m_x_5_1832": 25.38,
      "m_x_5_31979": 0.65,
      "m_x_5_31981": 0.59,
      "m_x_5_31971": 0.63,
      "m_x_5_32007": 0.59,
      "m_x_5_32008": 1,
      "m_x_5_32010": 1.64,
      "m_x_5_31980": 0.68,
      "m_x_5_31982": 0.65,
      "m_x_5_36491": 1.13,
      "m_x_5_6250": 1.02,
      "m_x_5_6251": 1,
      "m_x_5_10030": 18.69,
      "m_x_5_35780": 6.49,
      "m_x_5_2871": 2.99,
      "m_x_5_3573": 0.31,
      "m_x_5_3843": 2.47
    },
    "s_tianeping": {
      "dimai": 25000,
      "fengwangjiang": 181.58,
      "shoupijiao": 61.94,
      "qicaixian": 90,
      "bairanxian": 3,
      "fengyu_yi": 1262.29,
      "m_m_5_30852": 16.78,
      "m_m_5_30853": 115.52,
      "m_m_5_30828": 5.08,
      "m_m_5_89165": 28,
      "m_m_5_32000": 0.78,
      "guajian_bei": 58.22,
      "baihua_bu": 50.2,
      "guajian_yao": 70.92,
      "shuran_bu": 66,
      "m_m_5_32001": 2.55,
      "shuran_bag": 15.03,
      "m_m_5_10173": 33.41,
      "jinfeng_bag": 5000,
      "wuseshi": 89.93,
      "m_m_5_30856": 15.1,
      "m_m_5_30855": 170.06,
      "geyin_zhang": 140,
      "m_m_5_89298": 24.03,
      "m_m_5_30679": 17.76,
      "m_m_5_32004": 0.76,
      "m_m_5_30847": 10.25,
      "m_m_5_30846": 1.6,
      "yinsi_duan": 84.21,
      "m_m_5_32003": 2.52,
      "m_m_5_30848": 20.49,
      "m_m_5_32002": 0.63,
      "m_m_5_30850": 136.99,
      "m_m_5_30845": 135,
      "m_m_5_31397": 1.05,
      "m_m_5_89433": 3862.12,
      "m_m_5_89435": 3247.17,
      "m_m_5_31253": 150,
      "tongpao_fan": 4999.99,
      "m_m_5_30844": 1.03,
      "m_m_5_90210": 78.05,
      "m_m_5_35719": 46.88,
      "m_m_5_30873": 14.29,
      "m_m_5_90205": 21.29,
      "shanshui_juan": 200,
      "m_m_5_3819": 64.23,
      "m_m_5_3779": 60.99,
      "m_m_8_36148": 849.79,
      "m_m_8_19": 0.1,
      "m_m_5_89474": 999.15,
      "m_m_5_30827": 1.3,
      "m_m_5_89970": 100,
      "m_m_5_31978": 0.47,
      "m_m_5_31985": 0.88,
      "lucai": 16.7,
      "m_m_5_1831": 18,
      "m_m_5_31973": 0.67,
      "m_m_5_30849": 6.89,
      "m_m_5_71293": 41.67,
      "m_m_5_30826": 1.55,
      "m_m_5_89171": 16.37,
      "m_m_5_31974": 0.87,
      "m_m_5_31968": 0.5,
      "m_m_5_71292": 28.5,
      "m_m_5_30824": 0.55,
      "m_m_5_31967": 0.93,
      "m_m_5_71281": 19.79,
      "m_m_5_30823": 0.42,
      "m_m_5_31969": 0.66,
      "m_m_5_71277": 21.14,
      "m_m_5_89315": 850,
      "m_m_5_89969": 72.99,
      "m_m_5_31976": 0.88,
      "m_m_5_89303": 1680,
      "m_m_5_89971": 117.14,
      "lushui": 12.99,
      "m_m_5_30875": 0.79,
      "m_m_5_30829": 1.25,
      "m_m_5_30843": 0.28,
      "m_m_5_30874": 15.98,
      "m_m_5_30842": 0.79,
      "m_m_5_5270": 0.82,
      "m_m_5_31970": 0.6,
      "m_m_5_5269": 0.01,
      "m_m_5_31977": 0.45,
      "m_m_5_31013": 200.99,
      "gancao": 3.19,
      "m_m_5_31012": 202,
      "m_m_5_90034": 1000.95,
      "m_m_5_89172": 40.63,
      "m_m_5_89304": 1785,
      "m_m_5_26057": 1199,
      "m_m_5_26231": 2.55,
      "m_m_5_89352": 276.2,
      "m_m_5_89350": 266.09,
      "m_m_5_71269": 159.79,
      "m_m_5_89346": 333,
      "m_m_5_89167": 22.35,
      "m_m_5_89348": 122.6,
      "m_m_5_71285": 108,
      "jieyuan_dan": 97.99,
      "m_m_5_30836": 3.1,
      "m_m_5_30832": 2,
      "m_m_5_30833": 2,
      "m_m_5_31997": 0.71,
      "m_m_5_89324": 186.01,
      "m_m_5_30831": 3.76,
      "m_m_5_89973": 120,
      "m_m_5_31996": 0.66,
      "m_m_5_71241": 43.65,
      "m_m_5_71240": 100.91,
      "m_m_5_31995": 1.46,
      "m_m_5_71266": 66.89,
      "m_m_5_30838": 3.99,
      "shanhu": 4.21,
      "m_m_5_6646": 1.62,
      "m_m_5_30835": 3.55,
      "m_m_5_89974": 68.9,
      "m_m_5_71267": 80.16,
      "m_m_5_90029": 998,
      "m_m_5_89168": 41.18,
      "yaoyin": 115,
      "m_m_5_31100": 9.09,
      "m_m_5_89322": 700.58,
      "shaoyao": 2.7,
      "m_m_5_90206": 88.51,
      "m_m_5_30834": 2.68,
      "m_m_5_31998": 1.22,
      "m_m_5_89328": 368.06,
      "m_m_5_89332": 650.43,
      "m_m_5_89340": 68.69,
      "m_m_5_89325": 479.5,
      "m_m_5_71258": 333.33,
      "m_m_5_31999": 0.5,
      "m_m_5_89327": 82.46,
      "m_m_5_89966": 55,
      "m_m_5_31991": 1.2,
      "m_m_5_89377": 78.56,
      "m_m_5_89968": 67.5,
      "m_m_5_31993": 1.51,
      "m_m_5_89376": 187.34,
      "m_m_5_89965": 68.44,
      "m_m_5_31992": 0.67,
      "m_m_5_89375": 97.49,
      "m_m_5_89963": 68.43,
      "m_m_5_71192": 20,
      "m_m_5_31994": 0.94,
      "m_m_5_89962": 50.07,
      "m_m_5_31139": 4355.01,
      "m_m_5_89964": 88.8,
      "m_m_5_10027": 54.35,
      "m_m_5_89961": 54,
      "tiekuang": 2.97,
      "m_m_5_30676": 5.8,
      "m_m_5_30678": 1.94,
      "m_m_5_30674": 4.5,
      "m_m_5_30675": 4.82,
      "m_m_5_89967": 68.88,
      "m_m_5_6246": 0.14,
      "m_m_5_32787": 11,
      "m_m_8_25762": 14.75,
      "m_m_5_30841": 4.35,
      "m_m_5_10172": 44.33,
      "m_m_5_35708": 8.96,
      "m_m_5_90032": 4009.09,
      "m_m_8_634": 965.2,
      "m_m_8_636": 150.35,
      "m_m_5_90353": 999.99,
      "m_m_5_90257": 155,
      "muban": 23.21,
      "muliao": 4.17,
      "m_m_5_35707": 9.79,
      "m_m_5_35703": 0.59,
      "qiwuling": 30.25,
      "m_m_5_35716": 13.98,
      "m_m_5_35702": 2.14,
      "m_m_5_35715": 23.13,
      "zhuzi": 2.7,
      "m_m_5_35567": 2.9,
      "m_m_5_35704": 0.67,
      "m_m_5_35714": 18,
      "m_m_5_35701": 0.66,
      "m_m_5_35713": 21.29,
      "m_m_5_35705": 0.6,
      "m_m_10_1778": 2683,
      "m_m_10_948": 690,
      "m_m_10_1779": 1461.33,
      "m_m_10_1880": 1464.17,
      "m_m_10_2034": 1941,
      "m_m_10_1882": 1537.17,
      "m_m_5_35717": 1.75,
      "m_m_10_2037": 2490.99,
      "m_m_10_164": 162,
      "m_m_5_52337": 1198.98,
      "m_m_5_40232": 1999.99,
      "m_m_5_35772": 1123.7,
      "m_m_5_90211": 158,
      "m_m_5_87917": 249.98,
      "m_m_5_87881": 8888.88,
      "zasui": 1.26,
      "g_5_30681": 0.88,
      "g_5_30680": 0.39,
      "m_x_5_89353": 350,
      "m_x_5_89359": 1018.51,
      "m_x_5_89305": 1745,
      "m_x_5_89308": 2997,
      "m_x_5_89349": 275,
      "m_x_5_89355": 1076.2,
      "m_x_5_89351": 240,
      "m_x_5_89357": 889,
      "m_x_5_89434": 3000,
      "m_x_5_89448": 19999.89,
      "m_x_5_89436": 4162.09,
      "m_x_5_89450": 13000.05,
      "m_x_5_89438": 3888.88,
      "m_x_5_89439": 3311.64,
      "m_x_5_89453": 15555.55,
      "m_x_5_89440": 2965,
      "m_x_5_89454": 15400,
      "m_x_5_89441": 3711.77,
      "m_x_5_89455": 16658.99,
      "m_x_5_89443": 3887.02,
      "m_x_5_89444": 3665.87,
      "m_x_5_89458": 20000.69,
      "m_x_5_89445": 3780,
      "m_x_5_89459": 16500.8,
      "m_x_5_89446": 4444.3,
      "m_x_5_89460": 38998.61,
      "m_x_5_89329": 399.01,
      "m_x_5_89335": 799.03,
      "m_x_5_89330": 180.33,
      "m_x_5_89336": 2279.08,
      "m_x_5_89331": 476.38,
      "m_x_5_89337": 1020.99,
      "m_x_5_89368": 530.68,
      "m_x_5_89372": 1800.98,
      "m_x_5_89369": 799.42,
      "m_x_5_89373": 2889.22,
      "m_x_5_90436": 50.75,
      "m_x_5_89379": 3287.18,
      "m_x_5_89397": 18666.55,
      "m_x_5_89380": 4110.79,
      "m_x_5_90437": 29.99,
      "m_x_5_89381": 3000.65,
      "m_x_5_89383": 4270,
      "m_x_5_89384": 3900.92,
      "m_x_5_89385": 3800.38,
      "m_x_5_89386": 3914.83,
      "m_x_5_89404": 14000,
      "m_x_5_89388": 3444.44,
      "m_x_5_89406": 15550,
      "m_x_5_89389": 3555.55,
      "m_x_5_89407": 17711.77,
      "m_x_5_89390": 3333.36,
      "m_x_5_89391": 3500,
      "m_x_5_89409": 18509,
      "m_x_5_89392": 3198.98,
      "m_x_5_89393": 3999.95,
      "m_x_5_89411": 22222.21,
      "m_x_5_89394": 4686,
      "m_x_5_89412": 18000.39,
      "m_x_5_89395": 3222.22,
      "m_x_5_89396": 3753.99,
      "m_x_10_1281": 796.9,
      "m_x_10_1894": 59.99,
      "m_x_10_2229": 379.06,
      "m_x_5_89317": 690.5,
      "m_x_10_2028": 1019.99,
      "m_x_5_89319": 89,
      "m_x_5_89320": 200,
      "m_x_5_89426": 1194.12,
      "m_x_5_89427": 980.68,
      "m_x_5_89428": 1455.66,
      "m_x_5_89310": 11798,
      "m_x_5_89347": 484,
      "m_x_5_89356": 430.14,
      "m_x_5_89358": 655,
      "m_x_5_89323": 1300,
      "m_x_5_89326": 749.08,
      "m_x_5_89334": 2926.81,
      "m_x_5_89338": 1999.09,
      "m_x_5_89339": 999,
      "m_x_5_11521": 0.1,
      "m_x_5_26232": 2.99,
      "m_x_5_5232": 2.1,
      "m_x_5_5231": 3.45,
      "m_x_5_5230": 2.01,
      "m_x_5_5229": 2.41,
      "m_x_5_31050": 10.57,
      "m_x_5_31052": 500.21,
      "m_x_5_31053": 406.02,
      "m_x_5_31054": 503.77,
      "m_x_5_31055": 3.2,
      "m_x_5_2299": 5554.01,
      "m_x_5_31057": 221,
      "m_x_5_2305": 2088.51,
      "m_x_5_71268": 126.94,
      "m_x_5_71270": 133.99,
      "m_x_5_2302": 1999.2,
      "m_x_5_71271": 98.98,
      "m_x_5_71272": 122.12,
      "m_x_5_71273": 120.5,
      "m_x_5_71274": 198.94,
      "m_x_5_71275": 145.53,
      "m_x_5_71278": 40.27,
      "m_x_5_71279": 43.25,
      "m_x_5_3505": 3589.55,
      "m_x_5_71280": 77.17,
      "m_x_5_71282": 32.41,
      "m_x_5_3236": 1999.98,
      "m_x_5_71283": 25.72,
      "m_x_5_71284": 99.15,
      "m_x_5_71286": 110,
      "m_x_5_71287": 148.99,
      "m_x_5_71288": 108.99,
      "m_x_5_71289": 25.98,
      "m_x_5_71290": 22.39,
      "m_x_5_71291": 21.87,
      "m_x_5_71294": 498.71,
      "m_x_5_71295": 450.27,
      "m_x_5_71296": 299,
      "m_x_5_71297": 255.48,
      "m_x_5_71298": 37.98,
      "m_x_5_71299": 224.99,
      "m_x_5_71300": 5.74,
      "m_x_5_89316": 1000.39,
      "m_x_5_89318": 1349.99,
      "m_x_5_89361": 80.7,
      "m_x_5_89362": 73,
      "m_x_5_89363": 59.88,
      "m_x_5_89364": 84.63,
      "m_x_5_89365": 159.79,
      "m_x_8_616": 998,
      "m_x_8_617": 1399.46,
      "m_x_5_3810": 20,
      "m_x_8_26": 11.34,
      "m_x_5_3782": 6.3,
      "m_x_8_622": 890,
      "m_x_8_624": 1299,
      "m_x_8_625": 1299.17,
      "m_x_8_22": 5.03,
      "m_x_8_23": 11.56,
      "m_x_8_24": 1.87,
      "m_x_5_2467": 59.16,
      "m_x_8_37": 4.81,
      "m_x_5_5245": 79.02,
      "m_x_5_5246": 75.53,
      "m_x_8_31": 2.1,
      "m_x_8_69": 100.08,
      "m_x_8_70": 123.7,
      "m_x_5_22145": 60.59,
      "m_x_5_22917": 88.06,
      "m_x_5_22981": 141.99,
      "m_x_5_31252": 90,
      "m_x_5_31254": 170,
      "m_x_5_71193": 995.21,
      "m_x_5_71194": 1856.9,
      "m_x_5_71196": 950.2,
      "m_x_5_71197": 1999.6,
      "m_x_5_71198": 1199.34,
      "m_x_5_71199": 1066.58,
      "m_x_5_71200": 1884.27,
      "m_x_5_71201": 1139.66,
      "m_x_5_71202": 1000,
      "m_x_5_71203": 2033.88,
      "m_x_5_71204": 1600,
      "m_x_5_71205": 966,
      "m_x_5_71206": 1722.93,
      "m_x_5_71207": 1600.02,
      "m_x_5_71211": 1578.21,
      "m_x_5_71214": 977.1,
      "m_x_5_71215": 1960,
      "m_x_5_71216": 500.3,
      "m_x_5_71217": 604.51,
      "m_x_5_71218": 539,
      "m_x_5_71219": 444.36,
      "m_x_5_71220": 260,
      "m_x_5_71221": 211.85,
      "m_x_5_71222": 254.09,
      "m_x_5_71223": 211.77,
      "m_x_5_71224": 155.82,
      "m_x_5_71225": 199.83,
      "m_x_5_71227": 300.5,
      "m_x_5_71228": 199.5,
      "m_x_5_71229": 478.63,
      "m_x_5_71230": 666.75,
      "m_x_5_71231": 699.99,
      "m_x_5_71233": 278.88,
      "m_x_5_71234": 598.38,
      "m_x_5_71235": 470.6,
      "m_x_5_71236": 278.88,
      "m_x_5_71237": 333.04,
      "m_x_5_71238": 350.68,
      "m_x_5_71239": 555.88,
      "m_x_5_89461": 1018.99,
      "m_x_5_89462": 1199.54,
      "m_x_5_89463": 855.1,
      "m_x_5_89464": 829,
      "m_x_5_89465": 1011.98,
      "m_x_5_89466": 887.44,
      "m_x_5_89467": 1266.22,
      "m_x_5_89468": 992.78,
      "m_x_5_89469": 1090.34,
      "m_x_5_89470": 766.34,
      "m_x_5_89471": 1278.98,
      "m_x_5_89472": 997.4,
      "m_x_5_89473": 1526,
      "m_x_5_90289": 449.55,
      "m_x_5_31099": 55.84,
      "m_x_5_31103": 8.08,
      "m_x_5_31104": 155.74,
      "m_x_5_31105": 288.48,
      "m_x_5_31106": 99.99,
      "m_x_5_31107": 99.86,
      "m_x_5_31108": 130.77,
      "m_x_5_40538": 82.98,
      "m_x_5_71242": 120.65,
      "m_x_5_71243": 147.99,
      "m_x_5_71244": 115.32,
      "m_x_5_71245": 288.88,
      "m_x_5_71246": 158.78,
      "m_x_5_71247": 189.99,
      "m_x_5_71248": 134.9,
      "m_x_5_71250": 55.69,
      "m_x_5_71251": 50,
      "m_x_5_71252": 36.81,
      "m_x_5_71253": 67.75,
      "m_x_5_71254": 75.02,
      "m_x_5_71255": 29.87,
      "m_x_5_71256": 99,
      "m_x_5_71257": 59,
      "m_x_5_71259": 164.75,
      "m_x_5_71260": 126.05,
      "m_x_5_71261": 140.29,
      "m_x_5_71262": 118.9,
      "m_x_5_71263": 111,
      "m_x_5_71264": 65.99,
      "m_x_5_71265": 21.83,
      "m_x_5_89341": 84.66,
      "m_x_5_89342": 55.76,
      "m_x_5_89343": 80.76,
      "m_x_5_89344": 90,
      "m_x_5_89345": 70,
      "m_x_5_89724": 177.42,
      "m_x_5_2589": 60.89,
      "m_x_5_2631": 3.19,
      "m_x_8_631": 999,
      "m_x_5_2189": 8.88,
      "m_x_5_2594": 2.25,
      "m_x_8_17539": 589,
      "m_x_5_2603": 12,
      "m_x_8_633": 298,
      "m_x_8_17544": 425.51,
      "m_x_5_5044": 4.45,
      "m_x_8_17546": 599.33,
      "m_x_5_6024": 0.92,
      "m_x_5_6073": 0.09,
      "m_x_5_6247": 1,
      "m_x_5_6248": 1.8,
      "m_x_5_10028": 54.19,
      "m_x_5_31140": 108,
      "m_x_5_31141": 259.63,
      "m_x_5_40539": 30.37,
      "m_x_5_71129": 104.22,
      "m_x_5_71130": 95.2,
      "m_x_5_71131": 70.11,
      "m_x_5_71132": 178.13,
      "m_x_5_71133": 1033.2,
      "m_x_5_71134": 1921.9,
      "m_x_5_71135": 1649.99,
      "m_x_5_71136": 1111.93,
      "m_x_5_71137": 2644.21,
      "m_x_5_71138": 1500,
      "m_x_5_71139": 1589.56,
      "m_x_5_71140": 1899,
      "m_x_5_71141": 2099.1,
      "m_x_5_71142": 2888.88,
      "m_x_5_71143": 1777.39,
      "m_x_5_71144": 1535.39,
      "m_x_5_71145": 1022,
      "m_x_5_71146": 2033.42,
      "m_x_5_71147": 1644.8,
      "m_x_5_71148": 1100,
      "m_x_5_71149": 1499.46,
      "m_x_5_71150": 1266.19,
      "m_x_5_71151": 1265,
      "m_x_5_71152": 2500,
      "m_x_5_71153": 2550.1,
      "m_x_5_71157": 1250.88,
      "m_x_5_71159": 1500,
      "m_x_5_71160": 1055,
      "m_x_5_71161": 96.95,
      "m_x_5_71164": 298,
      "m_x_5_71166": 314.53,
      "m_x_5_71167": 411.99,
      "m_x_5_71168": 177.12,
      "m_x_5_71169": 166.48,
      "m_x_5_71170": 499.99,
      "m_x_5_71171": 299.99,
      "m_x_5_71173": 334,
      "m_x_5_71174": 211.63,
      "m_x_5_71175": 480.95,
      "m_x_5_71176": 882.1,
      "m_x_5_71182": 332.08,
      "m_x_5_71184": 199.66,
      "m_x_5_71185": 333.92,
      "m_x_5_71186": 250.38,
      "m_x_5_71187": 250.88,
      "m_x_5_71189": 49.86,
      "m_x_5_71190": 38.31,
      "m_x_5_71191": 88.81,
      "m_x_5_54537": 99.79,
      "m_x_5_89415": 1050.56,
      "m_x_5_89416": 1186,
      "m_x_5_89417": 939.2,
      "m_x_5_89418": 946.89,
      "m_x_5_89419": 999.99,
      "m_x_5_89420": 949.05,
      "m_x_5_89421": 737.11,
      "m_x_5_89422": 840.56,
      "m_x_5_89423": 767.4,
      "m_x_5_89424": 1093.83,
      "m_x_5_89425": 1241.86,
      "m_x_5_89429": 1600.36,
      "m_x_5_89430": 1162.5,
      "m_x_5_90213": 6.06,
      "m_x_10_171": 1856.99,
      "m_x_10_172": 2831.99,
      "m_x_5_35004": 2.65,
      "m_x_5_35005": 2.35,
      "m_x_5_35006": 2.06,
      "m_x_5_35007": 2.21,
      "m_x_10_151": 1306.14,
      "m_x_10_152": 1951,
      "m_x_10_153": 1663,
      "m_x_10_154": 1844.99,
      "m_x_10_155": 2631,
      "m_x_10_159": 1939,
      "m_x_10_160": 2831.92,
      "m_x_10_161": 1428.88,
      "m_x_10_162": 3281,
      "m_x_10_165": 1494,
      "m_x_10_166": 1652,
      "m_x_10_167": 738.88,
      "m_x_10_168": 1985,
      "m_x_10_169": 1644,
      "m_x_10_170": 57.88,
      "m_x_10_94": 384,
      "m_x_10_95": 259,
      "m_x_10_96": 170,
      "m_x_10_97": 131,
      "m_x_10_98": 267.99,
      "m_x_10_100": 342.99,
      "m_x_10_101": 117,
      "m_x_10_103": 197,
      "m_x_10_104": 276,
      "m_x_10_105": 119.97,
      "m_x_10_106": 195.98,
      "m_x_10_107": 152,
      "m_x_10_108": 112.99,
      "m_x_10_109": 494.97,
      "m_x_10_110": 383.97,
      "m_x_5_35771": 665.05,
      "m_x_5_35773": 120.45,
      "m_x_5_35774": 578.99,
      "m_x_5_35775": 80.75,
      "m_x_10_131": 899.99,
      "m_x_10_133": 997.99,
      "m_x_10_134": 575,
      "m_x_10_135": 299.18,
      "m_x_10_137": 748,
      "m_x_10_139": 646.99,
      "m_x_10_140": 1442,
      "m_x_10_142": 401.17,
      "m_x_10_143": 1085.75,
      "m_x_10_145": 1242,
      "m_x_10_146": 862,
      "m_x_10_147": 889,
      "m_x_10_148": 30,
      "m_x_10_149": 2399,
      "m_x_10_130": 494,
      "m_x_10_111": 106.17,
      "m_x_10_112": 379,
      "m_x_10_114": 995.99,
      "m_x_10_115": 419.99,
      "m_x_10_116": 992.23,
      "m_x_10_117": 1681,
      "m_x_10_119": 998.99,
      "m_x_10_120": 90.16,
      "m_x_10_121": 432.89,
      "m_x_10_122": 994.99,
      "m_x_10_123": 1768.99,
      "m_x_10_124": 2473.98,
      "m_x_10_125": 1139.94,
      "m_x_10_126": 1188.96,
      "m_x_10_127": 2433.98,
      "m_x_10_128": 2471,
      "m_x_10_129": 1443.98,
      "m_x_10_421": 1629,
      "m_x_10_429": 962.99,
      "m_x_10_433": 1443.99,
      "m_x_10_434": 550.4,
      "m_x_10_436": 1990,
      "m_x_10_437": 1897,
      "m_x_10_438": 2162.99,
      "m_x_10_444": 4997,
      "m_x_10_446": 1450.04,
      "m_x_10_447": 1954,
      "m_x_10_450": 1190.01,
      "m_x_10_469": 1798.99,
      "m_x_10_470": 971.81,
      "m_x_10_471": 2829.99,
      "m_x_10_490": 3119.93,
      "m_x_10_492": 1691,
      "m_x_10_493": 3628,
      "m_x_10_504": 2215.75,
      "m_x_5_38127": 400,
      "m_x_5_38373": 1840.28,
      "m_x_5_38374": 1197.78,
      "m_x_5_38927": 4.34,
      "m_x_10_672": 2631,
      "m_x_10_673": 1166,
      "m_x_10_675": 1091,
      "m_x_10_676": 1777,
      "m_x_10_677": 2231,
      "m_x_10_678": 1609,
      "m_x_10_680": 1196.11,
      "m_x_10_681": 439.95,
      "m_x_10_682": 2142.99,
      "m_x_10_683": 1656,
      "m_x_10_684": 1496.44,
      "m_x_10_685": 2943.96,
      "m_x_10_686": 1548.96,
      "m_x_10_957": 667.96,
      "m_x_10_1086": 1277,
      "m_x_10_1087": 993,
      "m_x_10_1088": 1264,
      "m_x_10_1089": 1184,
      "m_x_10_1090": 861,
      "m_x_10_1278": 996.97,
      "m_x_10_1279": 994.99,
      "m_x_10_1280": 1180,
      "m_x_10_687": 2685.99,
      "m_x_10_688": 1189.98,
      "m_x_10_943": 1375.91,
      "m_x_10_944": 655.9,
      "m_x_10_945": 1020.56,
      "m_x_10_946": 888.99,
      "m_x_10_947": 1694.99,
      "m_x_10_949": 500.99,
      "m_x_10_950": 558.52,
      "m_x_10_951": 458,
      "m_x_10_952": 1400.3,
      "m_x_10_954": 1083.1,
      "m_x_10_955": 700.89,
      "m_x_10_1570": 1586.92,
      "m_x_10_1571": 1880.99,
      "m_x_10_1572": 1933.99,
      "m_x_10_1574": 994,
      "m_x_10_1575": 537.56,
      "m_x_10_1576": 518.69,
      "m_x_10_1577": 998.7,
      "m_x_10_1578": 994,
      "m_x_10_1587": 339.05,
      "m_x_10_1605": 1554.99,
      "m_x_10_1606": 1682.99,
      "m_x_10_1772": 2867.99,
      "m_x_10_1773": 2856.99,
      "m_x_10_1774": 1154.75,
      "m_x_10_1775": 1715.15,
      "m_x_10_1776": 1761.47,
      "m_x_10_1777": 1760.02,
      "m_x_10_1282": 395.75,
      "m_x_10_1283": 614.99,
      "m_x_10_1285": 987,
      "m_x_10_1286": 1468,
      "m_x_10_1477": 694.7,
      "m_x_10_1453": 644,
      "m_x_10_1454": 40.37,
      "m_x_10_1455": 45.8,
      "m_x_10_1456": 60.49,
      "m_x_10_1458": 45.62,
      "m_x_10_1460": 1000.97,
      "m_x_10_1461": 1399.99,
      "m_x_10_1462": 1499,
      "m_x_10_1463": 1691,
      "m_x_10_1464": 968.97,
      "m_x_10_1465": 800.19,
      "m_x_10_2036": 2999,
      "m_x_10_2097": 482.8,
      "m_x_10_2098": 1373,
      "m_x_10_2099": 1488.99,
      "m_x_10_2100": 950.04,
      "m_x_10_2101": 200,
      "m_x_10_2230": 361.99,
      "m_x_10_2231": 445.33,
      "m_x_10_2232": 298.88,
      "m_x_10_1780": 1591.92,
      "m_x_10_1879": 929,
      "m_x_10_1895": 287.03,
      "m_x_10_1896": 144.09,
      "m_x_10_1897": 164.01,
      "m_x_10_1898": 107.07,
      "m_x_10_1881": 886.83,
      "m_x_10_2029": 1198.99,
      "m_x_10_2030": 1051.97,
      "m_x_10_2031": 895.35,
      "m_x_10_2032": 377.92,
      "m_x_10_2033": 993,
      "m_x_10_2035": 1299.33,
      "m_x_10_2233": 262.09,
      "m_x_10_2234": 495.07,
      "m_x_10_2235": 555.05,
      "m_x_10_2236": 497.99,
      "m_x_10_2237": 498.08,
      "m_x_10_2238": 254.22,
      "m_x_10_2242": 1400.49,
      "m_x_10_2243": 1888.85,
      "m_x_10_2244": 1885,
      "m_x_5_87875": 800,
      "m_x_5_87874": 238.1,
      "m_x_5_87873": 300,
      "m_x_5_87872": 777.1,
      "m_x_5_87871": 299,
      "m_x_5_87870": 357.26,
      "m_x_5_87869": 300,
      "m_x_5_87868": 300,
      "m_x_5_87867": 399.99,
      "m_x_5_87866": 300,
      "m_x_5_87864": 799.77,
      "m_x_5_87862": 300,
      "m_x_5_87859": 300,
      "m_x_5_87858": 799.11,
      "m_x_5_87857": 466.66,
      "m_x_5_87856": 300,
      "m_x_5_87855": 200.88,
      "m_x_5_87852": 800,
      "m_x_5_87851": 800,
      "m_x_5_87849": 699.5,
      "m_x_5_87848": 799.88,
      "m_x_5_87845": 799.88,
      "m_x_5_87844": 799.44,
      "m_x_5_87841": 800,
      "m_x_5_87835": 800,
      "m_x_5_87834": 800,
      "m_x_5_87833": 799.66,
      "m_x_5_87831": 300,
      "m_x_5_87825": 799.55,
      "m_x_5_87822": 799.33,
      "m_x_5_87820": 798.55,
      "m_x_5_87816": 500,
      "m_x_5_87815": 798.99,
      "m_x_5_87814": 500.32,
      "m_x_5_87813": 297,
      "m_x_5_87810": 800,
      "m_x_5_87809": 799.06,
      "m_x_5_87807": 799.09,
      "m_x_5_87806": 799.09,
      "m_x_5_90212": 63.77,
      "m_x_5_31983": 0.83,
      "m_x_5_31975": 0.94,
      "m_x_5_31981": 3.01,
      "m_x_5_31971": 0.8,
      "m_x_5_32010": 1.65,
      "m_x_5_31982": 2,
      "m_x_5_34184": 6.34,
      "m_x_5_47758": 1.86,
      "m_x_5_68121": 10000,
      "m_x_5_40562": 34,
      "m_x_5_6250": 2.36,
      "m_x_5_6251": 1.35,
      "m_x_5_10030": 8.2,
      "m_x_5_35780": 9.99,
      "m_x_5_2871": 3,
      "m_x_5_3843": 1.75,
      "m_x_5_3574": 1.99
    },
    "s_feilong": {
      "dimai": 24987.8,
      "fengwangjiang": 195.29,
      "shoupijiao": 64,
      "qicaixian": 91.76,
      "bairanxian": 2.64,
      "fengyu_yi": 1355,
      "m_m_5_30852": 18.51,
      "m_m_5_30853": 120,
      "m_m_5_30828": 4.2,
      "m_m_5_32000": 3.39,
      "guajian_bei": 49.45,
      "baihua_bu": 60.12,
      "guajian_yao": 166.66,
      "shuran_bu": 70.36,
      "m_m_5_32001": 1.16,
      "shuran_bag": 50,
      "jinfeng_bag": 9999,
      "wuseshi": 103.99,
      "m_m_5_30856": 14.25,
      "m_m_5_30855": 182.99,
      "geyin_zhang": 160.69,
      "m_m_5_89298": 21.78,
      "m_m_5_30679": 15.98,
      "m_m_5_32004": 25,
      "m_m_5_30847": 9.26,
      "m_m_5_30846": 2.03,
      "yinsi_duan": 88.71,
      "m_m_5_30848": 18.4,
      "m_m_5_32002": 3,
      "m_m_5_30850": 130.49,
      "m_m_5_30845": 129.41,
      "m_m_5_31397": 2,
      "m_m_5_89433": 3111,
      "m_m_5_31253": 350,
      "m_m_5_30844": 0.18,
      "m_m_5_90210": 38.36,
      "m_m_5_30873": 12.03,
      "m_m_5_90205": 28.54,
      "m_m_8_614": 1666,
      "shanshui_juan": 200.87,
      "m_m_5_3779": 3.15,
      "m_m_8_36148": 1200.74,
      "m_m_5_89474": 1155,
      "m_m_5_30827": 1.11,
      "m_m_5_89970": 133.58,
      "m_m_5_32014": 198,
      "lucai": 15.48,
      "m_m_5_31973": 2,
      "m_m_5_30849": 6.44,
      "m_m_5_71293": 25.09,
      "m_m_5_30826": 0.24,
      "m_m_5_89171": 25.69,
      "m_m_5_71292": 33,
      "m_m_5_30824": 0.18,
      "m_m_5_71281": 15.99,
      "m_m_5_30823": 0.22,
      "m_m_5_71277": 29.21,
      "m_m_5_89315": 885.27,
      "m_m_5_89969": 73.27,
      "m_m_5_31976": 1,
      "m_m_5_89303": 1800.9,
      "m_m_5_89971": 129.69,
      "lushui": 12,
      "m_m_5_30875": 0.57,
      "m_m_5_30829": 0.5,
      "m_m_5_30843": 0.48,
      "m_m_5_30874": 15.93,
      "m_m_5_30842": 0.29,
      "m_m_5_5270": 0.75,
      "m_m_5_31977": 3,
      "m_m_5_31013": 122.75,
      "gancao": 3.53,
      "m_m_5_31012": 206,
      "m_m_5_89304": 1648.18,
      "m_m_5_26057": 1800,
      "m_m_5_26231": 2.35,
      "m_m_5_89352": 259.99,
      "m_m_5_89350": 254.99,
      "m_m_5_71269": 118.06,
      "m_m_5_89346": 345.15,
      "m_m_5_89348": 112,
      "m_m_5_71285": 83.95,
      "jieyuan_dan": 66.61,
      "m_m_5_30836": 1.22,
      "m_m_5_30832": 1.52,
      "m_m_5_30833": 3.3,
      "m_m_5_89324": 40.45,
      "m_m_5_30831": 1.99,
      "m_m_5_89973": 99,
      "m_m_5_71240": 66,
      "m_m_5_71266": 31.59,
      "m_m_5_30838": 1.3,
      "shanhu": 4.15,
      "m_m_5_30835": 3.73,
      "m_m_5_89974": 36.84,
      "m_m_5_6648": 9,
      "m_m_5_71267": 21.77,
      "m_m_5_90029": 613.75,
      "yaoyin": 89.27,
      "m_m_5_89322": 444.44,
      "shaoyao": 3.88,
      "m_m_5_90206": 99.93,
      "m_m_5_30834": 5.25,
      "m_m_5_31998": 25,
      "m_m_5_89328": 377,
      "m_m_5_89332": 610.23,
      "m_m_5_89340": 58.99,
      "m_m_5_89325": 382,
      "m_m_5_71258": 63.54,
      "m_m_5_89327": 50.49,
      "m_m_5_89966": 80.44,
      "m_m_5_10176": 6.61,
      "m_m_5_31991": 5.28,
      "m_m_5_89968": 69.66,
      "m_m_5_31993": 25.85,
      "m_m_5_89376": 119.99,
      "m_m_5_89965": 85,
      "m_m_5_31992": 2.8,
      "m_m_5_89963": 76.01,
      "m_m_5_71192": 16.68,
      "m_m_5_71188": 399,
      "m_m_5_31994": 1.98,
      "m_m_5_89962": 87.98,
      "m_m_5_31139": 4600,
      "m_m_5_89964": 66.66,
      "m_m_5_10027": 68.06,
      "m_m_5_89961": 80,
      "tiekuang": 4.42,
      "m_m_5_30676": 2.81,
      "m_m_5_30678": 1.53,
      "m_m_5_30674": 3.23,
      "m_m_5_30675": 4.44,
      "m_m_5_89967": 67.78,
      "m_m_8_25762": 22.33,
      "m_m_5_30841": 4.42,
      "m_m_8_634": 46.55,
      "m_m_5_6066": 0.05,
      "muban": 30,
      "muliao": 4.35,
      "m_m_5_35707": 28.9,
      "m_m_5_35703": 24,
      "qiwuling": 27.87,
      "m_m_5_35716": 18.96,
      "m_m_5_35702": 25,
      "m_m_5_35715": 24.25,
      "zhuzi": 3.89,
      "m_m_5_35567": 2.8,
      "m_m_5_35714": 28.96,
      "m_m_5_35713": 24,
      "m_m_5_35705": 2.04,
      "m_m_10_2034": 1099,
      "m_m_5_35717": 1.5,
      "m_m_10_2037": 1319,
      "m_m_5_52337": 1398.97,
      "m_m_5_40232": 5888.88,
      "m_m_5_35772": 989,
      "m_m_5_87917": 249.67,
      "m_m_5_87881": 7998.97,
      "zasui": 0.18,
      "g_5_30681": 0.61,
      "g_5_30680": 0.4,
      "m_x_5_89353": 778.17,
      "m_x_5_89305": 1450.1,
      "m_x_5_89349": 264.21,
      "m_x_5_89355": 1670.49,
      "m_x_5_89351": 520,
      "m_x_5_89434": 2666,
      "m_x_5_89436": 3211,
      "m_x_5_89450": 18888,
      "m_x_5_89438": 3110.99,
      "m_x_5_89439": 2855,
      "m_x_5_89440": 2666,
      "m_x_5_89454": 15555,
      "m_x_5_89441": 3000,
      "m_x_5_89443": 2999,
      "m_x_5_89444": 3411,
      "m_x_5_89445": 3200,
      "m_x_5_89459": 18577,
      "m_x_5_89446": 2999,
      "m_x_5_89329": 441,
      "m_x_5_89335": 740,
      "m_x_5_89331": 411,
      "m_x_5_89337": 1555,
      "m_x_5_89368": 365.54,
      "m_x_5_89372": 1232.32,
      "m_x_5_89373": 1500,
      "m_x_5_90436": 56.19,
      "m_x_5_89379": 2666,
      "m_x_5_90437": 42.96,
      "m_x_5_89381": 2888,
      "m_x_5_89384": 3333,
      "m_x_5_89386": 2997,
      "m_x_5_89388": 2900,
      "m_x_5_89389": 3222,
      "m_x_5_89390": 3100,
      "m_x_5_89391": 3262.88,
      "m_x_5_89409": 17999,
      "m_x_5_89392": 3333,
      "m_x_5_89411": 17777,
      "m_x_5_89394": 3554,
      "m_x_5_89395": 3333,
      "m_x_5_89396": 3997,
      "m_x_10_2229": 298,
      "m_x_5_89317": 543.36,
      "m_x_10_2028": 699,
      "m_x_10_2241": 1847,
      "m_x_5_89319": 45.5,
      "m_x_5_89320": 635.84,
      "m_x_5_89427": 980,
      "m_x_5_89428": 1148,
      "m_x_5_89347": 567.41,
      "m_x_5_89356": 489.84,
      "m_x_5_89358": 632.51,
      "m_x_5_89447": 15999,
      "m_x_5_89326": 1666,
      "m_x_5_89334": 1165.69,
      "m_x_5_26232": 2.95,
      "m_x_5_5232": 2.57,
      "m_x_5_5231": 2.69,
      "m_x_5_5230": 0.95,
      "m_x_5_5229": 1,
      "m_x_5_31051": 500.18,
      "m_x_5_31054": 338.88,
      "m_x_5_2299": 16666.66,
      "m_x_5_31057": 86.98,
      "m_x_5_2305": 4888.4,
      "m_x_5_31062": 169.38,
      "m_x_5_71268": 106.91,
      "m_x_5_71270": 69.23,
      "m_x_5_71271": 140.2,
      "m_x_5_71272": 103.08,
      "m_x_5_71273": 130.12,
      "m_x_5_71274": 90.63,
      "m_x_5_71278": 30,
      "m_x_5_71279": 9.77,
      "m_x_5_71280": 33,
      "m_x_5_3485": 139,
      "m_x_5_71282": 9.12,
      "m_x_5_3236": 1999.99,
      "m_x_5_71283": 19,
      "m_x_5_71284": 87.91,
      "m_x_5_71286": 94.93,
      "m_x_5_71287": 80,
      "m_x_5_71288": 80.09,
      "m_x_5_71289": 20.4,
      "m_x_5_71290": 17,
      "m_x_5_71294": 588.88,
      "m_x_5_71295": 350.2,
      "m_x_5_71296": 350.75,
      "m_x_5_71297": 450.4,
      "m_x_5_71298": 31.57,
      "m_x_5_71299": 300.26,
      "m_x_5_89316": 1139.43,
      "m_x_5_89318": 1686.98,
      "m_x_5_89361": 44.06,
      "m_x_5_89362": 41,
      "m_x_5_89363": 69.07,
      "m_x_5_89364": 63,
      "m_x_5_3810": 60.55,
      "m_x_8_21": 0.99,
      "m_x_8_621": 1666,
      "m_x_5_5245": 65.58,
      "m_x_5_5246": 65.87,
      "m_x_8_31": 4.65,
      "m_x_8_69": 87.93,
      "m_x_8_70": 366.66,
      "m_x_5_22145": 88.87,
      "m_x_5_22917": 166.66,
      "m_x_5_22981": 159.74,
      "m_x_5_71194": 1399,
      "m_x_5_71196": 988,
      "m_x_5_71198": 1222,
      "m_x_5_71199": 1088,
      "m_x_5_71200": 1849.3,
      "m_x_5_71202": 999.52,
      "m_x_5_71203": 1800.54,
      "m_x_5_71205": 1529.91,
      "m_x_5_71206": 2011,
      "m_x_5_71211": 1777,
      "m_x_5_71219": 265,
      "m_x_5_71221": 266,
      "m_x_5_71222": 366,
      "m_x_5_71224": 266,
      "m_x_5_71225": 365,
      "m_x_5_71229": 699.99,
      "m_x_5_71239": 999.99,
      "m_x_5_89461": 1886.95,
      "m_x_5_89463": 1699.99,
      "m_x_5_89464": 919.1,
      "m_x_5_89465": 1188,
      "m_x_5_89466": 822.2,
      "m_x_5_89467": 722,
      "m_x_5_89468": 1047.96,
      "m_x_5_89469": 890.88,
      "m_x_5_89470": 966,
      "m_x_5_89471": 1543.97,
      "m_x_5_89473": 1033,
      "m_x_5_90289": 380.4,
      "m_x_5_31103": 10,
      "m_x_5_31104": 89.99,
      "m_x_5_31105": 87.29,
      "m_x_5_31106": 1,
      "m_x_5_31107": 211.96,
      "m_x_5_40538": 223.16,
      "m_x_5_71242": 88.38,
      "m_x_5_71243": 121.97,
      "m_x_5_71245": 50.9,
      "m_x_5_71246": 136.27,
      "m_x_5_71247": 117.14,
      "m_x_5_71248": 119.57,
      "m_x_5_71250": 23,
      "m_x_5_71251": 50,
      "m_x_5_71252": 29,
      "m_x_5_71253": 87.38,
      "m_x_5_71254": 44,
      "m_x_5_71255": 44.39,
      "m_x_5_71257": 33,
      "m_x_5_71259": 119.54,
      "m_x_5_71260": 88.95,
      "m_x_5_71261": 101.8,
      "m_x_5_71262": 96.66,
      "m_x_5_71264": 39,
      "m_x_5_71265": 31,
      "m_x_5_89341": 88.86,
      "m_x_5_89342": 42.8,
      "m_x_5_89343": 80.5,
      "m_x_5_89344": 118.8,
      "m_x_5_89724": 361.09,
      "m_x_5_2631": 35.42,
      "m_x_8_630": 1666.88,
      "m_x_8_631": 1660,
      "m_x_5_2603": 17,
      "m_x_5_5044": 6.69,
      "m_x_5_6024": 1,
      "m_x_5_6247": 1,
      "m_x_5_6248": 0.97,
      "m_x_5_10028": 70,
      "m_x_5_31140": 332,
      "m_x_5_31141": 120,
      "m_x_5_31142": 453,
      "m_x_5_40539": 299.38,
      "m_x_5_71129": 103.22,
      "m_x_5_71130": 106.98,
      "m_x_5_71131": 97.61,
      "m_x_5_71132": 140.71,
      "m_x_5_71133": 1298.51,
      "m_x_5_71134": 1976.98,
      "m_x_5_71135": 1999.99,
      "m_x_5_71136": 1217.89,
      "m_x_5_71139": 1666,
      "m_x_5_71143": 1888,
      "m_x_5_71144": 1848.03,
      "m_x_5_71145": 1321.99,
      "m_x_5_71147": 1666,
      "m_x_5_71148": 1444,
      "m_x_5_71149": 1711,
      "m_x_5_71151": 1866,
      "m_x_5_71165": 266,
      "m_x_5_71166": 277,
      "m_x_5_71170": 299,
      "m_x_5_71171": 411,
      "m_x_5_71173": 333,
      "m_x_5_71174": 699,
      "m_x_5_71184": 599,
      "m_x_5_71185": 411,
      "m_x_5_71190": 33,
      "m_x_5_54537": 88.81,
      "m_x_5_89415": 967,
      "m_x_5_89416": 897,
      "m_x_5_89417": 1088.86,
      "m_x_5_89418": 948.06,
      "m_x_5_89419": 1644,
      "m_x_5_89420": 1400.2,
      "m_x_5_89421": 988,
      "m_x_5_89422": 777.88,
      "m_x_5_89423": 818.86,
      "m_x_5_89424": 911,
      "m_x_5_89425": 1110.88,
      "m_x_5_89429": 1428,
      "m_x_5_89430": 1359.36,
      "m_x_5_89431": 1353.31,
      "m_x_5_90213": 11.31,
      "m_x_5_35004": 3.35,
      "m_x_5_35005": 3.3,
      "m_x_5_35006": 3.63,
      "m_x_5_35007": 3.21,
      "m_x_10_162": 1888,
      "m_x_10_163": 388,
      "m_x_5_35771": 678.08,
      "m_x_5_35775": 399,
      "m_x_10_112": 388,
      "m_x_10_125": 998,
      "m_x_10_126": 998,
      "m_x_10_128": 998,
      "m_x_5_38927": 7.28,
      "m_x_10_1571": 998,
      "m_x_10_1773": 1999,
      "m_x_10_1775": 1998,
      "m_x_10_1286": 466,
      "m_x_10_1454": 45.8,
      "m_x_10_1455": 45.93,
      "m_x_10_1456": 50.98,
      "m_x_10_1457": 78.69,
      "m_x_10_1458": 46.86,
      "m_x_10_2036": 1319,
      "m_x_10_2101": 380,
      "m_x_10_2102": 350,
      "m_x_10_2103": 360,
      "m_x_10_2104": 370,
      "m_x_10_2105": 390,
      "m_x_10_2106": 360,
      "m_x_10_2231": 298,
      "m_x_10_1780": 965,
      "m_x_10_1897": 178,
      "m_x_10_1881": 948,
      "m_x_10_2029": 787,
      "m_x_10_2030": 787,
      "m_x_10_2031": 785,
      "m_x_10_2032": 376,
      "m_x_10_2033": 450,
      "m_x_10_2035": 1099,
      "m_x_10_2233": 298,
      "m_x_10_2234": 298,
      "m_x_10_2235": 298,
      "m_x_10_2236": 298,
      "m_x_10_2237": 298,
      "m_x_10_2238": 298,
      "m_x_10_2242": 2000,
      "m_x_10_2243": 2000,
      "m_x_10_2244": 1845,
      "m_x_5_87873": 348.88,
      "m_x_5_87807": 288,
      "m_x_5_90212": 50,
      "m_x_5_31982": 4.8,
      "m_x_5_41556": 2.76,
      "m_x_5_54059": 5,
      "m_x_5_35780": 20.51
    },
    "s_jiutian": {
      "shoupijiao": 44.84,
      "qicaixian": 67.87,
      "bairanxian": 4.39,
      "m_m_5_30852": 30,
      "m_m_5_30853": 530.4,
      "m_m_5_30828": 7.13,
      "m_m_5_32000": 1.49,
      "guajian_bei": 66.38,
      "baihua_bu": 37.44,
      "guajian_yao": 63.75,
      "shuran_bu": 39.02,
      "m_m_5_32001": 1.49,
      "m_m_5_10173": 39.34,
      "wuseshi": 68,
      "m_m_5_30856": 25.5,
      "m_m_5_30855": 144.66,
      "geyin_zhang": 470.08,
      "m_m_5_89298": 6.3,
      "m_m_5_30679": 16.77,
      "m_m_5_32004": 1.49,
      "m_m_5_30847": 7.36,
      "m_m_5_30846": 7.88,
      "yinsi_duan": 58.49,
      "m_m_5_32003": 1.48,
      "m_m_5_30848": 10.83,
      "m_m_5_30850": 168.43,
      "m_m_5_30845": 154.56,
      "m_m_5_30844": 0.21,
      "m_m_5_30873": 9.22,
      "m_m_5_90205": 39.11,
      "m_m_5_3819": 39.8,
      "m_m_5_89474": 1190,
      "m_m_5_30827": 1.55,
      "m_m_5_89970": 49.98,
      "lucai": 10.97,
      "m_m_5_1831": 50.72,
      "m_m_5_30849": 6.39,
      "m_m_5_71293": 150.01,
      "m_m_5_30826": 1.11,
      "m_m_5_30825": 0.02,
      "m_m_5_89171": 20.2,
      "m_m_5_31968": 1.49,
      "m_m_5_30824": 1.8,
      "m_m_5_31967": 0.69,
      "m_m_5_30823": 0.25,
      "m_m_5_89315": 400,
      "m_m_5_89969": 30.01,
      "m_m_5_31976": 0.95,
      "m_m_5_89303": 1498.92,
      "m_m_5_89971": 49.25,
      "lushui": 6.18,
      "m_m_5_30875": 1.1,
      "m_m_5_30843": 0.49,
      "m_m_5_30874": 9.48,
      "m_m_5_30842": 0.23,
      "m_m_5_5270": 0.59,
      "m_m_5_31970": 0.76,
      "m_m_5_5269": 0.02,
      "m_m_5_31013": 153.97,
      "gancao": 5.48,
      "m_m_5_31012": 287.77,
      "m_m_5_89304": 1277,
      "m_m_5_26057": 1662.16,
      "m_m_5_26231": 7.61,
      "m_m_5_89352": 1486.96,
      "m_m_5_89350": 1344.1,
      "m_m_5_89346": 814.31,
      "m_m_5_89348": 194.44,
      "m_m_5_71285": 591.3,
      "jieyuan_dan": 22.99,
      "m_m_5_30836": 3.27,
      "m_m_5_30832": 11,
      "m_m_5_30833": 8.18,
      "m_m_5_89324": 126.6,
      "m_m_5_30831": 2.81,
      "m_m_5_89973": 68.32,
      "m_m_5_31996": 1.49,
      "m_m_5_31995": 1.49,
      "m_m_5_30838": 5,
      "shanhu": 19.99,
      "m_m_5_6646": 4,
      "m_m_5_30835": 6.29,
      "m_m_5_89974": 67.87,
      "m_m_5_71267": 388.04,
      "m_m_5_89168": 66.21,
      "yaoyin": 60.29,
      "shaoyao": 7.89,
      "m_m_5_30834": 7.12,
      "m_m_5_31998": 1.55,
      "m_m_5_89328": 888,
      "m_m_5_89340": 146.99,
      "m_m_5_89325": 495,
      "m_m_5_31999": 1.2,
      "m_m_5_89327": 140.48,
      "m_m_5_89966": 32,
      "m_m_5_89377": 350,
      "m_m_5_89968": 52.48,
      "m_m_5_89376": 230.6,
      "m_m_5_89965": 58.23,
      "m_m_5_89375": 495.99,
      "m_m_5_89963": 41.77,
      "m_m_5_89962": 45.34,
      "m_m_5_31139": 21990,
      "m_m_5_89964": 62,
      "m_m_5_10027": 55.47,
      "m_m_5_89961": 33.25,
      "tiekuang": 4.76,
      "m_m_5_30676": 3.76,
      "m_m_5_30678": 5.19,
      "m_m_5_30674": 6.86,
      "m_m_5_30675": 6.98,
      "m_m_5_89967": 37.36,
      "m_m_5_6249": 0.5,
      "m_m_8_25762": 99.69,
      "muban": 25.6,
      "muliao": 2.9,
      "m_m_5_35703": 2.79,
      "qiwuling": 74.57,
      "m_m_5_35716": 47.14,
      "m_m_5_35715": 25.99,
      "zhuzi": 3.99,
      "m_m_5_35567": 3.98,
      "m_m_5_35714": 42.36,
      "m_m_5_35701": 0.69,
      "m_m_5_35713": 29.87,
      "m_m_5_35717": 8.5,
      "m_m_5_52337": 1339.76,
      "m_m_5_35772": 920.64,
      "m_m_5_87917": 360,
      "zasui": 1.98,
      "g_5_30681": 0.74,
      "g_5_30680": 0.77,
      "m_x_5_89305": 2437,
      "m_x_5_89308": 2888,
      "m_x_5_89349": 1473,
      "m_x_5_89351": 653,
      "m_x_5_89438": 14666,
      "m_x_5_89441": 4886.16,
      "m_x_5_89445": 12597.36,
      "m_x_5_89329": 1254,
      "m_x_5_89330": 607,
      "m_x_5_89331": 788.01,
      "m_x_5_89337": 1870.89,
      "m_x_5_89368": 696,
      "m_x_5_90436": 17.92,
      "m_x_5_89379": 6552.58,
      "m_x_5_90437": 24.63,
      "m_x_5_89388": 5989,
      "m_x_5_89389": 5888.69,
      "m_x_5_89391": 3333,
      "m_x_5_38122": 2682,
      "m_x_5_89317": 600.24,
      "m_x_5_89320": 400.96,
      "m_x_5_89426": 1990.68,
      "m_x_5_89427": 1298,
      "m_x_5_89428": 1633.9,
      "m_x_5_89310": 13883.91,
      "m_x_5_89358": 2800.19,
      "m_x_5_89326": 2034.33,
      "m_x_5_26232": 10.1,
      "m_x_5_5232": 7.47,
      "m_x_5_5231": 8.76,
      "m_x_5_5230": 7.32,
      "m_x_5_5229": 7.43,
      "m_x_5_71276": 209.85,
      "m_x_5_71280": 239.98,
      "m_x_5_71282": 179.99,
      "m_x_5_71286": 389,
      "m_x_5_71287": 366.81,
      "m_x_5_71288": 370,
      "m_x_5_71291": 160.99,
      "m_x_5_71294": 800,
      "m_x_5_71295": 536.84,
      "m_x_5_71296": 700.98,
      "m_x_5_71299": 499.27,
      "m_x_5_2303": 7800,
      "m_x_5_89316": 535.48,
      "m_x_5_89318": 1245,
      "m_x_5_89361": 138,
      "m_x_5_89362": 116.12,
      "m_x_5_89363": 319.88,
      "m_x_5_89364": 148.37,
      "m_x_5_89365": 491.77,
      "m_x_8_616": 355.98,
      "m_x_8_617": 88,
      "m_x_5_3782": 9.18,
      "m_x_5_2433": 3.14,
      "m_x_8_621": 88.75,
      "m_x_8_22": 36.12,
      "m_x_8_23": 50,
      "m_x_8_627": 199.88,
      "m_x_5_2467": 15.09,
      "m_x_5_5245": 26,
      "m_x_5_5246": 50,
      "m_x_8_70": 140.84,
      "m_x_5_22145": 35.84,
      "m_x_5_22981": 167,
      "m_x_5_71229": 490,
      "m_x_5_71239": 630,
      "m_x_5_89461": 1224.98,
      "m_x_5_89462": 1111.01,
      "m_x_5_89463": 837.99,
      "m_x_5_89464": 883.05,
      "m_x_5_89465": 1453,
      "m_x_5_89466": 665,
      "m_x_5_89467": 1200.58,
      "m_x_5_89468": 988.44,
      "m_x_5_89469": 786.62,
      "m_x_5_89470": 940,
      "m_x_5_89471": 1987.8,
      "m_x_5_89472": 888.5,
      "m_x_5_89473": 1099.8,
      "m_x_5_90289": 646.99,
      "m_x_5_31099": 58.28,
      "m_x_5_31103": 26.32,
      "m_x_5_31104": 38.51,
      "m_x_5_31105": 80.99,
      "m_x_5_31106": 39.99,
      "m_x_5_31107": 37,
      "m_x_5_31108": 48.82,
      "m_x_5_40538": 20,
      "m_x_5_71247": 419.71,
      "m_x_5_71251": 388,
      "m_x_5_71261": 444.04,
      "m_x_5_89341": 368,
      "m_x_5_89343": 190.58,
      "m_x_5_89344": 450,
      "m_x_5_89724": 499,
      "m_x_5_6247": 2.75,
      "m_x_5_6248": 2.27,
      "m_x_5_10028": 39,
      "m_x_5_31141": 142.15,
      "m_x_5_31142": 100.77,
      "m_x_5_40539": 100.25,
      "m_x_5_71130": 291,
      "m_x_5_71131": 208.23,
      "m_x_5_71174": 805.13,
      "m_x_5_71184": 1111.29,
      "m_x_5_71189": 95,
      "m_x_5_71190": 132.88,
      "m_x_5_54537": 27.64,
      "m_x_5_89415": 984.8,
      "m_x_5_89416": 2989.92,
      "m_x_5_89417": 1299.42,
      "m_x_5_89418": 519.05,
      "m_x_5_89419": 1230.94,
      "m_x_5_89420": 1917.78,
      "m_x_5_89421": 720.42,
      "m_x_5_89422": 890.01,
      "m_x_5_89423": 744.1,
      "m_x_5_89424": 1298.96,
      "m_x_5_89425": 1499,
      "m_x_5_89429": 1876.76,
      "m_x_5_89430": 2072,
      "m_x_5_90213": 37,
      "m_x_5_35004": 5.43,
      "m_x_5_35005": 3.38,
      "m_x_5_35006": 0.87,
      "m_x_5_35007": 0.8,
      "m_x_5_35044": 0.01,
      "m_x_10_96": 390,
      "m_x_10_101": 400,
      "m_x_10_103": 350,
      "m_x_10_104": 387,
      "m_x_10_110": 150,
      "m_x_5_35771": 678.91,
      "m_x_5_35774": 833,
      "m_x_5_35775": 1890,
      "m_x_5_38373": 1688.81,
      "m_x_5_38374": 1999.99,
      "m_x_5_38927": 5,
      "m_x_10_1587": 1666,
      "m_x_5_90212": 100,
      "m_x_5_31983": 0.64,
      "m_x_5_31975": 0.75,
      "m_x_5_31979": 0.69,
      "m_x_5_31981": 0.63,
      "m_x_5_31971": 1.49,
      "m_x_5_32010": 2.66,
      "m_x_5_31980": 2,
      "m_x_5_31982": 1.49,
      "m_x_5_36491": 5.38,
      "m_x_5_6250": 0.88,
      "m_x_5_6251": 6.55,
      "m_x_5_10030": 40.17
    },
    "s_meijianxue": {
      "fengwangjiang": 195.17,
      "shoupijiao": 51.66,
      "qicaixian": 77.99,
      "bairanxian": 3,
      "fengyu_yi": 1102.88,
      "m_m_5_30852": 15.96,
      "m_m_5_30853": 108.9,
      "m_m_5_30828": 5.75,
      "guajian_bei": 55,
      "baihua_bu": 59.99,
      "guajian_yao": 87,
      "shuran_bu": 99,
      "m_m_5_10173": 30.03,
      "wuseshi": 105.78,
      "m_m_5_30856": 15.32,
      "m_m_5_30855": 173.18,
      "geyin_zhang": 240.75,
      "m_m_5_89298": 19.81,
      "m_m_5_30679": 14.9,
      "m_m_5_30847": 8.18,
      "m_m_5_30846": 1.66,
      "yinsi_duan": 79.99,
      "m_m_5_30848": 23.02,
      "m_m_5_30850": 124.34,
      "m_m_5_30845": 129.22,
      "m_m_5_89435": 4110.93,
      "m_m_5_30844": 0.18,
      "m_m_5_90210": 66,
      "m_m_5_30873": 12.66,
      "m_m_5_90205": 81.96,
      "shanshui_juan": 210,
      "m_m_5_3779": 1.95,
      "m_m_8_36148": 984,
      "m_m_5_30827": 1.46,
      "m_m_5_89970": 88.48,
      "m_m_5_32014": 111.8,
      "lucai": 15.09,
      "m_m_5_1831": 20,
      "m_m_5_31973": 1.1,
      "m_m_5_30849": 6,
      "m_m_5_71293": 20.98,
      "m_m_5_30826": 0.19,
      "m_m_5_89171": 32.86,
      "m_m_5_31968": 20,
      "m_m_5_71292": 27.12,
      "m_m_5_30824": 0.8,
      "m_m_5_71281": 30,
      "m_m_5_30823": 0.32,
      "m_m_5_71277": 42.99,
      "m_m_5_89315": 1020.08,
      "m_m_5_89969": 75.75,
      "m_m_5_89303": 1995.63,
      "m_m_5_89971": 95.41,
      "lushui": 12,
      "m_m_5_30875": 1.55,
      "m_m_5_30843": 1.88,
      "m_m_5_30874": 14.28,
      "m_m_5_30842": 0.22,
      "m_m_5_5270": 0.55,
      "m_m_5_31970": 1.5,
      "m_m_5_5269": 0.01,
      "m_m_5_31013": 127.94,
      "gancao": 4.48,
      "m_m_5_31012": 198.85,
      "m_m_5_89304": 1999,
      "m_m_5_26231": 3.4,
      "m_m_5_89352": 322.98,
      "m_m_5_89350": 287.92,
      "m_m_5_71269": 129.98,
      "m_m_5_89346": 370.91,
      "m_m_5_89348": 130.64,
      "m_m_5_71285": 92.84,
      "jieyuan_dan": 110.64,
      "m_m_5_30836": 1.5,
      "m_m_5_30832": 2.91,
      "m_m_5_30833": 1.08,
      "m_m_5_89324": 52.99,
      "m_m_5_30831": 3.98,
      "m_m_5_89973": 99.49,
      "m_m_5_31996": 3.97,
      "m_m_5_71241": 33,
      "m_m_5_30838": 1.9,
      "shanhu": 3.88,
      "m_m_5_30835": 3.77,
      "m_m_5_89974": 54.99,
      "m_m_5_71267": 50.09,
      "yaoyin": 94.15,
      "m_m_5_31100": 52.99,
      "shaoyao": 3.9,
      "m_m_5_90206": 66,
      "m_m_5_30834": 3.19,
      "m_m_5_31998": 4.79,
      "m_m_5_89328": 497.49,
      "m_m_5_89340": 75.4,
      "m_m_5_89325": 439.89,
      "m_m_5_71258": 339.34,
      "m_m_5_89327": 93.89,
      "m_m_5_89966": 68.87,
      "m_m_5_89968": 85.98,
      "m_m_5_89376": 100.92,
      "m_m_5_89965": 60.22,
      "m_m_5_89963": 64,
      "m_m_5_89962": 90,
      "m_m_5_31139": 4100,
      "m_m_5_89964": 65.16,
      "m_m_5_10027": 69,
      "m_m_5_89961": 55.88,
      "tiekuang": 3.86,
      "m_m_5_30676": 4.2,
      "m_m_5_30678": 2.58,
      "m_m_5_30674": 6.1,
      "m_m_5_30675": 3.96,
      "m_m_5_89967": 78,
      "m_m_8_25762": 9.01,
      "m_m_5_30841": 5,
      "m_m_5_90353": 4000,
      "muban": 29.04,
      "muliao": 4.98,
      "qiwuling": 25.32,
      "m_m_5_35716": 15.45,
      "m_m_5_35715": 27.9,
      "zhuzi": 5.95,
      "m_m_5_35567": 8.38,
      "m_m_5_35714": 29.42,
      "m_m_5_35713": 28.54,
      "m_m_5_89260": 50000,
      "m_m_5_35717": 1.33,
      "m_m_5_52337": 1177.15,
      "m_m_5_35772": 1185.63,
      "m_m_5_87917": 290.04,
      "m_m_5_87881": 8183.48,
      "zasui": 0.2,
      "g_5_30681": 0.5,
      "m_x_5_89305": 2221.96,
      "m_x_5_89349": 471.29,
      "m_x_5_89355": 876.8,
      "m_x_5_89351": 397.98,
      "m_x_5_89357": 876.49,
      "m_x_5_89434": 4220,
      "m_x_5_89436": 5533.33,
      "m_x_5_89450": 16888.88,
      "m_x_5_89438": 4000.51,
      "m_x_5_89452": 19990.99,
      "m_x_5_89453": 18499.43,
      "m_x_5_89440": 2720,
      "m_x_5_89454": 15000,
      "m_x_5_89441": 4687,
      "m_x_5_89444": 4999.89,
      "m_x_5_89445": 4221.98,
      "m_x_5_89446": 3700,
      "m_x_5_89335": 595,
      "m_x_5_89330": 399.31,
      "m_x_5_89331": 399.5,
      "m_x_5_89337": 999.61,
      "m_x_5_89368": 389.72,
      "m_x_5_89372": 989,
      "m_x_5_89369": 600,
      "m_x_5_90436": 60.1,
      "m_x_5_89379": 2998,
      "m_x_5_89397": 16651,
      "m_x_5_89380": 3700,
      "m_x_5_90437": 26.84,
      "m_x_5_89383": 4444.94,
      "m_x_5_89385": 3600,
      "m_x_5_89386": 2996,
      "m_x_5_89388": 3443,
      "m_x_5_89390": 3100,
      "m_x_5_89391": 3500,
      "m_x_5_89393": 4444,
      "m_x_5_89396": 2500.95,
      "m_x_5_89432": 1024.11,
      "m_x_10_2229": 888.79,
      "m_x_5_89317": 831.97,
      "m_x_10_2241": 3000.88,
      "m_x_5_89426": 1297,
      "m_x_5_89427": 1189,
      "m_x_5_89428": 2000,
      "m_x_5_89310": 8888.27,
      "m_x_5_89347": 555.71,
      "m_x_5_89356": 777.46,
      "m_x_5_89358": 697.96,
      "m_x_5_89326": 899.21,
      "m_x_5_89334": 572,
      "m_x_5_26232": 5.46,
      "m_x_5_5232": 4.49,
      "m_x_5_5231": 4.23,
      "m_x_5_5230": 4.95,
      "m_x_5_5229": 4.89,
      "m_x_5_31050": 66,
      "m_x_5_31052": 786.98,
      "m_x_5_31056": 93.45,
      "m_x_5_31058": 2.25,
      "m_x_5_71268": 141.01,
      "m_x_5_71270": 110,
      "m_x_5_71272": 161.76,
      "m_x_5_71273": 166.32,
      "m_x_5_71274": 130,
      "m_x_5_71275": 111.86,
      "m_x_5_71276": 30.96,
      "m_x_5_71278": 24.99,
      "m_x_5_71279": 50.1,
      "m_x_5_71282": 18.57,
      "m_x_5_71283": 20.25,
      "m_x_5_71284": 118.74,
      "m_x_5_71286": 128.48,
      "m_x_5_71287": 98.77,
      "m_x_5_71288": 96.57,
      "m_x_5_71289": 25.92,
      "m_x_5_71290": 25.9,
      "m_x_5_71291": 28.55,
      "m_x_5_71294": 650.85,
      "m_x_5_71295": 439,
      "m_x_5_71296": 600.97,
      "m_x_5_71297": 93.43,
      "m_x_5_71299": 200.74,
      "m_x_5_89316": 1111.1,
      "m_x_5_89318": 1319.94,
      "m_x_5_89361": 55.6,
      "m_x_5_89362": 48.87,
      "m_x_5_89363": 75.97,
      "m_x_5_89364": 75.09,
      "m_x_5_89365": 207.52,
      "m_x_8_616": 100.98,
      "m_x_5_3810": 79,
      "m_x_5_5245": 99.52,
      "m_x_5_5246": 99.5,
      "m_x_8_69": 110,
      "m_x_5_22145": 55,
      "m_x_5_22917": 93,
      "m_x_5_22981": 143.99,
      "m_x_5_71193": 2288.88,
      "m_x_5_71196": 1305.07,
      "m_x_5_71199": 1384,
      "m_x_5_71206": 1919,
      "m_x_5_71226": 680.28,
      "m_x_5_71229": 400.93,
      "m_x_5_89461": 1180,
      "m_x_5_89462": 1499.99,
      "m_x_5_89464": 895.08,
      "m_x_5_89465": 1500,
      "m_x_5_89466": 950.54,
      "m_x_5_89467": 1200,
      "m_x_5_89468": 900,
      "m_x_5_89469": 990,
      "m_x_5_89471": 1500.36,
      "m_x_5_89472": 1566.55,
      "m_x_5_89473": 1200,
      "m_x_5_90289": 200,
      "m_x_5_31099": 51.91,
      "m_x_5_31103": 8.2,
      "m_x_5_31104": 11.33,
      "m_x_5_31105": 39.72,
      "m_x_5_31108": 152.94,
      "m_x_5_40538": 26.45,
      "m_x_5_71242": 125.74,
      "m_x_5_71243": 129.62,
      "m_x_5_71244": 139,
      "m_x_5_71245": 150.19,
      "m_x_5_71246": 156.21,
      "m_x_5_71247": 136.92,
      "m_x_5_71248": 155.8,
      "m_x_5_71250": 44.9,
      "m_x_5_71251": 25.94,
      "m_x_5_71253": 60.49,
      "m_x_5_71254": 30,
      "m_x_5_71255": 49.99,
      "m_x_5_71259": 139.7,
      "m_x_5_71260": 150.95,
      "m_x_5_71261": 140.75,
      "m_x_5_71262": 134.74,
      "m_x_5_71263": 70,
      "m_x_5_89341": 146.38,
      "m_x_5_89342": 80.14,
      "m_x_5_89343": 102.02,
      "m_x_5_89344": 95.07,
      "m_x_5_89345": 40,
      "m_x_5_2589": 1.88,
      "m_x_5_2631": 60.2,
      "m_x_5_6247": 1.49,
      "m_x_5_6248": 1.8,
      "m_x_5_10028": 69,
      "m_x_5_71129": 105.48,
      "m_x_5_71130": 102.33,
      "m_x_5_71131": 88.52,
      "m_x_5_71134": 2019.88,
      "m_x_5_71160": 1280,
      "m_x_5_71168": 386.99,
      "m_x_5_71171": 452.24,
      "m_x_5_71174": 565.58,
      "m_x_5_71184": 488.88,
      "m_x_5_71185": 420.26,
      "m_x_5_71189": 15,
      "m_x_5_71190": 30.86,
      "m_x_5_54537": 17.88,
      "m_x_5_89415": 1028,
      "m_x_5_89416": 1050.98,
      "m_x_5_89417": 963.75,
      "m_x_5_89418": 900,
      "m_x_5_89419": 1650.21,
      "m_x_5_89420": 1079.26,
      "m_x_5_89421": 822.47,
      "m_x_5_89422": 698.79,
      "m_x_5_89423": 929.98,
      "m_x_5_89425": 1155.5,
      "m_x_5_89429": 1618.6,
      "m_x_5_89430": 1963.99,
      "m_x_5_89431": 981.99,
      "m_x_5_90213": 9.19,
      "m_x_5_35004": 3.8,
      "m_x_5_35005": 3.8,
      "m_x_5_35006": 3.78,
      "m_x_5_35007": 3.66,
      "m_x_5_35771": 760.97,
      "m_x_5_35773": 659.23,
      "m_x_10_121": 2000,
      "m_x_10_427": 1500.88,
      "m_x_10_490": 1448.88,
      "m_x_5_38374": 1919.22,
      "m_x_5_38927": 5.97,
      "m_x_10_686": 978.88,
      "m_x_10_1458": 48.99,
      "m_x_10_1881": 1200,
      "m_x_10_2242": 2500.33,
      "m_x_5_90212": 500.88,
      "m_x_5_54059": 2,
      "m_x_5_6251": 1.1,
      "m_x_5_35780": 13.99
    },
    "s_shanhai": {
      "dimai": 33332,
      "fengwangjiang": 215.77,
      "shoupijiao": 52.88,
      "qicaixian": 80.1,
      "bairanxian": 8.65,
      "m_m_5_30852": 15.32,
      "m_m_5_30853": 101,
      "m_m_5_30828": 8.31,
      "guajian_bei": 59,
      "baihua_bu": 50.27,
      "guajian_yao": 95.86,
      "shuran_bu": 69.98,
      "m_m_5_32001": 4.95,
      "m_m_5_10173": 40.9,
      "wuseshi": 140,
      "m_m_5_30856": 13.98,
      "m_m_5_30855": 150.05,
      "geyin_zhang": 100.44,
      "m_m_5_89298": 18.36,
      "m_m_5_30679": 14.94,
      "m_m_5_30847": 8.43,
      "m_m_5_30846": 2.43,
      "yinsi_duan": 75.53,
      "m_m_5_30848": 19.35,
      "m_m_5_30850": 128.78,
      "m_m_5_30845": 117.9,
      "m_m_5_89433": 6000,
      "m_m_5_89435": 6000.2,
      "m_m_5_30844": 1.05,
      "m_m_5_30873": 8.45,
      "m_m_5_90205": 25,
      "m_m_8_36148": 800,
      "m_m_5_30827": 1.01,
      "m_m_5_89970": 95.04,
      "lucai": 14.08,
      "m_m_5_30849": 6,
      "m_m_5_30826": 0.3,
      "m_m_5_30825": 0.01,
      "m_m_5_31974": 1.37,
      "m_m_5_71292": 33.82,
      "m_m_5_30824": 0.15,
      "m_m_5_30823": 2,
      "m_m_5_89315": 900.22,
      "m_m_5_89969": 83.99,
      "m_m_5_31976": 0.85,
      "m_m_5_89303": 1900,
      "m_m_5_89971": 90.44,
      "lushui": 12.4,
      "m_m_5_30875": 1.64,
      "m_m_5_30843": 0.23,
      "m_m_5_30874": 10.98,
      "m_m_5_30842": 0.2,
      "m_m_5_5270": 0.28,
      "m_m_5_5269": 0.03,
      "m_m_5_31013": 118.9,
      "gancao": 6.68,
      "m_m_5_31012": 177,
      "m_m_5_89304": 2687.52,
      "m_m_5_26231": 6.33,
      "m_m_5_89352": 334.18,
      "m_m_5_89350": 382.47,
      "m_m_5_71269": 141.05,
      "m_m_5_89346": 337.97,
      "m_m_5_89167": 46,
      "m_m_5_89348": 158.7,
      "m_m_5_71285": 105.85,
      "jieyuan_dan": 175.39,
      "m_m_5_30836": 2.09,
      "m_m_5_30832": 1.76,
      "m_m_5_30833": 1.64,
      "m_m_5_89324": 55.24,
      "m_m_5_30831": 1.08,
      "m_m_5_89973": 99.2,
      "m_m_5_31996": 4.42,
      "m_m_5_71241": 22,
      "m_m_5_71240": 45.34,
      "m_m_5_71266": 27.15,
      "m_m_5_30838": 1.6,
      "shanhu": 4.9,
      "m_m_5_30835": 9.88,
      "m_m_5_89974": 61.51,
      "m_m_5_71267": 31,
      "yaoyin": 97.4,
      "shaoyao": 4,
      "m_m_5_90206": 288.99,
      "m_m_5_30834": 5.07,
      "m_m_5_89328": 486.9,
      "m_m_5_89332": 876.7,
      "m_m_5_89340": 110,
      "m_m_5_89325": 376.65,
      "m_m_5_89327": 120.33,
      "m_m_5_89966": 75,
      "m_m_5_89968": 70.68,
      "m_m_5_89376": 155,
      "m_m_5_89965": 60.5,
      "m_m_5_89963": 65.29,
      "m_m_5_71188": 1000.88,
      "m_m_5_89962": 59.99,
      "m_m_5_31139": 6300.8,
      "m_m_5_89964": 61.99,
      "m_m_5_10027": 74.76,
      "m_m_5_89961": 56.06,
      "tiekuang": 6,
      "m_m_5_30676": 3,
      "m_m_5_30678": 2.66,
      "m_m_5_30674": 2.35,
      "m_m_5_30675": 3.43,
      "m_m_5_89967": 90,
      "m_m_5_6246": 0.11,
      "m_m_5_32787": 169.5,
      "m_m_5_30841": 9.38,
      "muban": 30.5,
      "muliao": 6.18,
      "m_m_5_35707": 6.42,
      "m_m_5_35703": 1.5,
      "qiwuling": 45.98,
      "m_m_5_35715": 24.5,
      "zhuzi": 4.99,
      "m_m_5_35567": 4.99,
      "m_m_5_35714": 35,
      "m_m_5_35713": 31.23,
      "m_m_5_35717": 10.64,
      "m_m_5_52337": 1476.47,
      "m_m_5_35772": 1841.06,
      "m_m_5_87917": 484.72,
      "m_m_5_87881": 9999,
      "zasui": 0.4,
      "g_5_30681": 1.1,
      "g_5_30680": 1.22,
      "m_x_5_89353": 545.51,
      "m_x_5_89359": 1100,
      "m_x_5_89305": 1887.52,
      "m_x_5_89349": 398.99,
      "m_x_5_89351": 493.8,
      "m_x_5_89434": 4500,
      "m_x_5_89438": 3900,
      "m_x_5_89452": 30000,
      "m_x_5_89439": 4000.07,
      "m_x_5_89440": 3800,
      "m_x_5_89454": 28000,
      "m_x_5_89441": 3554.04,
      "m_x_5_89443": 4988.87,
      "m_x_5_89458": 30000,
      "m_x_5_89445": 4564.99,
      "m_x_5_89459": 30000,
      "m_x_5_89446": 3600.38,
      "m_x_5_89329": 717.68,
      "m_x_5_89335": 1400,
      "m_x_5_89330": 821.24,
      "m_x_5_89336": 1869.16,
      "m_x_5_89331": 358,
      "m_x_5_89337": 1888.88,
      "m_x_5_89368": 450,
      "m_x_5_89372": 2577.99,
      "m_x_5_90436": 44.41,
      "m_x_5_89379": 3499,
      "m_x_5_89397": 31997,
      "m_x_5_90437": 31.73,
      "m_x_5_89386": 4499.99,
      "m_x_5_89388": 4242.37,
      "m_x_5_89406": 28878.86,
      "m_x_5_89389": 3600,
      "m_x_5_89391": 4241.98,
      "m_x_5_89409": 18000.36,
      "m_x_5_89393": 5888.95,
      "m_x_5_89396": 4188,
      "m_x_5_89317": 600,
      "m_x_5_89320": 1399,
      "m_x_5_89426": 1599,
      "m_x_5_89310": 6300,
      "m_x_5_89347": 799.97,
      "m_x_5_89358": 640,
      "m_x_5_89326": 666.44,
      "m_x_5_26232": 2.71,
      "m_x_5_5232": 3,
      "m_x_5_5231": 2,
      "m_x_5_5230": 4,
      "m_x_5_5229": 3.35,
      "m_x_5_71268": 156.51,
      "m_x_5_71271": 76,
      "m_x_5_71272": 136.93,
      "m_x_5_71273": 138.45,
      "m_x_5_71274": 109.83,
      "m_x_5_71278": 5.68,
      "m_x_5_71280": 15.41,
      "m_x_5_71282": 7.99,
      "m_x_5_71284": 98.47,
      "m_x_5_71286": 98.93,
      "m_x_5_71287": 97.82,
      "m_x_5_71288": 98.72,
      "m_x_5_71289": 11.97,
      "m_x_5_71290": 4,
      "m_x_5_71294": 588.88,
      "m_x_5_71295": 387.5,
      "m_x_5_71296": 490,
      "m_x_5_71297": 230.96,
      "m_x_5_71298": 66.92,
      "m_x_5_71299": 2602.62,
      "m_x_5_71300": 40,
      "m_x_5_89316": 1100,
      "m_x_5_89318": 1496.73,
      "m_x_5_89361": 54.39,
      "m_x_5_89362": 44.41,
      "m_x_5_89363": 91.88,
      "m_x_5_89364": 81,
      "m_x_5_89365": 248,
      "m_x_8_25": 8,
      "m_x_5_5245": 70,
      "m_x_5_5246": 50,
      "m_x_5_22145": 68,
      "m_x_5_22917": 84.74,
      "m_x_5_22981": 84.94,
      "m_x_5_71195": 1844.06,
      "m_x_5_71198": 1660.18,
      "m_x_5_71201": 1300.91,
      "m_x_5_71202": 999.99,
      "m_x_5_71203": 1199.62,
      "m_x_5_71206": 2200.56,
      "m_x_5_71207": 1000.89,
      "m_x_5_71214": 999,
      "m_x_5_71229": 398.99,
      "m_x_5_89461": 1233.47,
      "m_x_5_89462": 1111,
      "m_x_5_89463": 1211.35,
      "m_x_5_89464": 999.96,
      "m_x_5_89465": 1200,
      "m_x_5_89466": 990.07,
      "m_x_5_89467": 882.94,
      "m_x_5_89468": 998.36,
      "m_x_5_89469": 1187.86,
      "m_x_5_89471": 1394.98,
      "m_x_5_89472": 1788.21,
      "m_x_5_31103": 12.21,
      "m_x_5_31104": 26,
      "m_x_5_31105": 65.44,
      "m_x_5_31107": 144.84,
      "m_x_5_31108": 99.98,
      "m_x_5_40538": 180.18,
      "m_x_5_71242": 107.64,
      "m_x_5_71243": 259.07,
      "m_x_5_71245": 65.58,
      "m_x_5_71246": 234.57,
      "m_x_5_71247": 149.39,
      "m_x_5_71248": 108.87,
      "m_x_5_71249": 150.56,
      "m_x_5_71250": 39.99,
      "m_x_5_71251": 38.98,
      "m_x_5_71252": 31.99,
      "m_x_5_71254": 33.97,
      "m_x_5_71259": 127.07,
      "m_x_5_71260": 174.28,
      "m_x_5_71261": 129.15,
      "m_x_5_71262": 140.72,
      "m_x_5_71263": 30.3,
      "m_x_5_89341": 80,
      "m_x_5_89342": 88.4,
      "m_x_5_89343": 148,
      "m_x_5_89344": 122,
      "m_x_5_89345": 59,
      "m_x_5_89724": 300,
      "m_x_8_629": 500,
      "m_x_5_6069": 0.06,
      "m_x_5_6247": 1.96,
      "m_x_5_6248": 0.99,
      "m_x_5_71129": 110,
      "m_x_5_71130": 110.32,
      "m_x_5_71133": 1389.89,
      "m_x_5_71141": 1484.94,
      "m_x_5_71145": 1399.98,
      "m_x_5_71147": 1526.6,
      "m_x_5_71148": 1050,
      "m_x_5_71150": 1488,
      "m_x_5_71169": 395.27,
      "m_x_5_71173": 400.78,
      "m_x_5_71174": 500.1,
      "m_x_5_71185": 888,
      "m_x_5_71189": 44,
      "m_x_5_89415": 770.99,
      "m_x_5_89416": 820.86,
      "m_x_5_89417": 1005.06,
      "m_x_5_89418": 740.97,
      "m_x_5_89419": 1491.99,
      "m_x_5_89420": 915,
      "m_x_5_89421": 630,
      "m_x_5_89422": 650,
      "m_x_5_89423": 698.2,
      "m_x_5_89425": 1399.08,
      "m_x_5_89430": 1999,
      "m_x_5_90213": 8.98,
      "m_x_5_35004": 3.59,
      "m_x_5_35005": 5.6,
      "m_x_5_35006": 3.6,
      "m_x_5_35007": 3.49,
      "m_x_5_35771": 798.99,
      "m_x_10_1458": 44,
      "m_x_5_87875": 588.88,
      "m_x_5_90212": 120,
      "m_x_5_32010": 1.21
    },
    "s_aoxue": {
      "fengwangjiang": 888,
      "shoupijiao": 35,
      "qicaixian": 300,
      "m_m_5_30852": 50.17,
      "m_m_5_30853": 65.69,
      "m_m_5_30828": 3.65,
      "guajian_bei": 165,
      "baihua_bu": 160,
      "guajian_yao": 155,
      "shuran_bu": 150,
      "wuseshi": 190,
      "m_m_5_30856": 19.87,
      "m_m_5_30855": 100.72,
      "m_m_5_89298": 52.53,
      "m_m_5_30679": 16.99,
      "m_m_5_30847": 10.99,
      "yinsi_duan": 160,
      "m_m_5_30850": 132,
      "m_m_5_30845": 138.84,
      "m_m_5_30844": 0.1,
      "m_m_5_30873": 2.35,
      "m_m_5_90205": 10,
      "m_m_8_36148": 1900,
      "m_m_5_30827": 0.65,
      "m_m_5_89970": 160,
      "lucai": 75,
      "m_m_5_30849": 47.28,
      "m_m_5_30826": 1,
      "m_m_5_30825": 0.02,
      "m_m_5_30824": 1,
      "m_m_5_30823": 0.8,
      "m_m_5_89315": 1270,
      "m_m_5_89969": 150,
      "m_m_5_89303": 3000,
      "m_m_5_89971": 220,
      "lushui": 60.15,
      "m_m_5_30875": 1.07,
      "m_m_5_30843": 0.68,
      "m_m_5_30874": 24.98,
      "m_m_5_30842": 0.4,
      "m_m_5_31013": 140,
      "gancao": 1.99,
      "m_m_5_31012": 340.96,
      "m_m_5_89304": 3100,
      "m_m_5_89352": 560,
      "m_m_5_89350": 600,
      "m_m_5_71269": 410.89,
      "m_m_5_89346": 480,
      "m_m_5_89348": 88.61,
      "m_m_5_71285": 148.96,
      "jieyuan_dan": 12.33,
      "m_m_5_30836": 2.14,
      "m_m_5_30832": 1.09,
      "m_m_5_30833": 10.23,
      "m_m_5_89324": 90,
      "m_m_5_30831": 1.03,
      "m_m_5_89973": 190,
      "m_m_5_30838": 5.1,
      "shanhu": 4,
      "m_m_5_30835": 1,
      "m_m_5_89974": 180,
      "yaoyin": 158.5,
      "shaoyao": 1.59,
      "m_m_5_31102": 0.1,
      "m_m_5_30834": 5,
      "m_m_5_89328": 470,
      "m_m_5_89340": 65,
      "m_m_5_89325": 520,
      "m_m_5_71258": 107.9,
      "m_m_5_89327": 50,
      "m_m_5_89963": 135,
      "m_m_5_89962": 130,
      "m_m_5_31139": 2960,
      "m_m_5_89964": 129.99,
      "m_m_5_10027": 150,
      "m_m_5_89961": 130,
      "tiekuang": 2,
      "m_m_5_30678": 6.77,
      "m_m_5_30675": 2.98,
      "m_m_5_89967": 140,
      "m_m_5_6246": 0.05,
      "muliao": 2.92,
      "qiwuling": 5,
      "m_m_5_35716": 25,
      "m_m_5_35715": 50,
      "zhuzi": 3.86,
      "m_m_5_35567": 3,
      "m_m_5_35713": 20,
      "m_m_5_35717": 0.07,
      "m_m_5_52337": 600,
      "m_m_5_35772": 500,
      "zasui": 1.4,
      "g_5_30681": 0.5,
      "g_5_30680": 0.58,
      "m_x_5_89305": 2970,
      "m_x_5_89349": 600,
      "m_x_5_89438": 5870,
      "m_x_5_89439": 6730,
      "m_x_5_89440": 2430,
      "m_x_5_89441": 2550,
      "m_x_5_89455": 30000,
      "m_x_5_89443": 6540,
      "m_x_5_89444": 5944,
      "m_x_5_89329": 800,
      "m_x_5_89330": 1111,
      "m_x_5_89331": 520,
      "m_x_5_89337": 800,
      "m_x_5_89368": 600,
      "m_x_5_89372": 800,
      "m_x_5_90436": 117.08,
      "m_x_5_89379": 2580,
      "m_x_5_90437": 119.96,
      "m_x_5_89388": 2888,
      "m_x_5_89389": 3190,
      "m_x_5_89390": 4800,
      "m_x_5_89391": 2780,
      "m_x_5_89393": 6950,
      "m_x_5_89394": 6473.12,
      "m_x_5_20971": 0.99,
      "m_x_5_89317": 1200,
      "m_x_5_89347": 750,
      "m_x_5_89356": 750,
      "m_x_5_89358": 1577.06,
      "m_x_5_89326": 900,
      "m_x_5_71268": 400.8,
      "m_x_5_71270": 410,
      "m_x_5_71271": 160,
      "m_x_5_71272": 410.86,
      "m_x_5_71273": 400.71,
      "m_x_5_71274": 410,
      "m_x_5_71284": 80,
      "m_x_5_71286": 119.72,
      "m_x_5_71287": 139.84,
      "m_x_5_71288": 160,
      "m_x_5_71294": 380,
      "m_x_5_71295": 690.54,
      "m_x_5_71296": 380,
      "m_x_5_71297": 450,
      "m_x_5_71299": 470,
      "m_x_5_89316": 1300,
      "m_x_5_89318": 1700,
      "m_x_5_89361": 58.23,
      "m_x_5_89362": 100,
      "m_x_5_89363": 310,
      "m_x_5_89364": 100,
      "m_x_5_89365": 190,
      "m_x_5_3810": 155,
      "m_x_8_22": 54,
      "m_x_8_23": 55,
      "m_x_5_22145": 399.99,
      "m_x_5_22917": 160,
      "m_x_5_22981": 190,
      "m_x_5_71193": 620,
      "m_x_5_71198": 700,
      "m_x_5_71201": 720,
      "m_x_5_71202": 1039.06,
      "m_x_5_71206": 1314.38,
      "m_x_5_71229": 799.99,
      "m_x_5_89461": 1510,
      "m_x_5_89462": 1590,
      "m_x_5_89463": 1050,
      "m_x_5_89464": 880,
      "m_x_5_89466": 820,
      "m_x_5_89469": 780,
      "m_x_5_31103": 12,
      "m_x_5_31105": 300,
      "m_x_5_31107": 11.88,
      "m_x_5_40538": 15.84,
      "m_x_5_71242": 170.48,
      "m_x_5_71243": 290,
      "m_x_5_71245": 45.3,
      "m_x_5_71246": 439.93,
      "m_x_5_71247": 60,
      "m_x_5_71248": 150,
      "m_x_5_71253": 31.67,
      "m_x_5_71255": 111,
      "m_x_5_71259": 48.24,
      "m_x_5_71260": 444.48,
      "m_x_5_71261": 60,
      "m_x_5_71262": 50,
      "m_x_5_89343": 160,
      "m_x_5_89344": 110,
      "m_x_5_89345": 60,
      "m_x_5_2189": 50,
      "m_x_5_6247": 0.05,
      "m_x_5_6248": 0.68,
      "m_x_5_10028": 175,
      "m_x_5_31143": 200,
      "m_x_5_40539": 59.84,
      "m_x_5_71129": 111.49,
      "m_x_5_71130": 90,
      "m_x_5_71131": 100.31,
      "m_x_5_71132": 315,
      "m_x_5_71134": 1498.27,
      "m_x_5_71143": 1599.05,
      "m_x_5_71147": 1540,
      "m_x_5_71148": 974.44,
      "m_x_5_71151": 1298.96,
      "m_x_5_71170": 699.58,
      "m_x_5_71174": 699.95,
      "m_x_5_71189": 50,
      "m_x_5_54537": 70,
      "m_x_5_89415": 1090,
      "m_x_5_89416": 1100,
      "m_x_5_89418": 730,
      "m_x_5_89419": 1700,
      "m_x_5_89420": 1150,
      "m_x_5_89422": 1130,
      "m_x_5_35004": 2.76,
      "m_x_5_35005": 1,
      "m_x_5_35006": 1.5,
      "m_x_5_35007": 1,
      "m_x_5_35771": 400
    }
  },
  "stoneMeta": {
    "version": "cs50-stone-2026-11-19",
    "season": "苍生铸世",
    "verifiedAt": "2026-11-19",
    "taxRate": 0.05,
    "scope": "1-8 级五行石；快速合成 / 最优合成 / 7-8 级爆率盈亏线",
    "note": "当前赛季官方未逐条公布五行石合成公式；3-6 级默认值来自 2026-07 精炼面板攻略，并用 2026-09 官方「精炼公式未调整」与测试服精六成本交叉核对。7-8 级无稳定保底公式，按可编辑爆率建模。所有公式均可在页面内修改。",
    "sources": [
      {
        "label": "面向萌新的五行石精炼方法与成本（2026-07-29 更新）",
        "url": "https://www.jx3box.com/community/6363",
        "note": "三级 12×一级；四级 3×三级+7×一级；五级 3×四级+2×三级；六级 3×五级+2×四级；含成功率、加工费与精力。"
      },
      {
        "label": "【苍生铸世】版本测试服全身精六汇算（2026-10-08 更新）",
        "url": "https://www.jx3box.com/community/6496",
        "note": "当前赛季测试服精六成本；6 级五行石约 518 金/块（2026-09-10 样本）。"
      },
      {
        "label": "《剑网3》新赛季门派动作与精炼规则持续优化中（2026-09-15）",
        "url": "https://news.17173.com/content/09152026/160051947.shtml",
        "note": "官方说明：这次精炼公式本身没有调整；衣服/下装精六为 16 颗 6 级五行石 100% 成功。"
      },
      {
        "label": "【苍生铸世】开荒必看！新赛季剥七&剥八一图示（2026-11-08 更新）",
        "url": "https://www.jx3box.com/community/6597",
        "note": "当前赛季 7/8 级剥离成本；6 级五行石按 520 金/块样本计算。"
      },
      {
        "label": "五行石精炼方式的成本及毛利计算（2025-03-16 更新）",
        "url": "https://www.jx3box.com/community/2815",
        "note": "快速合成 1-6 级成本/精力表；4 精 6 出 8 的 252 次实验与累积概率表。"
      },
      {
        "label": "JX3BOX 拍卖 · 五行石 1-8 级（2026-11-19）",
        "url": "https://next2.jx3box.com/api/auction/",
        "note": "17 个服务器 1-8 级五行石拍卖样本，用于本模块默认价。"
      }
    ]
  },
  "stones": [
    {
      "level": 1,
      "itemId": "5_24423",
      "name": "五行石（一级）",
      "quality": 2,
      "color": "#94A3B8",
      "base": 0.81
    },
    {
      "level": 2,
      "itemId": "5_24424",
      "name": "五行石（二级）",
      "quality": 2,
      "color": "#94A3B8",
      "base": 4.58
    },
    {
      "level": 3,
      "itemId": "5_24425",
      "name": "五行石（三级）",
      "quality": 3,
      "color": "#60A5FA",
      "base": 14.79
    },
    {
      "level": 4,
      "itemId": "5_24426",
      "name": "五行石（四级）",
      "quality": 3,
      "color": "#60A5FA",
      "base": 48.26
    },
    {
      "level": 5,
      "itemId": "5_24427",
      "name": "五行石（五级）",
      "quality": 4,
      "color": "#C084FC",
      "base": 164.08
    },
    {
      "level": 6,
      "itemId": "5_24428",
      "name": "五行石（六级）",
      "quality": 4,
      "color": "#C084FC",
      "base": 549.8
    },
    {
      "level": 7,
      "itemId": "5_24429",
      "name": "五行石（七级）",
      "quality": 5,
      "color": "#FBBF24",
      "base": 8720.66
    },
    {
      "level": 8,
      "itemId": "5_24430",
      "name": "五行石（八级）",
      "quality": 5,
      "color": "#FBBF24",
      "base": 27990.5
    }
  ],
  "stonePrices": {
    "s_mengjiangnan": {
      "1": 0.82,
      "2": 4.66,
      "3": 13.76,
      "4": 45.98,
      "5": 157.08,
      "6": 512.27,
      "7": 8611.66,
      "8": 24770.99
    },
    "s_pozhenzi": {
      "1": 0.82,
      "2": 4.89,
      "3": 11.86,
      "4": 47.68,
      "5": 142.41,
      "6": 510.07,
      "7": 9888.88,
      "8": 23300.43
    },
    "s_dielianhua": {
      "1": 0.8,
      "2": 3.29,
      "3": 13.58,
      "4": 49.99,
      "5": 145.95,
      "6": 508,
      "7": 9888.88,
      "8": 28888.24
    },
    "s_jiandan": {
      "1": 0.82,
      "2": 4.81,
      "3": 13.84,
      "4": 44.76,
      "5": 168.1,
      "6": 510.95,
      "7": 9600.02,
      "8": 28888.02
    },
    "s_youyuelun": {
      "1": 0.81,
      "2": 4.72,
      "3": 13.88,
      "4": 48.51,
      "5": 148.21,
      "6": 510,
      "7": 8300.35,
      "8": 24558.21
    },
    "s_longzheng": {
      "1": 0.8,
      "2": 4.6,
      "3": 13.78,
      "4": 55.98,
      "5": 166.66,
      "6": 515,
      "7": 9100.23,
      "8": 23455.05
    },
    "s_changancheng": {
      "1": 0.84,
      "2": 4.26,
      "3": 13.46,
      "4": 54.89,
      "5": 146.99,
      "6": 505.37,
      "7": 7990.29,
      "8": 23645.46
    },
    "s_douzhuang": {
      "1": 0.85,
      "2": 4.29,
      "3": 13.89,
      "4": 46.91,
      "5": 146.68,
      "6": 520.67,
      "7": 9888.88,
      "8": 23111.16
    },
    "s_qiankun": {
      "1": 0.82,
      "2": 3.98,
      "3": 12.9,
      "4": 47.83,
      "5": 147.97,
      "6": 510.05,
      "7": 9486,
      "8": 23699.99
    },
    "s_weiwo": {
      "1": 0.81,
      "2": 4.88,
      "3": 13.8,
      "4": 48.53,
      "5": 149.35,
      "6": 510.2,
      "7": 9888.88,
      "8": 25774.8
    },
    "s_juedai": {
      "1": 0.81,
      "2": 3.9,
      "3": 13.81,
      "4": 50.99,
      "5": 145.76,
      "6": 509.99,
      "7": 8299,
      "8": 23665.99
    },
    "s_tianeping": {
      "1": 0.81,
      "2": 4.71,
      "3": 13.51,
      "4": 48,
      "5": 151,
      "6": 540.69,
      "7": 9154.99,
      "8": 25200
    },
    "s_feilong": {
      "1": 0.81,
      "2": 5.86,
      "3": 11.53,
      "4": 56.2,
      "5": 168.88,
      "6": 519.98,
      "7": 8222,
      "8": 23514.52
    },
    "s_jiutian": {
      "1": 0.81,
      "2": 4.74,
      "3": 17.36,
      "4": 49.58,
      "5": 157.8,
      "6": 549.92,
      "7": 19873.13,
      "8": 50999
    },
    "s_meijianxue": {
      "1": 0.81,
      "2": 3.97,
      "3": 12,
      "4": 63.79,
      "5": 144.99,
      "6": 510.21,
      "7": 7800.35,
      "8": 30999
    },
    "s_shanhai": {
      "1": 0.84,
      "3": 12.7,
      "4": 46.93,
      "5": 168.88,
      "6": 511.76,
      "7": 9888.88,
      "8": 29994
    },
    "s_aoxue": {
      "1": 1.01,
      "3": 66.52,
      "4": 60.56,
      "5": 208.3,
      "6": 600,
      "7": 5800.11,
      "8": 19988
    }
  },
  "stoneRecipes": [
    {
      "id": "fast_2",
      "name": "快速合成 · 二级",
      "mode": "fast",
      "target": 2,
      "primary": 2,
      "inputs": [
        {
          "level": 1,
          "qty": 4
        }
      ],
      "fee": 0.12,
      "energy": 10,
      "outcomes": [
        {
          "level": 2,
          "chance": 1
        }
      ],
      "verified": true,
      "source": "游戏内快速精炼面板 · 2024-10 成本表（2026-09 官方确认公式未调整）",
      "note": "快速精炼自动填入 1 级五行石，无需中间产物。"
    },
    {
      "id": "fast_3",
      "name": "快速合成 · 三级",
      "mode": "fast",
      "target": 3,
      "primary": 3,
      "inputs": [
        {
          "level": 1,
          "qty": 13
        }
      ],
      "fee": 0.39,
      "energy": 10,
      "outcomes": [
        {
          "level": 3,
          "chance": 1
        }
      ],
      "verified": true,
      "source": "游戏内快速精炼面板 · 2024-10 成本表",
      "note": "13 颗一级加 0.39 金加工费，100% 出三级。"
    },
    {
      "id": "fast_4",
      "name": "快速合成 · 四级",
      "mode": "fast",
      "target": 4,
      "primary": 4,
      "inputs": [
        {
          "level": 1,
          "qty": 46
        }
      ],
      "fee": 2.76,
      "energy": 47,
      "outcomes": [
        {
          "level": 4,
          "chance": 1
        }
      ],
      "verified": true,
      "source": "游戏内快速精炼面板 · 2024-10 成本表",
      "note": "直接消耗 46 颗一级，精力 47 点。"
    },
    {
      "id": "fast_5",
      "name": "快速合成 · 五级",
      "mode": "fast",
      "target": 5,
      "primary": 5,
      "inputs": [
        {
          "level": 1,
          "qty": 170
        }
      ],
      "fee": 10.2,
      "energy": 147,
      "outcomes": [
        {
          "level": 5,
          "chance": 1
        }
      ],
      "verified": true,
      "source": "游戏内快速精炼面板 · 2024-10 成本表",
      "note": "直接消耗 170 颗一级，精力 147 点。"
    },
    {
      "id": "fast_6",
      "name": "快速合成 · 六级",
      "mode": "fast",
      "target": 6,
      "primary": 6,
      "inputs": [
        {
          "level": 1,
          "qty": 599
        }
      ],
      "fee": 53.91,
      "energy": 554,
      "outcomes": [
        {
          "level": 6,
          "chance": 1
        }
      ],
      "verified": true,
      "source": "游戏内快速精炼面板 · 2024-10 成本表",
      "note": "直接消耗 599 颗一级，精力 554 点；2026 赛季仍可在精炼面板快速填充。"
    },
    {
      "id": "opt_3",
      "name": "最优合成 · 三级（12×一级）",
      "mode": "optimal",
      "target": 3,
      "primary": 3,
      "inputs": [
        {
          "level": 1,
          "qty": 12
        }
      ],
      "fee": 0.36,
      "energy": 10,
      "outcomes": [
        {
          "level": 3,
          "chance": 0.9276
        },
        {
          "level": 2,
          "chance": 0.0724
        }
      ],
      "verified": true,
      "source": "2026-07 攻略 · 精炼面板成功率",
      "note": "比快速三级略省金币，但只有 92.76% 出三级，其余 7.24% 为二级。"
    },
    {
      "id": "opt_4",
      "name": "最优合成 · 四级（3×三级 + 7×一级）",
      "mode": "optimal",
      "target": 4,
      "primary": 4,
      "inputs": [
        {
          "level": 3,
          "qty": 3
        },
        {
          "level": 1,
          "qty": 7
        }
      ],
      "fee": 1.4421,
      "energy": 10,
      "outcomes": [
        {
          "level": 4,
          "chance": 0.9911
        },
        {
          "level": 5,
          "chance": 0.0072
        },
        {
          "level": 3,
          "chance": 0.0017
        }
      ],
      "verified": true,
      "source": "2026-07 攻略 · 精炼面板成功率",
      "note": "16 格配方；99.11% 出四级，0.72% 跳五级，0.17% 退回三级。"
    },
    {
      "id": "opt_4_alt",
      "name": "四级（4×三级）",
      "mode": "optimal",
      "target": 4,
      "primary": 4,
      "inputs": [
        {
          "level": 3,
          "qty": 4
        }
      ],
      "fee": 1.6428,
      "energy": 10,
      "outcomes": [
        {
          "level": 4,
          "chance": 0.9436
        },
        {
          "level": 5,
          "chance": 0.0564
        }
      ],
      "verified": true,
      "source": "2025-03 成本表 · 4 精 5 同源配方",
      "note": "94.36% 出四级，5.64% 跳五级；按当前价格有时比 3+7 更省金币，但更耗精力。"
    },
    {
      "id": "opt_5",
      "name": "最优合成 · 五级（3×四级 + 2×三级）",
      "mode": "optimal",
      "target": 5,
      "primary": 5,
      "inputs": [
        {
          "level": 4,
          "qty": 3
        },
        {
          "level": 3,
          "qty": 2
        }
      ],
      "fee": 5.3801,
      "energy": 10,
      "outcomes": [
        {
          "level": 5,
          "chance": 0.9915
        },
        {
          "level": 6,
          "chance": 0.0085
        }
      ],
      "verified": true,
      "source": "2026-07 攻略 · 精炼面板成功率",
      "note": "99.15% 出五级，0.85% 跳六级。"
    },
    {
      "id": "opt_5_alt",
      "name": "五级（4×四级）",
      "mode": "optimal",
      "target": 5,
      "primary": 5,
      "inputs": [
        {
          "level": 4,
          "qty": 4
        }
      ],
      "fee": 6.0783,
      "energy": 10,
      "outcomes": [
        {
          "level": 5,
          "chance": 0.9436
        },
        {
          "level": 6,
          "chance": 0.0564
        }
      ],
      "verified": true,
      "source": "2025-03 成本表 · 4 精 5",
      "note": "94.36% 出五级，5.64% 跳六级。"
    },
    {
      "id": "opt_6_a",
      "name": "最优合成 · 六级（12×四级）",
      "mode": "optimal",
      "target": 6,
      "primary": 6,
      "inputs": [
        {
          "level": 4,
          "qty": 12
        }
      ],
      "fee": 18.24,
      "energy": 10,
      "outcomes": [
        {
          "level": 6,
          "chance": 0.9276
        },
        {
          "level": 5,
          "chance": 0.0724
        }
      ],
      "verified": true,
      "source": "2025-03 成本表 · 4 精 6",
      "note": "92.76% 出六级，7.24% 出五级；通常是最省金币的六级路线。"
    },
    {
      "id": "opt_6_b",
      "name": "高成功率 · 六级（11×四级 + 6×三级）",
      "mode": "optimal",
      "target": 6,
      "primary": 6,
      "inputs": [
        {
          "level": 4,
          "qty": 11
        },
        {
          "level": 3,
          "qty": 6
        }
      ],
      "fee": 19.18,
      "energy": 10,
      "outcomes": [
        {
          "level": 6,
          "chance": 0.9885
        },
        {
          "level": 5,
          "chance": 0.0115
        }
      ],
      "verified": true,
      "source": "2025-03 成本表 · 4 精 6",
      "note": "98.85% 出六级，1.15% 出五级；金币成本略高，但成功更稳。"
    },
    {
      "id": "opt_6_c",
      "name": "稳妥 · 六级（3×五级 + 2×四级）",
      "mode": "optimal",
      "target": 6,
      "primary": 6,
      "inputs": [
        {
          "level": 5,
          "qty": 3
        },
        {
          "level": 4,
          "qty": 2
        }
      ],
      "fee": 19.9066,
      "energy": 10,
      "outcomes": [
        {
          "level": 6,
          "chance": 0.9955
        }
      ],
      "verified": true,
      "source": "2026-07 攻略 · 精炼面板成功率",
      "note": "99.55% 出六级，0.45% 失败；成功率最高但五级底料更贵。"
    },
    {
      "id": "opt_6_d",
      "name": "保底 · 六级（13×四级）",
      "mode": "optimal",
      "target": 6,
      "primary": 6,
      "inputs": [
        {
          "level": 4,
          "qty": 13
        }
      ],
      "fee": 19.75,
      "energy": 10,
      "outcomes": [
        {
          "level": 6,
          "chance": 1
        }
      ],
      "verified": false,
      "source": "社区常用 13×四级保底公式",
      "note": "社区常用保底路线，2026 赛季面板待复核；默认按 100% 出六级。"
    },
    {
      "id": "jack_7",
      "name": "赌跳 · 七级（4×六级）",
      "mode": "jackpot",
      "target": 7,
      "primary": 6,
      "inputs": [
        {
          "level": 6,
          "qty": 4
        }
      ],
      "fee": 40,
      "energy": 10,
      "outcomes": [
        {
          "level": 6,
          "chance": 1
        },
        {
          "level": 7,
          "chance": 0
        }
      ],
      "verified": false,
      "source": "7/8 级无稳定保底公式；模板用于爆率盈亏线",
      "note": "默认 0% 爆率，仅计算“要多少爆率才不亏”。请按游戏内面板或实测把七级概率改成实际值。"
    },
    {
      "id": "jack_8",
      "name": "赌跳 · 八级（15×六级）",
      "mode": "jackpot",
      "target": 8,
      "primary": 6,
      "inputs": [
        {
          "level": 6,
          "qty": 15
        }
      ],
      "fee": 100,
      "energy": 10,
      "outcomes": [
        {
          "level": 6,
          "chance": 1
        },
        {
          "level": 8,
          "chance": 0
        }
      ],
      "verified": false,
      "source": "7/8 级无稳定保底公式；模板用于爆率盈亏线",
      "note": "默认 0% 爆率；15 颗六级是常见的冲八模板，实际配方与爆率请按面板校准。"
    },
    {
      "id": "jack_8_alt",
      "name": "赌跳 · 八级（16×六级）",
      "mode": "jackpot",
      "target": 8,
      "primary": 6,
      "inputs": [
        {
          "level": 6,
          "qty": 16
        }
      ],
      "fee": 100,
      "energy": 10,
      "outcomes": [
        {
          "level": 6,
          "chance": 1
        },
        {
          "level": 8,
          "chance": 0
        }
      ],
      "verified": false,
      "source": "7/8 级无稳定保底公式；模板用于爆率盈亏线",
      "note": "填满 16 格的冲八模板；与 15 颗方案对比单次成本与盈亏线。"
    },
    {
      "id": "jack_8_from4",
      "name": "赌跳 · 4 精 6 冲八（12×四级）",
      "mode": "jackpot",
      "target": 8,
      "primary": 6,
      "inputs": [
        {
          "level": 4,
          "qty": 12
        }
      ],
      "fee": 18.24,
      "energy": 10,
      "outcomes": [
        {
          "level": 6,
          "chance": 0.9276
        },
        {
          "level": 5,
          "chance": 0.0724
        },
        {
          "level": 8,
          "chance": 0
        }
      ],
      "verified": false,
      "source": "2025-03 实验：252 次 4 精 6 未出 8",
      "note": "基础产出六级通常已盈利，八级是额外收益；252 次未出八，95% 置信上限约 1.2%。"
    }
  ]
};
