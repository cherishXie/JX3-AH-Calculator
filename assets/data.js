/* =========================================================================
   剑网三物价助手 · 苍生铸世 50 级生活技艺数据
   数据版本：v3.12-season2-recipes（2026-12-21）
   价格修订：2026-12-25T02:07:40+08:00 · JX3BOX 全服拍卖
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
    "priceUpdatedAt": "2026-12-25T02:07:40+08:00",
    "priceCoverage": {
      "updated": 783,
      "total": 1117,
      "source": "JX3BOX 拍卖 · 17 个服务器",
      "filtered": 49,
      "noQuote": 334
    },
    "serverCoverage": {
      "s_mengjiangnan": {
        "updated": 783,
        "total": 1117,
        "filtered": 49,
        "noQuote": 334
      },
      "s_pozhenzi": {
        "updated": 474,
        "total": 1117,
        "filtered": 62,
        "noQuote": 643
      },
      "s_dielianhua": {
        "updated": 445,
        "total": 1117,
        "filtered": 33,
        "noQuote": 672
      },
      "s_jiandan": {
        "updated": 446,
        "total": 1117,
        "filtered": 43,
        "noQuote": 671
      },
      "s_youyuelun": {
        "updated": 516,
        "total": 1117,
        "filtered": 43,
        "noQuote": 601
      },
      "s_longzheng": {
        "updated": 565,
        "total": 1117,
        "filtered": 45,
        "noQuote": 552
      },
      "s_changancheng": {
        "updated": 500,
        "total": 1117,
        "filtered": 41,
        "noQuote": 617
      },
      "s_douzhuang": {
        "updated": 561,
        "total": 1117,
        "filtered": 41,
        "noQuote": 556
      },
      "s_qiankun": {
        "updated": 614,
        "total": 1117,
        "filtered": 51,
        "noQuote": 503
      },
      "s_weiwo": {
        "updated": 754,
        "total": 1117,
        "filtered": 52,
        "noQuote": 363
      },
      "s_juedai": {
        "updated": 577,
        "total": 1117,
        "filtered": 48,
        "noQuote": 540
      },
      "s_tianeping": {
        "updated": 776,
        "total": 1117,
        "filtered": 57,
        "noQuote": 341
      },
      "s_feilong": {
        "updated": 420,
        "total": 1117,
        "filtered": 53,
        "noQuote": 697
      },
      "s_jiutian": {
        "updated": 278,
        "total": 1117,
        "filtered": 41,
        "noQuote": 839
      },
      "s_meijianxue": {
        "updated": 337,
        "total": 1117,
        "filtered": 33,
        "noQuote": 780
      },
      "s_shanhai": {
        "updated": 298,
        "total": 1117,
        "filtered": 15,
        "noQuote": 819
      },
      "s_aoxue": {
        "updated": 218,
        "total": 1117,
        "filtered": 27,
        "noQuote": 899
      }
    },
    "stonePriceUpdatedAt": "2026-12-25T02:07:40+08:00",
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
      "base": 25777,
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
      "base": 169.45,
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
      "base": 55,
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
      "base": 99.85,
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
      "base": 3.15,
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
      "base": 18.24,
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
      "base": 120.72,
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
      "base": 3.43,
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
      "base": 10.63,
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
      "base": 0.61,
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
      "base": 53.95,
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
      "base": 51.54,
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
      "base": 78.86,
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
      "base": 69.63,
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
      "base": 7,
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
      "base": 30.23,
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
      "base": 6807.24,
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
      "base": 98.21,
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
      "base": 18.22,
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
      "base": 165.1,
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
      "base": 97.22,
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
      "base": 22.31,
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
      "base": 16.39,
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
      "base": 3.75,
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
      "base": 10.69,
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
      "base": 2.21,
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
      "base": 82.72,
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
      "base": 0.69,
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
      "base": 21.25,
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
      "base": 0.66,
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
      "base": 108.8,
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
      "base": 126.97,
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
      "base": 2.93,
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
      "base": 3851.96,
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
      "base": 3100.01,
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
      "base": 199.79,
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
      "base": 1999.96,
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
      "base": 36377.81,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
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
      "base": 40.8,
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
      "base": 29,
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
      "base": 12.39,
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
      "base": 10.79,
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
      "base": 388,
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
      "base": 697.85,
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
      "base": 0.05,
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
      "base": 1199.23,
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
      "base": 1.79,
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
      "base": 2.27,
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
      "base": 108,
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
      "base": 3.6,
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
      "base": 15.88,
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
      "base": 50.55,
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
      "base": 0.62,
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
      "base": 6.88,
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
      "base": 18,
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
      "base": 0.02,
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
      "base": 10.79,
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
      "base": 0.66,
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
      "base": 40.85,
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
      "base": 0.98,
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
      "base": 0.66,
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
      "base": 22.4,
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
      "base": 0.28,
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
      "base": 0.66,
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
      "base": 55.69,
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
      "base": 949.88,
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
      "base": 79.02,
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
      "base": 0.65,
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
      "base": 1940,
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
      "base": 105.31,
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
      "base": 15.54,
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
      "base": 0.45,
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
      "base": 3.64,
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
      "base": 0.36,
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
      "base": 15.95,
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
      "base": 0.4,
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
      "base": 0.2,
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
      "base": 0.59,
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
      "base": 126.87,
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
      "base": 4,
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
      "base": 212,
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
      "base": 2855,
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
      "base": 1588.43,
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
      "base": 664,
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
      "base": 5.01,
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
      "base": 279.18,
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
      "base": 222.99,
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
      "base": 80.27,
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
      "base": 335.29,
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
      "base": 10.79,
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
      "base": 124.63,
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
      "base": 95.02,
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
      "base": 6,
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
      "base": 1.01,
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
      "base": 1.35,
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
      "base": 2,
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
      "base": 70.19,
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
      "base": 2.5,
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
      "base": 91.23,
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
      "base": 3.62,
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
      "base": 54.96,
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
      "base": 0.72,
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
      "base": 28.18,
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
      "base": 1.29,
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
      "base": 3.9,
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
      "base": 3.73,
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
      "base": 555.15,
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
      "base": 3.08,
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
      "base": 48.87,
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
      "base": 29.09,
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
      "base": 300,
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
      "base": 21.13,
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
      "base": 90.82,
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
      "base": 8.99,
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
      "base": 420,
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
      "base": 4.06,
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
      "base": 128.34,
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
      "base": 0.05,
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
      "base": 2.98,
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
      "base": 2000,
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
      "base": 381.83,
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
      "base": 488.99,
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
      "base": 60,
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
      "base": 375.1,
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
      "base": 66.06,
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
      "base": 3.6,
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
      "base": 46.98,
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
      "base": 61.84,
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
      "base": 2.88,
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
      "base": 3.07,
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
      "base": 270,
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
      "base": 69.52,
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
      "base": 123.28,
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
      "base": 67.17,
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
      "base": 3.62,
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
      "base": 115.88,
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
      "base": 69.14,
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
      "base": 100.01,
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
      "base": 10.88,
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
      "base": 3.69,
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
      "base": 49.3,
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
      "base": 4403.84,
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
      "base": 65.3,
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
      "base": 53.8,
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
      "base": 57.34,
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
      "base": 3.09,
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
      "base": 3.43,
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
      "base": 1.39,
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
      "base": 3.11,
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
      "base": 5.44,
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
      "base": 63.57,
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
      "base": 420,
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
      "base": 0.04,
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
      "base": 33199.08,
      "verified": true,
      "origin": "JX3BOX 技艺助手 · 当前版本配方",
      "custom": false,
      "priceSource": "seed",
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
      "base": 7.99,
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
      "base": 2.99,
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
      "base": 3666.96,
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
      "base": 245.05,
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
      "base": 57,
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
      "base": 500.65,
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
      "base": 9.98,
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
      "base": 29.48,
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
      "base": 4.88,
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
      "base": 11.97,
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
      "base": 30,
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
      "base": 9.9,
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
      "base": 22.7,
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
      "base": 3.44,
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
      "base": 2.99,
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
      "base": 3.6,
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
      "base": 23.65,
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
      "base": 3.6,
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
      "base": 25.58,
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
      "base": 3.6,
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
      "base": 1220.22,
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
      "base": 299.64,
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
      "base": 760.34,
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
      "base": 1249.33,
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
      "base": 1398.83,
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
      "base": 16.33,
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
      "base": 2580.03,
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
      "base": 2.19,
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
      "base": 110,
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
      "base": 1250.17,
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
      "base": 2499.93,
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
      "base": 1095.15,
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
      "base": 246.77,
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
      "base": 0.39,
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
      "base": 0.54,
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
      "base": 0.39,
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
      "base": 208.92,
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
      "base": 498.3,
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
      "base": 1498,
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
      "base": 2449,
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
      "base": 331.5,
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
      "base": 980,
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
      "base": 280,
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
      "base": 580,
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
      "base": 3050.88,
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
      "base": 17777.71,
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
      "base": 3099,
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
      "base": 16999,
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
      "base": 2998,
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
      "base": 14599.9,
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
      "base": 2849.2,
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
      "base": 17197.44,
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
      "base": 3000.01,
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
      "base": 10499.26,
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
      "base": 2895.78,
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
      "base": 18888.88,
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
      "base": 12998.41,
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
      "base": 3200.19,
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
      "base": 3470.24,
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
      "base": 2904.99,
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
      "base": 16999.96,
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
      "base": 2989.42,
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
      "base": 18899.87,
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
      "base": 399.99,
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
      "base": 1688.88,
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
      "base": 408.83,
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
      "base": 999.98,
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
      "base": 374.55,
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
      "base": 1075.98,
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
      "base": 408.01,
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
      "base": 1799.64,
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
      "base": 405.02,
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
      "base": 2632.66,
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
      "base": 58,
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
      "base": 2990.34,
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
      "base": 17997.79,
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
      "base": 3050,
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
      "base": 66,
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
      "base": 2998,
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
      "base": 12988,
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
      "base": 3479.93,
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
      "base": 3797.58,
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
      "base": 3582.75,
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
      "base": 22000,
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
      "base": 3998.35,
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
      "base": 18699.43,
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
      "base": 3100,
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
      "base": 20999.27,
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
      "base": 3511.39,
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
      "base": 20789.62,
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
      "base": 3277.47,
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
      "base": 14840.89,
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
      "base": 3074.66,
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
      "base": 17776.66,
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
      "base": 3099.76,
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
      "base": 3550,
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
      "base": 22433.6,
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
      "base": 4463.17,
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
      "base": 18948.79,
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
      "base": 3500.17,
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
      "base": 2800.64,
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
      "base": 899.99,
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
      "base": 298.88,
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
      "base": 479.99,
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
      "base": 2547.06,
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
      "base": 42.63,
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
      "base": 398.16,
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
      "base": 1222.78,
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
      "base": 1099.89,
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
      "base": 1290.99,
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
      "base": 11699.91,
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
      "base": 575.21,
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
      "base": 437.87,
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
      "base": 607,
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
      "base": 20988.11,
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
      "base": 846.11,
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
      "base": 917.59,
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
      "base": 998.97,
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
      "base": 888,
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
      "base": 9,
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
      "base": 1.98,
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
      "base": 2.04,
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
      "base": 1.83,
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
      "base": 2.52,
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
      "base": 7888,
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
      "base": 352,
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
      "base": 311.74,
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
      "base": 400.97,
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
      "base": 419,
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
      "base": 10000,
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
      "base": 11345.2,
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
      "base": 80,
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
      "base": 190.16,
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
      "base": 200.4,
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
      "base": 192.75,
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
      "base": 90.31,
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
      "base": 195.09,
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
      "base": 80.34,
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
      "base": 91.09,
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
      "base": 105.12,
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
      "base": 81.95,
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
      "base": 99.99,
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
      "base": 12.98,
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
      "base": 35.77,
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
      "base": 2079.47,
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
      "base": 37.31,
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
      "base": 55.54,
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
      "base": 2022.06,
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
      "base": 2980.79,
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
      "base": 93.23,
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
      "base": 99.23,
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
      "base": 95.08,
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
      "base": 94.46,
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
      "base": 35.38,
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
      "base": 18.38,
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
      "base": 299.97,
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
      "base": 400.93,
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
      "base": 300,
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
      "base": 42.26,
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
      "base": 800,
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
      "base": 6.48,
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
      "base": 1218.92,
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
      "base": 1249.88,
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
      "base": 39.99,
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
      "base": 47.23,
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
      "base": 46.02,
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
      "base": 77.03,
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
      "base": 350.65,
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
      "base": 45.38,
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
      "base": 16.43,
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
      "base": 1.22,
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
      "base": 3.8,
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
      "base": 10,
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
      "base": 5.34,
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
      "base": 69.99,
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
      "base": 22.2,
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
      "base": 50.49,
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
      "base": 50.11,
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
      "base": 1.06,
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
      "base": 80.41,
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
      "base": 100.73,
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
      "base": 71.09,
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
      "base": 98.18,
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
      "base": 149.67,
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
      "base": 159.95,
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
      "base": 188.13,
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
      "base": 1471.82,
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
      "base": 1079.56,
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
      "base": 1355.86,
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
      "base": 1170.8,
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
      "base": 1844.88,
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
      "base": 1243.09,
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
      "base": 1084.06,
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
      "base": 1905.55,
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
      "base": 1270.42,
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
      "base": 1162,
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
      "base": 1890.65,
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
      "base": 1140.14,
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
      "base": 298.7,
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
      "base": 299.32,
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
      "base": 299.86,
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
      "base": 299.56,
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
      "base": 313.54,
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
      "base": 281.99,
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
      "base": 295,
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
      "base": 296,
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
      "base": 254,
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
      "base": 337.84,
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
      "base": 298,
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
      "base": 229.97,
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
      "base": 398.29,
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
      "base": 272.4,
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
      "base": 290.99,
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
      "base": 313.98,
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
      "base": 1999,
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
      "base": 1000.33,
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
      "base": 1418.66,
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
      "base": 787,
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
      "base": 746.99,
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
      "base": 1379.1,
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
      "base": 659.36,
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
      "base": 991,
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
      "base": 1054.58,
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
      "base": 786.21,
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
      "base": 1077.49,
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
      "base": 1260.53,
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
      "base": 998.24,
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
      "base": 1138,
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
      "base": 300.33,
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
      "base": 69.97,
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
      "base": 69.5,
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
      "base": 65.75,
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
      "base": 8,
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
      "base": 151,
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
      "base": 115.03,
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
      "base": 81.69,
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
      "base": 85.99,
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
      "base": 65.73,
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
      "base": 81.03,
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
      "base": 80.06,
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
      "base": 28.94,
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
      "base": 23.3,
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
      "base": 32.18,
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
      "base": 22.87,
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
      "base": 59.94,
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
      "base": 56.75,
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
      "base": 110.69,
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
      "base": 95.86,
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
      "base": 89.43,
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
      "base": 89.15,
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
      "base": 43,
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
      "base": 23.26,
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
      "base": 49.8,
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
      "base": 46.51,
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
      "base": 63.85,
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
      "base": 64.25,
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
      "base": 43.02,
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
      "base": 174.88,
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
      "base": 13.99,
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
      "base": 599,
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
      "base": 10.5,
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
      "base": 280.35,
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
      "base": 378,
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
      "base": 9.26,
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
      "base": 4.13,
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
      "base": 280.49,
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
      "base": 269.93,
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
      "base": 1688.83,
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
      "base": 2.05,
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
      "base": 1879,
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
      "base": 0.8,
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
      "base": 0.99,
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
      "base": 58.01,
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
      "base": 60.11,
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
      "base": 345.46,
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
      "base": 258.54,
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
      "base": 140.5,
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
      "base": 52.13,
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
      "base": 97.95,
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
      "base": 97.04,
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
      "base": 119,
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
      "base": 1199.68,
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
      "base": 2085.7,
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
      "base": 1845,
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
      "base": 1588,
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
      "base": 1980.1,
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
      "base": 1656,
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
      "base": 2093.76,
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
      "base": 1699.91,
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
      "base": 1256.06,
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
      "base": 1349.77,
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
      "base": 1199.66,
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
      "base": 299.93,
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
      "base": 296.2,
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
      "base": 300.51,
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
      "base": 295,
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
      "base": 298.33,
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
      "base": 247.09,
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
      "base": 688.13,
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
      "base": 290.81,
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
      "base": 297.34,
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
      "base": 285,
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
      "base": 293.61,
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
      "base": 298.71,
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
      "base": 385.1,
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
      "base": 380,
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
      "base": 232,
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
      "base": 299.37,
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
      "base": 233.52,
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
      "base": 295,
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
      "base": 51.35,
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
      "base": 29.65,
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
      "base": 43.48,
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
      "base": 9.67,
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
      "base": 875.59,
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
      "base": 757,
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
      "base": 689,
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
      "base": 681.13,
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
      "base": 985,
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
      "base": 877,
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
      "base": 760.54,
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
      "base": 777.2,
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
      "base": 796.51,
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
      "base": 1092.6,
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
      "base": 838.26,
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
      "base": 1333.8,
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
      "base": 1300.94,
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
      "base": 996.66,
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
      "base": 1.99,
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
      "base": 3.47,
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
      "base": 2.95,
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
      "base": 3.2,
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
      "base": 2.97,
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
      "base": 3008.45,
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
      "base": 488.47,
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
      "base": 2076.43,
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
      "base": 3728.83,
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
      "base": 700,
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
      "base": 3389.15,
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
      "base": 2222.93,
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
      "base": 3222.22,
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
      "base": 2670,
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
      "base": 3399.26,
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
      "base": 1648.83,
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
      "base": 95.83,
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
      "base": 148.76,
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
      "base": 94.73,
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
      "base": 283.12,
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
      "base": 110,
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
      "base": 66.08,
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
      "base": 179,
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
      "base": 240,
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
      "base": 79.76,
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
      "base": 69.64,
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
      "base": 696.93,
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
      "base": 400,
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
      "base": 200,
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
      "base": 2496.71,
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
      "base": 133.15,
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
      "base": 334.13,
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
      "base": 1800.31,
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
      "base": 560.01,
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
      "base": 2266.11,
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
      "base": 3333.03,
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
      "base": 6677,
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
      "base": 80.31,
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
      "base": 399.99,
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
      "base": 1999,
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
      "base": 140.42,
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
      "base": 190,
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
      "base": 1300.33,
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
      "base": 1391.33,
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
      "base": 3140.45,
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
      "base": 1327.33,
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
      "base": 3371.43,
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
      "base": 3145.45,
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
      "base": 5320.08,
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
      "base": 2290.41,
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
      "base": 3590.03,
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
      "base": 555.9,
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
      "base": 2338.69,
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
      "base": 1254.86,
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
      "base": 4.3,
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
      "base": 550.23,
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
      "base": 819.99,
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
      "base": 1650.32,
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
      "base": 3222.42,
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
      "base": 388.84,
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
      "base": 3360,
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
      "base": 940.42,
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
      "base": 1018.31,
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
      "base": 600,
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
      "base": 600.32,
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
      "base": 228,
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
      "base": 926.61,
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
      "base": 1255.83,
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
      "base": 3900.33,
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
      "base": 27.25,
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
      "base": 38.55,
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
      "base": 65.99,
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
      "base": 27,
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
      "base": 2219.22,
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
      "base": 255.23,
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
      "base": 266.23,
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
      "base": 245.22,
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
      "base": 485.45,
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
      "base": 122.11,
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
      "base": 288.55,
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
      "base": 252.42,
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
      "base": 254.32,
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
      "base": 249.11,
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
      "base": 200.62,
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
      "base": 2561,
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
      "base": 2565.51,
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
      "base": 2566.45,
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
      "base": 450,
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
      "base": 700.91,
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
      "base": 447.73,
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
      "base": 600.66,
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
      "base": 580.61,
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
      "base": 545.55,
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
      "base": 900,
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
      "base": 601.55,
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
      "base": 958.28,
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
      "base": 399.48,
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
      "base": 560.33,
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
      "base": 486.1,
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
      "base": 800,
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
      "base": 953.98,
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
      "base": 12.7,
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
      "base": 0.58,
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
      "base": 0.5,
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
      "base": 1.14,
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
      "base": 0.32,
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
      "base": 0.97,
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
      "base": 4.12,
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
      "base": 8,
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
      "base": 1.91,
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
      "base": 1.96,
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
      "base": 5,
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
      "base": 1,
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
      "base": 0.69,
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
      "base": 0.89,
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
      "base": 12.99,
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
      "base": 2.99,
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
      "base": 0.2,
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
      "base": 2.97,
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
      "base": 2.19,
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
      "fengwangjiang": 169.45,
      "shoupijiao": 55,
      "qicaixian": 99.85,
      "bairanxian": 3.15,
      "fengyu_yi": 1188,
      "m_m_5_30852": 18.24,
      "m_m_5_30853": 120.72,
      "m_m_5_30828": 3.43,
      "m_m_5_32000": 0.61,
      "guajian_bei": 53.95,
      "baihua_bu": 51.54,
      "guajian_yao": 78.86,
      "shuran_bu": 69.63,
      "m_m_5_32001": 0.66,
      "shuran_bag": 7,
      "m_m_5_10173": 30.23,
      "jinfeng_bag": 6807.24,
      "wuseshi": 98.21,
      "m_m_5_30856": 18.22,
      "m_m_5_30855": 165.1,
      "geyin_zhang": 97.22,
      "m_m_5_89298": 22.31,
      "m_m_5_30679": 16.39,
      "m_m_5_32004": 3.75,
      "m_m_5_30847": 10.69,
      "m_m_5_30846": 2.21,
      "yinsi_duan": 82.72,
      "m_m_5_32003": 0.69,
      "m_m_5_30848": 21.25,
      "m_m_5_32002": 0.66,
      "m_m_5_30850": 108.8,
      "m_m_5_30845": 126.97,
      "m_m_5_31397": 2.93,
      "m_m_5_89433": 3851.96,
      "m_m_5_89435": 3100.01,
      "m_m_5_31253": 199.79,
      "m_m_5_30844": 0.21,
      "m_m_5_90210": 40.8,
      "m_m_5_35718": 16.2,
      "m_m_5_35719": 29,
      "m_m_5_30873": 12.39,
      "m_m_5_90205": 10.79,
      "m_m_8_614": 388,
      "shanshui_juan": 169.57,
      "m_m_5_3819": 90.6,
      "m_m_5_3779": 9.98,
      "m_m_8_36148": 697.85,
      "m_m_8_19": 0.05,
      "m_m_5_89475": 950.34,
      "m_m_5_89474": 1199.23,
      "m_m_5_3820": 1.79,
      "m_m_5_30827": 2.27,
      "m_m_5_89970": 108,
      "m_m_5_32014": 134.99,
      "m_m_5_31978": 0.66,
      "m_m_5_31985": 3.6,
      "lucai": 15.88,
      "m_m_5_1831": 50.55,
      "m_m_5_31973": 0.62,
      "m_m_5_30849": 6.88,
      "m_m_5_71293": 18,
      "m_m_5_30826": 0.48,
      "m_m_5_30825": 0.02,
      "m_m_5_89171": 10.79,
      "m_m_5_31974": 0.66,
      "m_m_5_31968": 3.25,
      "m_m_5_71292": 40.85,
      "m_m_5_30824": 0.98,
      "m_m_5_31967": 0.66,
      "m_m_5_71281": 22.4,
      "m_m_5_30823": 0.28,
      "m_m_5_31969": 0.66,
      "m_m_5_71277": 55.69,
      "m_m_5_89315": 949.88,
      "m_m_5_89969": 79.02,
      "m_m_5_31976": 0.65,
      "m_m_5_89303": 1940,
      "m_m_5_89971": 105.31,
      "lushui": 15.54,
      "m_m_5_30875": 0.45,
      "m_m_5_30829": 3.64,
      "m_m_5_30843": 0.36,
      "m_m_5_30874": 15.95,
      "m_m_5_30842": 0.4,
      "m_m_5_5270": 0.2,
      "m_m_5_31970": 0.66,
      "m_m_5_5269": 0.01,
      "m_m_5_31977": 0.59,
      "m_m_5_31013": 126.87,
      "gancao": 4,
      "m_m_5_31012": 212,
      "m_m_5_90034": 2855,
      "m_m_5_89172": 22.37,
      "m_m_5_89304": 1588.43,
      "m_m_5_26057": 664,
      "m_m_5_26231": 5.01,
      "m_m_5_89352": 279.18,
      "m_m_5_89350": 222.99,
      "m_m_5_71269": 80.27,
      "m_m_5_89346": 335.29,
      "m_m_5_89167": 10.79,
      "m_m_5_89348": 124.63,
      "m_m_5_71285": 95.02,
      "m_m_5_30836": 1.01,
      "m_m_5_30832": 1.35,
      "m_m_5_30833": 2,
      "m_m_5_31997": 0.69,
      "m_m_5_89324": 70.19,
      "m_m_5_30831": 2.5,
      "m_m_5_89973": 91.23,
      "m_m_5_31996": 3.62,
      "m_m_5_71241": 50.08,
      "m_m_5_71240": 54.96,
      "m_m_5_31995": 0.72,
      "m_m_5_71266": 28.18,
      "m_m_5_30838": 1.29,
      "shanhu": 3.9,
      "m_m_5_6646": 3.73,
      "m_m_5_89333": 555.15,
      "m_m_5_30835": 3.08,
      "m_m_5_89974": 48.87,
      "m_m_5_6648": 1.6,
      "m_m_5_71267": 29.09,
      "m_m_5_90029": 300,
      "m_m_5_89168": 21.13,
      "yaoyin": 90.82,
      "m_m_5_31100": 8.99,
      "m_m_5_89322": 420,
      "shaoyao": 4.06,
      "m_m_5_90206": 128.34,
      "m_m_5_31102": 0.05,
      "m_m_5_30834": 2.98,
      "m_m_5_31998": 3.63,
      "m_m_5_90035": 2000,
      "m_m_5_89328": 381.83,
      "m_m_5_89332": 488.99,
      "m_m_5_89340": 60,
      "m_m_5_89325": 375.1,
      "m_m_5_71258": 66.06,
      "m_m_5_31999": 3.6,
      "m_m_5_89327": 46.98,
      "m_m_5_89966": 61.84,
      "m_m_5_10176": 2.88,
      "m_m_5_31991": 3.07,
      "m_m_5_89377": 270,
      "m_m_5_89968": 69.52,
      "m_m_5_31993": 3.81,
      "m_m_5_89376": 123.28,
      "m_m_5_89965": 67.17,
      "m_m_5_31992": 3.62,
      "m_m_5_89375": 115.88,
      "m_m_5_89963": 69.14,
      "m_m_5_71192": 100.01,
      "m_m_5_89169": 10.88,
      "m_m_5_31994": 3.69,
      "m_m_5_89962": 49.3,
      "m_m_5_31139": 4403.84,
      "m_m_5_89964": 65.3,
      "m_m_5_10027": 53.8,
      "m_m_5_89961": 57.34,
      "tiekuang": 3.09,
      "m_m_5_30676": 3.43,
      "m_m_5_30678": 1.39,
      "m_m_5_30674": 3.11,
      "m_m_5_30675": 5.44,
      "m_m_5_89967": 63.57,
      "m_m_5_89367": 420,
      "m_m_5_6246": 0.04,
      "m_m_5_6249": 0.25,
      "m_m_5_32787": 50.66,
      "m_m_8_25762": 7.99,
      "m_m_5_30841": 2.99,
      "m_m_5_10172": 30.77,
      "m_m_5_35708": 5.99,
      "m_m_5_90032": 3666.96,
      "m_m_8_632": 245.05,
      "m_m_8_634": 380.33,
      "m_m_8_636": 57,
      "m_m_5_90257": 500.65,
      "m_m_5_2578": 9.98,
      "muban": 29.48,
      "muliao": 4.88,
      "m_m_5_35707": 11.97,
      "m_m_5_35703": 3.6,
      "qiwuling": 30,
      "m_m_5_35716": 9.9,
      "m_m_5_35702": 3.58,
      "m_m_5_35715": 22.7,
      "zhuzi": 3.44,
      "m_m_5_35567": 2.99,
      "m_m_5_35704": 3.6,
      "m_m_5_35714": 23.65,
      "m_m_5_35701": 3.6,
      "m_m_5_35713": 25.58,
      "m_m_5_35705": 3.6,
      "m_m_10_1778": 1220.22,
      "m_m_10_948": 299.64,
      "m_m_5_89260": 15550.49,
      "m_m_10_1880": 1249.33,
      "m_m_10_2034": 1398.83,
      "m_m_10_93": 16.33,
      "m_m_10_1882": 2580.03,
      "m_m_5_35717": 2.19,
      "m_m_10_2037": 1442.66,
      "m_m_5_52337": 1250.17,
      "m_m_5_40232": 2499.93,
      "m_m_5_35772": 1095.15,
      "m_m_5_87917": 246.77,
      "m_m_5_87881": 8900.48,
      "zasui": 0.39,
      "g_5_30681": 0.54,
      "g_5_30680": 0.39,
      "m_x_5_89353": 208.92,
      "m_x_5_89359": 498.3,
      "m_x_5_89305": 1498,
      "m_x_5_89308": 2449,
      "m_x_5_89349": 331.5,
      "m_x_5_89355": 980,
      "m_x_5_89351": 280,
      "m_x_5_89357": 580,
      "m_x_5_89434": 3050.88,
      "m_x_5_89448": 17777.71,
      "m_x_5_89436": 3099,
      "m_x_5_89450": 16999,
      "m_x_5_89438": 2998,
      "m_x_5_89452": 14599.9,
      "m_x_5_89439": 2849.2,
      "m_x_5_89453": 17197.44,
      "m_x_5_89440": 3000.01,
      "m_x_5_89441": 2895.78,
      "m_x_5_89455": 18888.88,
      "m_x_5_89443": 3200.19,
      "m_x_5_89444": 3470.24,
      "m_x_5_89458": 19000.34,
      "m_x_5_89445": 2904.99,
      "m_x_5_89446": 2989.42,
      "m_x_5_89460": 18899.87,
      "m_x_5_89329": 399.99,
      "m_x_5_89335": 1688.88,
      "m_x_5_89330": 408.83,
      "m_x_5_89336": 999.98,
      "m_x_5_89331": 374.55,
      "m_x_5_89337": 1075.98,
      "m_x_5_89368": 408.01,
      "m_x_5_89372": 1799.64,
      "m_x_5_89369": 405.02,
      "m_x_5_89373": 2632.66,
      "m_x_5_90436": 58,
      "m_x_5_89379": 2990.34,
      "m_x_5_89397": 17997.79,
      "m_x_5_89380": 3050,
      "m_x_5_90437": 66,
      "m_x_5_89381": 2998,
      "m_x_5_89399": 12988,
      "m_x_5_89383": 3479.93,
      "m_x_5_89384": 3797.58,
      "m_x_5_89385": 3582.75,
      "m_x_5_89403": 22000,
      "m_x_5_89386": 3998.35,
      "m_x_5_89404": 18699.43,
      "m_x_5_89388": 3100,
      "m_x_5_89406": 20999.27,
      "m_x_5_89389": 3511.39,
      "m_x_5_89407": 20789.62,
      "m_x_5_89390": 3277.47,
      "m_x_5_89391": 3074.66,
      "m_x_5_89409": 17776.66,
      "m_x_5_89392": 3099.76,
      "m_x_5_89393": 3550,
      "m_x_5_89411": 22433.6,
      "m_x_5_89394": 4463.17,
      "m_x_5_89395": 3500.17,
      "m_x_5_89413": 18992.08,
      "m_x_5_89396": 2800.64,
      "m_x_5_89432": 899.99,
      "m_x_5_38122": 1041.4,
      "m_x_10_1281": 499.99,
      "m_x_10_1894": 55,
      "m_x_10_2229": 298.88,
      "m_x_5_89317": 479.99,
      "m_x_10_2028": 1600.66,
      "m_x_10_2241": 2547.06,
      "m_x_5_89319": 42.63,
      "m_x_5_89320": 398.16,
      "m_x_5_89426": 1222.78,
      "m_x_5_89427": 1099.89,
      "m_x_5_89428": 1290.99,
      "m_x_5_89310": 11699.91,
      "m_x_5_89347": 575.21,
      "m_x_5_89356": 437.87,
      "m_x_5_89358": 607,
      "m_x_5_89447": 20988.11,
      "m_x_5_89323": 846.11,
      "m_x_5_89326": 917.59,
      "m_x_5_89334": 998.97,
      "m_x_5_89338": 888,
      "m_x_5_89339": 778,
      "m_x_5_89371": 1400.46,
      "m_x_5_26232": 9,
      "m_x_5_5232": 1.98,
      "m_x_5_5231": 2.04,
      "m_x_5_5230": 1.83,
      "m_x_5_5229": 2.52,
      "m_x_5_31050": 21,
      "m_x_5_2304": 7888,
      "m_x_5_31051": 352,
      "m_x_5_31053": 400.97,
      "m_x_5_31054": 419,
      "m_x_5_2299": 11345.2,
      "m_x_5_31056": 100.09,
      "m_x_5_2300": 7230,
      "m_x_5_31057": 80,
      "m_x_5_31059": 10000,
      "m_x_5_2305": 4231.1,
      "m_x_5_31060": 20,
      "m_x_5_31061": 190.16,
      "m_x_5_31062": 200.4,
      "m_x_5_71268": 192.75,
      "m_x_5_71270": 90.31,
      "m_x_5_2302": 480.12,
      "m_x_5_71271": 195.09,
      "m_x_5_71272": 80.34,
      "m_x_5_71273": 91.09,
      "m_x_5_71274": 105.12,
      "m_x_5_71275": 81.95,
      "m_x_5_71276": 99.99,
      "m_x_5_71278": 12.98,
      "m_x_5_71279": 35.77,
      "m_x_5_3505": 2079.47,
      "m_x_5_71280": 37.31,
      "m_x_5_3485": 87.65,
      "m_x_5_71282": 55.54,
      "m_x_5_3236": 2022.06,
      "m_x_5_71283": 66.39,
      "m_x_5_2292": 2980.79,
      "m_x_5_71284": 93.23,
      "m_x_5_71286": 99.23,
      "m_x_5_71287": 95.08,
      "m_x_5_71288": 94.46,
      "m_x_5_71289": 35.54,
      "m_x_5_71290": 35.38,
      "m_x_5_71291": 18.38,
      "m_x_5_71294": 299.97,
      "m_x_5_71295": 400.93,
      "m_x_5_71296": 300,
      "m_x_5_71297": 188.19,
      "m_x_5_71298": 42.26,
      "m_x_5_71299": 800,
      "m_x_5_71300": 6.48,
      "m_x_5_89316": 1218.92,
      "m_x_5_89318": 1249.88,
      "m_x_5_89361": 39.99,
      "m_x_5_89362": 47.23,
      "m_x_5_89363": 46.02,
      "m_x_5_89364": 77.03,
      "m_x_5_89365": 350.65,
      "m_x_8_618": 366.66,
      "m_x_8_616": 400.11,
      "m_x_8_617": 388,
      "m_x_8_615": 398.99,
      "m_x_5_3810": 45.38,
      "m_x_8_25": 16.43,
      "m_x_8_21": 0.97,
      "m_x_5_3782": 1.22,
      "m_x_5_2433": 3.8,
      "m_x_8_621": 400,
      "m_x_8_625": 299,
      "m_x_8_22": 10,
      "m_x_8_23": 5.34,
      "m_x_8_28": 0.01,
      "m_x_8_626": 340.52,
      "m_x_8_627": 382.35,
      "m_x_5_2467": 12.27,
      "m_x_8_30": 14.07,
      "m_x_8_37": 69.99,
      "m_x_8_38": 22.2,
      "m_x_5_5245": 50.49,
      "m_x_5_5246": 50.11,
      "m_x_5_6077": 1,
      "m_x_8_31": 1.06,
      "m_x_8_69": 80.41,
      "m_x_8_70": 100.73,
      "m_x_5_22145": 71.09,
      "m_x_5_22917": 98.18,
      "m_x_5_22981": 149.67,
      "m_x_5_31252": 159.95,
      "m_x_5_31254": 188.13,
      "m_x_5_71193": 1471.82,
      "m_x_5_71194": 1850,
      "m_x_5_71195": 1545.03,
      "m_x_5_71196": 1079.56,
      "m_x_5_71198": 1355.86,
      "m_x_5_71199": 1170.8,
      "m_x_5_71200": 1844.88,
      "m_x_5_71201": 1243.09,
      "m_x_5_71202": 1084.06,
      "m_x_5_71203": 1905.55,
      "m_x_5_71204": 1270.42,
      "m_x_5_71205": 1162,
      "m_x_5_71206": 1890.65,
      "m_x_5_71207": 1400.32,
      "m_x_5_71211": 1700.62,
      "m_x_5_71212": 1900.91,
      "m_x_5_71213": 1500,
      "m_x_5_71214": 1140.14,
      "m_x_5_71215": 1900.1,
      "m_x_5_71216": 298.7,
      "m_x_5_71218": 498.51,
      "m_x_5_71219": 299.32,
      "m_x_5_71220": 299.86,
      "m_x_5_71221": 299.56,
      "m_x_5_71222": 313.54,
      "m_x_5_71223": 281.99,
      "m_x_5_71224": 295,
      "m_x_5_71225": 296,
      "m_x_5_71226": 254,
      "m_x_5_71227": 337.84,
      "m_x_5_71228": 298,
      "m_x_5_71229": 229.97,
      "m_x_5_71230": 398.29,
      "m_x_5_71231": 272.4,
      "m_x_5_71235": 250,
      "m_x_5_71237": 290.99,
      "m_x_5_71239": 313.98,
      "m_x_5_89461": 1000.33,
      "m_x_5_89462": 1418.66,
      "m_x_5_89463": 787,
      "m_x_5_89464": 746.99,
      "m_x_5_89465": 1379.1,
      "m_x_5_89466": 659.36,
      "m_x_5_89467": 991,
      "m_x_5_89468": 1054.58,
      "m_x_5_89469": 786.21,
      "m_x_5_89470": 1077.49,
      "m_x_5_89471": 1260.53,
      "m_x_5_89472": 998.24,
      "m_x_5_89473": 1138,
      "m_x_5_90289": 300.33,
      "m_x_5_31099": 69.97,
      "m_x_5_31103": 10,
      "m_x_5_31104": 35.35,
      "m_x_5_31105": 69.5,
      "m_x_5_31106": 65.75,
      "m_x_5_31108": 151,
      "m_x_5_40538": 54.99,
      "m_x_5_71242": 115.03,
      "m_x_5_71243": 81.69,
      "m_x_5_71244": 85.99,
      "m_x_5_71245": 65.73,
      "m_x_5_71246": 81.03,
      "m_x_5_71247": 80.06,
      "m_x_5_71248": 80.08,
      "m_x_5_71249": 399.99,
      "m_x_5_71250": 28.94,
      "m_x_5_71251": 23.3,
      "m_x_5_71252": 32.18,
      "m_x_5_71253": 60,
      "m_x_5_71254": 22.87,
      "m_x_5_71255": 59.94,
      "m_x_5_71256": 61,
      "m_x_5_71257": 56.75,
      "m_x_5_71259": 110.69,
      "m_x_5_71260": 95.86,
      "m_x_5_71261": 89.43,
      "m_x_5_71262": 89.15,
      "m_x_5_71263": 43,
      "m_x_5_71264": 29,
      "m_x_5_71265": 23.26,
      "m_x_5_89341": 49.8,
      "m_x_5_89342": 46.51,
      "m_x_5_89343": 63.85,
      "m_x_5_89344": 64.25,
      "m_x_5_89345": 43.02,
      "m_x_5_89724": 174.88,
      "m_x_5_2589": 13.99,
      "m_x_5_2631": 10.5,
      "m_x_8_629": 110.01,
      "m_x_8_630": 280.35,
      "m_x_8_631": 378,
      "m_x_5_2189": 9.26,
      "m_x_5_2594": 0.9,
      "m_x_5_2603": 4.13,
      "m_x_8_633": 280.49,
      "m_x_8_635": 269.93,
      "m_x_8_17544": 1308.57,
      "m_x_8_17545": 1003.78,
      "m_x_5_5044": 2.05,
      "m_x_8_17547": 1870.15,
      "m_x_5_6024": 1,
      "m_x_5_6076": 0.1,
      "m_x_5_6247": 0.8,
      "m_x_5_6248": 0.99,
      "m_x_5_10028": 58.01,
      "m_x_5_31141": 345.46,
      "m_x_5_31143": 140.5,
      "m_x_5_40539": 52.13,
      "m_x_5_71129": 97.95,
      "m_x_5_71130": 97.04,
      "m_x_5_71131": 119,
      "m_x_5_71132": 244,
      "m_x_5_71133": 1199.68,
      "m_x_5_71134": 2085.7,
      "m_x_5_71135": 1845,
      "m_x_5_71136": 1277.84,
      "m_x_5_71138": 1482,
      "m_x_5_71139": 1550.81,
      "m_x_5_71140": 1904.01,
      "m_x_5_71141": 1588,
      "m_x_5_71143": 1980.1,
      "m_x_5_71144": 1656,
      "m_x_5_71145": 1100.74,
      "m_x_5_71146": 2093.76,
      "m_x_5_71147": 1699.91,
      "m_x_5_71148": 1256.06,
      "m_x_5_71149": 2296,
      "m_x_5_71150": 1200.97,
      "m_x_5_71151": 1349.77,
      "m_x_5_71152": 2299.51,
      "m_x_5_71153": 1588.46,
      "m_x_5_71159": 1388.53,
      "m_x_5_71160": 1199.66,
      "m_x_5_71163": 398.83,
      "m_x_5_71164": 296.2,
      "m_x_5_71166": 295,
      "m_x_5_71167": 298.33,
      "m_x_5_71168": 247.09,
      "m_x_5_71169": 688.13,
      "m_x_5_71170": 290.81,
      "m_x_5_71171": 297.34,
      "m_x_5_71172": 285,
      "m_x_5_71173": 293.61,
      "m_x_5_71174": 298.71,
      "m_x_5_71175": 385.1,
      "m_x_5_71176": 380,
      "m_x_5_71181": 231,
      "m_x_5_71182": 232,
      "m_x_5_71183": 300.03,
      "m_x_5_71184": 299.37,
      "m_x_5_71185": 233.52,
      "m_x_5_71187": 688.62,
      "m_x_5_71189": 51.35,
      "m_x_5_71190": 29.65,
      "m_x_5_71191": 43.48,
      "m_x_5_89415": 875.59,
      "m_x_5_89416": 757,
      "m_x_5_89417": 689,
      "m_x_5_89418": 681.13,
      "m_x_5_89419": 985,
      "m_x_5_89420": 877,
      "m_x_5_89421": 760.54,
      "m_x_5_89422": 777.2,
      "m_x_5_89423": 796.51,
      "m_x_5_89424": 1092.6,
      "m_x_5_89425": 838.26,
      "m_x_5_89429": 1333.8,
      "m_x_5_89430": 1300.94,
      "m_x_5_89431": 996.66,
      "m_x_10_171": 3000,
      "m_x_10_172": 3900,
      "m_x_5_35004": 3.47,
      "m_x_5_35005": 2.95,
      "m_x_5_35006": 3.2,
      "m_x_5_35007": 2.97,
      "m_x_10_151": 3008.45,
      "m_x_10_155": 3728.83,
      "m_x_10_156": 700,
      "m_x_10_160": 3389.15,
      "m_x_10_161": 2222.93,
      "m_x_10_163": 62.52,
      "m_x_10_165": 3222.22,
      "m_x_10_166": 2276.66,
      "m_x_10_168": 3399.26,
      "m_x_10_96": 80.51,
      "m_x_10_97": 89.55,
      "m_x_10_98": 148.76,
      "m_x_10_100": 94.73,
      "m_x_10_104": 283.12,
      "m_x_10_105": 110,
      "m_x_10_106": 66.08,
      "m_x_10_107": 179,
      "m_x_10_108": 240,
      "m_x_10_109": 79.76,
      "m_x_5_35771": 696.93,
      "m_x_5_35773": 400,
      "m_x_5_35774": 813.69,
      "m_x_5_35775": 200,
      "m_x_10_132": 2496.71,
      "m_x_10_133": 133.15,
      "m_x_10_134": 334.13,
      "m_x_10_135": 1800.31,
      "m_x_10_139": 299.93,
      "m_x_10_146": 1500.83,
      "m_x_10_148": 6.46,
      "m_x_10_111": 80.31,
      "m_x_10_113": 11.64,
      "m_x_10_116": 1620.5,
      "m_x_10_120": 140.42,
      "m_x_10_122": 190,
      "m_x_10_124": 1300.33,
      "m_x_10_125": 1391.33,
      "m_x_10_126": 3140.45,
      "m_x_10_127": 1327.33,
      "m_x_10_128": 3371.43,
      "m_x_10_129": 3145.45,
      "m_x_10_436": 3976.52,
      "m_x_10_447": 2293.32,
      "m_x_10_450": 3575.11,
      "m_x_10_471": 2290.41,
      "m_x_5_38127": 555.9,
      "m_x_5_38373": 2338.69,
      "m_x_5_38374": 1254.86,
      "m_x_5_38927": 4.3,
      "m_x_10_671": 550.23,
      "m_x_10_672": 2157.51,
      "m_x_10_673": 400.16,
      "m_x_10_674": 1418.55,
      "m_x_10_676": 819.99,
      "m_x_10_678": 3222.42,
      "m_x_10_680": 1266.71,
      "m_x_10_681": 388.84,
      "m_x_10_683": 1222.9,
      "m_x_10_685": 3360,
      "m_x_10_686": 940.42,
      "m_x_10_1082": 485,
      "m_x_10_1083": 510,
      "m_x_10_1085": 1018.31,
      "m_x_10_1086": 600,
      "m_x_10_1087": 600.32,
      "m_x_10_1088": 587.11,
      "m_x_10_1090": 3385.55,
      "m_x_10_1277": 355,
      "m_x_10_1278": 355,
      "m_x_10_1279": 355,
      "m_x_10_1280": 355,
      "m_x_10_687": 1795.77,
      "m_x_10_944": 370.05,
      "m_x_10_950": 228,
      "m_x_10_952": 3297.23,
      "m_x_10_953": 2299.21,
      "m_x_10_955": 999.99,
      "m_x_10_956": 888,
      "m_x_10_1570": 440.01,
      "m_x_10_1571": 926.61,
      "m_x_10_1572": 1040.31,
      "m_x_10_1573": 662.82,
      "m_x_10_1574": 400,
      "m_x_10_1576": 499.24,
      "m_x_10_1577": 499.99,
      "m_x_10_1578": 499.98,
      "m_x_10_1587": 399,
      "m_x_10_1606": 3380,
      "m_x_10_1607": 3201.12,
      "m_x_10_1772": 2666.43,
      "m_x_10_1773": 2221.01,
      "m_x_10_1774": 1255.83,
      "m_x_10_1775": 2152.66,
      "m_x_10_1776": 3900.33,
      "m_x_10_1282": 499.99,
      "m_x_10_1283": 499.99,
      "m_x_10_1284": 499.99,
      "m_x_10_1285": 499.99,
      "m_x_10_1286": 499.88,
      "m_x_10_1477": 487.99,
      "m_x_10_1453": 399,
      "m_x_10_1454": 27.25,
      "m_x_10_1455": 38.55,
      "m_x_10_1456": 28.98,
      "m_x_10_1457": 65.99,
      "m_x_10_1458": 27,
      "m_x_10_1459": 2219.22,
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
      "m_x_10_2230": 255.23,
      "m_x_10_2231": 266.23,
      "m_x_10_2232": 245.22,
      "m_x_10_1780": 485.45,
      "m_x_10_1879": 1553.32,
      "m_x_10_1895": 121.66,
      "m_x_10_1896": 90.23,
      "m_x_10_1897": 74.91,
      "m_x_10_1898": 122.11,
      "m_x_10_1881": 1300.45,
      "m_x_10_2029": 3100.13,
      "m_x_10_2030": 3398.66,
      "m_x_10_2031": 694.55,
      "m_x_10_2032": 397.73,
      "m_x_10_2033": 399.99,
      "m_x_10_2035": 1300.55,
      "m_x_10_2233": 288.55,
      "m_x_10_2234": 252.42,
      "m_x_10_2235": 245.62,
      "m_x_10_2236": 254.32,
      "m_x_10_2237": 249.11,
      "m_x_10_2238": 200.62,
      "m_x_10_2242": 2561,
      "m_x_10_2243": 2565.51,
      "m_x_10_2244": 2566.45,
      "m_x_5_87875": 450,
      "m_x_5_87874": 700.91,
      "m_x_5_87873": 447.73,
      "m_x_5_87872": 599.93,
      "m_x_5_87871": 409.99,
      "m_x_5_87870": 380.99,
      "m_x_5_87867": 500.01,
      "m_x_5_87865": 429.63,
      "m_x_5_87864": 550.45,
      "m_x_5_87863": 644.53,
      "m_x_5_87862": 580.2,
      "m_x_5_87861": 500,
      "m_x_5_87860": 600.66,
      "m_x_5_87857": 500,
      "m_x_5_87855": 500,
      "m_x_5_87851": 580.61,
      "m_x_5_87850": 545.55,
      "m_x_5_87848": 580.53,
      "m_x_5_87845": 400.48,
      "m_x_5_87843": 580.1,
      "m_x_5_87841": 639.18,
      "m_x_5_87840": 900,
      "m_x_5_87836": 800.58,
      "m_x_5_87835": 800.4,
      "m_x_5_87834": 600.05,
      "m_x_5_87833": 601.55,
      "m_x_5_87832": 697.43,
      "m_x_5_87831": 958.28,
      "m_x_5_87822": 399.48,
      "m_x_5_87820": 500.21,
      "m_x_5_87819": 700.64,
      "m_x_5_87818": 560.33,
      "m_x_5_87816": 486.1,
      "m_x_5_87815": 580.86,
      "m_x_5_87813": 800,
      "m_x_5_87810": 580,
      "m_x_5_87809": 796,
      "m_x_5_87808": 953.98,
      "m_x_5_87806": 520,
      "m_x_5_87805": 524.18,
      "m_x_5_87804": 693,
      "m_x_5_90212": 152.38,
      "m_x_5_31983": 0.69,
      "m_x_5_1830": 12.7,
      "m_x_5_31975": 0.58,
      "m_x_5_1832": 9995,
      "m_x_5_31979": 0.5,
      "m_x_5_31971": 0.69,
      "m_x_5_32007": 0.66,
      "m_x_5_32008": 5,
      "m_x_5_32010": 1.14,
      "m_x_5_32011": 0.66,
      "m_x_5_31980": 0.32,
      "m_x_5_31982": 0.66,
      "m_x_5_34184": 2.9,
      "m_x_5_39235": 4.12,
      "m_x_5_41556": 8,
      "m_x_5_47758": 1.91,
      "m_x_5_50736": 15,
      "m_x_5_54059": 1.96,
      "m_x_5_78164": 9.77,
      "m_x_5_85795": 1500.5,
      "m_x_5_40562": 50,
      "m_x_5_6250": 0.69,
      "m_x_5_6251": 0.89,
      "m_x_5_35780": 11.11,
      "m_x_5_2871": 2.99,
      "m_x_5_3573": 0.2,
      "m_x_5_3843": 2.97,
      "m_x_5_3574": 2.19
    },
    "s_pozhenzi": {
      "dimai": 28900.01,
      "fengwangjiang": 150.27,
      "shoupijiao": 50.31,
      "qicaixian": 105.46,
      "bairanxian": 3.26,
      "m_m_5_30852": 18,
      "m_m_5_30853": 111,
      "m_m_5_30828": 3.69,
      "m_m_5_32000": 0.6,
      "guajian_bei": 51.11,
      "baihua_bu": 77.26,
      "guajian_yao": 64.23,
      "shuran_bu": 74.71,
      "shuran_bag": 9.99,
      "m_m_5_10173": 33.87,
      "jinfeng_bag": 6000,
      "wuseshi": 114.44,
      "m_m_5_30856": 16.7,
      "m_m_5_30855": 165.31,
      "geyin_zhang": 75.54,
      "m_m_5_89298": 21.9,
      "m_m_5_30679": 17.14,
      "m_m_5_30847": 10.63,
      "m_m_5_30846": 1.83,
      "yinsi_duan": 96.07,
      "m_m_5_30848": 18.99,
      "m_m_5_30850": 100,
      "m_m_5_30845": 105.4,
      "m_m_5_31397": 2.76,
      "m_m_5_89435": 3500.06,
      "m_m_5_31253": 150.5,
      "m_m_5_30844": 0.2,
      "m_m_5_90210": 66,
      "m_m_5_30873": 11,
      "shanshui_juan": 199.14,
      "m_m_5_3779": 4.52,
      "m_m_8_36148": 795.02,
      "m_m_5_89474": 1480.2,
      "m_m_5_3820": 9,
      "m_m_5_30827": 1.46,
      "m_m_5_89970": 119.61,
      "m_m_5_32014": 292,
      "m_m_5_31978": 1.48,
      "m_m_5_31985": 10,
      "lucai": 15.99,
      "m_m_5_1831": 29.98,
      "m_m_5_31973": 0.95,
      "m_m_5_30849": 6.1,
      "m_m_5_71293": 28.56,
      "m_m_5_30826": 0.33,
      "m_m_5_30825": 0.01,
      "m_m_5_89171": 25.24,
      "m_m_5_31974": 2.6,
      "m_m_5_31968": 0.53,
      "m_m_5_71292": 27.23,
      "m_m_5_30824": 0.19,
      "m_m_5_30823": 0.5,
      "m_m_5_71277": 35.73,
      "m_m_5_89315": 888,
      "m_m_5_89969": 74,
      "m_m_5_31976": 0.79,
      "m_m_5_89971": 101,
      "lushui": 15.44,
      "m_m_5_30875": 0.3,
      "m_m_5_30843": 0.44,
      "m_m_5_30874": 20.35,
      "m_m_5_30842": 0.25,
      "m_m_5_5270": 0.46,
      "m_m_5_31970": 0.7,
      "m_m_5_5269": 0.02,
      "m_m_5_31977": 0.5,
      "m_m_5_31013": 128.77,
      "gancao": 4.45,
      "m_m_5_31012": 224.16,
      "m_m_5_89304": 1900,
      "m_m_5_26057": 999,
      "m_m_5_26231": 2,
      "m_m_5_89352": 261,
      "m_m_5_89350": 260,
      "m_m_5_71269": 80.08,
      "m_m_5_89346": 315.34,
      "m_m_5_89167": 20.66,
      "m_m_5_89348": 113,
      "m_m_5_71285": 99.89,
      "m_m_5_30836": 1,
      "m_m_5_30832": 4.95,
      "m_m_5_30833": 4.88,
      "m_m_5_89324": 63.8,
      "m_m_5_30831": 1.28,
      "m_m_5_89973": 90.21,
      "m_m_5_71240": 95.25,
      "m_m_5_71266": 34.94,
      "m_m_5_30838": 1.85,
      "shanhu": 4.7,
      "m_m_5_6646": 4.54,
      "m_m_5_30835": 4,
      "m_m_5_89974": 42.2,
      "m_m_5_71267": 54.97,
      "m_m_5_90029": 226.64,
      "m_m_5_89168": 19.92,
      "yaoyin": 86.97,
      "m_m_5_89322": 472.39,
      "shaoyao": 4.96,
      "m_m_5_90206": 88.9,
      "m_m_5_30834": 4.67,
      "m_m_5_31998": 1.82,
      "m_m_5_89328": 556,
      "m_m_5_89340": 62.9,
      "m_m_5_89325": 555.87,
      "m_m_5_71258": 120.18,
      "m_m_5_89327": 56.84,
      "m_m_5_89966": 100,
      "m_m_5_10176": 4.53,
      "m_m_5_31991": 0.74,
      "m_m_5_89968": 65.54,
      "m_m_5_89376": 123.45,
      "m_m_5_89965": 69.8,
      "m_m_5_31992": 0.98,
      "m_m_5_89963": 60,
      "m_m_5_71192": 20.57,
      "m_m_5_89962": 40,
      "m_m_5_31139": 4607.99,
      "m_m_5_89964": 68.54,
      "m_m_5_10027": 55.21,
      "m_m_5_89961": 60,
      "tiekuang": 3.51,
      "m_m_5_30676": 3.33,
      "m_m_5_30678": 2.16,
      "m_m_5_30674": 3.18,
      "m_m_5_30675": 4.4,
      "m_m_5_89967": 68.63,
      "m_m_5_6246": 0.08,
      "m_m_5_30841": 2.56,
      "m_m_5_90032": 2500,
      "m_m_8_632": 1666.66,
      "m_m_5_90353": 1500.41,
      "m_m_5_6066": 0.01,
      "muban": 31.75,
      "muliao": 4.99,
      "m_m_5_35703": 0.95,
      "qiwuling": 38.12,
      "m_m_5_35716": 11.93,
      "m_m_5_35715": 15.35,
      "zhuzi": 4.06,
      "m_m_5_35567": 3.01,
      "m_m_5_35704": 4,
      "m_m_5_35714": 25.99,
      "m_m_5_35713": 25.55,
      "m_m_10_948": 999.88,
      "m_m_10_93": 120.5,
      "m_m_5_35717": 1.41,
      "m_m_5_52337": 1499.32,
      "m_m_5_35772": 997.95,
      "m_m_5_87917": 250.03,
      "m_m_5_87881": 7400,
      "zasui": 0.5,
      "g_5_30681": 2.01,
      "g_5_30680": 0.54,
      "m_x_5_89353": 254.14,
      "m_x_5_89359": 800,
      "m_x_5_89305": 2250,
      "m_x_5_89349": 340.61,
      "m_x_5_89355": 1078.32,
      "m_x_5_89351": 284.73,
      "m_x_5_89436": 4998.73,
      "m_x_5_89438": 4499.46,
      "m_x_5_89439": 3994.29,
      "m_x_5_89440": 3992.43,
      "m_x_5_89454": 19996.92,
      "m_x_5_89441": 3099.99,
      "m_x_5_89455": 23899.87,
      "m_x_5_89445": 4527.73,
      "m_x_5_89329": 615.32,
      "m_x_5_89335": 1300.5,
      "m_x_5_89330": 471.65,
      "m_x_5_89331": 355.2,
      "m_x_5_89337": 1996.57,
      "m_x_5_89368": 416.38,
      "m_x_5_89372": 1797.88,
      "m_x_5_89369": 730.67,
      "m_x_5_90436": 53,
      "m_x_5_89379": 3288.98,
      "m_x_5_89397": 21993.02,
      "m_x_5_89380": 5162.99,
      "m_x_5_90437": 88,
      "m_x_5_89383": 5498.31,
      "m_x_5_89384": 4999.12,
      "m_x_5_89385": 3318.5,
      "m_x_5_89386": 4100.09,
      "m_x_5_89404": 22228.2,
      "m_x_5_89388": 4177.57,
      "m_x_5_89406": 23699.35,
      "m_x_5_89389": 3885.7,
      "m_x_5_89407": 22898,
      "m_x_5_89390": 3390.23,
      "m_x_5_89391": 3595.07,
      "m_x_5_89392": 3994.8,
      "m_x_5_89393": 5999.96,
      "m_x_5_89394": 5101,
      "m_x_5_89396": 4499.99,
      "m_x_5_89317": 500,
      "m_x_10_2241": 1999.29,
      "m_x_5_89320": 317.74,
      "m_x_5_89426": 1500,
      "m_x_5_89427": 1000.3,
      "m_x_5_89310": 11998,
      "m_x_5_89347": 1999.78,
      "m_x_5_89356": 764.91,
      "m_x_5_89358": 1888,
      "m_x_5_89326": 1500.8,
      "m_x_5_89334": 2645.22,
      "m_x_5_89338": 2101,
      "m_x_5_26232": 1.68,
      "m_x_5_5232": 1.12,
      "m_x_5_5231": 1.1,
      "m_x_5_5230": 1.08,
      "m_x_5_5229": 1.01,
      "m_x_5_31050": 25.8,
      "m_x_5_2299": 13000,
      "m_x_5_31057": 199,
      "m_x_5_31059": 50,
      "m_x_5_71268": 99.27,
      "m_x_5_71270": 66,
      "m_x_5_2302": 497.31,
      "m_x_5_71271": 111.86,
      "m_x_5_71272": 80.29,
      "m_x_5_71273": 82.18,
      "m_x_5_71274": 85.9,
      "m_x_5_71275": 80.08,
      "m_x_5_71276": 70.45,
      "m_x_5_71278": 25.46,
      "m_x_5_71279": 44.8,
      "m_x_5_71280": 30.1,
      "m_x_5_3485": 85,
      "m_x_5_71283": 30.09,
      "m_x_5_71284": 80,
      "m_x_5_71286": 120.01,
      "m_x_5_71287": 80.07,
      "m_x_5_71288": 84.91,
      "m_x_5_71290": 33.43,
      "m_x_5_71294": 700.06,
      "m_x_5_71295": 310.95,
      "m_x_5_71296": 407,
      "m_x_5_71297": 145.33,
      "m_x_5_71298": 45.04,
      "m_x_5_71300": 38.88,
      "m_x_5_89316": 1322,
      "m_x_5_89318": 1479.47,
      "m_x_5_89361": 56.44,
      "m_x_5_89362": 65.66,
      "m_x_5_89363": 76.6,
      "m_x_5_89364": 105.54,
      "m_x_5_89365": 160.25,
      "m_x_5_89366": 267,
      "m_x_8_618": 1666.66,
      "m_x_8_616": 300.84,
      "m_x_5_3810": 56.84,
      "m_x_8_23": 36.18,
      "m_x_8_24": 1,
      "m_x_5_2467": 60.74,
      "m_x_8_37": 16.88,
      "m_x_5_5245": 179.92,
      "m_x_5_5246": 179.96,
      "m_x_5_6077": 8,
      "m_x_8_31": 1.45,
      "m_x_8_69": 70,
      "m_x_8_70": 117.74,
      "m_x_5_22145": 60.71,
      "m_x_5_22917": 199.99,
      "m_x_5_22981": 188.05,
      "m_x_5_31252": 144.5,
      "m_x_5_31254": 666.38,
      "m_x_5_71193": 1109.98,
      "m_x_5_71196": 999.68,
      "m_x_5_71198": 1187,
      "m_x_5_71199": 1220.97,
      "m_x_5_71200": 1813.92,
      "m_x_5_71201": 1488.88,
      "m_x_5_71202": 1189.97,
      "m_x_5_71203": 2099.94,
      "m_x_5_71204": 1293.3,
      "m_x_5_71205": 1611.33,
      "m_x_5_71206": 1929.6,
      "m_x_5_71214": 1020.91,
      "m_x_5_71219": 321.56,
      "m_x_5_71221": 333.32,
      "m_x_5_71222": 677.74,
      "m_x_5_71224": 416.38,
      "m_x_5_71228": 471.72,
      "m_x_5_71229": 395.74,
      "m_x_5_71230": 999.94,
      "m_x_5_71231": 800.93,
      "m_x_5_71239": 760.11,
      "m_x_5_89461": 848.63,
      "m_x_5_89462": 850.89,
      "m_x_5_89463": 800.62,
      "m_x_5_89464": 745.54,
      "m_x_5_89465": 880.99,
      "m_x_5_89466": 630.8,
      "m_x_5_89467": 865.3,
      "m_x_5_89468": 939.57,
      "m_x_5_89469": 961.83,
      "m_x_5_89470": 870.91,
      "m_x_5_89471": 1234.08,
      "m_x_5_89472": 816.82,
      "m_x_5_89473": 1276.52,
      "m_x_5_90289": 530.17,
      "m_x_5_31099": 158.9,
      "m_x_5_31103": 9.95,
      "m_x_5_31104": 79,
      "m_x_5_31105": 79.78,
      "m_x_5_31106": 18.76,
      "m_x_5_31108": 153.86,
      "m_x_5_40538": 88.9,
      "m_x_5_71242": 80,
      "m_x_5_71243": 86.23,
      "m_x_5_71245": 120.13,
      "m_x_5_71246": 98.23,
      "m_x_5_71247": 92.09,
      "m_x_5_71248": 87.56,
      "m_x_5_71249": 83.08,
      "m_x_5_71250": 28.63,
      "m_x_5_71251": 49.14,
      "m_x_5_71252": 30.73,
      "m_x_5_71253": 50,
      "m_x_5_71254": 50,
      "m_x_5_71255": 42.92,
      "m_x_5_71256": 80.6,
      "m_x_5_71259": 80.07,
      "m_x_5_71260": 80.08,
      "m_x_5_71261": 80.07,
      "m_x_5_71262": 115.55,
      "m_x_5_89341": 84,
      "m_x_5_89342": 60,
      "m_x_5_89343": 64.77,
      "m_x_5_89344": 139.42,
      "m_x_5_89724": 819.37,
      "m_x_8_630": 553.06,
      "m_x_5_2189": 8.6,
      "m_x_5_2603": 9,
      "m_x_8_633": 986,
      "m_x_8_635": 333.12,
      "m_x_5_6073": 0.51,
      "m_x_5_6247": 0.59,
      "m_x_5_6248": 1.29,
      "m_x_5_10028": 59.5,
      "m_x_5_31140": 188.85,
      "m_x_5_31141": 699.99,
      "m_x_5_31142": 674.77,
      "m_x_5_31143": 684.52,
      "m_x_5_71129": 98,
      "m_x_5_71130": 100.57,
      "m_x_5_71131": 100,
      "m_x_5_71132": 220,
      "m_x_5_71133": 1205.66,
      "m_x_5_71134": 2087.9,
      "m_x_5_71135": 1749.05,
      "m_x_5_71139": 2000.71,
      "m_x_5_71140": 1799.41,
      "m_x_5_71141": 1752.08,
      "m_x_5_71143": 2050.05,
      "m_x_5_71144": 1600.46,
      "m_x_5_71145": 1174.95,
      "m_x_5_71146": 1948.26,
      "m_x_5_71147": 1742.54,
      "m_x_5_71148": 1387.34,
      "m_x_5_71149": 2104.31,
      "m_x_5_71150": 1365.8,
      "m_x_5_71151": 1591.82,
      "m_x_5_71160": 1161.36,
      "m_x_5_71162": 688.65,
      "m_x_5_71166": 999.9,
      "m_x_5_71168": 351,
      "m_x_5_71173": 300.35,
      "m_x_5_71174": 383.81,
      "m_x_5_71176": 699.85,
      "m_x_5_71179": 448.88,
      "m_x_5_71184": 483.58,
      "m_x_5_71185": 486.47,
      "m_x_5_71189": 37.8,
      "m_x_5_71190": 24,
      "m_x_5_71191": 28.82,
      "m_x_5_54537": 55.6,
      "m_x_5_89415": 900,
      "m_x_5_89416": 942.25,
      "m_x_5_89417": 874.45,
      "m_x_5_89418": 745.93,
      "m_x_5_89419": 999.98,
      "m_x_5_89420": 988.99,
      "m_x_5_89421": 799.87,
      "m_x_5_89422": 697.98,
      "m_x_5_89423": 766,
      "m_x_5_89424": 892.21,
      "m_x_5_89425": 996.06,
      "m_x_5_89429": 1608.7,
      "m_x_5_89430": 999.17,
      "m_x_5_89431": 990.87,
      "m_x_5_90213": 8.82,
      "m_x_5_35004": 3.11,
      "m_x_5_35005": 5.88,
      "m_x_5_35006": 1.9,
      "m_x_5_35007": 1.88,
      "m_x_10_151": 2158.4,
      "m_x_10_153": 903.74,
      "m_x_10_154": 1294,
      "m_x_10_155": 1888.88,
      "m_x_10_156": 888,
      "m_x_10_161": 1888.99,
      "m_x_10_162": 4442.25,
      "m_x_10_168": 2452.48,
      "m_x_10_97": 477.88,
      "m_x_10_105": 100,
      "m_x_10_106": 444.54,
      "m_x_5_35771": 749.41,
      "m_x_5_35773": 188,
      "m_x_5_35774": 899.85,
      "m_x_10_134": 800.88,
      "m_x_10_135": 1388.88,
      "m_x_10_140": 1000.88,
      "m_x_10_117": 2137.88,
      "m_x_10_433": 999.88,
      "m_x_10_434": 999.99,
      "m_x_10_504": 1548.88,
      "m_x_5_38127": 1666.66,
      "m_x_5_38373": 2215.57,
      "m_x_5_38374": 1197.3,
      "m_x_5_38927": 5.17,
      "m_x_10_671": 887.49,
      "m_x_10_683": 1499.99,
      "m_x_10_1082": 888,
      "m_x_10_1083": 2600.26,
      "m_x_10_1084": 888,
      "m_x_10_949": 800.99,
      "m_x_10_1573": 999.99,
      "m_x_10_1574": 399.99,
      "m_x_10_1575": 599.99,
      "m_x_10_1576": 588.88,
      "m_x_10_1577": 399.99,
      "m_x_10_1578": 397.89,
      "m_x_10_1587": 999.97,
      "m_x_10_1453": 1299,
      "m_x_10_1454": 48.85,
      "m_x_10_1455": 50,
      "m_x_10_1456": 49.92,
      "m_x_10_1457": 54.1,
      "m_x_10_1458": 35,
      "m_x_10_2097": 1500.1,
      "m_x_10_2098": 2000.65,
      "m_x_10_2099": 1600.02,
      "m_x_10_2102": 400.7,
      "m_x_10_2103": 425.26,
      "m_x_10_2106": 415.69,
      "m_x_10_2107": 424.85,
      "m_x_10_2230": 374.13,
      "m_x_10_2231": 250,
      "m_x_10_1897": 350.04,
      "m_x_10_1898": 235.72,
      "m_x_10_2033": 999.99,
      "m_x_10_2234": 250,
      "m_x_10_2236": 230.85,
      "m_x_10_2237": 308.15,
      "m_x_10_2238": 495.26,
      "m_x_10_2242": 1998.29,
      "m_x_10_2243": 1998.29,
      "m_x_10_2244": 1999.29,
      "m_x_5_87873": 600,
      "m_x_5_87871": 888.66,
      "m_x_5_87870": 388.86,
      "m_x_5_87862": 750,
      "m_x_5_90212": 300,
      "m_x_5_32010": 2.44,
      "m_x_5_34184": 9.89,
      "m_x_5_36491": 2.53,
      "m_x_5_54059": 1.34
    },
    "s_dielianhua": {
      "dimai": 26900,
      "fengwangjiang": 152.8,
      "shoupijiao": 56.57,
      "qicaixian": 89.88,
      "bairanxian": 3.78,
      "m_m_5_30852": 16.47,
      "m_m_5_30853": 115,
      "m_m_5_30828": 3.8,
      "m_m_5_89165": 10.64,
      "guajian_bei": 56.3,
      "baihua_bu": 76.44,
      "guajian_yao": 62.23,
      "shuran_bu": 79,
      "jinfeng_bag": 6666,
      "wuseshi": 100.5,
      "m_m_5_30856": 16.31,
      "m_m_5_30855": 152.92,
      "geyin_zhang": 150.6,
      "m_m_5_89298": 20.45,
      "m_m_5_30679": 16.05,
      "m_m_5_30847": 11.19,
      "m_m_5_30846": 1.52,
      "yinsi_duan": 88.79,
      "m_m_5_30848": 19.31,
      "m_m_5_30850": 100.77,
      "m_m_5_30845": 106.27,
      "m_m_5_31253": 100.6,
      "m_m_5_30844": 0.14,
      "m_m_5_30873": 11.24,
      "m_m_5_90205": 15.99,
      "shanshui_juan": 200.58,
      "m_m_8_36148": 887,
      "m_m_5_89475": 1574.28,
      "m_m_5_30827": 1.53,
      "m_m_5_89970": 100.66,
      "m_m_5_32014": 128.99,
      "m_m_5_31978": 0.66,
      "m_m_5_31985": 1.68,
      "lucai": 15,
      "m_m_5_1831": 14.99,
      "m_m_5_31973": 0.68,
      "m_m_5_30849": 6,
      "m_m_5_89171": 10.79,
      "m_m_5_31974": 0.65,
      "m_m_5_71292": 19.93,
      "m_m_5_30824": 0.49,
      "m_m_5_31967": 0.66,
      "m_m_5_71281": 22.63,
      "m_m_5_30823": 1,
      "m_m_5_31969": 0.65,
      "m_m_5_71277": 24.93,
      "m_m_5_89315": 996.99,
      "m_m_5_89969": 80.36,
      "m_m_5_31976": 0.64,
      "m_m_5_89303": 1990,
      "m_m_5_89971": 103.96,
      "lushui": 14,
      "m_m_5_30875": 0.56,
      "m_m_5_30829": 0.65,
      "m_m_5_30843": 0.3,
      "m_m_5_30874": 16,
      "m_m_5_30842": 0.57,
      "m_m_5_5270": 1,
      "m_m_5_31970": 0.67,
      "m_m_5_5269": 0.01,
      "m_m_5_31977": 0.6,
      "m_m_5_31013": 114.32,
      "gancao": 3.2,
      "m_m_5_31012": 199,
      "m_m_5_89172": 22.29,
      "m_m_5_89304": 2065,
      "m_m_5_26057": 2800,
      "m_m_5_26231": 3.13,
      "m_m_5_89352": 324.04,
      "m_m_5_89350": 294.2,
      "m_m_5_71269": 80.04,
      "m_m_5_89346": 419.19,
      "m_m_5_89348": 150.62,
      "m_m_5_71285": 76.58,
      "m_m_5_30836": 3.99,
      "m_m_5_30832": 2.68,
      "m_m_5_30833": 2.2,
      "m_m_5_89324": 61.78,
      "m_m_5_30831": 2.9,
      "m_m_5_89973": 104.36,
      "m_m_5_31996": 0.67,
      "m_m_5_71241": 7.49,
      "m_m_5_71240": 50.41,
      "m_m_5_31995": 0.67,
      "m_m_5_71266": 20,
      "m_m_5_30838": 1,
      "shanhu": 4.65,
      "m_m_5_6646": 1.93,
      "m_m_5_89333": 400.52,
      "m_m_5_30835": 2.87,
      "m_m_5_89974": 73.09,
      "m_m_5_6648": 3.2,
      "m_m_5_71267": 20.38,
      "yaoyin": 85.99,
      "m_m_5_31100": 69,
      "m_m_5_89322": 755,
      "shaoyao": 2.37,
      "m_m_5_90206": 136.66,
      "m_m_5_30834": 3.83,
      "m_m_5_89328": 413.64,
      "m_m_5_89332": 688.84,
      "m_m_5_89340": 51.55,
      "m_m_5_89325": 422.35,
      "m_m_5_71258": 40.26,
      "m_m_5_89327": 45.23,
      "m_m_5_89966": 65.54,
      "m_m_5_10176": 3.39,
      "m_m_5_89968": 75.23,
      "m_m_5_31993": 0.69,
      "m_m_5_89376": 176,
      "m_m_5_89965": 66.34,
      "m_m_5_31992": 0.68,
      "m_m_5_89963": 57.99,
      "m_m_5_31994": 0.68,
      "m_m_5_89962": 59.95,
      "m_m_5_31139": 5900.4,
      "m_m_5_89964": 68,
      "m_m_5_10027": 63.03,
      "m_m_5_89961": 56.4,
      "tiekuang": 3.31,
      "m_m_5_30676": 3.66,
      "m_m_5_30678": 2.48,
      "m_m_5_30674": 3.43,
      "m_m_5_30675": 3.99,
      "m_m_5_89967": 76.97,
      "m_m_5_6246": 0.07,
      "m_m_5_6249": 0.45,
      "m_m_5_30841": 3.92,
      "m_m_8_636": 79.88,
      "m_m_5_90353": 1600,
      "m_m_5_2578": 6.65,
      "muban": 36.88,
      "muliao": 5.76,
      "qiwuling": 25.41,
      "m_m_5_35716": 9.39,
      "m_m_5_35702": 0.67,
      "m_m_5_35715": 15.77,
      "zhuzi": 3.86,
      "m_m_5_35567": 3,
      "m_m_5_35704": 0.65,
      "m_m_5_35714": 27.99,
      "m_m_5_35701": 0.68,
      "m_m_5_35713": 26.96,
      "m_m_10_1778": 911.01,
      "m_m_10_2034": 1149,
      "m_m_5_35717": 1.65,
      "m_m_10_164": 199.99,
      "m_m_5_52337": 1750.65,
      "m_m_5_35772": 1198.72,
      "m_m_5_87917": 240.5,
      "m_m_5_87881": 10887.55,
      "zasui": 1.2,
      "g_5_30681": 0.5,
      "g_5_30680": 0.45,
      "m_x_5_89353": 494.43,
      "m_x_5_89305": 2333.33,
      "m_x_5_89349": 386.2,
      "m_x_5_89355": 777,
      "m_x_5_89351": 432.04,
      "m_x_5_89357": 1467.3,
      "m_x_5_89434": 4500.42,
      "m_x_5_89436": 3718,
      "m_x_5_89438": 3539.25,
      "m_x_5_89439": 2966.14,
      "m_x_5_89440": 3091,
      "m_x_5_89441": 3278.63,
      "m_x_5_89455": 15010.29,
      "m_x_5_89443": 3478.92,
      "m_x_5_89445": 2938.73,
      "m_x_5_89446": 2882.16,
      "m_x_5_89329": 531.38,
      "m_x_5_89335": 1469.7,
      "m_x_5_89336": 1875.76,
      "m_x_5_89331": 424.68,
      "m_x_5_89337": 1199.95,
      "m_x_5_89368": 504,
      "m_x_5_89372": 1529.18,
      "m_x_5_89369": 991.13,
      "m_x_5_90436": 54.54,
      "m_x_5_89379": 2793.9,
      "m_x_5_89397": 18900.11,
      "m_x_5_89380": 3514.18,
      "m_x_5_90437": 53.96,
      "m_x_5_89381": 5054.33,
      "m_x_5_89383": 4000.55,
      "m_x_5_89384": 3899.02,
      "m_x_5_89386": 3892.93,
      "m_x_5_89388": 2934.2,
      "m_x_5_89389": 3380.2,
      "m_x_5_89407": 19471,
      "m_x_5_89408": 14111,
      "m_x_5_89391": 3223,
      "m_x_5_89392": 2737.91,
      "m_x_5_89393": 3952.1,
      "m_x_5_89411": 18112.93,
      "m_x_5_89395": 4907.31,
      "m_x_5_89396": 3062.52,
      "m_x_10_2229": 599.99,
      "m_x_5_89317": 698.8,
      "m_x_10_2241": 1396.77,
      "m_x_5_89319": 55.33,
      "m_x_5_89320": 490.37,
      "m_x_5_89426": 920.41,
      "m_x_5_89427": 1370,
      "m_x_5_89428": 990.11,
      "m_x_5_89347": 649.95,
      "m_x_5_89356": 1099.32,
      "m_x_5_89358": 793.96,
      "m_x_5_89326": 999.01,
      "m_x_5_89334": 1661.25,
      "m_x_5_26232": 1.17,
      "m_x_5_5232": 1.44,
      "m_x_5_5231": 1.97,
      "m_x_5_5230": 1.02,
      "m_x_5_5229": 1.02,
      "m_x_5_31052": 688.42,
      "m_x_5_2300": 15000.55,
      "m_x_5_31062": 888.56,
      "m_x_5_71270": 80.58,
      "m_x_5_2302": 2544.81,
      "m_x_5_71271": 206.63,
      "m_x_5_71272": 84.23,
      "m_x_5_71273": 80.31,
      "m_x_5_71274": 80.08,
      "m_x_5_3485": 169.99,
      "m_x_5_71282": 6.59,
      "m_x_5_3236": 1484.98,
      "m_x_5_71283": 8.17,
      "m_x_5_2292": 3886.6,
      "m_x_5_71284": 98.06,
      "m_x_5_71286": 192.57,
      "m_x_5_71287": 190.3,
      "m_x_5_71288": 120.99,
      "m_x_5_71290": 43.59,
      "m_x_5_71291": 17.17,
      "m_x_5_71294": 500.3,
      "m_x_5_71295": 426.11,
      "m_x_5_71296": 388,
      "m_x_5_71297": 87.58,
      "m_x_5_71298": 30.61,
      "m_x_5_71299": 1300,
      "m_x_5_71300": 15,
      "m_x_5_89316": 1024.83,
      "m_x_5_89318": 1243.79,
      "m_x_5_89361": 47.95,
      "m_x_5_89362": 70,
      "m_x_5_89363": 43.84,
      "m_x_5_89364": 96.97,
      "m_x_8_616": 250,
      "m_x_8_22": 32.96,
      "m_x_8_23": 31.59,
      "m_x_5_2467": 60.19,
      "m_x_8_37": 14.27,
      "m_x_5_5245": 68.8,
      "m_x_5_5246": 69,
      "m_x_8_69": 138.11,
      "m_x_8_70": 130.35,
      "m_x_5_22145": 89.08,
      "m_x_5_22917": 99.99,
      "m_x_5_22981": 128.5,
      "m_x_5_31254": 150.88,
      "m_x_5_71193": 1211,
      "m_x_5_71194": 1211,
      "m_x_5_71196": 1712.86,
      "m_x_5_71198": 1750,
      "m_x_5_71199": 1382.3,
      "m_x_5_71201": 1421.96,
      "m_x_5_71202": 1189.08,
      "m_x_5_71203": 2111.33,
      "m_x_5_71206": 2275.85,
      "m_x_5_71207": 1637,
      "m_x_5_71214": 1671.44,
      "m_x_5_71220": 712.39,
      "m_x_5_71221": 280.24,
      "m_x_5_71224": 317.56,
      "m_x_5_71226": 281.83,
      "m_x_5_71229": 247.92,
      "m_x_5_71230": 391.89,
      "m_x_5_71239": 410.95,
      "m_x_5_89462": 950.66,
      "m_x_5_89463": 861,
      "m_x_5_89464": 805,
      "m_x_5_89465": 979,
      "m_x_5_89466": 769.08,
      "m_x_5_89467": 866.89,
      "m_x_5_89468": 819.97,
      "m_x_5_89469": 842.78,
      "m_x_5_89470": 861.22,
      "m_x_5_89471": 995.55,
      "m_x_5_89472": 984.71,
      "m_x_5_89473": 866.73,
      "m_x_5_90289": 666,
      "m_x_5_31099": 69.86,
      "m_x_5_31103": 12.06,
      "m_x_5_31104": 52.99,
      "m_x_5_31105": 88.99,
      "m_x_5_31106": 25,
      "m_x_5_40538": 145.04,
      "m_x_5_71242": 80.77,
      "m_x_5_71243": 80.07,
      "m_x_5_71244": 131.76,
      "m_x_5_71245": 81.88,
      "m_x_5_71246": 89.32,
      "m_x_5_71247": 80,
      "m_x_5_71250": 25.52,
      "m_x_5_71251": 55.66,
      "m_x_5_71252": 12,
      "m_x_5_71253": 80.68,
      "m_x_5_71254": 25.89,
      "m_x_5_71255": 23.99,
      "m_x_5_71257": 16.88,
      "m_x_5_71259": 81.63,
      "m_x_5_71260": 120.58,
      "m_x_5_71261": 75.9,
      "m_x_5_71262": 84.82,
      "m_x_5_71265": 23.3,
      "m_x_5_89341": 50.92,
      "m_x_5_89342": 45.29,
      "m_x_5_89343": 59.5,
      "m_x_5_89344": 88,
      "m_x_5_89345": 52.99,
      "m_x_8_631": 558,
      "m_x_8_633": 200,
      "m_x_5_6247": 1.74,
      "m_x_5_6248": 0.98,
      "m_x_5_10028": 55.3,
      "m_x_5_31140": 186.93,
      "m_x_5_31141": 324,
      "m_x_5_31142": 614.99,
      "m_x_5_31143": 337.92,
      "m_x_5_40539": 299.5,
      "m_x_5_71129": 105.49,
      "m_x_5_71130": 120.98,
      "m_x_5_71131": 109.65,
      "m_x_5_71133": 1448.99,
      "m_x_5_71134": 2598.08,
      "m_x_5_71136": 1100.74,
      "m_x_5_71143": 1902.92,
      "m_x_5_71144": 1651.19,
      "m_x_5_71145": 978,
      "m_x_5_71146": 1600.52,
      "m_x_5_71147": 2333.21,
      "m_x_5_71148": 1193,
      "m_x_5_71149": 1511.94,
      "m_x_5_71151": 1716.95,
      "m_x_5_71159": 2123.32,
      "m_x_5_71160": 1581.02,
      "m_x_5_71161": 770.63,
      "m_x_5_71164": 224.94,
      "m_x_5_71168": 244.46,
      "m_x_5_71169": 253,
      "m_x_5_71170": 241.01,
      "m_x_5_71171": 521.63,
      "m_x_5_71173": 266.44,
      "m_x_5_71174": 640.93,
      "m_x_5_71175": 773.11,
      "m_x_5_71176": 930.73,
      "m_x_5_71184": 305.88,
      "m_x_5_71185": 252.98,
      "m_x_5_71187": 729.86,
      "m_x_5_71189": 15,
      "m_x_5_71190": 44.36,
      "m_x_5_54537": 10,
      "m_x_5_89415": 911.23,
      "m_x_5_89416": 987.65,
      "m_x_5_89417": 989,
      "m_x_5_89418": 790,
      "m_x_5_89419": 970.01,
      "m_x_5_89420": 940.5,
      "m_x_5_89421": 700.11,
      "m_x_5_89422": 697,
      "m_x_5_89423": 750,
      "m_x_5_89424": 947.02,
      "m_x_5_89425": 950,
      "m_x_5_89429": 1000.41,
      "m_x_5_89430": 1150,
      "m_x_5_89431": 950.82,
      "m_x_5_90213": 9.02,
      "m_x_5_35004": 3.77,
      "m_x_5_35005": 2.48,
      "m_x_5_35006": 2.7,
      "m_x_5_35007": 2.68,
      "m_x_10_163": 199.99,
      "m_x_10_95": 199.99,
      "m_x_10_97": 199.99,
      "m_x_10_98": 199.99,
      "m_x_10_104": 199.99,
      "m_x_10_106": 199.99,
      "m_x_10_108": 266.99,
      "m_x_10_109": 199.99,
      "m_x_10_110": 199.99,
      "m_x_5_35771": 599.75,
      "m_x_5_35773": 298,
      "m_x_10_133": 390,
      "m_x_10_134": 430,
      "m_x_10_111": 199.99,
      "m_x_10_122": 499.99,
      "m_x_10_433": 449.17,
      "m_x_5_38927": 7.26,
      "m_x_10_1083": 495,
      "m_x_10_1085": 256.66,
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
      "m_x_10_2036": 1339,
      "m_x_10_2097": 363.82,
      "m_x_10_2098": 367.78,
      "m_x_10_2099": 364.02,
      "m_x_10_2100": 364.68,
      "m_x_10_2230": 599.99,
      "m_x_10_2231": 599.99,
      "m_x_10_1895": 65,
      "m_x_10_1898": 65,
      "m_x_10_2030": 632.72,
      "m_x_10_2031": 637.4,
      "m_x_10_2035": 1199.88,
      "m_x_10_2233": 599.99,
      "m_x_10_2234": 199,
      "m_x_10_2236": 599.99,
      "m_x_10_2238": 599.99,
      "m_x_10_2242": 1394,
      "m_x_10_2243": 1396.56,
      "m_x_10_2244": 1449,
      "m_x_5_87859": 200,
      "m_x_5_87849": 200,
      "m_x_5_87807": 300,
      "m_x_5_31971": 0.66,
      "m_x_5_32007": 0.78,
      "m_x_5_32010": 3.99,
      "m_x_5_31980": 0.4,
      "m_x_5_40562": 49.99,
      "m_x_5_6250": 0.88,
      "m_x_5_35780": 6.45
    },
    "s_jiandan": {
      "fengwangjiang": 150.18,
      "shoupijiao": 50.17,
      "qicaixian": 99,
      "m_m_5_30852": 17.3,
      "m_m_5_30853": 116,
      "m_m_5_30828": 4.3,
      "m_m_5_89165": 10.75,
      "guajian_bei": 57.95,
      "baihua_bu": 55.88,
      "guajian_yao": 60.32,
      "shuran_bu": 76.79,
      "m_m_5_32001": 0.68,
      "shuran_bag": 25.19,
      "m_m_5_10173": 32.99,
      "wuseshi": 96.14,
      "m_m_5_30856": 16.56,
      "m_m_5_30855": 153.16,
      "geyin_zhang": 195.49,
      "m_m_5_89298": 20.06,
      "m_m_5_30679": 16.33,
      "m_m_5_30847": 9.98,
      "m_m_5_30846": 2,
      "yinsi_duan": 87,
      "m_m_5_32003": 0.68,
      "m_m_5_30848": 21.79,
      "m_m_5_32002": 0.68,
      "m_m_5_30850": 102.11,
      "m_m_5_30845": 107.26,
      "m_m_5_31397": 0.84,
      "m_m_5_31253": 444.99,
      "m_m_5_30844": 0.88,
      "m_m_5_90210": 200,
      "m_m_5_30873": 13.45,
      "m_m_5_90205": 20,
      "shanshui_juan": 199,
      "m_m_5_3779": 9.97,
      "m_m_8_36148": 1300.86,
      "m_m_5_30827": 1.1,
      "m_m_5_89970": 127,
      "m_m_5_32014": 120,
      "m_m_5_31978": 0.66,
      "m_m_5_31985": 0.68,
      "lucai": 15.63,
      "m_m_5_1831": 16.06,
      "m_m_5_31973": 0.68,
      "m_m_5_30849": 6,
      "m_m_5_30825": 0.01,
      "m_m_5_89171": 10.79,
      "m_m_5_31974": 0.56,
      "m_m_5_31968": 0.57,
      "m_m_5_30824": 0.9,
      "m_m_5_71281": 36.39,
      "m_m_5_30823": 0.5,
      "m_m_5_31969": 0.66,
      "m_m_5_71277": 43,
      "m_m_5_89315": 989.17,
      "m_m_5_89969": 78.68,
      "m_m_5_31976": 0.67,
      "m_m_5_89303": 2000,
      "m_m_5_89971": 104.99,
      "lushui": 25.4,
      "m_m_5_30875": 1,
      "m_m_5_30843": 1.1,
      "m_m_5_30874": 14.43,
      "m_m_5_30842": 0.3,
      "m_m_5_5270": 0.8,
      "m_m_5_31970": 0.68,
      "m_m_5_5269": 0.01,
      "m_m_5_31977": 0.68,
      "m_m_5_31013": 116,
      "gancao": 3.56,
      "m_m_5_31012": 209.06,
      "m_m_5_89172": 22.39,
      "m_m_5_89304": 2098.74,
      "m_m_5_26057": 2000.41,
      "m_m_5_26231": 2.93,
      "m_m_5_89352": 294.97,
      "m_m_5_89350": 280.93,
      "m_m_5_71269": 83.43,
      "m_m_5_89346": 331.56,
      "m_m_5_89167": 10.63,
      "m_m_5_89348": 110.08,
      "m_m_5_71285": 80,
      "m_m_5_30836": 3.02,
      "m_m_5_30832": 1.98,
      "m_m_5_30833": 2.18,
      "m_m_5_89324": 87.86,
      "m_m_5_30831": 1.94,
      "m_m_5_89973": 89.1,
      "m_m_5_31996": 0.65,
      "m_m_5_71240": 62.96,
      "m_m_5_31995": 0.64,
      "m_m_5_71266": 51.14,
      "m_m_5_30838": 1.45,
      "shanhu": 2.77,
      "m_m_5_6646": 0.68,
      "m_m_5_30835": 2.97,
      "m_m_5_89974": 37.95,
      "m_m_5_89168": 21.89,
      "yaoyin": 82.31,
      "m_m_5_31100": 56.01,
      "shaoyao": 3.2,
      "m_m_5_90206": 60,
      "m_m_5_30834": 2.52,
      "m_m_5_31998": 0.67,
      "m_m_5_89328": 280.83,
      "m_m_5_89340": 65.06,
      "m_m_5_89325": 438.88,
      "m_m_5_71258": 44.43,
      "m_m_5_31999": 0.68,
      "m_m_5_89327": 59.88,
      "m_m_5_89966": 69.89,
      "m_m_5_10176": 3.63,
      "m_m_5_31991": 0.67,
      "m_m_5_89968": 70,
      "m_m_5_31993": 1.7,
      "m_m_5_89376": 260.48,
      "m_m_5_89965": 85.98,
      "m_m_5_31992": 1.66,
      "m_m_5_89375": 197.43,
      "m_m_5_89963": 111,
      "m_m_5_71192": 81,
      "m_m_5_31994": 0.68,
      "m_m_5_89962": 121.1,
      "m_m_5_31139": 4263.09,
      "m_m_5_89964": 90.54,
      "m_m_5_10027": 54.67,
      "m_m_5_89961": 56.9,
      "tiekuang": 2.98,
      "m_m_5_30678": 1.95,
      "m_m_5_30674": 3.61,
      "m_m_5_30675": 4.89,
      "m_m_5_89967": 75.59,
      "m_m_8_25762": 50.99,
      "m_m_5_30841": 3.22,
      "m_m_5_35708": 6.49,
      "m_m_8_636": 89.79,
      "muban": 31.39,
      "muliao": 4.32,
      "m_m_5_35707": 6.47,
      "m_m_5_35703": 0.68,
      "qiwuling": 23.88,
      "m_m_5_35716": 15.1,
      "m_m_5_35702": 0.66,
      "m_m_5_35715": 22.99,
      "zhuzi": 3.41,
      "m_m_5_35567": 3.17,
      "m_m_5_35704": 0.7,
      "m_m_5_35714": 25.99,
      "m_m_5_35701": 0.69,
      "m_m_5_35713": 28.99,
      "m_m_5_35705": 0.7,
      "m_m_10_1779": 970,
      "m_m_10_1880": 1357.7,
      "m_m_5_35717": 3.55,
      "m_m_5_52337": 1141.55,
      "m_m_5_35772": 1863,
      "m_m_5_87917": 245.22,
      "zasui": 0.36,
      "g_5_30681": 0.48,
      "g_5_30680": 0.5,
      "m_x_5_89353": 484,
      "m_x_5_89305": 1886.83,
      "m_x_5_89349": 275.01,
      "m_x_5_89355": 700,
      "m_x_5_89351": 350.01,
      "m_x_5_89436": 3690.51,
      "m_x_5_89438": 3600,
      "m_x_5_89439": 3800.92,
      "m_x_5_89440": 3790.64,
      "m_x_5_89441": 3888.91,
      "m_x_5_89455": 17499.99,
      "m_x_5_89443": 3950.6,
      "m_x_5_89444": 3409.83,
      "m_x_5_89458": 19111.93,
      "m_x_5_89446": 2500.64,
      "m_x_5_89329": 480,
      "m_x_5_89335": 700.98,
      "m_x_5_89331": 378.33,
      "m_x_5_89337": 1329.37,
      "m_x_5_89368": 400.97,
      "m_x_5_89372": 1762.46,
      "m_x_5_90436": 54.98,
      "m_x_5_89379": 3324.99,
      "m_x_5_89380": 3700.23,
      "m_x_5_90437": 28.7,
      "m_x_5_89383": 3500,
      "m_x_5_89386": 3168.85,
      "m_x_5_89388": 3530.86,
      "m_x_5_89406": 16998,
      "m_x_5_89389": 3252.85,
      "m_x_5_89390": 3766.18,
      "m_x_5_89408": 11999.31,
      "m_x_5_89391": 3096.11,
      "m_x_5_89409": 20011.05,
      "m_x_5_89392": 3000.31,
      "m_x_5_89393": 3599.03,
      "m_x_5_89395": 2500.6,
      "m_x_5_89396": 3294.74,
      "m_x_10_1281": 278.88,
      "m_x_10_1894": 288,
      "m_x_5_89317": 649,
      "m_x_10_2241": 1333,
      "m_x_5_89319": 79.63,
      "m_x_5_89320": 500.63,
      "m_x_5_89426": 1499.45,
      "m_x_5_89428": 1813.98,
      "m_x_5_89347": 818.94,
      "m_x_5_89356": 971,
      "m_x_5_89358": 790,
      "m_x_5_89326": 1588.68,
      "m_x_5_26232": 2.55,
      "m_x_5_5232": 1.23,
      "m_x_5_5231": 0.74,
      "m_x_5_5230": 1,
      "m_x_5_5229": 1.4,
      "m_x_5_31050": 3.45,
      "m_x_5_31051": 888.73,
      "m_x_5_31055": 10000,
      "m_x_5_31062": 99,
      "m_x_5_71268": 99.06,
      "m_x_5_71270": 114,
      "m_x_5_2302": 1870.22,
      "m_x_5_71271": 86.98,
      "m_x_5_71272": 80,
      "m_x_5_71273": 80.06,
      "m_x_5_71274": 80.07,
      "m_x_5_71278": 30.45,
      "m_x_5_71279": 33.01,
      "m_x_5_3505": 2799.77,
      "m_x_5_3236": 1900.8,
      "m_x_5_71283": 55,
      "m_x_5_71284": 78.17,
      "m_x_5_71286": 80,
      "m_x_5_71287": 80.02,
      "m_x_5_71288": 80,
      "m_x_5_71289": 22.83,
      "m_x_5_71290": 48.77,
      "m_x_5_71291": 32.09,
      "m_x_5_71295": 450,
      "m_x_5_71296": 360.23,
      "m_x_5_71297": 229.55,
      "m_x_5_71298": 199.99,
      "m_x_5_89316": 880,
      "m_x_5_89318": 1400.48,
      "m_x_5_89361": 100.42,
      "m_x_5_89362": 70.13,
      "m_x_5_89363": 100.96,
      "m_x_5_89364": 90.33,
      "m_x_5_89365": 222.74,
      "m_x_8_616": 275.45,
      "m_x_5_3810": 70.5,
      "m_x_8_25": 35.97,
      "m_x_5_2433": 10.99,
      "m_x_8_23": 19.94,
      "m_x_5_2467": 15.96,
      "m_x_8_37": 5.04,
      "m_x_5_5245": 76,
      "m_x_5_5246": 70.98,
      "m_x_8_69": 142.16,
      "m_x_8_70": 180.91,
      "m_x_5_22145": 60,
      "m_x_5_22917": 80.1,
      "m_x_5_22981": 119.92,
      "m_x_5_31252": 100.7,
      "m_x_5_71193": 1100.21,
      "m_x_5_71195": 1099.32,
      "m_x_5_71198": 1287.66,
      "m_x_5_71199": 1241.53,
      "m_x_5_71201": 1099.24,
      "m_x_5_71202": 1137.18,
      "m_x_5_71203": 1999.95,
      "m_x_5_71204": 1599.51,
      "m_x_5_71206": 1500.84,
      "m_x_5_71214": 1020.47,
      "m_x_5_71219": 800.82,
      "m_x_5_71221": 659.97,
      "m_x_5_71222": 621.6,
      "m_x_5_71223": 440.21,
      "m_x_5_71224": 500.08,
      "m_x_5_71225": 650.24,
      "m_x_5_71226": 767.94,
      "m_x_5_71227": 886.66,
      "m_x_5_71228": 738.61,
      "m_x_5_71229": 200.1,
      "m_x_5_71239": 462.47,
      "m_x_5_89461": 999.22,
      "m_x_5_89462": 1288.72,
      "m_x_5_89463": 984.11,
      "m_x_5_89464": 1197.74,
      "m_x_5_89465": 998.99,
      "m_x_5_89466": 879.94,
      "m_x_5_89467": 1057.71,
      "m_x_5_89468": 1107.7,
      "m_x_5_89469": 967.93,
      "m_x_5_89470": 1833.87,
      "m_x_5_89471": 1350.29,
      "m_x_5_89472": 788.98,
      "m_x_5_89473": 1385.84,
      "m_x_5_90289": 417,
      "m_x_5_31099": 58.8,
      "m_x_5_31103": 9.56,
      "m_x_5_31104": 34.07,
      "m_x_5_31105": 99.98,
      "m_x_5_31108": 88.22,
      "m_x_5_40538": 153.91,
      "m_x_5_71242": 120.9,
      "m_x_5_71243": 80,
      "m_x_5_71245": 40.63,
      "m_x_5_71246": 80.04,
      "m_x_5_71247": 200.87,
      "m_x_5_71248": 107.57,
      "m_x_5_71251": 60.67,
      "m_x_5_71257": 95.5,
      "m_x_5_71259": 80.99,
      "m_x_5_71260": 80.4,
      "m_x_5_71261": 80.01,
      "m_x_5_71262": 80,
      "m_x_5_89341": 113.06,
      "m_x_5_89342": 68,
      "m_x_5_89343": 70.54,
      "m_x_5_89344": 134.2,
      "m_x_5_89345": 91.95,
      "m_x_5_89724": 200.39,
      "m_x_5_2589": 10.99,
      "m_x_5_2631": 20,
      "m_x_8_630": 250,
      "m_x_8_17545": 380.04,
      "m_x_5_6069": 0.11,
      "m_x_5_6247": 0.88,
      "m_x_5_6248": 0.52,
      "m_x_5_10028": 68.04,
      "m_x_5_31140": 50,
      "m_x_5_31142": 549,
      "m_x_5_71129": 99.96,
      "m_x_5_71130": 87.35,
      "m_x_5_71131": 199.33,
      "m_x_5_71133": 1997.88,
      "m_x_5_71134": 1988.69,
      "m_x_5_71135": 1000,
      "m_x_5_71138": 2120.56,
      "m_x_5_71141": 1488.37,
      "m_x_5_71143": 2251.58,
      "m_x_5_71144": 1566.56,
      "m_x_5_71145": 1103.16,
      "m_x_5_71146": 997,
      "m_x_5_71147": 1599.33,
      "m_x_5_71148": 1160.14,
      "m_x_5_71149": 1706.3,
      "m_x_5_71150": 1999.53,
      "m_x_5_71151": 1443.94,
      "m_x_5_71160": 1188.16,
      "m_x_5_71164": 688.46,
      "m_x_5_71166": 698.59,
      "m_x_5_71168": 699.48,
      "m_x_5_71169": 449.89,
      "m_x_5_71170": 770.93,
      "m_x_5_71171": 666.91,
      "m_x_5_71172": 899.88,
      "m_x_5_71173": 600.06,
      "m_x_5_71174": 266.46,
      "m_x_5_71175": 899.19,
      "m_x_5_71182": 748.79,
      "m_x_5_71184": 327.05,
      "m_x_5_71185": 500.59,
      "m_x_5_71187": 447.17,
      "m_x_5_71189": 80,
      "m_x_5_71190": 30.59,
      "m_x_5_71191": 111,
      "m_x_5_89415": 975.54,
      "m_x_5_89416": 944.08,
      "m_x_5_89418": 733.96,
      "m_x_5_89419": 1199.97,
      "m_x_5_89420": 766,
      "m_x_5_89421": 755.19,
      "m_x_5_89422": 777.94,
      "m_x_5_89423": 780.14,
      "m_x_5_89424": 1098.14,
      "m_x_5_89425": 988.05,
      "m_x_5_89429": 1887.55,
      "m_x_5_89430": 1222.03,
      "m_x_5_35004": 4.54,
      "m_x_5_35005": 2.56,
      "m_x_5_35006": 1.96,
      "m_x_5_35007": 1.68,
      "m_x_10_153": 900,
      "m_x_10_156": 400,
      "m_x_10_161": 1900,
      "m_x_10_163": 89.97,
      "m_x_10_97": 99.73,
      "m_x_10_103": 110,
      "m_x_10_108": 79.88,
      "m_x_5_35771": 698.22,
      "m_x_5_35773": 180.53,
      "m_x_5_35775": 333.53,
      "m_x_10_111": 69.24,
      "m_x_5_38373": 1500.98,
      "m_x_5_38927": 7.66,
      "m_x_10_1085": 450,
      "m_x_10_1278": 290,
      "m_x_10_1279": 300,
      "m_x_10_1573": 296.86,
      "m_x_10_1283": 299.99,
      "m_x_10_1284": 300,
      "m_x_10_1285": 299,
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
      "m_x_5_87875": 348.3,
      "m_x_5_87838": 888.88,
      "m_x_5_87835": 485,
      "m_x_5_87822": 221.88,
      "m_x_5_90212": 110.59,
      "m_x_5_1830": 23.05,
      "m_x_5_31979": 0.69,
      "m_x_5_32008": 1.89,
      "m_x_5_31980": 0.55,
      "m_x_5_34184": 4.01,
      "m_x_5_6250": 0.74,
      "m_x_5_6251": 1.44,
      "m_x_5_10030": 16.98,
      "m_x_5_35780": 6.47,
      "m_x_5_2871": 3.99,
      "m_x_5_3574": 1.82
    },
    "s_youyuelun": {
      "dimai": 27777.54,
      "fengwangjiang": 210.82,
      "shoupijiao": 52.12,
      "qicaixian": 87.1,
      "bairanxian": 2.99,
      "fengyu_yi": 1273.7,
      "m_m_5_30852": 18.22,
      "m_m_5_30853": 119.62,
      "m_m_5_30828": 5.5,
      "m_m_5_89165": 10.75,
      "m_m_5_32000": 0.67,
      "guajian_bei": 50,
      "baihua_bu": 74.99,
      "guajian_yao": 67.99,
      "shuran_bu": 105.98,
      "shuran_bag": 20.44,
      "wuseshi": 102.73,
      "m_m_5_30856": 17.28,
      "m_m_5_30855": 158.22,
      "geyin_zhang": 174.56,
      "m_m_5_89298": 21.79,
      "m_m_5_30679": 15.28,
      "m_m_5_32004": 0.69,
      "m_m_5_30847": 18.98,
      "m_m_5_30846": 1.69,
      "yinsi_duan": 94.84,
      "m_m_5_30848": 22.21,
      "m_m_5_32002": 0.7,
      "m_m_5_30850": 118.63,
      "m_m_5_30845": 116.74,
      "m_m_5_89433": 3784.01,
      "m_m_5_89435": 3298.16,
      "m_m_5_30844": 0.23,
      "m_m_5_90210": 246,
      "m_m_5_35719": 32.5,
      "m_m_5_30873": 18.94,
      "m_m_5_90205": 10.1,
      "m_m_8_614": 588.88,
      "shanshui_juan": 179.46,
      "m_m_5_3779": 4.95,
      "m_m_8_36148": 900.6,
      "m_m_5_89474": 1223.46,
      "m_m_5_3820": 5.22,
      "m_m_5_30827": 2,
      "m_m_5_89970": 130,
      "m_m_5_32014": 124.24,
      "m_m_5_31978": 0.66,
      "m_m_5_31985": 0.63,
      "lucai": 16.2,
      "m_m_5_1831": 16.98,
      "m_m_5_31973": 0.6,
      "m_m_5_30849": 7.15,
      "m_m_5_71293": 47.99,
      "m_m_5_30826": 3.8,
      "m_m_5_30825": 0.05,
      "m_m_5_89171": 10.73,
      "m_m_5_31974": 0.66,
      "m_m_5_71292": 46.2,
      "m_m_5_30824": 0.2,
      "m_m_5_71281": 45.29,
      "m_m_5_31969": 0.66,
      "m_m_5_71277": 40,
      "m_m_5_89315": 1200,
      "m_m_5_89969": 75.5,
      "m_m_5_31976": 0.68,
      "m_m_5_89303": 1898.99,
      "m_m_5_89971": 119,
      "lushui": 16,
      "m_m_5_30875": 1.94,
      "m_m_5_30829": 0.71,
      "m_m_5_30843": 0.38,
      "m_m_5_30874": 16.19,
      "m_m_5_30842": 0.4,
      "m_m_5_5270": 0.77,
      "m_m_5_31970": 0.65,
      "m_m_5_5269": 0.01,
      "m_m_5_31977": 0.67,
      "m_m_5_31013": 130,
      "gancao": 5.82,
      "m_m_5_31012": 235.85,
      "m_m_5_90034": 3200.35,
      "m_m_5_89172": 22.49,
      "m_m_5_89304": 2050.05,
      "m_m_5_26057": 1688.99,
      "m_m_5_26231": 1.59,
      "m_m_5_89352": 258.95,
      "m_m_5_89350": 278,
      "m_m_5_71269": 96.1,
      "m_m_5_89346": 300.7,
      "m_m_5_89167": 10.75,
      "m_m_5_89348": 148.97,
      "m_m_5_71285": 80.06,
      "m_m_5_30836": 2.9,
      "m_m_5_30832": 2.9,
      "m_m_5_30833": 2,
      "m_m_5_89324": 51,
      "m_m_5_30831": 3.17,
      "m_m_5_89973": 85,
      "m_m_5_31996": 0.69,
      "m_m_5_71241": 65.44,
      "m_m_5_71240": 64.52,
      "m_m_5_31995": 0.67,
      "m_m_5_71266": 59.58,
      "m_m_5_30838": 1.58,
      "shanhu": 3.99,
      "m_m_5_30835": 5.65,
      "m_m_5_89974": 66.22,
      "m_m_5_6648": 3.97,
      "m_m_5_71267": 82.82,
      "m_m_5_90029": 390,
      "m_m_5_89168": 22.48,
      "yaoyin": 89.8,
      "m_m_5_89322": 1893.67,
      "shaoyao": 7.79,
      "m_m_5_90206": 56.94,
      "m_m_5_30834": 2.71,
      "m_m_5_31998": 0.69,
      "m_m_5_90035": 3680.45,
      "m_m_5_89328": 350,
      "m_m_5_89332": 624.85,
      "m_m_5_89340": 69,
      "m_m_5_89325": 385.05,
      "m_m_5_71258": 50.44,
      "m_m_5_89327": 69.25,
      "m_m_5_89966": 60.94,
      "m_m_5_10176": 3.8,
      "m_m_5_31991": 1.7,
      "m_m_5_89968": 63,
      "m_m_5_31993": 0.7,
      "m_m_5_89376": 133,
      "m_m_5_89965": 66.99,
      "m_m_5_89375": 199,
      "m_m_5_89963": 89,
      "m_m_5_89370": 1200,
      "m_m_5_89169": 10.79,
      "m_m_5_31994": 0.69,
      "m_m_5_89962": 40.52,
      "m_m_5_31139": 3988,
      "m_m_5_89964": 56.84,
      "m_m_5_10027": 54.79,
      "m_m_5_89961": 70.73,
      "tiekuang": 4.63,
      "m_m_5_30676": 3.3,
      "m_m_5_30678": 2.52,
      "m_m_5_30674": 3.88,
      "m_m_5_30675": 3.67,
      "m_m_5_89967": 63,
      "m_m_5_89367": 1257.27,
      "m_m_5_6246": 0.01,
      "m_m_5_6249": 0.59,
      "m_m_5_32787": 10.29,
      "m_m_5_30841": 2.71,
      "m_m_5_10172": 32.98,
      "m_m_5_35708": 6.47,
      "m_m_7_112582": 49999,
      "m_m_5_90032": 3999.91,
      "m_m_8_632": 855.55,
      "m_m_8_634": 600.6,
      "m_m_8_636": 26.61,
      "m_m_5_90353": 1999.1,
      "muban": 29.8,
      "muliao": 4.7,
      "m_m_5_35707": 6.99,
      "m_m_5_35703": 0.66,
      "qiwuling": 30.39,
      "m_m_5_35716": 8.88,
      "m_m_5_35702": 0.66,
      "m_m_5_35715": 24.05,
      "zhuzi": 3.44,
      "m_m_5_35567": 3.06,
      "m_m_5_35704": 0.67,
      "m_m_5_35714": 23.98,
      "m_m_5_35701": 0.67,
      "m_m_5_35713": 24.99,
      "m_m_5_35705": 0.66,
      "m_m_5_89260": 39999.99,
      "m_m_10_93": 74.94,
      "m_m_5_35717": 1.87,
      "m_m_5_52337": 1285.97,
      "m_m_5_40232": 5555.88,
      "m_m_5_35772": 999.06,
      "m_m_5_87917": 200.05,
      "m_m_5_87881": 8222.38,
      "zasui": 0.36,
      "g_5_30681": 0.65,
      "g_5_30680": 0.65,
      "m_x_5_89353": 404,
      "m_x_5_89359": 700.27,
      "m_x_5_89305": 2462,
      "m_x_5_89308": 2500.21,
      "m_x_5_89349": 382.89,
      "m_x_5_89355": 690.78,
      "m_x_5_89351": 494.66,
      "m_x_5_89357": 991.67,
      "m_x_5_89434": 3986.29,
      "m_x_5_89436": 3886.67,
      "m_x_5_89438": 3978.61,
      "m_x_5_89452": 15186.96,
      "m_x_5_89439": 3176.57,
      "m_x_5_89440": 3672.6,
      "m_x_5_89454": 13328.14,
      "m_x_5_89441": 3655.28,
      "m_x_5_89455": 15000.86,
      "m_x_5_89456": 18885.92,
      "m_x_5_89443": 3600.06,
      "m_x_5_89444": 3980.41,
      "m_x_5_89445": 3997.99,
      "m_x_5_89446": 3396.39,
      "m_x_5_89329": 440,
      "m_x_5_89335": 950,
      "m_x_5_89331": 370.6,
      "m_x_5_89337": 2553.05,
      "m_x_5_89368": 1043.23,
      "m_x_5_89372": 4900.32,
      "m_x_5_89369": 688.62,
      "m_x_5_89373": 2599.6,
      "m_x_5_90436": 56.99,
      "m_x_5_89379": 3499.99,
      "m_x_5_89397": 18002.42,
      "m_x_5_89380": 4529.8,
      "m_x_5_90437": 20.6,
      "m_x_5_89383": 4776.41,
      "m_x_5_89384": 5183.1,
      "m_x_5_89385": 4000.85,
      "m_x_5_89386": 3759.38,
      "m_x_5_89404": 31022.22,
      "m_x_5_89388": 3890.65,
      "m_x_5_89406": 17999.68,
      "m_x_5_89389": 3330.71,
      "m_x_5_89407": 16773.51,
      "m_x_5_89390": 3988.87,
      "m_x_5_89408": 14576.6,
      "m_x_5_89391": 3400.53,
      "m_x_5_89392": 3001.22,
      "m_x_5_89393": 3907.87,
      "m_x_5_89394": 3665.65,
      "m_x_5_89412": 19499.81,
      "m_x_5_89395": 3000.42,
      "m_x_5_89396": 3687.39,
      "m_x_5_89432": 666.17,
      "m_x_5_89317": 660.9,
      "m_x_10_2241": 1280,
      "m_x_5_89319": 63.25,
      "m_x_5_89320": 487.56,
      "m_x_5_89426": 950.92,
      "m_x_5_89427": 979.99,
      "m_x_5_89428": 1261.78,
      "m_x_5_89310": 8000.24,
      "m_x_5_89347": 549,
      "m_x_5_89356": 470,
      "m_x_5_89358": 800.11,
      "m_x_5_89323": 1998,
      "m_x_5_89326": 960,
      "m_x_5_89334": 900,
      "m_x_5_89338": 720,
      "m_x_5_89339": 900,
      "m_x_5_26232": 1,
      "m_x_5_5232": 1,
      "m_x_5_5231": 2.9,
      "m_x_5_5230": 0.9,
      "m_x_5_5229": 0.9,
      "m_x_5_2304": 11500.08,
      "m_x_5_31051": 322.41,
      "m_x_5_31053": 322.84,
      "m_x_5_31055": 10000,
      "m_x_5_2300": 18888.6,
      "m_x_5_31058": 4.99,
      "m_x_5_31059": 10000,
      "m_x_5_2305": 5218.45,
      "m_x_5_31062": 222.73,
      "m_x_5_71268": 85.8,
      "m_x_5_2302": 1000,
      "m_x_5_71271": 80.06,
      "m_x_5_71272": 152.25,
      "m_x_5_71273": 92.3,
      "m_x_5_71274": 80.45,
      "m_x_5_71276": 44.02,
      "m_x_5_71278": 60,
      "m_x_5_3505": 999,
      "m_x_5_3485": 177.01,
      "m_x_5_71282": 37.6,
      "m_x_5_3236": 781.64,
      "m_x_5_71283": 29.02,
      "m_x_5_2292": 2200.41,
      "m_x_5_71284": 80.01,
      "m_x_5_71286": 110.89,
      "m_x_5_71287": 82.31,
      "m_x_5_71288": 150.64,
      "m_x_5_71289": 24.58,
      "m_x_5_71290": 28,
      "m_x_5_71291": 28.85,
      "m_x_5_71294": 530,
      "m_x_5_71295": 317.87,
      "m_x_5_71296": 288.88,
      "m_x_5_71297": 38,
      "m_x_5_71298": 44,
      "m_x_5_71299": 342,
      "m_x_5_71300": 3.76,
      "m_x_5_89316": 1297.29,
      "m_x_5_89318": 1298.96,
      "m_x_5_89361": 58.25,
      "m_x_5_89362": 60.3,
      "m_x_5_89363": 65.57,
      "m_x_5_89364": 75,
      "m_x_5_89366": 100,
      "m_x_8_616": 999.5,
      "m_x_8_617": 800.57,
      "m_x_5_3810": 80,
      "m_x_5_2433": 11.99,
      "m_x_8_22": 29.86,
      "m_x_8_23": 33.78,
      "m_x_8_24": 1,
      "m_x_5_2467": 5.34,
      "m_x_8_30": 51.95,
      "m_x_8_37": 19.87,
      "m_x_8_38": 17,
      "m_x_5_5245": 70.13,
      "m_x_5_5246": 70.3,
      "m_x_5_6077": 1,
      "m_x_8_69": 139.82,
      "m_x_8_70": 79.99,
      "m_x_5_22145": 65.94,
      "m_x_5_22917": 90.47,
      "m_x_5_22981": 145.45,
      "m_x_5_71194": 1812.08,
      "m_x_5_71195": 1413.26,
      "m_x_5_71196": 2054.48,
      "m_x_5_71198": 1286.57,
      "m_x_5_71199": 1393.41,
      "m_x_5_71200": 1906.98,
      "m_x_5_71201": 1200.17,
      "m_x_5_71202": 1854.53,
      "m_x_5_71203": 1977.75,
      "m_x_5_71204": 1140.19,
      "m_x_5_71205": 1000.22,
      "m_x_5_71206": 1710.02,
      "m_x_5_71207": 1488.05,
      "m_x_5_71214": 1280.41,
      "m_x_5_71215": 2050.73,
      "m_x_5_71222": 367.96,
      "m_x_5_71223": 270,
      "m_x_5_71224": 303.44,
      "m_x_5_71225": 230,
      "m_x_5_71226": 298,
      "m_x_5_71227": 200,
      "m_x_5_71228": 298.99,
      "m_x_5_71229": 220.74,
      "m_x_5_71230": 233,
      "m_x_5_71231": 160.05,
      "m_x_5_71237": 208.98,
      "m_x_5_71238": 299,
      "m_x_5_71239": 388.04,
      "m_x_5_89461": 998.58,
      "m_x_5_89462": 1336.22,
      "m_x_5_89463": 801.79,
      "m_x_5_89464": 888.05,
      "m_x_5_89465": 1299.85,
      "m_x_5_89466": 799.39,
      "m_x_5_89467": 1000.5,
      "m_x_5_89468": 1151.66,
      "m_x_5_89469": 1188,
      "m_x_5_89470": 1167,
      "m_x_5_89471": 1111.11,
      "m_x_5_89472": 1299.82,
      "m_x_5_89473": 1088.77,
      "m_x_5_90289": 664.9,
      "m_x_5_31099": 55,
      "m_x_5_31103": 19.69,
      "m_x_5_31104": 39,
      "m_x_5_31105": 108,
      "m_x_5_31106": 17.98,
      "m_x_5_40538": 115.35,
      "m_x_5_71242": 82.65,
      "m_x_5_71243": 89.34,
      "m_x_5_71245": 42.71,
      "m_x_5_71246": 80.02,
      "m_x_5_71247": 80.45,
      "m_x_5_71248": 168.13,
      "m_x_5_71249": 80.04,
      "m_x_5_71250": 55.45,
      "m_x_5_71251": 63.31,
      "m_x_5_71252": 41.83,
      "m_x_5_71253": 40.61,
      "m_x_5_71254": 28.15,
      "m_x_5_71255": 58.02,
      "m_x_5_71256": 99.49,
      "m_x_5_71257": 59,
      "m_x_5_71259": 80.01,
      "m_x_5_71260": 80,
      "m_x_5_71261": 217.69,
      "m_x_5_71262": 160.27,
      "m_x_5_71263": 65.45,
      "m_x_5_71264": 60.82,
      "m_x_5_71265": 44.17,
      "m_x_5_89341": 71.29,
      "m_x_5_89342": 70.9,
      "m_x_5_89343": 83.92,
      "m_x_5_89344": 199.09,
      "m_x_5_89345": 78.7,
      "m_x_5_89724": 240.07,
      "m_x_5_2589": 13.99,
      "m_x_5_2631": 49.17,
      "m_x_8_629": 88,
      "m_x_8_631": 375,
      "m_x_5_2603": 12.78,
      "m_x_8_633": 688,
      "m_x_8_635": 699,
      "m_x_8_17547": 3715.07,
      "m_x_5_6247": 0.95,
      "m_x_5_6248": 1.98,
      "m_x_5_10028": 78.54,
      "m_x_5_71129": 150.96,
      "m_x_5_71130": 113,
      "m_x_5_71131": 135.23,
      "m_x_5_71133": 2158.01,
      "m_x_5_71134": 2040.86,
      "m_x_5_71135": 1737.22,
      "m_x_5_71136": 1299.12,
      "m_x_5_71141": 1929.22,
      "m_x_5_71143": 1874.89,
      "m_x_5_71144": 1570.66,
      "m_x_5_71145": 1395.53,
      "m_x_5_71147": 1767.83,
      "m_x_5_71148": 1100.22,
      "m_x_5_71150": 1246.21,
      "m_x_5_71151": 1519.84,
      "m_x_5_71160": 1997.96,
      "m_x_5_71164": 318,
      "m_x_5_71165": 525.75,
      "m_x_5_71166": 275.97,
      "m_x_5_71167": 358.95,
      "m_x_5_71168": 187.98,
      "m_x_5_71169": 281.92,
      "m_x_5_71170": 199.99,
      "m_x_5_71171": 419.95,
      "m_x_5_71172": 229,
      "m_x_5_71173": 137,
      "m_x_5_71174": 427.88,
      "m_x_5_71175": 265.08,
      "m_x_5_71176": 168.33,
      "m_x_5_71182": 280,
      "m_x_5_71185": 458.88,
      "m_x_5_71186": 239.63,
      "m_x_5_71187": 155.49,
      "m_x_5_71189": 80.89,
      "m_x_5_71190": 44.99,
      "m_x_5_71191": 59.29,
      "m_x_5_54537": 39.99,
      "m_x_5_89415": 1500.66,
      "m_x_5_89416": 800.38,
      "m_x_5_89417": 919.08,
      "m_x_5_89418": 749.99,
      "m_x_5_89419": 999.99,
      "m_x_5_89420": 1020.55,
      "m_x_5_89422": 777.99,
      "m_x_5_89423": 709.95,
      "m_x_5_89424": 954.9,
      "m_x_5_89425": 1270.7,
      "m_x_5_89429": 1726.27,
      "m_x_5_89430": 1499.94,
      "m_x_5_35004": 2.48,
      "m_x_5_35005": 2.21,
      "m_x_5_35006": 1.88,
      "m_x_5_35007": 2,
      "m_x_10_151": 1300,
      "m_x_10_170": 25,
      "m_x_10_100": 99.45,
      "m_x_5_35771": 680,
      "m_x_5_35773": 349.44,
      "m_x_5_35774": 1888.89,
      "m_x_10_148": 12,
      "m_x_10_120": 320,
      "m_x_10_122": 298.77,
      "m_x_5_38127": 998,
      "m_x_5_38373": 1820.52,
      "m_x_5_38927": 4.98,
      "m_x_10_943": 680,
      "m_x_10_951": 399.99,
      "m_x_10_956": 620,
      "m_x_10_1453": 320,
      "m_x_10_1454": 33.11,
      "m_x_10_1455": 50.92,
      "m_x_10_1456": 49,
      "m_x_10_1457": 40.08,
      "m_x_10_1458": 30.01,
      "m_x_10_2036": 1299,
      "m_x_10_2097": 420,
      "m_x_10_2100": 425,
      "m_x_10_2101": 299,
      "m_x_10_2102": 299,
      "m_x_10_2103": 299,
      "m_x_10_2105": 299,
      "m_x_10_2106": 290,
      "m_x_10_2107": 299,
      "m_x_10_2230": 388.88,
      "m_x_10_2231": 270.21,
      "m_x_10_2232": 388.32,
      "m_x_10_2233": 230.23,
      "m_x_10_2235": 376.21,
      "m_x_10_2236": 300.22,
      "m_x_10_2242": 1288,
      "m_x_10_2244": 1279,
      "m_x_5_87875": 360.72,
      "m_x_5_87871": 306.27,
      "m_x_5_87805": 188,
      "m_x_5_31983": 0.28,
      "m_x_5_1830": 25.31,
      "m_x_5_32010": 0.84,
      "m_x_5_54059": 13.99,
      "m_x_5_6250": 0.99,
      "m_x_5_6251": 1.06,
      "m_x_5_10030": 18.48,
      "m_x_5_35780": 6.42,
      "m_x_5_2871": 3.2,
      "m_x_5_3843": 3.99,
      "m_x_5_3574": 3.98
    },
    "s_longzheng": {
      "fengwangjiang": 179.53,
      "shoupijiao": 53.34,
      "qicaixian": 104.58,
      "bairanxian": 2.5,
      "fengyu_yi": 1465.42,
      "m_m_5_30852": 19.02,
      "m_m_5_30853": 127.96,
      "m_m_5_30828": 4.8,
      "m_m_5_32000": 0.67,
      "guajian_bei": 65.45,
      "baihua_bu": 99,
      "guajian_yao": 69.98,
      "shuran_bu": 71.79,
      "m_m_5_32001": 0.69,
      "shuran_bag": 49.96,
      "m_m_5_10173": 31.99,
      "jinfeng_bag": 6660,
      "wuseshi": 90,
      "m_m_5_30856": 15.42,
      "m_m_5_30855": 154.15,
      "geyin_zhang": 169.69,
      "m_m_5_89298": 20.68,
      "m_m_5_30679": 15.13,
      "m_m_5_32004": 0.68,
      "m_m_5_30847": 11.78,
      "m_m_5_30846": 5.67,
      "yinsi_duan": 84.95,
      "m_m_5_32003": 0.69,
      "m_m_5_30848": 30.19,
      "m_m_5_32002": 0.66,
      "m_m_5_30850": 108.02,
      "m_m_5_30845": 114.95,
      "m_m_5_89433": 3499.07,
      "m_m_5_89435": 3200.32,
      "m_m_5_31253": 377.3,
      "tongpao_fan": 5500.01,
      "m_m_5_30844": 0.36,
      "m_m_5_90210": 104.24,
      "m_m_5_35718": 15.99,
      "m_m_5_30873": 13.98,
      "m_m_5_90205": 20.01,
      "shanshui_juan": 200.12,
      "m_m_5_3779": 10.99,
      "m_m_8_36148": 885.88,
      "m_m_5_89474": 948.95,
      "m_m_5_30827": 1.6,
      "m_m_5_89970": 106.55,
      "m_m_5_32014": 129.58,
      "m_m_5_31985": 0.67,
      "lucai": 15.76,
      "m_m_5_1831": 16,
      "m_m_5_31973": 0.66,
      "m_m_5_30849": 6.36,
      "m_m_5_71293": 35.17,
      "m_m_5_30826": 0.67,
      "m_m_5_89171": 10.78,
      "m_m_5_31974": 0.66,
      "m_m_5_71292": 33.41,
      "m_m_5_30824": 3.99,
      "m_m_5_31967": 0.68,
      "m_m_5_71281": 88.13,
      "m_m_5_30823": 0.39,
      "m_m_5_31969": 0.65,
      "m_m_5_71277": 23.06,
      "m_m_5_89315": 1000.58,
      "m_m_5_89969": 88.88,
      "m_m_5_31976": 0.88,
      "m_m_5_89303": 2099.56,
      "m_m_5_89971": 111.08,
      "lushui": 14.28,
      "m_m_5_30875": 0.43,
      "m_m_5_30829": 0.96,
      "m_m_5_30843": 0.44,
      "m_m_5_30874": 12.6,
      "m_m_5_30842": 1,
      "m_m_5_5270": 0.77,
      "m_m_5_31970": 0.67,
      "m_m_5_5269": 0.01,
      "m_m_5_31977": 0.6,
      "m_m_5_31013": 112.33,
      "gancao": 3.69,
      "m_m_5_31012": 199.02,
      "m_m_5_90034": 1570,
      "m_m_5_89172": 22.39,
      "m_m_5_89304": 2568.7,
      "m_m_5_26057": 1400.95,
      "m_m_5_26231": 3.27,
      "m_m_5_89352": 283.07,
      "m_m_5_89350": 257.96,
      "m_m_5_71269": 94.07,
      "m_m_5_89346": 321,
      "m_m_5_89167": 10.79,
      "m_m_5_89348": 114.5,
      "m_m_5_71285": 127.37,
      "jieyuan_dan": 6.97,
      "m_m_5_30836": 2.94,
      "m_m_5_30832": 3.17,
      "m_m_5_30833": 2.18,
      "m_m_5_89324": 53.5,
      "m_m_5_30831": 4.63,
      "m_m_5_89973": 100.99,
      "m_m_5_31996": 0.67,
      "m_m_5_71241": 38.87,
      "m_m_5_71240": 80.88,
      "m_m_5_31995": 0.67,
      "m_m_5_71266": 21,
      "m_m_5_30838": 1.34,
      "shanhu": 5,
      "m_m_5_6646": 1.98,
      "m_m_5_30835": 3.99,
      "m_m_5_89974": 52,
      "m_m_5_6648": 3.65,
      "m_m_5_71267": 49.5,
      "m_m_5_90029": 230,
      "m_m_5_89168": 22.65,
      "yaoyin": 85.44,
      "m_m_5_31100": 12.01,
      "m_m_5_89322": 427.88,
      "shaoyao": 4.38,
      "m_m_5_90206": 78,
      "m_m_5_30834": 4.23,
      "m_m_5_31998": 0.68,
      "m_m_5_90035": 4000,
      "m_m_5_89328": 338.93,
      "m_m_5_89332": 446.85,
      "m_m_5_89340": 55.44,
      "m_m_5_89325": 514.4,
      "m_m_5_71258": 74.59,
      "m_m_5_89327": 99,
      "m_m_5_89966": 65.38,
      "m_m_5_10176": 3.2,
      "m_m_5_31991": 0.68,
      "m_m_5_89377": 200.71,
      "m_m_5_89968": 72,
      "m_m_5_31993": 0.69,
      "m_m_5_89376": 120.35,
      "m_m_5_89965": 65.52,
      "m_m_5_31992": 0.67,
      "m_m_5_89375": 250.51,
      "m_m_5_89963": 75.38,
      "m_m_5_89370": 999,
      "m_m_5_71192": 16,
      "m_m_5_89169": 10.79,
      "m_m_5_31994": 0.71,
      "m_m_5_89962": 55.01,
      "m_m_5_31139": 4166,
      "m_m_5_89964": 74.11,
      "m_m_5_10027": 169.08,
      "m_m_5_89961": 69.99,
      "tiekuang": 2.86,
      "m_m_5_30676": 4.18,
      "m_m_5_30678": 2.69,
      "m_m_5_30674": 3.32,
      "m_m_5_30675": 3.45,
      "m_m_5_89967": 59,
      "m_m_5_89367": 650.71,
      "m_m_5_6246": 0.07,
      "m_m_8_25762": 10.39,
      "m_m_5_30841": 9.99,
      "m_m_5_35708": 6.49,
      "m_m_5_90353": 2299,
      "m_m_5_90257": 251.82,
      "muban": 31.72,
      "muliao": 4.06,
      "m_m_5_35707": 6.49,
      "qiwuling": 31.4,
      "m_m_5_35716": 10.98,
      "m_m_5_35702": 0.66,
      "m_m_5_35715": 20.73,
      "zhuzi": 2.09,
      "m_m_5_35567": 2.27,
      "m_m_5_35704": 0.67,
      "m_m_5_35714": 27.14,
      "m_m_5_35701": 0.65,
      "m_m_5_35713": 22.06,
      "m_m_5_35705": 0.66,
      "m_m_5_89260": 9999.3,
      "m_m_10_2034": 1888.88,
      "m_m_10_93": 60,
      "m_m_5_35717": 1.97,
      "m_m_10_2037": 1999.99,
      "m_m_10_164": 299.99,
      "m_m_5_52337": 1188.68,
      "m_m_5_35772": 1249.84,
      "m_m_5_87917": 220.25,
      "m_m_5_87881": 6800,
      "zasui": 0.35,
      "g_5_30681": 1.99,
      "g_5_30680": 0.52,
      "m_x_5_89353": 251.97,
      "m_x_5_89359": 372.99,
      "m_x_5_89305": 2431.12,
      "m_x_5_89308": 3600.78,
      "m_x_5_89349": 279.99,
      "m_x_5_89355": 948,
      "m_x_5_89351": 433.88,
      "m_x_5_89357": 987.77,
      "m_x_5_89434": 2699.9,
      "m_x_5_89436": 3865.11,
      "m_x_5_89450": 19999.07,
      "m_x_5_89438": 3887.88,
      "m_x_5_89452": 17854.9,
      "m_x_5_89439": 3000.97,
      "m_x_5_89453": 19998,
      "m_x_5_89454": 14945.72,
      "m_x_5_89441": 3170.13,
      "m_x_5_89455": 17499.88,
      "m_x_5_89456": 17799.98,
      "m_x_5_89443": 3300.99,
      "m_x_5_89444": 3200.86,
      "m_x_5_89445": 3250,
      "m_x_5_89459": 25544.24,
      "m_x_5_89446": 2800.97,
      "m_x_5_89329": 418.96,
      "m_x_5_89335": 588,
      "m_x_5_89330": 404.99,
      "m_x_5_89336": 899.58,
      "m_x_5_89331": 638.65,
      "m_x_5_89337": 918,
      "m_x_5_89368": 411,
      "m_x_5_89372": 1510,
      "m_x_5_89369": 467.5,
      "m_x_5_89373": 888.88,
      "m_x_5_90436": 57.06,
      "m_x_5_89379": 3000,
      "m_x_5_89397": 21480.63,
      "m_x_5_89380": 4200.28,
      "m_x_5_90437": 45.09,
      "m_x_5_89381": 3999.01,
      "m_x_5_89383": 4338.69,
      "m_x_5_89384": 3743.73,
      "m_x_5_89385": 4799.76,
      "m_x_5_89386": 4035,
      "m_x_5_89388": 4020.97,
      "m_x_5_89406": 18888,
      "m_x_5_89389": 3141.9,
      "m_x_5_89390": 2923.99,
      "m_x_5_89391": 3240.7,
      "m_x_5_89409": 18888.01,
      "m_x_5_89392": 2999.92,
      "m_x_5_89393": 3648.94,
      "m_x_5_89394": 4191.01,
      "m_x_5_89412": 18995.11,
      "m_x_5_89395": 5542.31,
      "m_x_5_89432": 977.01,
      "m_x_10_157": 686.55,
      "m_x_10_1894": 199.99,
      "m_x_10_2229": 550,
      "m_x_5_89317": 850.4,
      "m_x_10_2241": 1479,
      "m_x_5_89319": 199.99,
      "m_x_5_89320": 1100.06,
      "m_x_5_89426": 1011.58,
      "m_x_5_89427": 999.94,
      "m_x_5_89428": 987,
      "m_x_5_89310": 6300,
      "m_x_5_89347": 548.99,
      "m_x_5_89356": 699.99,
      "m_x_5_89358": 540.4,
      "m_x_5_89326": 939.96,
      "m_x_5_89334": 700.98,
      "m_x_5_89338": 500,
      "m_x_5_89371": 1988.88,
      "m_x_5_26232": 1.07,
      "m_x_5_5232": 2.39,
      "m_x_5_5231": 5.14,
      "m_x_5_5230": 2,
      "m_x_5_5229": 5,
      "m_x_5_2304": 18888.21,
      "m_x_5_31053": 800.02,
      "m_x_5_2300": 13857.99,
      "m_x_5_31059": 10000,
      "m_x_5_2305": 4328.13,
      "m_x_5_31061": 500.71,
      "m_x_5_31062": 384.16,
      "m_x_5_71268": 82.23,
      "m_x_5_71272": 80.2,
      "m_x_5_71273": 91.02,
      "m_x_5_71274": 80.14,
      "m_x_5_71276": 27.51,
      "m_x_5_71278": 20.38,
      "m_x_5_71279": 55.2,
      "m_x_5_71280": 88.99,
      "m_x_5_3485": 158.14,
      "m_x_5_71282": 20,
      "m_x_5_3236": 210.85,
      "m_x_5_71283": 27.47,
      "m_x_5_2292": 2888.86,
      "m_x_5_71284": 80,
      "m_x_5_71286": 80.02,
      "m_x_5_71287": 82.13,
      "m_x_5_71288": 101.33,
      "m_x_5_71289": 20.96,
      "m_x_5_71290": 22.69,
      "m_x_5_71291": 23.25,
      "m_x_5_71294": 420.92,
      "m_x_5_71295": 222.07,
      "m_x_5_71296": 467.58,
      "m_x_5_71297": 182.09,
      "m_x_5_71298": 44,
      "m_x_5_71299": 408.29,
      "m_x_5_2303": 6370.16,
      "m_x_5_71300": 2.01,
      "m_x_5_89316": 940.88,
      "m_x_5_89318": 1482.98,
      "m_x_5_89361": 48.5,
      "m_x_5_89362": 65,
      "m_x_5_89363": 63.57,
      "m_x_5_89364": 68.88,
      "m_x_5_89365": 224.41,
      "m_x_5_89366": 80,
      "m_x_8_618": 299.97,
      "m_x_8_616": 600.06,
      "m_x_5_3810": 48.91,
      "m_x_8_25": 36.25,
      "m_x_8_21": 4.55,
      "m_x_8_624": 759.77,
      "m_x_8_625": 199,
      "m_x_8_627": 699.33,
      "m_x_5_2467": 60.76,
      "m_x_5_5245": 79.98,
      "m_x_5_5246": 78.32,
      "m_x_5_6077": 1,
      "m_x_8_31": 5.14,
      "m_x_8_69": 188.22,
      "m_x_8_70": 140.65,
      "m_x_5_22145": 77,
      "m_x_5_22917": 80.01,
      "m_x_5_22981": 126.98,
      "m_x_5_31252": 200.26,
      "m_x_5_31254": 160.26,
      "m_x_5_71193": 1197.68,
      "m_x_5_71195": 1654.56,
      "m_x_5_71196": 1160.58,
      "m_x_5_71197": 1999,
      "m_x_5_71198": 1223.38,
      "m_x_5_71199": 1007.91,
      "m_x_5_71200": 1542.53,
      "m_x_5_71201": 1149.4,
      "m_x_5_71202": 996.08,
      "m_x_5_71203": 1788.88,
      "m_x_5_71204": 1288.73,
      "m_x_5_71205": 1359.86,
      "m_x_5_71206": 1774.28,
      "m_x_5_71207": 1937.13,
      "m_x_5_71214": 1105.94,
      "m_x_5_71215": 2599.85,
      "m_x_5_71219": 687,
      "m_x_5_71223": 440.62,
      "m_x_5_71224": 422.3,
      "m_x_5_71225": 350,
      "m_x_5_71229": 394.86,
      "m_x_5_71239": 463.57,
      "m_x_5_89461": 991.87,
      "m_x_5_89462": 1290.75,
      "m_x_5_89463": 859.77,
      "m_x_5_89464": 878,
      "m_x_5_89465": 1103.69,
      "m_x_5_89466": 825.93,
      "m_x_5_89467": 1150,
      "m_x_5_89468": 800.17,
      "m_x_5_89469": 860.83,
      "m_x_5_89470": 1032.92,
      "m_x_5_89471": 1200.04,
      "m_x_5_89472": 990.33,
      "m_x_5_89473": 1276.67,
      "m_x_5_90289": 555.55,
      "m_x_5_31099": 30.2,
      "m_x_5_31103": 19.77,
      "m_x_5_31104": 55.58,
      "m_x_5_31105": 66,
      "m_x_5_31108": 163.43,
      "m_x_5_40538": 89.85,
      "m_x_5_71242": 120.73,
      "m_x_5_71243": 100.88,
      "m_x_5_71244": 80.32,
      "m_x_5_71245": 79.62,
      "m_x_5_71246": 83.21,
      "m_x_5_71247": 126.91,
      "m_x_5_71248": 90.64,
      "m_x_5_71250": 28.7,
      "m_x_5_71251": 29.98,
      "m_x_5_71252": 28.28,
      "m_x_5_71253": 40.22,
      "m_x_5_71254": 88.83,
      "m_x_5_71255": 20.98,
      "m_x_5_71256": 21.87,
      "m_x_5_71259": 89.33,
      "m_x_5_71260": 105.98,
      "m_x_5_71261": 114.3,
      "m_x_5_71262": 98.29,
      "m_x_5_71263": 73.94,
      "m_x_5_71264": 24.23,
      "m_x_5_71265": 38.88,
      "m_x_5_89341": 64.87,
      "m_x_5_89342": 55.17,
      "m_x_5_89343": 62.99,
      "m_x_5_89344": 50.19,
      "m_x_5_89345": 78.05,
      "m_x_5_89724": 153.57,
      "m_x_5_2631": 5.07,
      "m_x_8_635": 1449.99,
      "m_x_8_17544": 1896.13,
      "m_x_5_6247": 1.22,
      "m_x_5_6248": 0.7,
      "m_x_5_10028": 50.22,
      "m_x_5_31140": 370.76,
      "m_x_5_31141": 30.87,
      "m_x_5_31142": 200.79,
      "m_x_5_31143": 20,
      "m_x_5_40539": 222,
      "m_x_5_71129": 87.86,
      "m_x_5_71130": 79.32,
      "m_x_5_71131": 117,
      "m_x_5_71132": 187.02,
      "m_x_5_71133": 1180.43,
      "m_x_5_71134": 1900,
      "m_x_5_71135": 1499,
      "m_x_5_71137": 2185.38,
      "m_x_5_71141": 1666,
      "m_x_5_71143": 1800,
      "m_x_5_71145": 1283.33,
      "m_x_5_71147": 1993.87,
      "m_x_5_71148": 1199.84,
      "m_x_5_71149": 1800.99,
      "m_x_5_71150": 1400.95,
      "m_x_5_71151": 1447.81,
      "m_x_5_71152": 2328.37,
      "m_x_5_71153": 2597.11,
      "m_x_5_71159": 2057.63,
      "m_x_5_71160": 1263.4,
      "m_x_5_71161": 988.87,
      "m_x_5_71163": 832.98,
      "m_x_5_71164": 590,
      "m_x_5_71166": 650.79,
      "m_x_5_71167": 449.99,
      "m_x_5_71168": 495,
      "m_x_5_71169": 505.4,
      "m_x_5_71170": 499.03,
      "m_x_5_71171": 486.45,
      "m_x_5_71174": 393.15,
      "m_x_5_71175": 600.98,
      "m_x_5_71184": 432.32,
      "m_x_5_71185": 700.5,
      "m_x_5_71189": 29,
      "m_x_5_71190": 30.77,
      "m_x_5_71191": 49.24,
      "m_x_5_54537": 19.99,
      "m_x_5_89415": 770.49,
      "m_x_5_89416": 1022,
      "m_x_5_89417": 980.23,
      "m_x_5_89418": 724.99,
      "m_x_5_89419": 998.8,
      "m_x_5_89420": 777.75,
      "m_x_5_89421": 738.33,
      "m_x_5_89422": 799.15,
      "m_x_5_89423": 735.02,
      "m_x_5_89424": 790.49,
      "m_x_5_89425": 1000.54,
      "m_x_5_89429": 1099.67,
      "m_x_5_89430": 1521.01,
      "m_x_5_90213": 11.87,
      "m_x_10_171": 1888.55,
      "m_x_5_35004": 5.99,
      "m_x_5_35005": 2.33,
      "m_x_5_35006": 2.22,
      "m_x_5_35007": 2.42,
      "m_x_10_152": 994.02,
      "m_x_10_153": 699.91,
      "m_x_10_155": 1399.99,
      "m_x_10_158": 699.99,
      "m_x_10_165": 988.5,
      "m_x_10_166": 870.01,
      "m_x_10_170": 23.64,
      "m_x_10_95": 299.99,
      "m_x_10_105": 299.99,
      "m_x_10_106": 299.99,
      "m_x_5_35771": 696.8,
      "m_x_5_35773": 1111.29,
      "m_x_5_35774": 700.69,
      "m_x_5_35775": 333.26,
      "m_x_10_132": 400.17,
      "m_x_10_137": 400,
      "m_x_10_145": 999.99,
      "m_x_10_146": 696.62,
      "m_x_10_147": 695.75,
      "m_x_10_130": 421.02,
      "m_x_10_114": 500,
      "m_x_10_118": 400,
      "m_x_10_119": 499.2,
      "m_x_10_120": 400,
      "m_x_10_121": 475.38,
      "m_x_10_122": 499.99,
      "m_x_10_124": 999.18,
      "m_x_10_125": 999,
      "m_x_10_437": 1699.99,
      "m_x_10_438": 1699.99,
      "m_x_10_444": 2888.88,
      "m_x_10_492": 1888.88,
      "m_x_5_38127": 798.84,
      "m_x_5_38373": 1999.81,
      "m_x_5_38374": 1299.99,
      "m_x_5_38927": 5.06,
      "m_x_10_676": 760,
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
      "m_x_10_2036": 1999.99,
      "m_x_10_2097": 888.88,
      "m_x_10_2098": 888.88,
      "m_x_10_2099": 295,
      "m_x_10_2100": 888.88,
      "m_x_10_2101": 599.99,
      "m_x_10_2102": 599.99,
      "m_x_10_2103": 599.99,
      "m_x_10_2104": 599.99,
      "m_x_10_2105": 599.99,
      "m_x_10_2106": 400,
      "m_x_10_2107": 599.99,
      "m_x_10_2230": 510,
      "m_x_10_2231": 520,
      "m_x_10_2232": 520,
      "m_x_10_1895": 199.99,
      "m_x_10_1896": 199.99,
      "m_x_10_1897": 199.99,
      "m_x_10_1898": 199.99,
      "m_x_10_2035": 1888.88,
      "m_x_10_2233": 499,
      "m_x_10_2234": 510,
      "m_x_10_2235": 320,
      "m_x_10_2236": 350,
      "m_x_10_2237": 499,
      "m_x_10_2238": 330,
      "m_x_10_2242": 1494,
      "m_x_10_2243": 1489,
      "m_x_10_2244": 1479,
      "m_x_5_31983": 0.66,
      "m_x_5_1830": 19.94,
      "m_x_5_31975": 0.66,
      "m_x_5_1832": 8.95,
      "m_x_5_31971": 0.67,
      "m_x_5_32010": 1.99,
      "m_x_5_31982": 0.66,
      "m_x_5_35786": 3,
      "m_x_5_47758": 5,
      "m_x_5_6250": 0.78,
      "m_x_5_6251": 1.35,
      "m_x_5_35780": 6.45,
      "m_x_5_3574": 2.99
    },
    "s_changancheng": {
      "fengwangjiang": 184.97,
      "shoupijiao": 52.04,
      "qicaixian": 90.04,
      "bairanxian": 3,
      "m_m_5_30852": 18.85,
      "m_m_5_30853": 115.42,
      "m_m_5_30828": 4,
      "m_m_5_89165": 10.8,
      "m_m_5_32000": 1.9,
      "guajian_bei": 58.36,
      "baihua_bu": 57.53,
      "guajian_yao": 78,
      "shuran_bu": 71.38,
      "shuran_bag": 35.98,
      "m_m_5_10173": 31.99,
      "wuseshi": 103.98,
      "m_m_5_30856": 17.28,
      "m_m_5_30855": 170.96,
      "geyin_zhang": 98.98,
      "m_m_5_89298": 20.05,
      "m_m_5_30679": 15.8,
      "m_m_5_32004": 0.66,
      "m_m_5_30847": 22,
      "m_m_5_30846": 1.79,
      "yinsi_duan": 84.03,
      "m_m_5_32003": 0.69,
      "m_m_5_30848": 18.4,
      "m_m_5_32002": 0.68,
      "m_m_5_30850": 100.9,
      "m_m_5_30845": 107.85,
      "m_m_5_31397": 9,
      "m_m_5_89435": 4000.09,
      "m_m_5_31253": 200,
      "m_m_5_30844": 0.23,
      "m_m_5_30873": 17.49,
      "m_m_5_90205": 4,
      "m_m_5_3779": 4.92,
      "m_m_8_36148": 900.14,
      "m_m_5_30827": 1.47,
      "m_m_5_89970": 115,
      "m_m_5_32014": 128.88,
      "m_m_5_31985": 0.62,
      "lucai": 15.66,
      "m_m_5_1831": 16,
      "m_m_5_31973": 0.67,
      "m_m_5_30849": 6,
      "m_m_5_71293": 33.36,
      "m_m_5_30826": 1.15,
      "m_m_5_30825": 0.02,
      "m_m_5_89171": 10.78,
      "m_m_5_31974": 0.55,
      "m_m_5_71292": 30.59,
      "m_m_5_30824": 0.17,
      "m_m_5_71281": 12.09,
      "m_m_5_30823": 0.21,
      "m_m_5_31969": 0.67,
      "m_m_5_71277": 20,
      "m_m_5_89315": 1083,
      "m_m_5_89969": 93.24,
      "m_m_5_31976": 0.66,
      "m_m_5_89303": 2020,
      "m_m_5_89971": 114.71,
      "lushui": 14,
      "m_m_5_30875": 0.24,
      "m_m_5_30829": 0.68,
      "m_m_5_30843": 0.36,
      "m_m_5_30874": 15.8,
      "m_m_5_30842": 0.99,
      "m_m_5_5270": 1,
      "m_m_5_31970": 0.65,
      "m_m_5_5269": 0.07,
      "m_m_5_31977": 0.64,
      "m_m_5_31013": 120.52,
      "gancao": 3.33,
      "m_m_5_31012": 211.21,
      "m_m_5_89172": 19.36,
      "m_m_5_26057": 950,
      "m_m_5_26231": 1.93,
      "m_m_5_89352": 286.86,
      "m_m_5_89350": 280.4,
      "m_m_5_71269": 86.44,
      "m_m_5_89346": 333.47,
      "m_m_5_89167": 10.79,
      "m_m_5_89348": 124.2,
      "m_m_5_71285": 80.29,
      "m_m_5_30836": 1.55,
      "m_m_5_30832": 4.15,
      "m_m_5_30833": 3.97,
      "m_m_5_89324": 77.99,
      "m_m_5_30831": 3.85,
      "m_m_5_89973": 114.52,
      "m_m_5_31996": 0.67,
      "m_m_5_71240": 80.07,
      "m_m_5_31995": 0.67,
      "m_m_5_71266": 43.44,
      "m_m_5_30838": 1.41,
      "shanhu": 3.54,
      "m_m_5_6646": 0.67,
      "m_m_5_30835": 2.58,
      "m_m_5_89974": 45,
      "m_m_5_6648": 2.98,
      "m_m_5_71267": 22.81,
      "m_m_5_90029": 450.05,
      "yaoyin": 85.5,
      "shaoyao": 2.65,
      "m_m_5_90206": 119.78,
      "m_m_5_30834": 2.63,
      "m_m_5_31998": 0.66,
      "m_m_5_89328": 394.95,
      "m_m_5_89340": 60.6,
      "m_m_5_89325": 382.72,
      "m_m_5_31999": 0.64,
      "m_m_5_89327": 53.65,
      "m_m_5_89966": 90.72,
      "m_m_5_10176": 3.38,
      "m_m_5_31991": 0.66,
      "m_m_5_89968": 77.28,
      "m_m_5_89376": 196.91,
      "m_m_5_89965": 69.2,
      "m_m_5_31992": 0.62,
      "m_m_5_89963": 53.87,
      "m_m_5_89169": 10.63,
      "m_m_5_89962": 53.27,
      "m_m_5_31139": 4770.2,
      "m_m_5_89964": 66.52,
      "m_m_5_10027": 43.98,
      "m_m_5_89961": 54.86,
      "tiekuang": 2.43,
      "m_m_5_30676": 2.64,
      "m_m_5_30678": 2,
      "m_m_5_30674": 3.31,
      "m_m_5_30675": 3.93,
      "m_m_5_89967": 65.1,
      "m_m_5_89367": 1999.99,
      "m_m_5_6249": 0.67,
      "m_m_8_25762": 17.49,
      "m_m_5_30841": 3,
      "m_m_5_35708": 6.48,
      "m_m_8_632": 480,
      "m_m_8_634": 480,
      "m_m_5_90353": 2999,
      "muban": 27.78,
      "muliao": 3.14,
      "m_m_5_35707": 6.49,
      "m_m_5_35703": 0.66,
      "qiwuling": 26.28,
      "m_m_5_35716": 8.47,
      "m_m_5_35715": 18.98,
      "zhuzi": 2.59,
      "m_m_5_35567": 2.49,
      "m_m_5_35704": 0.67,
      "m_m_5_35714": 89.98,
      "m_m_5_35701": 0.66,
      "m_m_5_35713": 20,
      "m_m_5_35705": 0.64,
      "m_m_10_1778": 925,
      "m_m_10_2034": 999,
      "m_m_5_35717": 1.86,
      "m_m_10_2037": 1599.99,
      "m_m_5_52337": 1149.89,
      "m_m_5_35772": 1176.96,
      "m_m_5_87917": 275.5,
      "m_m_5_87881": 9453.96,
      "zasui": 0.14,
      "g_5_30681": 0.43,
      "g_5_30680": 0.48,
      "m_x_5_89353": 485.31,
      "m_x_5_89359": 900,
      "m_x_5_89305": 2597.1,
      "m_x_5_89308": 2798.98,
      "m_x_5_89349": 423.55,
      "m_x_5_89355": 881.34,
      "m_x_5_89351": 400.22,
      "m_x_5_89357": 1095.81,
      "m_x_5_89438": 4097.27,
      "m_x_5_89439": 4000.59,
      "m_x_5_89440": 3231.33,
      "m_x_5_89454": 13536.17,
      "m_x_5_89441": 3499.71,
      "m_x_5_89455": 18800.48,
      "m_x_5_89443": 4333.87,
      "m_x_5_89444": 4666.66,
      "m_x_5_89445": 3887.21,
      "m_x_5_89459": 24925,
      "m_x_5_89446": 3665.87,
      "m_x_5_89460": 29999.99,
      "m_x_5_89329": 487.51,
      "m_x_5_89335": 999.97,
      "m_x_5_89331": 439.25,
      "m_x_5_89337": 950.22,
      "m_x_5_89368": 426.04,
      "m_x_5_89372": 1888.76,
      "m_x_5_89369": 450.6,
      "m_x_5_90436": 55.88,
      "m_x_5_89379": 3330.84,
      "m_x_5_89397": 19947.62,
      "m_x_5_89380": 4700.45,
      "m_x_5_90437": 58.79,
      "m_x_5_89381": 4179.97,
      "m_x_5_89383": 5587,
      "m_x_5_89384": 4008.99,
      "m_x_5_89385": 4896,
      "m_x_5_89386": 3327.21,
      "m_x_5_89388": 3199.86,
      "m_x_5_89406": 16588.76,
      "m_x_5_89389": 3400,
      "m_x_5_89390": 3871.6,
      "m_x_5_89408": 14300.13,
      "m_x_5_89391": 3300.35,
      "m_x_5_89409": 16666.64,
      "m_x_5_89393": 4444.56,
      "m_x_5_89394": 5222.59,
      "m_x_5_89412": 25323,
      "m_x_5_89396": 3899.88,
      "m_x_10_2229": 522,
      "m_x_5_89317": 602.59,
      "m_x_10_2028": 648.77,
      "m_x_10_2241": 1499.98,
      "m_x_5_89319": 200,
      "m_x_5_89320": 779.26,
      "m_x_5_89426": 1580.39,
      "m_x_5_89428": 1711.88,
      "m_x_5_89347": 1111.11,
      "m_x_5_89356": 760.04,
      "m_x_5_89358": 954.52,
      "m_x_5_89326": 840.72,
      "m_x_5_89334": 599.66,
      "m_x_5_26232": 5,
      "m_x_5_5232": 2.99,
      "m_x_5_5231": 2.84,
      "m_x_5_5230": 1.36,
      "m_x_5_5229": 0.82,
      "m_x_5_2304": 17588,
      "m_x_5_31054": 450,
      "m_x_5_31055": 99.99,
      "m_x_5_31056": 149.98,
      "m_x_5_31059": 99,
      "m_x_5_71268": 93.07,
      "m_x_5_71270": 102.03,
      "m_x_5_71271": 85.24,
      "m_x_5_71272": 82.69,
      "m_x_5_71273": 104.09,
      "m_x_5_71274": 84.18,
      "m_x_5_71276": 23.97,
      "m_x_5_71278": 12.9,
      "m_x_5_71279": 39.99,
      "m_x_5_3505": 1958,
      "m_x_5_71280": 11.22,
      "m_x_5_71282": 20.46,
      "m_x_5_71283": 49,
      "m_x_5_71284": 80,
      "m_x_5_71286": 132.2,
      "m_x_5_71287": 112.49,
      "m_x_5_71288": 89.73,
      "m_x_5_71289": 10.2,
      "m_x_5_71290": 12.41,
      "m_x_5_71294": 690.58,
      "m_x_5_71295": 550,
      "m_x_5_71296": 548.99,
      "m_x_5_71297": 500,
      "m_x_5_71298": 44.54,
      "m_x_5_71300": 8.83,
      "m_x_5_89316": 1049.4,
      "m_x_5_89318": 1444.87,
      "m_x_5_89361": 60,
      "m_x_5_89362": 49,
      "m_x_5_89363": 60,
      "m_x_5_89364": 90,
      "m_x_5_89366": 68,
      "m_x_8_616": 565.7,
      "m_x_5_3810": 44.11,
      "m_x_8_25": 27,
      "m_x_8_26": 28.65,
      "m_x_8_23": 23.7,
      "m_x_5_2467": 55,
      "m_x_8_38": 15.58,
      "m_x_5_5245": 49.6,
      "m_x_5_5246": 78.03,
      "m_x_8_69": 173.16,
      "m_x_8_70": 135,
      "m_x_5_22145": 69.88,
      "m_x_5_22981": 130.5,
      "m_x_5_31252": 298.41,
      "m_x_5_31254": 222.15,
      "m_x_5_71195": 2888.88,
      "m_x_5_71196": 1500.93,
      "m_x_5_71198": 1800.01,
      "m_x_5_71199": 1612.24,
      "m_x_5_71202": 1189,
      "m_x_5_71203": 1800.47,
      "m_x_5_71205": 1198.26,
      "m_x_5_71214": 1345.12,
      "m_x_5_71215": 1888,
      "m_x_5_71222": 419.56,
      "m_x_5_71223": 880.96,
      "m_x_5_71226": 985.25,
      "m_x_5_71227": 811,
      "m_x_5_71229": 439.03,
      "m_x_5_71230": 555.11,
      "m_x_5_71239": 463.87,
      "m_x_5_89461": 1285.86,
      "m_x_5_89462": 1299,
      "m_x_5_89463": 998.5,
      "m_x_5_89464": 984.9,
      "m_x_5_89466": 590.87,
      "m_x_5_89467": 900,
      "m_x_5_89468": 1299.59,
      "m_x_5_89469": 777.82,
      "m_x_5_89470": 1666.66,
      "m_x_5_89471": 1400,
      "m_x_5_89472": 1199,
      "m_x_5_89473": 1519.48,
      "m_x_5_90289": 599.96,
      "m_x_5_31099": 15.5,
      "m_x_5_31103": 19.99,
      "m_x_5_31104": 59.99,
      "m_x_5_31105": 74.35,
      "m_x_5_31106": 50,
      "m_x_5_31107": 10.92,
      "m_x_5_31108": 32.28,
      "m_x_5_40538": 166.8,
      "m_x_5_71242": 148.31,
      "m_x_5_71243": 138.45,
      "m_x_5_71244": 108.78,
      "m_x_5_71245": 44.31,
      "m_x_5_71246": 95.78,
      "m_x_5_71247": 98.63,
      "m_x_5_71248": 80,
      "m_x_5_71250": 20,
      "m_x_5_71251": 19.88,
      "m_x_5_71252": 31.44,
      "m_x_5_71253": 60.65,
      "m_x_5_71254": 44.43,
      "m_x_5_71255": 14.43,
      "m_x_5_71256": 45,
      "m_x_5_71259": 90.13,
      "m_x_5_71260": 81.29,
      "m_x_5_71261": 99.31,
      "m_x_5_71262": 80.5,
      "m_x_5_71263": 25,
      "m_x_5_71264": 44,
      "m_x_5_71265": 35.44,
      "m_x_5_89341": 87.31,
      "m_x_5_89343": 55.67,
      "m_x_5_89344": 45.99,
      "m_x_5_89724": 130,
      "m_x_5_2631": 55.53,
      "m_x_8_629": 202.84,
      "m_x_5_2189": 55.38,
      "m_x_8_633": 485,
      "m_x_5_6247": 0.7,
      "m_x_5_6248": 0.62,
      "m_x_5_10028": 54.03,
      "m_x_5_31140": 98.55,
      "m_x_5_31141": 489.51,
      "m_x_5_31142": 555,
      "m_x_5_31143": 97,
      "m_x_5_71129": 119.91,
      "m_x_5_71130": 106.08,
      "m_x_5_71131": 118.36,
      "m_x_5_71132": 288.88,
      "m_x_5_71133": 1412.97,
      "m_x_5_71134": 2221.21,
      "m_x_5_71143": 2489.03,
      "m_x_5_71144": 2400.76,
      "m_x_5_71145": 1388.58,
      "m_x_5_71146": 1507.77,
      "m_x_5_71147": 2399.4,
      "m_x_5_71148": 1431.36,
      "m_x_5_71151": 1436.74,
      "m_x_5_71152": 2500,
      "m_x_5_71153": 3358.78,
      "m_x_5_71160": 1906.33,
      "m_x_5_71161": 788.88,
      "m_x_5_71164": 961,
      "m_x_5_71168": 722,
      "m_x_5_71169": 551,
      "m_x_5_71170": 502.01,
      "m_x_5_71171": 598.85,
      "m_x_5_71172": 860.01,
      "m_x_5_71174": 698.74,
      "m_x_5_71182": 911,
      "m_x_5_71183": 999.27,
      "m_x_5_71185": 960.19,
      "m_x_5_71189": 28.08,
      "m_x_5_71190": 20.79,
      "m_x_5_54537": 58.49,
      "m_x_5_89415": 978.68,
      "m_x_5_89416": 1115.59,
      "m_x_5_89417": 1135.11,
      "m_x_5_89418": 800.21,
      "m_x_5_89419": 1100,
      "m_x_5_89420": 999.69,
      "m_x_5_89421": 968.98,
      "m_x_5_89422": 788.5,
      "m_x_5_89423": 880,
      "m_x_5_89424": 1380.95,
      "m_x_5_89425": 1290.64,
      "m_x_5_89430": 1766.44,
      "m_x_10_171": 1599.75,
      "m_x_5_35004": 4,
      "m_x_5_35005": 3.19,
      "m_x_5_35006": 2,
      "m_x_5_35007": 2.37,
      "m_x_10_154": 1299.99,
      "m_x_10_156": 699.99,
      "m_x_10_167": 1199.99,
      "m_x_10_169": 1199.99,
      "m_x_10_170": 10.51,
      "m_x_10_98": 299.99,
      "m_x_5_35771": 599.68,
      "m_x_5_35773": 160.15,
      "m_x_10_140": 699.39,
      "m_x_10_141": 2888.88,
      "m_x_10_143": 699.99,
      "m_x_10_150": 1888.88,
      "m_x_10_120": 251,
      "m_x_10_434": 888.88,
      "m_x_10_437": 1888.88,
      "m_x_10_438": 1888.88,
      "m_x_5_38127": 400.23,
      "m_x_5_38374": 1146.02,
      "m_x_5_38927": 4.71,
      "m_x_10_671": 1199.99,
      "m_x_10_680": 1888.88,
      "m_x_10_957": 999.99,
      "m_x_10_1085": 888.88,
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
      "m_x_10_1776": 2333.82,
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
      "m_x_10_2230": 366,
      "m_x_10_2231": 520,
      "m_x_10_2232": 570.36,
      "m_x_10_2032": 385.78,
      "m_x_10_2033": 386.42,
      "m_x_10_2035": 999,
      "m_x_10_2233": 570,
      "m_x_10_2234": 520,
      "m_x_10_2235": 511,
      "m_x_10_2236": 540,
      "m_x_10_2237": 515,
      "m_x_10_2238": 195,
      "m_x_10_2242": 1599.96,
      "m_x_10_2243": 1449,
      "m_x_10_2244": 1428,
      "m_x_5_87875": 245,
      "m_x_5_87805": 200,
      "m_x_5_90212": 200,
      "m_x_5_31983": 0.65,
      "m_x_5_1830": 17.1,
      "m_x_5_31975": 0.65,
      "m_x_5_31971": 0.64,
      "m_x_5_32007": 1.9,
      "m_x_5_32010": 2.06,
      "m_x_5_31980": 0.62,
      "m_x_5_35786": 0.74,
      "m_x_5_6250": 1.19,
      "m_x_5_6251": 1.17,
      "m_x_5_10030": 18,
      "m_x_5_35780": 6.99,
      "m_x_5_2871": 2.98,
      "m_x_5_3574": 2.49
    },
    "s_douzhuang": {
      "dimai": 27699,
      "fengwangjiang": 151.64,
      "shoupijiao": 51.57,
      "qicaixian": 96.46,
      "bairanxian": 3.26,
      "fengyu_yi": 960.88,
      "m_m_5_30852": 14.47,
      "m_m_5_30853": 117.01,
      "m_m_5_30828": 4.3,
      "m_m_5_32000": 0.61,
      "guajian_bei": 64.87,
      "baihua_bu": 65.3,
      "guajian_yao": 88.01,
      "shuran_bu": 74.66,
      "m_m_5_32001": 0.67,
      "shuran_bag": 20,
      "m_m_5_10173": 30.05,
      "wuseshi": 106,
      "m_m_5_30856": 14.97,
      "m_m_5_30855": 154.82,
      "geyin_zhang": 180.66,
      "m_m_5_89298": 20.08,
      "m_m_5_30679": 16.35,
      "m_m_5_32004": 0.65,
      "m_m_5_30847": 10.77,
      "m_m_5_30846": 1.72,
      "yinsi_duan": 96.6,
      "m_m_5_32003": 0.7,
      "m_m_5_30848": 18.96,
      "m_m_5_32002": 0.66,
      "m_m_5_30850": 100.29,
      "m_m_5_30845": 107.94,
      "m_m_5_31397": 1.37,
      "m_m_5_89435": 3749,
      "m_m_5_31253": 183.67,
      "m_m_5_30844": 0.22,
      "m_m_5_90210": 87.13,
      "m_m_5_35718": 16.19,
      "m_m_5_30873": 12,
      "m_m_5_90205": 9.88,
      "m_m_8_614": 566.33,
      "shanshui_juan": 200,
      "m_m_5_3779": 8.14,
      "m_m_8_36148": 1098.87,
      "m_m_5_89475": 1999,
      "m_m_5_89474": 1197,
      "m_m_5_3820": 12.49,
      "m_m_5_30827": 1.3,
      "m_m_5_89970": 109.99,
      "m_m_5_32014": 139.99,
      "m_m_5_31978": 0.67,
      "m_m_5_31985": 0.7,
      "lucai": 15.6,
      "m_m_5_1831": 18,
      "m_m_5_31973": 0.67,
      "m_m_5_30849": 6.01,
      "m_m_5_71293": 33.76,
      "m_m_5_30826": 0.79,
      "m_m_5_89171": 10.75,
      "m_m_5_31974": 0.68,
      "m_m_5_31968": 0.67,
      "m_m_5_71292": 17,
      "m_m_5_30824": 0.87,
      "m_m_5_31967": 0.65,
      "m_m_5_71281": 18,
      "m_m_5_30823": 0.6,
      "m_m_5_31969": 0.69,
      "m_m_5_71277": 36.11,
      "m_m_5_89315": 929,
      "m_m_5_89969": 80.87,
      "m_m_5_31976": 0.68,
      "m_m_5_89303": 2034.33,
      "m_m_5_89971": 110.82,
      "lushui": 15.35,
      "m_m_5_30875": 1.09,
      "m_m_5_30829": 0.99,
      "m_m_5_30843": 0.41,
      "m_m_5_30874": 13.99,
      "m_m_5_30842": 0.36,
      "m_m_5_5270": 0.56,
      "m_m_5_31970": 0.67,
      "m_m_5_5269": 0.01,
      "m_m_5_31977": 0.67,
      "m_m_5_31013": 114.08,
      "gancao": 3.49,
      "m_m_5_31012": 208.42,
      "m_m_5_89304": 2300.5,
      "m_m_5_26057": 990,
      "m_m_5_26231": 1.11,
      "m_m_5_89352": 238.08,
      "m_m_5_89350": 228.92,
      "m_m_5_71269": 96.08,
      "m_m_5_89346": 322.3,
      "m_m_5_89167": 10.79,
      "m_m_5_89348": 124.99,
      "m_m_5_71285": 80.07,
      "m_m_5_30836": 0.88,
      "m_m_5_30832": 3.27,
      "m_m_5_30833": 2.81,
      "m_m_5_89324": 60.98,
      "m_m_5_30831": 1.88,
      "m_m_5_89973": 90,
      "m_m_5_31996": 0.68,
      "m_m_5_71240": 48.49,
      "m_m_5_31995": 0.67,
      "m_m_5_71266": 25,
      "m_m_5_30838": 1.33,
      "shanhu": 3.97,
      "m_m_5_6646": 1.88,
      "m_m_5_30835": 2.87,
      "m_m_5_89974": 49.19,
      "m_m_5_6648": 3.22,
      "m_m_5_71267": 88.17,
      "m_m_5_90029": 958,
      "m_m_5_89168": 22.49,
      "yaoyin": 87.99,
      "m_m_5_89322": 800,
      "shaoyao": 1.99,
      "m_m_5_90206": 24.97,
      "m_m_5_30834": 2.98,
      "m_m_5_31998": 0.67,
      "m_m_5_89328": 444.6,
      "m_m_5_89332": 706.15,
      "m_m_5_89340": 59.56,
      "m_m_5_89325": 393,
      "m_m_5_71258": 75.17,
      "m_m_5_31999": 0.65,
      "m_m_5_89327": 47.97,
      "m_m_5_89966": 69.7,
      "m_m_5_10176": 3.39,
      "m_m_5_31991": 0.67,
      "m_m_5_89377": 318.88,
      "m_m_5_89968": 76.86,
      "m_m_5_31993": 0.69,
      "m_m_5_89376": 120.16,
      "m_m_5_89965": 65.05,
      "m_m_5_31992": 0.62,
      "m_m_5_89963": 62.58,
      "m_m_5_71192": 10.88,
      "m_m_5_89169": 10.75,
      "m_m_5_31994": 0.69,
      "m_m_5_89962": 50.61,
      "m_m_5_31139": 4200.98,
      "m_m_5_89964": 76.13,
      "m_m_5_10027": 99,
      "m_m_5_89961": 49.32,
      "tiekuang": 3.19,
      "m_m_5_30676": 3.37,
      "m_m_5_30678": 1.95,
      "m_m_5_30674": 3.99,
      "m_m_5_30675": 3.99,
      "m_m_5_89967": 69.95,
      "m_m_5_89367": 599.3,
      "m_m_5_6246": 0.18,
      "m_m_8_25762": 30.8,
      "m_m_5_30841": 3,
      "m_m_5_10172": 31.86,
      "m_m_8_632": 300.03,
      "m_m_8_636": 300.18,
      "m_m_5_2578": 7.99,
      "m_m_5_6066": 0.07,
      "muban": 29.01,
      "muliao": 4.22,
      "m_m_5_35707": 6.47,
      "m_m_5_35703": 0.67,
      "qiwuling": 27.79,
      "m_m_5_35716": 16.85,
      "m_m_5_35702": 0.7,
      "m_m_5_35715": 16,
      "zhuzi": 3.8,
      "m_m_5_35567": 2.56,
      "m_m_5_35704": 0.67,
      "m_m_5_35714": 35,
      "m_m_5_35701": 0.67,
      "m_m_5_35713": 20,
      "m_m_5_35705": 1.67,
      "m_m_10_1779": 859.78,
      "m_m_10_1880": 1089.98,
      "m_m_10_2034": 1199.98,
      "m_m_5_35717": 1.2,
      "m_m_5_52337": 1146.3,
      "m_m_5_35772": 1589.83,
      "m_m_5_87917": 252.16,
      "m_m_5_87881": 7387.6,
      "zasui": 0.41,
      "g_5_30681": 0.9,
      "g_5_30680": 1.17,
      "m_x_5_89353": 386.25,
      "m_x_5_89359": 755.65,
      "m_x_5_89305": 1761.46,
      "m_x_5_89308": 4566.5,
      "m_x_5_89349": 391.72,
      "m_x_5_89355": 795.94,
      "m_x_5_89351": 376,
      "m_x_5_89357": 700.61,
      "m_x_5_89434": 3100.39,
      "m_x_5_89436": 3450.87,
      "m_x_5_89438": 3310.31,
      "m_x_5_89452": 18002,
      "m_x_5_89439": 2500.51,
      "m_x_5_89453": 18810.78,
      "m_x_5_89440": 3010.24,
      "m_x_5_89441": 3110.23,
      "m_x_5_89455": 17299.51,
      "m_x_5_89443": 3230.81,
      "m_x_5_89444": 2930.74,
      "m_x_5_89445": 3100.98,
      "m_x_5_89459": 18712.2,
      "m_x_5_89446": 2250.2,
      "m_x_5_89329": 449.59,
      "m_x_5_89335": 988.98,
      "m_x_5_89331": 366.8,
      "m_x_5_89337": 896.89,
      "m_x_5_89368": 433.97,
      "m_x_5_89372": 1998.42,
      "m_x_5_89369": 568.18,
      "m_x_5_90436": 64.97,
      "m_x_5_89379": 2740.64,
      "m_x_5_89397": 16990.92,
      "m_x_5_90437": 34,
      "m_x_5_89381": 5080.43,
      "m_x_5_89383": 3600.07,
      "m_x_5_89384": 3000.96,
      "m_x_5_89385": 3966.23,
      "m_x_5_89386": 3040.5,
      "m_x_5_89404": 17056.84,
      "m_x_5_89388": 2820.06,
      "m_x_5_89406": 18000,
      "m_x_5_89389": 2830,
      "m_x_5_89390": 2740.32,
      "m_x_5_89391": 3120.06,
      "m_x_5_89392": 2819.95,
      "m_x_5_89393": 3600.89,
      "m_x_5_89411": 19009.14,
      "m_x_5_89394": 3540.84,
      "m_x_5_89396": 2800,
      "m_x_5_89432": 998.58,
      "m_x_5_38122": 910.4,
      "m_x_10_1894": 99.94,
      "m_x_10_2229": 688.88,
      "m_x_5_89317": 439.36,
      "m_x_10_2028": 999,
      "m_x_10_2241": 1340,
      "m_x_5_89319": 48,
      "m_x_5_89320": 500.02,
      "m_x_5_89427": 1574.15,
      "m_x_5_89428": 1200.69,
      "m_x_5_89347": 687,
      "m_x_5_89356": 488.84,
      "m_x_5_89358": 798,
      "m_x_5_89323": 2222,
      "m_x_5_89326": 933.03,
      "m_x_5_89334": 930.22,
      "m_x_5_89338": 2386.1,
      "m_x_5_89371": 1000,
      "m_x_5_26232": 0.99,
      "m_x_5_5232": 1.78,
      "m_x_5_5231": 1.03,
      "m_x_5_5230": 0.9,
      "m_x_5_5229": 1.91,
      "m_x_5_31050": 5,
      "m_x_5_31051": 751.66,
      "m_x_5_31055": 10000,
      "m_x_5_2299": 12900.14,
      "m_x_5_31056": 28.31,
      "m_x_5_2300": 13333.26,
      "m_x_5_31057": 498.45,
      "m_x_5_31059": 4000,
      "m_x_5_2305": 6999,
      "m_x_5_71268": 104,
      "m_x_5_71270": 200.96,
      "m_x_5_2302": 944.05,
      "m_x_5_71271": 84.39,
      "m_x_5_71272": 83.05,
      "m_x_5_71273": 158.7,
      "m_x_5_71274": 82.25,
      "m_x_5_71275": 80,
      "m_x_5_71278": 7.94,
      "m_x_5_71279": 8,
      "m_x_5_3505": 999.7,
      "m_x_5_71280": 10,
      "m_x_5_3485": 125.8,
      "m_x_5_71282": 7.06,
      "m_x_5_3236": 700,
      "m_x_5_71283": 20.97,
      "m_x_5_2292": 3000.67,
      "m_x_5_71284": 80,
      "m_x_5_71286": 81,
      "m_x_5_71287": 79.5,
      "m_x_5_71288": 88.91,
      "m_x_5_71290": 13.99,
      "m_x_5_71291": 8,
      "m_x_5_71294": 500.59,
      "m_x_5_71295": 460,
      "m_x_5_71296": 390,
      "m_x_5_71297": 289,
      "m_x_5_71298": 39.47,
      "m_x_5_71300": 8.99,
      "m_x_5_89316": 1350.3,
      "m_x_5_89318": 1291.92,
      "m_x_5_89361": 30.53,
      "m_x_5_89362": 43.18,
      "m_x_5_89363": 48.07,
      "m_x_5_89364": 78.21,
      "m_x_5_89365": 175,
      "m_x_5_3810": 80.32,
      "m_x_8_26": 10.06,
      "m_x_8_621": 500,
      "m_x_8_622": 685,
      "m_x_8_624": 718.05,
      "m_x_8_22": 15.84,
      "m_x_8_23": 25.98,
      "m_x_8_24": 0.61,
      "m_x_8_627": 499.82,
      "m_x_5_2467": 1,
      "m_x_8_37": 2.93,
      "m_x_5_5245": 50,
      "m_x_5_5246": 50.58,
      "m_x_5_6077": 1,
      "m_x_8_31": 5.01,
      "m_x_8_69": 79,
      "m_x_8_70": 139,
      "m_x_5_22145": 68.87,
      "m_x_5_22917": 101.87,
      "m_x_5_22981": 128,
      "m_x_5_31254": 184.5,
      "m_x_5_71195": 2295.02,
      "m_x_5_71196": 1032.15,
      "m_x_5_71197": 2995.2,
      "m_x_5_71198": 1235.7,
      "m_x_5_71199": 1190.53,
      "m_x_5_71200": 1720,
      "m_x_5_71201": 1166.38,
      "m_x_5_71202": 1120.5,
      "m_x_5_71203": 1860.68,
      "m_x_5_71204": 1136.18,
      "m_x_5_71205": 1161.95,
      "m_x_5_71206": 1770.46,
      "m_x_5_71214": 1060.01,
      "m_x_5_71215": 1876,
      "m_x_5_71219": 191.52,
      "m_x_5_71221": 210.55,
      "m_x_5_71222": 265.99,
      "m_x_5_71223": 195.92,
      "m_x_5_71224": 180.56,
      "m_x_5_71225": 220.17,
      "m_x_5_71228": 180.98,
      "m_x_5_71229": 464.03,
      "m_x_5_71231": 195.98,
      "m_x_5_71237": 217.88,
      "m_x_5_71239": 200.86,
      "m_x_5_89461": 990.82,
      "m_x_5_89462": 1119,
      "m_x_5_89463": 1900.42,
      "m_x_5_89464": 913.87,
      "m_x_5_89465": 999.83,
      "m_x_5_89466": 842.01,
      "m_x_5_89467": 998.22,
      "m_x_5_89468": 886.25,
      "m_x_5_89469": 961.91,
      "m_x_5_89470": 1600.63,
      "m_x_5_89471": 1449.19,
      "m_x_5_89472": 1742.86,
      "m_x_5_89473": 1109,
      "m_x_5_90289": 680.34,
      "m_x_5_31099": 153.84,
      "m_x_5_31103": 13.22,
      "m_x_5_31104": 40.62,
      "m_x_5_31105": 277.77,
      "m_x_5_31106": 20,
      "m_x_5_40538": 68.9,
      "m_x_5_71242": 93.09,
      "m_x_5_71243": 104.34,
      "m_x_5_71244": 170.5,
      "m_x_5_71245": 100.36,
      "m_x_5_71246": 86.9,
      "m_x_5_71247": 98.56,
      "m_x_5_71248": 299.78,
      "m_x_5_71249": 60.16,
      "m_x_5_71250": 16,
      "m_x_5_71251": 63.85,
      "m_x_5_71252": 9.3,
      "m_x_5_71253": 77.58,
      "m_x_5_71254": 44.88,
      "m_x_5_71255": 62.81,
      "m_x_5_71259": 80,
      "m_x_5_71260": 104.9,
      "m_x_5_71261": 92.93,
      "m_x_5_71262": 78.87,
      "m_x_5_71263": 88.25,
      "m_x_5_71264": 41.31,
      "m_x_5_71265": 100,
      "m_x_5_89341": 92.99,
      "m_x_5_89342": 40.84,
      "m_x_5_89343": 69,
      "m_x_5_89344": 100.11,
      "m_x_5_89345": 55.39,
      "m_x_5_89724": 279,
      "m_x_5_2589": 11.98,
      "m_x_8_629": 300.93,
      "m_x_8_631": 350,
      "m_x_5_2603": 5.4,
      "m_x_5_6069": 0.06,
      "m_x_5_6073": 0.21,
      "m_x_5_6247": 1.14,
      "m_x_5_6248": 1.44,
      "m_x_5_10028": 60.38,
      "m_x_5_31140": 333.54,
      "m_x_5_40539": 160.8,
      "m_x_5_71129": 108.88,
      "m_x_5_71130": 93.82,
      "m_x_5_71131": 128.22,
      "m_x_5_71133": 1120.29,
      "m_x_5_71134": 2008.35,
      "m_x_5_71135": 1600.51,
      "m_x_5_71136": 1040.13,
      "m_x_5_71139": 2227.02,
      "m_x_5_71140": 1998.23,
      "m_x_5_71141": 1938.35,
      "m_x_5_71143": 1880.85,
      "m_x_5_71144": 1580.73,
      "m_x_5_71145": 1160.45,
      "m_x_5_71146": 2086.6,
      "m_x_5_71147": 1640.85,
      "m_x_5_71148": 1195,
      "m_x_5_71150": 1440.72,
      "m_x_5_71151": 1314,
      "m_x_5_71152": 2490.5,
      "m_x_5_71153": 2163.51,
      "m_x_5_71160": 1130.99,
      "m_x_5_71164": 200.66,
      "m_x_5_71166": 210.12,
      "m_x_5_71168": 191.39,
      "m_x_5_71169": 175.98,
      "m_x_5_71170": 227.56,
      "m_x_5_71171": 265.59,
      "m_x_5_71173": 180.7,
      "m_x_5_71174": 220.22,
      "m_x_5_71175": 550.73,
      "m_x_5_71176": 195.57,
      "m_x_5_71184": 175.8,
      "m_x_5_71185": 228.26,
      "m_x_5_71186": 358.12,
      "m_x_5_71190": 89.39,
      "m_x_5_71191": 80.01,
      "m_x_5_89415": 884.72,
      "m_x_5_89416": 682.82,
      "m_x_5_89418": 699.25,
      "m_x_5_89419": 990.5,
      "m_x_5_89420": 1066.28,
      "m_x_5_89421": 800.46,
      "m_x_5_89422": 650.9,
      "m_x_5_89423": 699.61,
      "m_x_5_89424": 1055,
      "m_x_5_89425": 872.9,
      "m_x_5_89429": 1225.26,
      "m_x_5_89430": 999.66,
      "m_x_5_89431": 1499,
      "m_x_5_90213": 2.21,
      "m_x_5_35004": 2.9,
      "m_x_5_35005": 3.07,
      "m_x_5_35006": 2.97,
      "m_x_5_35007": 3,
      "m_x_10_155": 1380,
      "m_x_10_170": 30,
      "m_x_10_95": 99.65,
      "m_x_10_97": 99.9,
      "m_x_10_98": 888.08,
      "m_x_10_108": 888.33,
      "m_x_5_35771": 717.35,
      "m_x_5_35773": 999.38,
      "m_x_5_35774": 1467.59,
      "m_x_10_133": 150.08,
      "m_x_10_135": 1888.97,
      "m_x_10_148": 19.99,
      "m_x_10_111": 99.98,
      "m_x_10_113": 31.99,
      "m_x_10_114": 888,
      "m_x_10_120": 6.94,
      "m_x_10_122": 199.4,
      "m_x_10_126": 689.88,
      "m_x_10_429": 1400.99,
      "m_x_10_469": 1940,
      "m_x_5_38127": 850.95,
      "m_x_5_38373": 2299.32,
      "m_x_5_38374": 1499.52,
      "m_x_5_38927": 5.1,
      "m_x_10_677": 1649.98,
      "m_x_10_681": 555.6,
      "m_x_10_684": 1449.99,
      "m_x_10_685": 2819.99,
      "m_x_10_950": 555.9,
      "m_x_10_955": 779.82,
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
      "m_x_10_1477": 677.9,
      "m_x_10_1454": 33.8,
      "m_x_10_1455": 35.9,
      "m_x_10_1456": 35.22,
      "m_x_10_1458": 34.05,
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
      "m_x_10_2234": 380.13,
      "m_x_10_2236": 311.51,
      "m_x_10_2237": 488.88,
      "m_x_10_2242": 1340,
      "m_x_10_2243": 1340,
      "m_x_5_87874": 300.99,
      "m_x_5_87873": 287.19,
      "m_x_5_87871": 250.91,
      "m_x_5_87870": 236.67,
      "m_x_5_87869": 287.8,
      "m_x_5_87867": 308.86,
      "m_x_5_87862": 688.88,
      "m_x_5_90212": 288.14,
      "m_x_5_1830": 11.43,
      "m_x_5_31975": 0.5,
      "m_x_5_31979": 0.68,
      "m_x_5_31971": 0.67,
      "m_x_5_32010": 1.76,
      "m_x_5_32012": 1.99,
      "m_x_5_31982": 0.66,
      "m_x_5_34184": 1.1,
      "m_x_5_41556": 39.92,
      "m_x_5_6250": 0.69,
      "m_x_5_6251": 1.93,
      "m_x_5_35780": 6.35,
      "m_x_5_2871": 3.9,
      "m_x_5_3573": 0.39,
      "m_x_5_3843": 3.11,
      "m_x_5_3574": 1.55
    },
    "s_qiankun": {
      "dimai": 25000,
      "fengwangjiang": 169.47,
      "shoupijiao": 60.9,
      "qicaixian": 90.34,
      "bairanxian": 3.51,
      "fengyu_yi": 1497.65,
      "m_m_5_30852": 18.65,
      "m_m_5_30853": 117.39,
      "m_m_5_30828": 5.11,
      "m_m_5_89165": 10.8,
      "m_m_5_32000": 0.68,
      "guajian_bei": 48.18,
      "baihua_bu": 53.48,
      "guajian_yao": 64.65,
      "shuran_bu": 76.97,
      "m_m_5_32001": 0.66,
      "shuran_bag": 24.62,
      "m_m_5_10173": 32.96,
      "jinfeng_bag": 6599.3,
      "wuseshi": 93.63,
      "m_m_5_30856": 16.92,
      "m_m_5_30855": 161.74,
      "geyin_zhang": 138.9,
      "m_m_5_89298": 22.4,
      "m_m_5_30679": 16.33,
      "m_m_5_32004": 0.69,
      "m_m_5_30847": 10.02,
      "m_m_5_30846": 1.93,
      "yinsi_duan": 86.78,
      "m_m_5_32003": 0.62,
      "m_m_5_30848": 21.58,
      "m_m_5_32002": 0.68,
      "m_m_5_30850": 101.12,
      "m_m_5_30845": 117.69,
      "m_m_5_31397": 13.29,
      "m_m_5_89433": 4500,
      "m_m_5_89435": 4198.37,
      "m_m_5_31253": 200,
      "tongpao_fan": 7999.99,
      "m_m_5_30844": 0.15,
      "m_m_5_90210": 150.99,
      "m_m_5_35718": 16.29,
      "m_m_5_35719": 34.99,
      "m_m_5_30873": 13.99,
      "m_m_5_90205": 11.19,
      "m_m_8_614": 388.32,
      "shanshui_juan": 200.23,
      "m_m_5_3819": 85.93,
      "m_m_5_3779": 7.99,
      "m_m_8_36148": 840.84,
      "m_m_5_89474": 800.75,
      "m_m_5_3820": 2.11,
      "m_m_5_30827": 1.9,
      "m_m_5_89970": 100.2,
      "m_m_5_32014": 148.98,
      "m_m_5_31978": 0.59,
      "m_m_5_31985": 0.63,
      "lucai": 16.19,
      "m_m_5_1831": 13.88,
      "m_m_5_31973": 0.67,
      "m_m_5_30849": 6.09,
      "m_m_5_71293": 33.04,
      "m_m_5_30826": 1,
      "m_m_5_30825": 0.16,
      "m_m_5_89171": 10.88,
      "m_m_5_31974": 0.7,
      "m_m_5_31968": 0.64,
      "m_m_5_71292": 23.53,
      "m_m_5_30824": 0.16,
      "m_m_5_31967": 0.63,
      "m_m_5_71281": 27,
      "m_m_5_30823": 0.25,
      "m_m_5_31969": 0.64,
      "m_m_5_71277": 25.92,
      "m_m_5_89315": 999.42,
      "m_m_5_89969": 95.66,
      "m_m_5_31976": 0.65,
      "m_m_5_89303": 1990.77,
      "m_m_5_89971": 107.91,
      "lushui": 14.9,
      "m_m_5_30875": 0.8,
      "m_m_5_30829": 1,
      "m_m_5_30843": 0.35,
      "m_m_5_30874": 14.96,
      "m_m_5_30842": 0.27,
      "m_m_5_5270": 0.3,
      "m_m_5_31970": 0.66,
      "m_m_5_5269": 0.01,
      "m_m_5_31977": 0.63,
      "m_m_5_31013": 117.64,
      "gancao": 4.31,
      "m_m_5_31012": 225,
      "m_m_5_89172": 22.38,
      "m_m_5_89304": 1758,
      "m_m_5_26057": 750.44,
      "m_m_5_26231": 35.33,
      "m_m_5_89352": 245.4,
      "m_m_5_89350": 247.28,
      "m_m_5_71269": 94.32,
      "m_m_5_89346": 298.28,
      "m_m_5_89167": 10.71,
      "m_m_5_89348": 110,
      "m_m_5_71285": 83.9,
      "m_m_5_30836": 1.34,
      "m_m_5_30832": 1.55,
      "m_m_5_30833": 2.87,
      "m_m_5_31997": 0.7,
      "m_m_5_89324": 75.5,
      "m_m_5_30831": 2.83,
      "m_m_5_89973": 88.88,
      "m_m_5_31996": 0.69,
      "m_m_5_71241": 34,
      "m_m_5_71240": 82.7,
      "m_m_5_31995": 0.68,
      "m_m_5_71266": 43.4,
      "m_m_5_30838": 1.48,
      "shanhu": 3.49,
      "m_m_5_6646": 0.68,
      "m_m_5_89333": 560.77,
      "m_m_5_30835": 4.1,
      "m_m_5_89974": 63.23,
      "m_m_5_6648": 4.33,
      "m_m_5_71267": 59.42,
      "m_m_5_90029": 400,
      "m_m_5_89168": 22.4,
      "yaoyin": 84,
      "m_m_5_31100": 31.94,
      "m_m_5_89322": 567.82,
      "shaoyao": 4.48,
      "m_m_5_90206": 80.89,
      "m_m_5_31102": 0.07,
      "m_m_5_31998": 0.68,
      "m_m_5_89328": 333.91,
      "m_m_5_89332": 499.99,
      "m_m_5_89340": 70.19,
      "m_m_5_89325": 375.58,
      "m_m_5_71258": 61.14,
      "m_m_5_31999": 0.67,
      "m_m_5_89327": 72,
      "m_m_5_89966": 55.69,
      "m_m_5_10176": 3.54,
      "m_m_5_31991": 0.59,
      "m_m_5_89377": 777.33,
      "m_m_5_89968": 85.03,
      "m_m_5_89376": 160.66,
      "m_m_5_89965": 68,
      "m_m_5_31992": 0.66,
      "m_m_5_89375": 70.87,
      "m_m_5_89963": 79.53,
      "m_m_5_89169": 10.84,
      "m_m_5_71188": 306.99,
      "m_m_5_31994": 0.75,
      "m_m_5_89962": 45,
      "m_m_5_31139": 4599.7,
      "m_m_5_89964": 70.4,
      "m_m_5_10027": 50,
      "m_m_5_89961": 82,
      "tiekuang": 5.04,
      "m_m_5_30676": 3.37,
      "m_m_5_30678": 2.06,
      "m_m_5_30674": 3.4,
      "m_m_5_30675": 4.89,
      "m_m_5_89967": 69.79,
      "m_m_5_89367": 650.01,
      "m_m_5_6246": 0.03,
      "m_m_5_6249": 0.43,
      "m_m_8_25762": 20.69,
      "m_m_5_30841": 5,
      "m_m_5_10172": 31.99,
      "m_m_5_35708": 6.99,
      "m_m_5_90032": 4500,
      "m_m_8_632": 500.99,
      "m_m_8_634": 399.8,
      "m_m_8_636": 399.99,
      "m_m_5_90353": 1688,
      "m_m_5_90257": 57.39,
      "m_m_5_2578": 9.99,
      "muban": 30.27,
      "muliao": 5.06,
      "m_m_5_35707": 6.99,
      "m_m_5_35703": 0.67,
      "qiwuling": 29.94,
      "m_m_5_35716": 18.16,
      "m_m_5_35702": 0.65,
      "m_m_5_35715": 16.88,
      "zhuzi": 3.25,
      "m_m_5_35567": 2.74,
      "m_m_5_35704": 0.67,
      "m_m_5_35714": 28,
      "m_m_5_35701": 0.67,
      "m_m_5_35713": 25.49,
      "m_m_5_35705": 5.59,
      "m_m_10_1779": 685.46,
      "m_m_10_2034": 1302.51,
      "m_m_10_93": 23.01,
      "m_m_10_1882": 1849.93,
      "m_m_5_35717": 1.54,
      "m_m_10_2037": 1301.54,
      "m_m_5_52337": 1187.97,
      "m_m_5_40232": 2925,
      "m_m_5_35772": 1347,
      "m_m_5_87917": 240,
      "m_m_5_87881": 9999.87,
      "zasui": 0.33,
      "g_5_30681": 0.49,
      "g_5_30680": 0.48,
      "m_x_5_89353": 407.3,
      "m_x_5_89359": 779.33,
      "m_x_5_89354": 600.86,
      "m_x_5_89305": 2114.05,
      "m_x_5_89308": 2800.84,
      "m_x_5_89349": 277.09,
      "m_x_5_89355": 898.22,
      "m_x_5_89351": 260,
      "m_x_5_89357": 690,
      "m_x_5_89434": 2000.33,
      "m_x_5_89436": 3748.26,
      "m_x_5_89450": 13000.09,
      "m_x_5_89438": 3900.31,
      "m_x_5_89452": 13000,
      "m_x_5_89439": 3000.66,
      "m_x_5_89440": 3456.16,
      "m_x_5_89441": 2990,
      "m_x_5_89455": 18888.91,
      "m_x_5_89443": 3796.34,
      "m_x_5_89444": 2999.08,
      "m_x_5_89458": 26293.21,
      "m_x_5_89445": 4000.66,
      "m_x_5_89459": 21111.03,
      "m_x_5_89446": 4481.03,
      "m_x_5_89329": 445,
      "m_x_5_89335": 1850,
      "m_x_5_89330": 424.31,
      "m_x_5_89336": 1666.61,
      "m_x_5_89331": 530.88,
      "m_x_5_89337": 1200.47,
      "m_x_5_89368": 470,
      "m_x_5_89372": 1978.27,
      "m_x_5_89369": 588,
      "m_x_5_90436": 52.05,
      "m_x_5_89379": 3087.77,
      "m_x_5_89397": 19910.8,
      "m_x_5_89380": 4299.37,
      "m_x_5_90437": 28,
      "m_x_5_89383": 4506.79,
      "m_x_5_89384": 3552.28,
      "m_x_5_89385": 4158.51,
      "m_x_5_89403": 22222.01,
      "m_x_5_89386": 3329.02,
      "m_x_5_89404": 24999.01,
      "m_x_5_89388": 3666.57,
      "m_x_5_89389": 3709.93,
      "m_x_5_89407": 19968.01,
      "m_x_5_89390": 3550.19,
      "m_x_5_89391": 3578.57,
      "m_x_5_89409": 15000.91,
      "m_x_5_89392": 2799.82,
      "m_x_5_89393": 3579,
      "m_x_5_89394": 3999.18,
      "m_x_5_89412": 22994.91,
      "m_x_5_89395": 4500,
      "m_x_5_89396": 3000.88,
      "m_x_10_157": 580.91,
      "m_x_5_38122": 884.55,
      "m_x_10_1894": 90.74,
      "m_x_10_2229": 599.99,
      "m_x_5_89317": 980.54,
      "m_x_5_89320": 597.07,
      "m_x_5_89426": 1145.54,
      "m_x_5_89427": 777.22,
      "m_x_5_89428": 1199.46,
      "m_x_5_89310": 6888,
      "m_x_5_89347": 666.09,
      "m_x_5_89356": 544.85,
      "m_x_5_89358": 720.23,
      "m_x_5_89326": 848.44,
      "m_x_5_89334": 1221,
      "m_x_5_89338": 700,
      "m_x_5_89339": 700,
      "m_x_5_89371": 2300,
      "m_x_5_26232": 1.42,
      "m_x_5_5232": 3,
      "m_x_5_5231": 4.99,
      "m_x_5_5230": 3.54,
      "m_x_5_31050": 40.82,
      "m_x_5_2304": 7326.4,
      "m_x_5_31053": 350.5,
      "m_x_5_31055": 10000,
      "m_x_5_31057": 232.01,
      "m_x_5_31058": 1.82,
      "m_x_5_31059": 10,
      "m_x_5_2305": 2500.91,
      "m_x_5_31061": 194,
      "m_x_5_31062": 267.04,
      "m_x_5_71268": 108.74,
      "m_x_5_2302": 1111.11,
      "m_x_5_71271": 80,
      "m_x_5_71272": 141.37,
      "m_x_5_71273": 83.12,
      "m_x_5_71274": 150,
      "m_x_5_71275": 80,
      "m_x_5_71276": 40,
      "m_x_5_71278": 39,
      "m_x_5_71279": 43.48,
      "m_x_5_3505": 2401.72,
      "m_x_5_71280": 35.25,
      "m_x_5_3485": 109,
      "m_x_5_71282": 35.29,
      "m_x_5_3236": 3555.95,
      "m_x_5_71283": 55.8,
      "m_x_5_2292": 3585.98,
      "m_x_5_71284": 94.94,
      "m_x_5_71286": 97.92,
      "m_x_5_71287": 109.87,
      "m_x_5_71288": 96,
      "m_x_5_71289": 20.19,
      "m_x_5_71290": 20.65,
      "m_x_5_71291": 20.9,
      "m_x_5_71294": 660.37,
      "m_x_5_71295": 240.49,
      "m_x_5_71296": 278.29,
      "m_x_5_71297": 297.87,
      "m_x_5_71298": 30.97,
      "m_x_5_71299": 100.18,
      "m_x_5_2303": 16000.38,
      "m_x_5_71300": 8.88,
      "m_x_5_89316": 1000.3,
      "m_x_5_89318": 1430.38,
      "m_x_5_89361": 61.37,
      "m_x_5_89362": 60.06,
      "m_x_5_89363": 64.17,
      "m_x_5_89364": 98.45,
      "m_x_5_89365": 152,
      "m_x_8_616": 600.86,
      "m_x_8_617": 399,
      "m_x_5_3810": 80,
      "m_x_5_3811": 7.71,
      "m_x_8_26": 28.39,
      "m_x_8_21": 0.26,
      "m_x_5_3782": 1.83,
      "m_x_5_2433": 10.99,
      "m_x_8_621": 499.99,
      "m_x_8_622": 410,
      "m_x_8_625": 500.09,
      "m_x_8_23": 29.85,
      "m_x_8_626": 400.39,
      "m_x_8_627": 399.99,
      "m_x_5_2467": 60,
      "m_x_8_37": 21.04,
      "m_x_5_5245": 55.4,
      "m_x_5_5246": 59,
      "m_x_8_31": 3.55,
      "m_x_8_69": 90.9,
      "m_x_8_70": 144.6,
      "m_x_5_22145": 63.03,
      "m_x_5_22917": 130,
      "m_x_5_22981": 146.98,
      "m_x_5_31252": 888.93,
      "m_x_5_71193": 1299.82,
      "m_x_5_71194": 1850.09,
      "m_x_5_71195": 1501.1,
      "m_x_5_71196": 1249,
      "m_x_5_71197": 1999.73,
      "m_x_5_71198": 1399.98,
      "m_x_5_71199": 1466.89,
      "m_x_5_71200": 1974.41,
      "m_x_5_71201": 1800,
      "m_x_5_71202": 1260.31,
      "m_x_5_71203": 2006.55,
      "m_x_5_71204": 1200.06,
      "m_x_5_71205": 1119,
      "m_x_5_71206": 1970.91,
      "m_x_5_71207": 1400,
      "m_x_5_71214": 1318,
      "m_x_5_71215": 2001.96,
      "m_x_5_71218": 889.18,
      "m_x_5_71219": 370.47,
      "m_x_5_71220": 399.24,
      "m_x_5_71221": 592.59,
      "m_x_5_71223": 488.88,
      "m_x_5_71226": 798,
      "m_x_5_71228": 595,
      "m_x_5_71229": 321.71,
      "m_x_5_71230": 395.77,
      "m_x_5_71231": 366.79,
      "m_x_5_71238": 484.18,
      "m_x_5_71239": 410.3,
      "m_x_5_89461": 886.92,
      "m_x_5_89462": 1199.32,
      "m_x_5_89463": 1288.5,
      "m_x_5_89464": 980.66,
      "m_x_5_89465": 1300.41,
      "m_x_5_89466": 844.66,
      "m_x_5_89467": 920.22,
      "m_x_5_89468": 950,
      "m_x_5_89469": 999,
      "m_x_5_89470": 750,
      "m_x_5_89471": 1297,
      "m_x_5_89472": 1700.58,
      "m_x_5_89473": 1140,
      "m_x_5_90289": 350.75,
      "m_x_5_31099": 88.88,
      "m_x_5_31103": 7,
      "m_x_5_31104": 39.19,
      "m_x_5_31105": 55.56,
      "m_x_5_31106": 7.79,
      "m_x_5_31108": 153.26,
      "m_x_5_40538": 35.13,
      "m_x_5_71242": 108.99,
      "m_x_5_71243": 110.18,
      "m_x_5_71244": 97.45,
      "m_x_5_71245": 70.15,
      "m_x_5_71246": 115.05,
      "m_x_5_71247": 133.7,
      "m_x_5_71248": 82.94,
      "m_x_5_71250": 50,
      "m_x_5_71251": 18.61,
      "m_x_5_71252": 30,
      "m_x_5_71253": 55.01,
      "m_x_5_71254": 62.09,
      "m_x_5_71255": 33.57,
      "m_x_5_71256": 80.06,
      "m_x_5_71259": 109.15,
      "m_x_5_71260": 106.1,
      "m_x_5_71261": 145.63,
      "m_x_5_71262": 80.49,
      "m_x_5_71263": 59.75,
      "m_x_5_71264": 54.58,
      "m_x_5_71265": 28.53,
      "m_x_5_89341": 75.44,
      "m_x_5_89342": 78.3,
      "m_x_5_89343": 78.85,
      "m_x_5_89344": 75.85,
      "m_x_5_89724": 157.6,
      "m_x_5_2631": 28.87,
      "m_x_8_629": 697,
      "m_x_8_630": 220,
      "m_x_8_631": 599.99,
      "m_x_5_2189": 7.01,
      "m_x_5_2603": 18.75,
      "m_x_8_635": 399,
      "m_x_5_5044": 8.86,
      "m_x_5_6024": 0.22,
      "m_x_5_6247": 0.81,
      "m_x_5_6248": 1.35,
      "m_x_5_10028": 63.67,
      "m_x_5_31140": 86.68,
      "m_x_5_31143": 20.15,
      "m_x_5_40539": 163.95,
      "m_x_5_71129": 100.28,
      "m_x_5_71130": 98.78,
      "m_x_5_71131": 138,
      "m_x_5_71132": 137.11,
      "m_x_5_71133": 1465.9,
      "m_x_5_71134": 2200.01,
      "m_x_5_71135": 2055.24,
      "m_x_5_71136": 1250.5,
      "m_x_5_71138": 1523.28,
      "m_x_5_71139": 1490.8,
      "m_x_5_71140": 1694.83,
      "m_x_5_71141": 1400,
      "m_x_5_71143": 1908.7,
      "m_x_5_71144": 1604.88,
      "m_x_5_71145": 1180.74,
      "m_x_5_71146": 1566.55,
      "m_x_5_71147": 1937.34,
      "m_x_5_71148": 1220.03,
      "m_x_5_71149": 1098.68,
      "m_x_5_71150": 1264.71,
      "m_x_5_71151": 1200.74,
      "m_x_5_71152": 1999.99,
      "m_x_5_71153": 1699.62,
      "m_x_5_71159": 1680,
      "m_x_5_71160": 1180,
      "m_x_5_71163": 697.02,
      "m_x_5_71164": 455,
      "m_x_5_71165": 294.93,
      "m_x_5_71167": 388.94,
      "m_x_5_71168": 388.86,
      "m_x_5_71169": 278.37,
      "m_x_5_71170": 333.24,
      "m_x_5_71172": 497.01,
      "m_x_5_71173": 395,
      "m_x_5_71174": 445,
      "m_x_5_71175": 381,
      "m_x_5_71176": 378.74,
      "m_x_5_71182": 220.19,
      "m_x_5_71183": 696.62,
      "m_x_5_71184": 339.9,
      "m_x_5_71185": 426.1,
      "m_x_5_71186": 413.62,
      "m_x_5_71187": 296,
      "m_x_5_71189": 19.01,
      "m_x_5_71190": 28.36,
      "m_x_5_71191": 20,
      "m_x_5_89415": 600.56,
      "m_x_5_89416": 880,
      "m_x_5_89417": 800.18,
      "m_x_5_89418": 588.86,
      "m_x_5_89419": 1210.07,
      "m_x_5_89420": 775,
      "m_x_5_89421": 600,
      "m_x_5_89422": 630,
      "m_x_5_89423": 600,
      "m_x_5_89424": 800.44,
      "m_x_5_89425": 800.92,
      "m_x_5_89429": 1480.12,
      "m_x_5_89430": 2400.54,
      "m_x_5_89431": 1000.4,
      "m_x_5_35004": 3.28,
      "m_x_5_35005": 3.07,
      "m_x_5_35006": 3,
      "m_x_5_35007": 2.96,
      "m_x_10_155": 1100.05,
      "m_x_10_163": 94,
      "m_x_10_170": 200.93,
      "m_x_10_94": 92.92,
      "m_x_10_96": 82.91,
      "m_x_10_97": 94,
      "m_x_10_98": 90.75,
      "m_x_10_99": 94,
      "m_x_10_100": 93.98,
      "m_x_10_101": 92.9,
      "m_x_10_105": 53,
      "m_x_10_106": 94,
      "m_x_5_35771": 600.58,
      "m_x_5_35773": 199,
      "m_x_5_35774": 525.03,
      "m_x_5_35775": 410.92,
      "m_x_10_133": 181.39,
      "m_x_10_141": 2899,
      "m_x_10_130": 193.66,
      "m_x_10_111": 82.44,
      "m_x_10_113": 45.68,
      "m_x_10_114": 210,
      "m_x_10_120": 50.18,
      "m_x_10_122": 190.62,
      "m_x_10_447": 1099.06,
      "m_x_5_38127": 1999.4,
      "m_x_5_38373": 1700.91,
      "m_x_5_38927": 5.46,
      "m_x_10_675": 974.04,
      "m_x_10_680": 1246.91,
      "m_x_10_683": 418,
      "m_x_10_1083": 574.93,
      "m_x_10_1085": 208.03,
      "m_x_10_1086": 307,
      "m_x_10_1088": 307,
      "m_x_10_1089": 307,
      "m_x_10_1090": 309.84,
      "m_x_10_1277": 262.88,
      "m_x_10_1278": 273.91,
      "m_x_10_1280": 260.76,
      "m_x_10_943": 647.07,
      "m_x_10_954": 2699,
      "m_x_10_956": 888,
      "m_x_10_1454": 32,
      "m_x_10_1455": 75.45,
      "m_x_10_1458": 36.45,
      "m_x_10_1459": 1498.99,
      "m_x_10_1462": 410,
      "m_x_10_1463": 418.97,
      "m_x_10_1464": 400,
      "m_x_10_1465": 1499,
      "m_x_10_2036": 1301.95,
      "m_x_10_2097": 368.92,
      "m_x_10_2098": 372.02,
      "m_x_10_2099": 370.92,
      "m_x_10_2230": 420.61,
      "m_x_10_2231": 428.3,
      "m_x_10_2232": 519.71,
      "m_x_10_1879": 415.92,
      "m_x_10_1895": 90.69,
      "m_x_10_1881": 1799,
      "m_x_10_2029": 641.03,
      "m_x_10_2032": 396.99,
      "m_x_10_2033": 397.98,
      "m_x_10_2035": 1304.87,
      "m_x_10_2233": 398.67,
      "m_x_10_2234": 339.08,
      "m_x_10_2235": 599.99,
      "m_x_10_2236": 382.5,
      "m_x_10_2237": 359.99,
      "m_x_10_2238": 348.38,
      "m_x_5_87875": 688.88,
      "m_x_5_87874": 400,
      "m_x_5_87871": 588.88,
      "m_x_5_87838": 100.88,
      "m_x_5_87826": 188.4,
      "m_x_5_90212": 250,
      "m_x_5_31983": 0.66,
      "m_x_5_1830": 20.2,
      "m_x_5_31975": 0.66,
      "m_x_5_1832": 17.8,
      "m_x_5_31971": 0.69,
      "m_x_5_32007": 1.67,
      "m_x_5_32008": 1,
      "m_x_5_32010": 0.79,
      "m_x_5_32011": 1.78,
      "m_x_5_32012": 3,
      "m_x_5_31980": 0.68,
      "m_x_5_31982": 0.64,
      "m_x_5_36491": 1.08,
      "m_x_5_41556": 2.22,
      "m_x_5_71402": 8,
      "m_x_5_6250": 0.66,
      "m_x_5_6251": 2.09,
      "m_x_5_10030": 14.98,
      "m_x_5_35780": 5.64,
      "m_x_5_2871": 3.99,
      "m_x_5_3573": 0.73,
      "m_x_5_3843": 3.56,
      "m_x_5_3574": 3.99,
      "m_x_5_32009": 1
    },
    "s_weiwo": {
      "dimai": 25788.04,
      "fengwangjiang": 169.26,
      "shoupijiao": 60.55,
      "qicaixian": 97.05,
      "bairanxian": 3.68,
      "fengyu_yi": 1102.82,
      "m_m_5_30852": 18.98,
      "m_m_5_30853": 116.82,
      "m_m_5_30828": 4.3,
      "m_m_5_89165": 10.78,
      "m_m_5_32000": 0.62,
      "guajian_bei": 57.43,
      "baihua_bu": 58.23,
      "guajian_yao": 79.11,
      "shuran_bu": 78.58,
      "m_m_5_32001": 0.6,
      "shuran_bag": 14.45,
      "m_m_5_10173": 30.2,
      "jinfeng_bag": 4000,
      "wuseshi": 101,
      "m_m_5_30856": 18,
      "m_m_5_30855": 165.31,
      "geyin_zhang": 139,
      "m_m_5_89298": 22.3,
      "m_m_5_30679": 15.02,
      "m_m_5_32004": 0.5,
      "m_m_5_30847": 11.33,
      "m_m_5_30846": 2.05,
      "yinsi_duan": 88.24,
      "m_m_5_30848": 21.7,
      "m_m_5_32002": 0.72,
      "m_m_5_30850": 103.83,
      "m_m_5_30845": 123.1,
      "m_m_5_31397": 1.02,
      "m_m_5_89433": 3399.17,
      "m_m_5_89435": 3496.97,
      "m_m_5_31253": 288.1,
      "tongpao_fan": 3999.45,
      "m_m_5_30844": 0.8,
      "m_m_5_90210": 45.51,
      "m_m_5_35718": 16.19,
      "m_m_5_35719": 32.99,
      "m_m_5_30873": 12.79,
      "m_m_5_90205": 13.03,
      "m_m_8_614": 1099.99,
      "shanshui_juan": 210.78,
      "m_m_5_3819": 169.99,
      "m_m_8_36148": 820,
      "m_m_5_89474": 700,
      "m_m_5_3820": 7.21,
      "m_m_5_30827": 2,
      "m_m_5_89970": 114.54,
      "m_m_5_32014": 149.92,
      "m_m_5_31978": 0.54,
      "m_m_5_31985": 0.63,
      "lucai": 15.86,
      "m_m_5_31973": 0.66,
      "m_m_5_30849": 6.16,
      "m_m_5_71293": 19.29,
      "m_m_5_30826": 0.2,
      "m_m_5_30825": 0.01,
      "m_m_5_89171": 10.79,
      "m_m_5_31974": 0.66,
      "m_m_5_31968": 0.43,
      "m_m_5_71292": 42.55,
      "m_m_5_30824": 0.38,
      "m_m_5_31967": 0.45,
      "m_m_5_71281": 15.69,
      "m_m_5_30823": 0.27,
      "m_m_5_31969": 0.69,
      "m_m_5_71277": 66.03,
      "m_m_5_89315": 907.99,
      "m_m_5_89969": 80,
      "m_m_5_31976": 0.6,
      "m_m_5_89303": 2028.71,
      "m_m_5_89971": 105.38,
      "lushui": 13.99,
      "m_m_5_30875": 0.36,
      "m_m_5_30829": 0.72,
      "m_m_5_30843": 0.38,
      "m_m_5_30874": 17.97,
      "m_m_5_30842": 0.2,
      "m_m_5_5270": 0.26,
      "m_m_5_31970": 0.66,
      "m_m_5_5269": 0.02,
      "m_m_5_31977": 0.5,
      "m_m_5_31013": 114.17,
      "gancao": 3.98,
      "m_m_5_31012": 209.01,
      "m_m_5_90034": 2567,
      "m_m_5_89172": 22.39,
      "m_m_5_89304": 2375.35,
      "m_m_5_26057": 999.99,
      "m_m_5_26231": 3.99,
      "m_m_5_89352": 248.76,
      "m_m_5_89350": 222.22,
      "m_m_5_71269": 82.33,
      "m_m_5_89346": 348,
      "m_m_5_89167": 10.75,
      "m_m_5_89348": 116.38,
      "m_m_5_71285": 88.95,
      "jieyuan_dan": 39.8,
      "m_m_5_30836": 1.43,
      "m_m_5_30832": 1.75,
      "m_m_5_30833": 1.99,
      "m_m_5_89324": 55,
      "m_m_5_30831": 2.79,
      "m_m_5_89973": 99.86,
      "m_m_5_31996": 0.66,
      "m_m_5_71241": 19.96,
      "m_m_5_71240": 149.99,
      "m_m_5_31995": 0.66,
      "m_m_5_71266": 40.48,
      "m_m_5_30838": 1.09,
      "shanhu": 3.69,
      "m_m_5_6646": 0.58,
      "m_m_5_89333": 425.51,
      "m_m_5_30835": 4,
      "m_m_5_89974": 45.2,
      "m_m_5_6648": 3,
      "m_m_5_71267": 38.03,
      "m_m_5_89168": 22.3,
      "yaoyin": 92.1,
      "m_m_5_31100": 19.98,
      "m_m_5_89322": 500.16,
      "shaoyao": 3.8,
      "m_m_5_90206": 50.66,
      "m_m_5_30834": 3.47,
      "m_m_5_31998": 0.72,
      "m_m_5_90035": 1897,
      "m_m_5_89328": 368.54,
      "m_m_5_89332": 455.99,
      "m_m_5_89340": 68,
      "m_m_5_89325": 375.99,
      "m_m_5_71258": 88.48,
      "m_m_5_31999": 0.56,
      "m_m_5_89327": 66.93,
      "juling_chou": 600,
      "m_m_5_89966": 78.67,
      "m_m_5_10176": 3.36,
      "m_m_5_31991": 0.66,
      "m_m_5_89377": 273.2,
      "m_m_5_89968": 82,
      "m_m_5_31993": 0.65,
      "m_m_5_89376": 189.78,
      "m_m_5_89965": 75.07,
      "m_m_5_31992": 0.66,
      "m_m_5_89375": 188.59,
      "m_m_5_89963": 109.14,
      "m_m_5_89370": 600.33,
      "m_m_5_71192": 55,
      "m_m_5_89169": 10.75,
      "m_m_5_31994": 0.67,
      "m_m_5_89962": 40.34,
      "m_m_5_31139": 4735.46,
      "m_m_5_89964": 93.12,
      "m_m_5_10027": 66.08,
      "m_m_5_89961": 45.99,
      "tiekuang": 3.2,
      "m_m_5_30676": 3.54,
      "m_m_5_30678": 2.17,
      "m_m_5_30674": 3.99,
      "m_m_5_30675": 4.31,
      "m_m_5_89967": 67.89,
      "m_m_5_89367": 550.82,
      "m_m_5_6246": 0.06,
      "m_m_5_6249": 0.23,
      "m_m_8_25762": 13,
      "m_m_5_30841": 3,
      "m_m_5_10172": 31.98,
      "m_m_5_35708": 6.58,
      "m_m_7_112582": 43980,
      "m_m_5_90032": 2998.34,
      "m_m_8_632": 1599.99,
      "m_m_8_634": 333.18,
      "m_m_5_90257": 100,
      "muban": 25.48,
      "muliao": 3.84,
      "m_m_5_35707": 6.99,
      "m_m_5_35703": 0.63,
      "qiwuling": 28.11,
      "m_m_5_35716": 10.03,
      "m_m_5_35702": 0.53,
      "m_m_5_35715": 19.69,
      "zhuzi": 3.96,
      "m_m_5_35567": 2.52,
      "m_m_5_35704": 0.64,
      "m_m_5_35714": 27.9,
      "m_m_5_35701": 0.64,
      "m_m_5_35713": 23.86,
      "m_m_5_35705": 0.64,
      "m_m_10_948": 247.21,
      "m_m_5_89260": 16000,
      "m_m_10_1880": 1400,
      "m_m_10_2034": 1858.48,
      "m_m_10_93": 40,
      "m_m_10_1882": 2999.07,
      "m_m_5_35717": 1.25,
      "m_m_10_2037": 2199.88,
      "m_m_10_164": 60,
      "m_m_5_52337": 1398.23,
      "m_m_5_40232": 3499.88,
      "m_m_5_35772": 1110.99,
      "m_m_5_87917": 231.29,
      "m_m_5_87881": 9444.43,
      "zasui": 1,
      "g_5_30681": 0.43,
      "g_5_30680": 0.35,
      "m_x_5_89353": 328.88,
      "m_x_5_89359": 780.37,
      "m_x_5_89354": 559.93,
      "m_x_5_89360": 1000,
      "m_x_5_89305": 2100,
      "m_x_5_89308": 2977,
      "m_x_5_89349": 342.77,
      "m_x_5_89355": 719.07,
      "m_x_5_89351": 239.89,
      "m_x_5_89357": 598.44,
      "m_x_5_89434": 2297,
      "m_x_5_89448": 18886.3,
      "m_x_5_89436": 3428,
      "m_x_5_89450": 19110.19,
      "m_x_5_89438": 3479.81,
      "m_x_5_89439": 3520.28,
      "m_x_5_89440": 4900.38,
      "m_x_5_89441": 3395.75,
      "m_x_5_89455": 17464,
      "m_x_5_89443": 3288,
      "m_x_5_89444": 3298,
      "m_x_5_89458": 16999.95,
      "m_x_5_89445": 2890,
      "m_x_5_89446": 3000.79,
      "m_x_5_89329": 399,
      "m_x_5_89335": 690,
      "m_x_5_89330": 350.63,
      "m_x_5_89336": 899.99,
      "m_x_5_89331": 372.97,
      "m_x_5_89337": 927.15,
      "m_x_5_89368": 527.51,
      "m_x_5_89372": 1650.35,
      "m_x_5_89369": 441.5,
      "m_x_5_89373": 959.88,
      "m_x_5_90436": 63,
      "m_x_5_89379": 2979.93,
      "m_x_5_89397": 22990.62,
      "m_x_5_89380": 3359.28,
      "m_x_5_90437": 26,
      "m_x_5_89381": 2800,
      "m_x_5_89384": 2399.63,
      "m_x_5_89385": 2699.41,
      "m_x_5_89386": 3258.9,
      "m_x_5_89404": 19664.28,
      "m_x_5_89388": 3088.7,
      "m_x_5_89406": 16999.95,
      "m_x_5_89389": 2888,
      "m_x_5_89390": 2898.96,
      "m_x_5_89391": 2755.94,
      "m_x_5_89409": 18885.99,
      "m_x_5_89392": 2887.98,
      "m_x_5_89393": 3695,
      "m_x_5_89411": 18000,
      "m_x_5_89394": 3799.07,
      "m_x_5_89412": 16999.75,
      "m_x_5_89395": 2697.99,
      "m_x_5_89413": 19558.46,
      "m_x_5_89396": 2997.64,
      "m_x_5_38122": 1000,
      "m_x_10_1281": 499.24,
      "m_x_10_1894": 98.85,
      "m_x_10_2229": 300,
      "m_x_5_89317": 622.03,
      "m_x_10_2028": 1499.23,
      "m_x_10_2241": 2199.88,
      "m_x_5_89319": 63.51,
      "m_x_5_89426": 1110,
      "m_x_5_89427": 1351.67,
      "m_x_5_89428": 798.99,
      "m_x_5_89310": 14426,
      "m_x_5_89347": 579.99,
      "m_x_5_89356": 534.74,
      "m_x_5_89358": 733.99,
      "m_x_5_89323": 1700.12,
      "m_x_5_89326": 880.96,
      "m_x_5_89334": 738.5,
      "m_x_5_89338": 628.08,
      "m_x_5_89371": 1542,
      "m_x_5_26232": 1.01,
      "m_x_5_5232": 2.25,
      "m_x_5_5231": 3,
      "m_x_5_5230": 2.09,
      "m_x_5_5229": 2.38,
      "m_x_5_31050": 14,
      "m_x_5_2304": 9590.41,
      "m_x_5_31051": 454.43,
      "m_x_5_31055": 10000,
      "m_x_5_2299": 13333,
      "m_x_5_31056": 14.4,
      "m_x_5_2300": 8868.09,
      "m_x_5_31059": 10000,
      "m_x_5_31060": 155.92,
      "m_x_5_71268": 107.06,
      "m_x_5_71270": 90.09,
      "m_x_5_2302": 1333.41,
      "m_x_5_71271": 119.6,
      "m_x_5_71272": 117.47,
      "m_x_5_71273": 149.59,
      "m_x_5_71274": 80.08,
      "m_x_5_71275": 150.41,
      "m_x_5_71276": 18.88,
      "m_x_5_71278": 28.43,
      "m_x_5_71279": 55.14,
      "m_x_5_3505": 2444.91,
      "m_x_5_71280": 16.26,
      "m_x_5_71282": 66.95,
      "m_x_5_3236": 1111,
      "m_x_5_71283": 55.51,
      "m_x_5_2292": 2112.03,
      "m_x_5_71284": 105.98,
      "m_x_5_71286": 80.06,
      "m_x_5_71287": 114.92,
      "m_x_5_71288": 82.93,
      "m_x_5_71289": 13,
      "m_x_5_71290": 14.31,
      "m_x_5_71291": 23,
      "m_x_5_71294": 619.99,
      "m_x_5_71295": 260.43,
      "m_x_5_71296": 297.05,
      "m_x_5_71297": 255,
      "m_x_5_71298": 180,
      "m_x_5_71299": 251.24,
      "m_x_5_89316": 1088,
      "m_x_5_89318": 1321,
      "m_x_5_89362": 44.66,
      "m_x_5_89363": 85,
      "m_x_5_89364": 84.11,
      "m_x_5_89365": 143.99,
      "m_x_5_89366": 199.94,
      "m_x_8_618": 1599.99,
      "m_x_8_616": 1599.88,
      "m_x_8_617": 1599.99,
      "m_x_8_615": 1599.99,
      "m_x_5_3810": 57.32,
      "m_x_8_25": 22.29,
      "m_x_8_26": 25.08,
      "m_x_8_21": 0.28,
      "m_x_5_2433": 6.99,
      "m_x_8_20": 0.05,
      "m_x_8_621": 1599.99,
      "m_x_8_622": 1599.99,
      "m_x_8_625": 1599.99,
      "m_x_8_22": 20.28,
      "m_x_8_23": 29.35,
      "m_x_8_24": 0.69,
      "m_x_8_28": 0.01,
      "m_x_8_626": 1599.99,
      "m_x_8_627": 1599.99,
      "m_x_5_2467": 48.05,
      "m_x_8_30": 99.96,
      "m_x_8_37": 17.81,
      "m_x_8_38": 40.97,
      "m_x_5_5245": 51,
      "m_x_5_5246": 56,
      "m_x_5_6077": 0.45,
      "m_x_8_31": 3.2,
      "m_x_8_69": 115.62,
      "m_x_8_70": 140.39,
      "m_x_5_22145": 66.22,
      "m_x_5_22917": 106.55,
      "m_x_5_22981": 140.54,
      "m_x_5_31252": 118.99,
      "m_x_5_31254": 181.62,
      "m_x_5_71194": 1880.36,
      "m_x_5_71195": 1508.1,
      "m_x_5_71196": 1220.08,
      "m_x_5_71198": 1288.82,
      "m_x_5_71199": 1244.64,
      "m_x_5_71200": 1856.68,
      "m_x_5_71201": 1239,
      "m_x_5_71202": 1090.18,
      "m_x_5_71203": 1802.07,
      "m_x_5_71204": 1100.24,
      "m_x_5_71205": 1190.33,
      "m_x_5_71206": 1898.74,
      "m_x_5_71207": 1598,
      "m_x_5_71210": 1800,
      "m_x_5_71214": 1139,
      "m_x_5_71215": 1996.36,
      "m_x_5_71216": 199.66,
      "m_x_5_71219": 391.99,
      "m_x_5_71221": 319.58,
      "m_x_5_71222": 312.44,
      "m_x_5_71223": 300.43,
      "m_x_5_71224": 329.12,
      "m_x_5_71225": 302.33,
      "m_x_5_71226": 253.05,
      "m_x_5_71227": 300.79,
      "m_x_5_71228": 460,
      "m_x_5_71229": 288.48,
      "m_x_5_71230": 455.68,
      "m_x_5_71231": 429.53,
      "m_x_5_71235": 353.96,
      "m_x_5_71237": 320,
      "m_x_5_71238": 374.9,
      "m_x_5_71239": 619,
      "m_x_5_89461": 1016.31,
      "m_x_5_89462": 1300.18,
      "m_x_5_89463": 1200.7,
      "m_x_5_89464": 1150.74,
      "m_x_5_89465": 1259.94,
      "m_x_5_89466": 743.9,
      "m_x_5_89467": 1180.68,
      "m_x_5_89468": 1240,
      "m_x_5_89469": 994.88,
      "m_x_5_89470": 1000.38,
      "m_x_5_89471": 1333,
      "m_x_5_89472": 1080.71,
      "m_x_5_89473": 800.26,
      "m_x_5_90289": 388.19,
      "m_x_5_31099": 41.99,
      "m_x_5_31103": 8.97,
      "m_x_5_31104": 43.87,
      "m_x_5_31105": 277.18,
      "m_x_5_31106": 99.89,
      "m_x_5_31108": 153.45,
      "m_x_5_40538": 41.99,
      "m_x_5_71242": 80.06,
      "m_x_5_71243": 89.24,
      "m_x_5_71244": 339.99,
      "m_x_5_71245": 61.57,
      "m_x_5_71246": 87.62,
      "m_x_5_71247": 95.79,
      "m_x_5_71248": 100,
      "m_x_5_71249": 149.22,
      "m_x_5_71250": 24.23,
      "m_x_5_71251": 66.14,
      "m_x_5_71252": 30.08,
      "m_x_5_71253": 65.55,
      "m_x_5_71254": 66.21,
      "m_x_5_71255": 26.91,
      "m_x_5_71256": 54,
      "m_x_5_71257": 55.99,
      "m_x_5_71259": 80.43,
      "m_x_5_71260": 88.23,
      "m_x_5_71261": 120.42,
      "m_x_5_71262": 80.76,
      "m_x_5_71263": 66.89,
      "m_x_5_71264": 48.6,
      "m_x_5_71265": 13.09,
      "m_x_5_89341": 72.31,
      "m_x_5_89342": 57.99,
      "m_x_5_89343": 70,
      "m_x_5_89344": 73.5,
      "m_x_5_89345": 70.66,
      "m_x_5_89724": 149.74,
      "m_x_5_2589": 19.98,
      "m_x_5_2631": 49.37,
      "m_x_8_629": 95,
      "m_x_8_630": 1599.99,
      "m_x_8_631": 1099.99,
      "m_x_5_2603": 12,
      "m_x_8_633": 1599.99,
      "m_x_8_17544": 1099.99,
      "m_x_5_5044": 7.62,
      "m_x_8_17548": 1083.53,
      "m_x_8_17549": 1099.93,
      "m_x_5_6076": 0.52,
      "m_x_5_6247": 1.18,
      "m_x_5_6248": 0.74,
      "m_x_5_10028": 60,
      "m_x_5_31140": 400.16,
      "m_x_5_31141": 428.01,
      "m_x_5_31142": 410.58,
      "m_x_5_31143": 88.13,
      "m_x_5_40539": 79.26,
      "m_x_5_71129": 120.26,
      "m_x_5_71130": 108.8,
      "m_x_5_71131": 155.81,
      "m_x_5_71132": 299.99,
      "m_x_5_71133": 1299,
      "m_x_5_71134": 2059.85,
      "m_x_5_71135": 1739.02,
      "m_x_5_71136": 1274.1,
      "m_x_5_71137": 2396.19,
      "m_x_5_71139": 1751.4,
      "m_x_5_71140": 1878.42,
      "m_x_5_71141": 1574.47,
      "m_x_5_71143": 1892.54,
      "m_x_5_71144": 1522.09,
      "m_x_5_71145": 1098.32,
      "m_x_5_71146": 1640,
      "m_x_5_71147": 1726.07,
      "m_x_5_71148": 1095.99,
      "m_x_5_71149": 2303.25,
      "m_x_5_71150": 1276.82,
      "m_x_5_71151": 1384.03,
      "m_x_5_71153": 1499.17,
      "m_x_5_71159": 1507.48,
      "m_x_5_71160": 1263.94,
      "m_x_5_71161": 260.74,
      "m_x_5_71162": 200,
      "m_x_5_71164": 240.48,
      "m_x_5_71166": 295.65,
      "m_x_5_71167": 250.07,
      "m_x_5_71168": 150.5,
      "m_x_5_71169": 265.86,
      "m_x_5_71170": 300.45,
      "m_x_5_71171": 329.83,
      "m_x_5_71172": 310.22,
      "m_x_5_71173": 324.18,
      "m_x_5_71174": 299.9,
      "m_x_5_71175": 453.7,
      "m_x_5_71176": 392.9,
      "m_x_5_71181": 287,
      "m_x_5_71182": 270.34,
      "m_x_5_71184": 320.13,
      "m_x_5_71185": 340.2,
      "m_x_5_71186": 280.72,
      "m_x_5_71187": 301.02,
      "m_x_5_71189": 78.08,
      "m_x_5_71190": 33.84,
      "m_x_5_71191": 88.67,
      "m_x_5_81656": 499.5,
      "m_x_5_89415": 750.04,
      "m_x_5_89416": 913.93,
      "m_x_5_89417": 993.6,
      "m_x_5_89418": 975.9,
      "m_x_5_89419": 1194.09,
      "m_x_5_89420": 1029.36,
      "m_x_5_89421": 800.99,
      "m_x_5_89422": 788.19,
      "m_x_5_89423": 839.69,
      "m_x_5_89424": 1048.03,
      "m_x_5_89425": 987.99,
      "m_x_5_89429": 1300.05,
      "m_x_5_89430": 1400,
      "m_x_5_89431": 1183.4,
      "m_x_5_90213": 15.68,
      "m_x_5_35004": 3.3,
      "m_x_5_35005": 2.17,
      "m_x_5_35006": 6.59,
      "m_x_5_35007": 2.35,
      "m_x_10_151": 2660.65,
      "m_x_10_154": 1600,
      "m_x_10_155": 2697.88,
      "m_x_10_156": 250,
      "m_x_10_159": 2197.93,
      "m_x_10_160": 5999.99,
      "m_x_10_161": 4859,
      "m_x_10_162": 3333.88,
      "m_x_10_163": 35.3,
      "m_x_10_167": 2198.73,
      "m_x_10_170": 200,
      "m_x_10_94": 50,
      "m_x_10_97": 50,
      "m_x_10_100": 153.67,
      "m_x_10_104": 50,
      "m_x_10_105": 299,
      "m_x_10_106": 50,
      "m_x_10_107": 52.39,
      "m_x_10_108": 120.45,
      "m_x_10_109": 50,
      "m_x_10_110": 49.8,
      "m_x_5_35771": 545.7,
      "m_x_5_35773": 77.79,
      "m_x_5_35775": 400,
      "m_x_10_131": 200,
      "m_x_10_133": 190.3,
      "m_x_10_134": 200,
      "m_x_10_135": 750.71,
      "m_x_10_140": 1989.56,
      "m_x_10_141": 3286.28,
      "m_x_10_148": 4.99,
      "m_x_10_150": 3399.99,
      "m_x_10_130": 200,
      "m_x_10_111": 46.98,
      "m_x_10_112": 60,
      "m_x_10_114": 170.11,
      "m_x_10_116": 554.03,
      "m_x_10_117": 1997.49,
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
      "m_x_10_444": 3396.64,
      "m_x_10_446": 2255.67,
      "m_x_10_447": 2697.04,
      "m_x_10_450": 2693.22,
      "m_x_10_469": 2688.94,
      "m_x_10_471": 2680.71,
      "m_x_10_479": 9999.99,
      "m_x_10_490": 2180.64,
      "m_x_10_492": 2189.22,
      "m_x_10_504": 2690.41,
      "m_x_5_38127": 999.99,
      "m_x_5_38373": 3800.93,
      "m_x_5_38374": 1311.9,
      "m_x_5_38927": 6.39,
      "m_x_10_671": 750,
      "m_x_10_672": 2147.57,
      "m_x_10_673": 479.02,
      "m_x_10_674": 1263.56,
      "m_x_10_675": 498,
      "m_x_10_676": 700,
      "m_x_10_677": 2688.53,
      "m_x_10_679": 850,
      "m_x_10_680": 1300,
      "m_x_10_681": 299.99,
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
      "m_x_10_952": 3189.77,
      "m_x_10_955": 690,
      "m_x_10_956": 700,
      "m_x_10_1570": 480,
      "m_x_10_1573": 289.59,
      "m_x_10_1574": 289.59,
      "m_x_10_1575": 400.74,
      "m_x_10_1576": 289.59,
      "m_x_10_1577": 400.74,
      "m_x_10_1578": 400.74,
      "m_x_10_1587": 399,
      "m_x_10_1605": 600,
      "m_x_10_1606": 600,
      "m_x_10_1607": 1699.34,
      "m_x_10_1777": 2000,
      "m_x_10_1282": 499.69,
      "m_x_10_1283": 499.74,
      "m_x_10_1284": 499.78,
      "m_x_10_1285": 499.74,
      "m_x_10_1286": 499.98,
      "m_x_10_1453": 399,
      "m_x_10_1454": 40.81,
      "m_x_10_1455": 60,
      "m_x_10_1456": 30,
      "m_x_10_1457": 120,
      "m_x_10_1458": 30.89,
      "m_x_10_1459": 550,
      "m_x_10_1460": 550,
      "m_x_10_1461": 699.99,
      "m_x_10_1462": 450,
      "m_x_10_1463": 450,
      "m_x_10_1464": 699.99,
      "m_x_10_1465": 650,
      "m_x_10_2036": 2199.98,
      "m_x_10_2097": 500,
      "m_x_10_2098": 500,
      "m_x_10_2099": 500,
      "m_x_10_2100": 500,
      "m_x_10_2101": 300,
      "m_x_10_2102": 300,
      "m_x_10_2103": 300,
      "m_x_10_2104": 300,
      "m_x_10_2105": 300,
      "m_x_10_2106": 300,
      "m_x_10_2107": 300,
      "m_x_10_2230": 299.99,
      "m_x_10_2231": 300,
      "m_x_10_2232": 300,
      "m_x_10_1780": 900,
      "m_x_10_1879": 400,
      "m_x_10_1895": 98.91,
      "m_x_10_1896": 96.87,
      "m_x_10_1897": 98.31,
      "m_x_10_1898": 90.08,
      "m_x_10_2030": 699.98,
      "m_x_10_2031": 700,
      "m_x_10_2032": 429.98,
      "m_x_10_2033": 430,
      "m_x_10_2035": 2699.99,
      "m_x_10_2233": 300,
      "m_x_10_2234": 254.51,
      "m_x_10_2235": 284.76,
      "m_x_10_2236": 267.01,
      "m_x_10_2237": 300,
      "m_x_10_2238": 273.37,
      "m_x_10_2242": 2199.89,
      "m_x_10_2243": 2300.99,
      "m_x_10_2244": 1969,
      "m_x_5_87875": 290.07,
      "m_x_5_87874": 300.22,
      "m_x_5_87873": 340.15,
      "m_x_5_87871": 299,
      "m_x_5_87870": 320.24,
      "m_x_5_87868": 356.25,
      "m_x_5_87867": 330.33,
      "m_x_5_87866": 340.55,
      "m_x_5_87863": 323.45,
      "m_x_5_87862": 320.99,
      "m_x_5_87861": 290.29,
      "m_x_5_87857": 399.58,
      "m_x_5_87855": 380.53,
      "m_x_5_87853": 330.04,
      "m_x_5_87844": 350.93,
      "m_x_5_87839": 340.17,
      "m_x_5_87836": 350.61,
      "m_x_5_87835": 360.95,
      "m_x_5_87826": 320.54,
      "m_x_5_87824": 275.08,
      "m_x_5_87821": 350.43,
      "m_x_5_87820": 319.99,
      "m_x_5_87816": 350.99,
      "m_x_5_87815": 290.79,
      "m_x_5_87814": 321.46,
      "m_x_5_87810": 305.92,
      "m_x_5_87809": 361.2,
      "m_x_5_87806": 320.32,
      "m_x_5_87804": 253.55,
      "m_x_5_90212": 78.56,
      "m_x_5_31983": 0.67,
      "m_x_5_1830": 12.99,
      "m_x_5_31979": 0.64,
      "m_x_5_31971": 0.69,
      "m_x_5_32007": 0.55,
      "m_x_5_32010": 1,
      "m_x_5_32011": 0.66,
      "m_x_5_31980": 0.64,
      "m_x_5_31982": 0.66,
      "m_x_5_34184": 4.77,
      "m_x_5_36491": 1.83,
      "m_x_5_78164": 55.12,
      "m_x_5_40562": 37.51,
      "m_x_5_6250": 0.4,
      "m_x_5_6251": 1.03,
      "m_x_5_35780": 6.59,
      "m_x_5_2871": 3.99,
      "m_x_5_3573": 0.16,
      "m_x_5_3843": 2.99,
      "m_x_5_3574": 2.09,
      "m_x_5_32009": 0.64
    },
    "s_juedai": {
      "dimai": 27488,
      "fengwangjiang": 161.7,
      "shoupijiao": 51.52,
      "qicaixian": 95.94,
      "bairanxian": 3.88,
      "fengyu_yi": 1799.69,
      "m_m_5_30852": 18.77,
      "m_m_5_30853": 120.58,
      "m_m_5_30828": 4.38,
      "m_m_5_89165": 10.9,
      "m_m_5_32000": 0.69,
      "guajian_bei": 55.45,
      "baihua_bu": 57.79,
      "guajian_yao": 67.9,
      "shuran_bu": 71.98,
      "m_m_5_32001": 0.66,
      "shuran_bag": 30.39,
      "m_m_5_10173": 32.99,
      "jinfeng_bag": 4500.65,
      "wuseshi": 97.9,
      "m_m_5_30856": 18.11,
      "m_m_5_30855": 165.44,
      "geyin_zhang": 100.22,
      "m_m_5_89298": 20.29,
      "m_m_5_30679": 15.17,
      "m_m_5_30847": 10.43,
      "m_m_5_30846": 1.97,
      "yinsi_duan": 90,
      "m_m_5_32003": 0.61,
      "m_m_5_30848": 22,
      "m_m_5_30850": 113.28,
      "m_m_5_30845": 115.95,
      "m_m_5_89433": 3444.22,
      "m_m_5_31253": 99.09,
      "m_m_5_30844": 0.33,
      "m_m_5_90210": 168.77,
      "m_m_5_35719": 32.39,
      "m_m_5_30873": 12.4,
      "m_m_5_90205": 8.08,
      "m_m_8_614": 500.67,
      "shanshui_juan": 200.6,
      "m_m_5_3779": 5.16,
      "m_m_8_36148": 800.78,
      "m_m_8_19": 0.4,
      "m_m_5_89475": 1598,
      "m_m_5_89474": 736.8,
      "m_m_5_3820": 1.98,
      "m_m_5_30827": 1.3,
      "m_m_5_89970": 113.3,
      "m_m_5_31978": 0.66,
      "m_m_5_31985": 0.69,
      "lucai": 16.25,
      "m_m_5_1831": 14.56,
      "m_m_5_31973": 0.61,
      "m_m_5_30849": 6.34,
      "m_m_5_71293": 28.94,
      "m_m_5_30826": 0.25,
      "m_m_5_30825": 0.01,
      "m_m_5_89171": 10.79,
      "m_m_5_31974": 0.69,
      "m_m_5_31968": 0.43,
      "m_m_5_71292": 38.8,
      "m_m_5_30824": 0.65,
      "m_m_5_31967": 0.65,
      "m_m_5_71281": 16.82,
      "m_m_5_30823": 0.65,
      "m_m_5_31969": 0.6,
      "m_m_5_71277": 33.8,
      "m_m_5_89315": 977,
      "m_m_5_89969": 80.15,
      "m_m_5_31976": 0.6,
      "m_m_5_89303": 1830.4,
      "m_m_5_89971": 102.49,
      "lushui": 14.5,
      "m_m_5_30875": 0.8,
      "m_m_5_30829": 0.67,
      "m_m_5_30843": 0.31,
      "m_m_5_30874": 17.97,
      "m_m_5_30842": 0.55,
      "m_m_5_5270": 0.49,
      "m_m_5_31970": 0.64,
      "m_m_5_5269": 0.01,
      "m_m_5_31977": 0.69,
      "m_m_5_31013": 112.29,
      "gancao": 3.65,
      "m_m_5_31012": 200,
      "m_m_5_89172": 22.38,
      "m_m_5_89304": 1388.37,
      "m_m_5_26057": 1200.77,
      "m_m_5_26231": 2.05,
      "m_m_5_89352": 290.79,
      "m_m_5_89350": 236.8,
      "m_m_5_71269": 80.04,
      "m_m_5_89346": 306.55,
      "m_m_5_89167": 10.75,
      "m_m_5_89348": 119.37,
      "m_m_5_71285": 95.95,
      "jieyuan_dan": 6.74,
      "m_m_5_30836": 0.8,
      "m_m_5_30832": 1.86,
      "m_m_5_30833": 1.98,
      "m_m_5_89324": 49.5,
      "m_m_5_30831": 0.88,
      "m_m_5_89973": 105.58,
      "m_m_5_31996": 0.68,
      "m_m_5_71240": 61.1,
      "m_m_5_31995": 0.66,
      "m_m_5_71266": 88.85,
      "m_m_5_30838": 1.22,
      "shanhu": 3.3,
      "m_m_5_6646": 0.98,
      "m_m_5_30835": 3.88,
      "m_m_5_89974": 51.99,
      "m_m_5_6648": 3.65,
      "m_m_5_71267": 33.24,
      "m_m_5_90029": 287.99,
      "m_m_5_89168": 22,
      "yaoyin": 91,
      "m_m_5_89322": 400.03,
      "shaoyao": 3.4,
      "m_m_5_90206": 78.02,
      "m_m_5_31102": 0.36,
      "m_m_5_30834": 3.43,
      "m_m_5_31998": 0.69,
      "m_m_5_89328": 410,
      "m_m_5_89340": 64.62,
      "m_m_5_89325": 425.98,
      "m_m_5_71258": 60.93,
      "m_m_5_31999": 0.67,
      "m_m_5_89327": 41.93,
      "m_m_5_89966": 60,
      "m_m_5_31991": 0.67,
      "m_m_5_89377": 297.99,
      "m_m_5_89968": 77.98,
      "m_m_5_89376": 147.35,
      "m_m_5_89965": 71,
      "m_m_5_89375": 150,
      "m_m_5_89963": 75,
      "m_m_5_89370": 880,
      "m_m_5_71192": 3.44,
      "m_m_5_89169": 10.79,
      "m_m_5_31994": 0.63,
      "m_m_5_89962": 54.98,
      "m_m_5_31139": 4055,
      "m_m_5_89964": 75.02,
      "m_m_5_10027": 57.9,
      "m_m_5_89961": 64.77,
      "tiekuang": 4,
      "m_m_5_30676": 4.16,
      "m_m_5_30678": 2,
      "m_m_5_30674": 3.97,
      "m_m_5_30675": 4.04,
      "m_m_5_89967": 72.03,
      "m_m_5_89367": 867.03,
      "m_m_5_6246": 0.13,
      "m_m_5_6249": 0.47,
      "m_m_5_30841": 3,
      "m_m_5_10172": 33.95,
      "m_m_5_35708": 6.49,
      "m_m_8_636": 17,
      "m_m_5_90353": 3961.83,
      "m_m_5_90257": 315,
      "muban": 25.87,
      "muliao": 5.18,
      "m_m_5_35707": 6.5,
      "m_m_5_35703": 0.64,
      "qiwuling": 39.37,
      "m_m_5_35716": 18.52,
      "m_m_5_35702": 0.66,
      "m_m_5_35715": 15.46,
      "zhuzi": 15.99,
      "m_m_5_35567": 2.5,
      "m_m_5_35704": 0.68,
      "m_m_5_35714": 27.02,
      "m_m_5_35701": 0.68,
      "m_m_5_35713": 20.6,
      "m_m_5_35705": 0.68,
      "m_m_10_1880": 1193.29,
      "m_m_10_2034": 1199.41,
      "m_m_10_93": 7.38,
      "m_m_10_1882": 1684.84,
      "m_m_5_35717": 1.59,
      "m_m_10_164": 82.97,
      "m_m_5_52337": 1257.83,
      "m_m_5_40232": 2598.91,
      "m_m_5_35772": 960,
      "m_m_5_87917": 229.84,
      "m_m_5_87881": 10000,
      "zasui": 1.69,
      "g_5_30681": 0.27,
      "g_5_30680": 0.49,
      "m_x_5_89353": 335,
      "m_x_5_89359": 655.81,
      "m_x_5_89354": 500,
      "m_x_5_89305": 1992.98,
      "m_x_5_89308": 2000,
      "m_x_5_89349": 511.93,
      "m_x_5_89355": 660.02,
      "m_x_5_89351": 300.01,
      "m_x_5_89357": 963,
      "m_x_5_89434": 3600.49,
      "m_x_5_89436": 3999.46,
      "m_x_5_89438": 4433.18,
      "m_x_5_89452": 14500.33,
      "m_x_5_89439": 3900.5,
      "m_x_5_89453": 16900.79,
      "m_x_5_89440": 3281.08,
      "m_x_5_89454": 11111.44,
      "m_x_5_89441": 3200.11,
      "m_x_5_89455": 16555,
      "m_x_5_89456": 19998.89,
      "m_x_5_89443": 3998.96,
      "m_x_5_89444": 3381.58,
      "m_x_5_89458": 22320,
      "m_x_5_89445": 4796.88,
      "m_x_5_89459": 16000.09,
      "m_x_5_89460": 33978,
      "m_x_5_89329": 419.3,
      "m_x_5_89335": 840,
      "m_x_5_89330": 476,
      "m_x_5_89331": 413.9,
      "m_x_5_89337": 938.64,
      "m_x_5_89368": 634.03,
      "m_x_5_89372": 1888,
      "m_x_5_89369": 499.52,
      "m_x_5_89373": 1688.77,
      "m_x_5_90436": 58.53,
      "m_x_5_89379": 3225.61,
      "m_x_5_89397": 18887.81,
      "m_x_5_89380": 4429.48,
      "m_x_5_90437": 40.47,
      "m_x_5_89383": 3646,
      "m_x_5_89384": 3998.86,
      "m_x_5_89386": 3638,
      "m_x_5_89404": 18880,
      "m_x_5_89406": 16888,
      "m_x_5_89389": 2729.52,
      "m_x_5_89407": 24579.95,
      "m_x_5_89390": 4480.37,
      "m_x_5_89408": 21105.65,
      "m_x_5_89391": 2800,
      "m_x_5_89409": 18000.54,
      "m_x_5_89392": 3688,
      "m_x_5_89393": 4475,
      "m_x_5_89411": 18887.01,
      "m_x_5_89395": 4499.91,
      "m_x_5_89396": 3797,
      "m_x_5_38122": 893.02,
      "m_x_10_2229": 300.83,
      "m_x_5_89317": 400.32,
      "m_x_5_89319": 42.9,
      "m_x_5_89320": 399,
      "m_x_5_89426": 985.12,
      "m_x_5_89427": 900.02,
      "m_x_5_89428": 900.35,
      "m_x_5_89310": 11111.11,
      "m_x_5_89347": 500.58,
      "m_x_5_89356": 499,
      "m_x_5_89358": 619.93,
      "m_x_5_89447": 26999.18,
      "m_x_5_89326": 804.64,
      "m_x_5_89334": 700,
      "m_x_5_26232": 2,
      "m_x_5_5232": 1.5,
      "m_x_5_5231": 1.57,
      "m_x_5_5230": 1.28,
      "m_x_5_5229": 1.12,
      "m_x_5_31050": 12,
      "m_x_5_31051": 248.88,
      "m_x_5_31052": 303.59,
      "m_x_5_31054": 488.86,
      "m_x_5_31055": 10000,
      "m_x_5_2300": 7775,
      "m_x_5_31059": 22.8,
      "m_x_5_2305": 3880.08,
      "m_x_5_31060": 139.94,
      "m_x_5_71268": 162.3,
      "m_x_5_71270": 90.15,
      "m_x_5_2302": 1987.99,
      "m_x_5_71271": 80,
      "m_x_5_71272": 80.95,
      "m_x_5_71273": 102.66,
      "m_x_5_71274": 92.08,
      "m_x_5_71275": 80,
      "m_x_5_71276": 44.91,
      "m_x_5_71278": 37.92,
      "m_x_5_71279": 22.75,
      "m_x_5_3505": 10000,
      "m_x_5_71280": 33.3,
      "m_x_5_3485": 200,
      "m_x_5_71282": 15,
      "m_x_5_3236": 1888,
      "m_x_5_71283": 30.55,
      "m_x_5_2292": 2700.58,
      "m_x_5_71284": 117.91,
      "m_x_5_71286": 80,
      "m_x_5_71287": 89.17,
      "m_x_5_71288": 92.55,
      "m_x_5_71289": 15.44,
      "m_x_5_71290": 23,
      "m_x_5_71291": 28.52,
      "m_x_5_71294": 530.2,
      "m_x_5_71295": 200.63,
      "m_x_5_71296": 280.91,
      "m_x_5_71297": 234.76,
      "m_x_5_71298": 40.91,
      "m_x_5_89316": 1100.17,
      "m_x_5_89318": 1274.97,
      "m_x_5_89361": 42.9,
      "m_x_5_89362": 52.45,
      "m_x_5_89363": 82.03,
      "m_x_5_89364": 85.88,
      "m_x_5_89365": 130.38,
      "m_x_5_89366": 160,
      "m_x_8_616": 655.49,
      "m_x_8_617": 222.22,
      "m_x_8_615": 128.82,
      "m_x_5_3810": 40.69,
      "m_x_8_25": 35.98,
      "m_x_8_21": 0.46,
      "m_x_5_2433": 9.88,
      "m_x_8_625": 655.56,
      "m_x_8_22": 25.97,
      "m_x_8_23": 25.32,
      "m_x_8_24": 1,
      "m_x_8_28": 0.01,
      "m_x_8_626": 955.88,
      "m_x_8_627": 955.08,
      "m_x_5_2467": 60.41,
      "m_x_8_37": 9.82,
      "m_x_8_38": 10.4,
      "m_x_5_5245": 78.63,
      "m_x_5_5246": 80,
      "m_x_8_31": 1.15,
      "m_x_8_69": 80.3,
      "m_x_8_70": 60.61,
      "m_x_5_22145": 64.95,
      "m_x_5_22917": 94.88,
      "m_x_5_22981": 121.01,
      "m_x_5_31252": 250,
      "m_x_5_31254": 110,
      "m_x_5_71194": 2299.79,
      "m_x_5_71196": 1555.16,
      "m_x_5_71198": 1422.22,
      "m_x_5_71199": 1822.35,
      "m_x_5_71200": 1822.4,
      "m_x_5_71201": 1899.3,
      "m_x_5_71202": 1222.22,
      "m_x_5_71203": 2000,
      "m_x_5_71204": 2842.14,
      "m_x_5_71205": 1193.57,
      "m_x_5_71206": 2090.45,
      "m_x_5_71207": 2292.6,
      "m_x_5_71214": 2278.18,
      "m_x_5_71215": 1800.49,
      "m_x_5_71216": 687.54,
      "m_x_5_71217": 289.2,
      "m_x_5_71219": 409.22,
      "m_x_5_71221": 389.4,
      "m_x_5_71222": 344.35,
      "m_x_5_71223": 349.63,
      "m_x_5_71224": 349.58,
      "m_x_5_71225": 361.8,
      "m_x_5_71226": 600.08,
      "m_x_5_71227": 400.43,
      "m_x_5_71228": 630.02,
      "m_x_5_71229": 415.1,
      "m_x_5_71235": 621,
      "m_x_5_71236": 450,
      "m_x_5_71237": 366.84,
      "m_x_5_71238": 513.37,
      "m_x_5_71239": 640.65,
      "m_x_5_89461": 1099.99,
      "m_x_5_89462": 988.28,
      "m_x_5_89463": 860.19,
      "m_x_5_89464": 813.45,
      "m_x_5_89465": 989.93,
      "m_x_5_89466": 796.78,
      "m_x_5_89467": 1188.87,
      "m_x_5_89468": 809.74,
      "m_x_5_89469": 888,
      "m_x_5_89470": 888.51,
      "m_x_5_89471": 999,
      "m_x_5_89472": 955.05,
      "m_x_5_89473": 2000.03,
      "m_x_5_90289": 450.69,
      "m_x_5_31099": 88.98,
      "m_x_5_31103": 12.88,
      "m_x_5_31104": 13.49,
      "m_x_5_31105": 65.56,
      "m_x_5_31106": 8.31,
      "m_x_5_31108": 150.98,
      "m_x_5_40538": 125,
      "m_x_5_71242": 80,
      "m_x_5_71243": 80.08,
      "m_x_5_71244": 82,
      "m_x_5_71245": 77.99,
      "m_x_5_71246": 80,
      "m_x_5_71247": 80.03,
      "m_x_5_71248": 90.24,
      "m_x_5_71250": 78,
      "m_x_5_71251": 38.93,
      "m_x_5_71252": 22.01,
      "m_x_5_71254": 88.91,
      "m_x_5_71255": 28,
      "m_x_5_71256": 150,
      "m_x_5_71257": 49.88,
      "m_x_5_71259": 79.98,
      "m_x_5_71260": 80.04,
      "m_x_5_71261": 80,
      "m_x_5_71262": 89,
      "m_x_5_71263": 18.66,
      "m_x_5_71264": 66.99,
      "m_x_5_71265": 60,
      "m_x_5_89341": 63.78,
      "m_x_5_89342": 50,
      "m_x_5_89343": 64.65,
      "m_x_5_89344": 78.78,
      "m_x_5_89345": 49,
      "m_x_5_89724": 211.95,
      "m_x_5_2589": 7.67,
      "m_x_5_2631": 6.91,
      "m_x_8_630": 450.95,
      "m_x_8_633": 1255.8,
      "m_x_8_17545": 999,
      "m_x_5_6024": 4.32,
      "m_x_5_6247": 1.59,
      "m_x_5_6248": 0.96,
      "m_x_5_10028": 62.98,
      "m_x_5_31140": 188.99,
      "m_x_5_31141": 1299.31,
      "m_x_5_31142": 1255.56,
      "m_x_5_71129": 95.35,
      "m_x_5_71130": 118.23,
      "m_x_5_71131": 90,
      "m_x_5_71132": 188.28,
      "m_x_5_71133": 1771,
      "m_x_5_71134": 2498.84,
      "m_x_5_71135": 1111.02,
      "m_x_5_71136": 1015.29,
      "m_x_5_71137": 2001.76,
      "m_x_5_71139": 1555.18,
      "m_x_5_71141": 1864.14,
      "m_x_5_71143": 2609.05,
      "m_x_5_71144": 1867.99,
      "m_x_5_71145": 1198.64,
      "m_x_5_71147": 2311.07,
      "m_x_5_71148": 1552.88,
      "m_x_5_71149": 2444.19,
      "m_x_5_71150": 1698.47,
      "m_x_5_71151": 1951.09,
      "m_x_5_71152": 2222,
      "m_x_5_71153": 2194.21,
      "m_x_5_71160": 1401.82,
      "m_x_5_71164": 359.19,
      "m_x_5_71166": 457,
      "m_x_5_71167": 480,
      "m_x_5_71168": 555.75,
      "m_x_5_71169": 350.8,
      "m_x_5_71170": 450.48,
      "m_x_5_71171": 613.08,
      "m_x_5_71172": 355.02,
      "m_x_5_71174": 400.18,
      "m_x_5_71175": 984.82,
      "m_x_5_71182": 555.3,
      "m_x_5_71184": 489.29,
      "m_x_5_71185": 441.86,
      "m_x_5_71186": 445.33,
      "m_x_5_71187": 428.51,
      "m_x_5_71189": 43,
      "m_x_5_71191": 43.44,
      "m_x_5_54537": 76.72,
      "m_x_5_89415": 830.46,
      "m_x_5_89416": 812.58,
      "m_x_5_89417": 888,
      "m_x_5_89418": 707.06,
      "m_x_5_89419": 996.16,
      "m_x_5_89420": 993,
      "m_x_5_89421": 842.89,
      "m_x_5_89422": 779.67,
      "m_x_5_89423": 805.77,
      "m_x_5_89424": 810,
      "m_x_5_89425": 997,
      "m_x_5_89429": 1318.69,
      "m_x_5_89430": 1355.79,
      "m_x_5_90213": 7.96,
      "m_x_10_172": 1679.82,
      "m_x_5_35004": 2.04,
      "m_x_5_35005": 2.34,
      "m_x_5_35006": 3.11,
      "m_x_5_35007": 2.99,
      "m_x_10_155": 1238.96,
      "m_x_10_159": 598,
      "m_x_10_160": 3199.92,
      "m_x_10_163": 53.73,
      "m_x_10_170": 35.95,
      "m_x_10_94": 75.63,
      "m_x_10_103": 74.98,
      "m_x_10_105": 79.32,
      "m_x_10_106": 75.75,
      "m_x_10_107": 80.18,
      "m_x_5_35771": 560.68,
      "m_x_5_35773": 160.47,
      "m_x_5_35774": 546.98,
      "m_x_5_35775": 50.88,
      "m_x_10_136": 639.97,
      "m_x_10_146": 599.93,
      "m_x_10_112": 99,
      "m_x_10_116": 339.87,
      "m_x_10_122": 197.98,
      "m_x_10_444": 3699,
      "m_x_5_38127": 872.83,
      "m_x_5_38373": 1697,
      "m_x_5_38374": 1228.96,
      "m_x_5_38927": 4.92,
      "m_x_10_1088": 318.2,
      "m_x_10_688": 764.64,
      "m_x_10_943": 708.97,
      "m_x_10_1570": 519.97,
      "m_x_10_1282": 266.78,
      "m_x_10_1286": 284.04,
      "m_x_10_1454": 60.67,
      "m_x_10_1455": 60.29,
      "m_x_10_1456": 39.8,
      "m_x_10_1458": 60.47,
      "m_x_10_2101": 240,
      "m_x_10_2102": 235,
      "m_x_10_2103": 245,
      "m_x_10_2104": 245,
      "m_x_10_2106": 245,
      "m_x_10_2107": 235,
      "m_x_10_2230": 600.7,
      "m_x_10_2231": 300.17,
      "m_x_10_2232": 887.56,
      "m_x_10_1879": 490,
      "m_x_10_1895": 267.62,
      "m_x_10_1897": 300.5,
      "m_x_10_1898": 300.29,
      "m_x_10_1881": 798.91,
      "m_x_10_2031": 840.4,
      "m_x_10_2233": 400.41,
      "m_x_10_2234": 600,
      "m_x_10_2235": 302.68,
      "m_x_10_2236": 500.56,
      "m_x_10_2237": 357.95,
      "m_x_10_2238": 353.35,
      "m_x_10_2244": 1379.99,
      "m_x_5_87875": 377.97,
      "m_x_5_87873": 399.14,
      "m_x_5_87872": 621.01,
      "m_x_5_87871": 498.05,
      "m_x_5_87869": 570.88,
      "m_x_5_87867": 577.87,
      "m_x_5_87866": 581.88,
      "m_x_5_87859": 638.74,
      "m_x_5_87830": 188.88,
      "m_x_5_87826": 188.88,
      "m_x_5_90212": 211.52,
      "m_x_5_31983": 0.61,
      "m_x_5_31975": 0.67,
      "m_x_5_1832": 25.4,
      "m_x_5_31979": 0.65,
      "m_x_5_31981": 0.59,
      "m_x_5_31971": 0.63,
      "m_x_5_32007": 0.59,
      "m_x_5_32008": 1,
      "m_x_5_32010": 1.65,
      "m_x_5_31980": 0.68,
      "m_x_5_31982": 0.65,
      "m_x_5_41556": 1.81,
      "m_x_5_6250": 1.02,
      "m_x_5_6251": 1,
      "m_x_5_10030": 18.69,
      "m_x_5_35780": 6.49,
      "m_x_5_3573": 0.31,
      "m_x_5_3843": 2.47,
      "m_x_5_3574": 3.26
    },
    "s_tianeping": {
      "dimai": 28088.86,
      "fengwangjiang": 158.28,
      "shoupijiao": 60.45,
      "qicaixian": 115,
      "bairanxian": 3.1,
      "fengyu_yi": 1262.98,
      "m_m_5_30852": 17.95,
      "m_m_5_30853": 119.11,
      "m_m_5_30828": 4.5,
      "m_m_5_89165": 28,
      "m_m_5_32000": 0.8,
      "guajian_bei": 58.35,
      "baihua_bu": 49,
      "guajian_yao": 70.57,
      "shuran_bu": 79.22,
      "m_m_5_32001": 2.55,
      "shuran_bag": 20.03,
      "m_m_5_10173": 35,
      "jinfeng_bag": 5500,
      "wuseshi": 115,
      "m_m_5_30856": 17,
      "m_m_5_30855": 150.53,
      "geyin_zhang": 140,
      "m_m_5_89298": 20.35,
      "m_m_5_30679": 18.94,
      "m_m_5_32004": 0.76,
      "m_m_5_30847": 9.7,
      "m_m_5_30846": 1.9,
      "yinsi_duan": 96,
      "m_m_5_32003": 2.55,
      "m_m_5_30848": 24.24,
      "m_m_5_32002": 0.69,
      "m_m_5_30850": 110.32,
      "m_m_5_30845": 123.4,
      "m_m_5_89433": 4444.99,
      "m_m_5_89435": 3248.71,
      "m_m_5_31253": 150,
      "m_m_5_30844": 0.23,
      "m_m_5_90210": 80.11,
      "m_m_5_35719": 48,
      "m_m_5_30873": 15.4,
      "m_m_5_90205": 10.27,
      "shanshui_juan": 200.34,
      "m_m_5_3819": 65.03,
      "m_m_5_3779": 3.06,
      "m_m_8_36148": 849.79,
      "m_m_8_19": 0.18,
      "m_m_5_89474": 1155.56,
      "m_m_5_30827": 1.69,
      "m_m_5_89970": 132.08,
      "m_m_5_32014": 135.92,
      "m_m_5_31978": 0.66,
      "m_m_5_31985": 0.88,
      "lucai": 16.68,
      "m_m_5_1831": 18.8,
      "m_m_5_31973": 0.68,
      "m_m_5_30849": 6.06,
      "m_m_5_71293": 56.92,
      "m_m_5_30826": 0.37,
      "m_m_5_30825": 0.01,
      "m_m_5_89171": 15.9,
      "m_m_5_31974": 0.88,
      "m_m_5_71292": 29.01,
      "m_m_5_30824": 0.56,
      "m_m_5_31967": 0.39,
      "m_m_5_71281": 21.91,
      "m_m_5_30823": 0.98,
      "m_m_5_31969": 0.66,
      "m_m_5_71277": 28.58,
      "m_m_5_89315": 999.8,
      "m_m_5_89969": 80.88,
      "m_m_5_31976": 0.62,
      "m_m_5_89303": 1900,
      "m_m_5_89971": 114.96,
      "lushui": 14.77,
      "m_m_5_30875": 0.77,
      "m_m_5_30829": 3.26,
      "m_m_5_30843": 1.15,
      "m_m_5_30874": 20.89,
      "m_m_5_30842": 0.3,
      "m_m_5_5270": 0.2,
      "m_m_5_31970": 0.71,
      "m_m_5_5269": 0.01,
      "m_m_5_31977": 0.49,
      "m_m_5_31013": 124.99,
      "gancao": 3.5,
      "m_m_5_31012": 225.59,
      "m_m_5_89172": 40.63,
      "m_m_5_89304": 2022.22,
      "m_m_5_26057": 1298,
      "m_m_5_26231": 5,
      "m_m_5_89352": 329.94,
      "m_m_5_89350": 284.98,
      "m_m_5_71269": 110.12,
      "m_m_5_89346": 323.67,
      "m_m_5_89167": 22.41,
      "m_m_5_89348": 125.64,
      "m_m_5_71285": 83.98,
      "m_m_5_30836": 2.1,
      "m_m_5_30832": 3.93,
      "m_m_5_30833": 1.97,
      "m_m_5_31997": 0.75,
      "m_m_5_89324": 57.3,
      "m_m_5_30831": 1.78,
      "m_m_5_89973": 90.13,
      "m_m_5_31996": 0.66,
      "m_m_5_71241": 43.66,
      "m_m_5_71240": 188.87,
      "m_m_5_31995": 3.06,
      "m_m_5_71266": 29.66,
      "m_m_5_30838": 1.15,
      "shanhu": 3.15,
      "m_m_5_30835": 3.07,
      "m_m_5_89974": 39.99,
      "m_m_5_71267": 86.03,
      "m_m_5_90029": 1148,
      "m_m_5_89168": 41.2,
      "yaoyin": 87.29,
      "shaoyao": 3.59,
      "m_m_5_90206": 109.92,
      "m_m_5_30834": 2.95,
      "m_m_5_31998": 7.8,
      "m_m_5_89328": 350.04,
      "m_m_5_89332": 450.48,
      "m_m_5_89340": 68,
      "m_m_5_89325": 380.01,
      "m_m_5_71258": 76.6,
      "m_m_5_31999": 0.88,
      "m_m_5_89327": 66.65,
      "m_m_5_89966": 64.26,
      "m_m_5_31991": 0.89,
      "m_m_5_89377": 91.28,
      "m_m_5_89968": 75.01,
      "m_m_5_31993": 1.59,
      "m_m_5_89376": 188.17,
      "m_m_5_89965": 75,
      "m_m_5_31992": 0.67,
      "m_m_5_89375": 97.5,
      "m_m_5_89963": 69.65,
      "m_m_5_71192": 59,
      "m_m_5_89169": 29.09,
      "m_m_5_31994": 0.92,
      "m_m_5_89962": 82.28,
      "m_m_5_31139": 5000.87,
      "m_m_5_89964": 79.95,
      "m_m_5_10027": 56.5,
      "m_m_5_89961": 48.77,
      "tiekuang": 2.98,
      "m_m_5_30676": 3.76,
      "m_m_5_30678": 2.22,
      "m_m_5_30674": 3.93,
      "m_m_5_30675": 4.13,
      "m_m_5_89967": 74.49,
      "m_m_5_6246": 0.05,
      "m_m_8_25762": 26,
      "m_m_5_30841": 8.38,
      "m_m_5_10172": 44.39,
      "m_m_5_35708": 8.96,
      "m_m_5_90032": 4999.09,
      "m_m_8_634": 965.2,
      "m_m_8_636": 150.35,
      "m_m_5_90353": 1100,
      "m_m_5_90257": 200,
      "m_m_5_2578": 1,
      "muban": 24,
      "muliao": 4.99,
      "m_m_5_35707": 6.79,
      "qiwuling": 26.54,
      "m_m_5_35716": 10.01,
      "m_m_5_35702": 1.49,
      "m_m_5_35715": 15.98,
      "zhuzi": 3.1,
      "m_m_5_35567": 2.28,
      "m_m_5_35704": 0.69,
      "m_m_5_35714": 26.54,
      "m_m_5_35701": 0.79,
      "m_m_5_35713": 21.98,
      "m_m_5_35705": 0.63,
      "m_m_10_1778": 2685.98,
      "m_m_10_948": 696.99,
      "m_m_10_1779": 1461.33,
      "m_m_10_1880": 1464.17,
      "m_m_10_2034": 1944.98,
      "m_m_10_1882": 1537.17,
      "m_m_5_35717": 1.52,
      "m_m_10_2037": 2497,
      "m_m_10_164": 162,
      "m_m_5_52337": 1355.65,
      "m_m_5_35772": 1144.53,
      "m_m_5_90211": 158,
      "m_m_5_87917": 246.44,
      "m_m_5_87881": 7800.04,
      "zasui": 0.36,
      "g_5_30681": 0.51,
      "g_5_30680": 0.5,
      "m_x_5_89353": 200.15,
      "m_x_5_89359": 1146.08,
      "m_x_5_89305": 1952.32,
      "m_x_5_89308": 2998,
      "m_x_5_89349": 325.77,
      "m_x_5_89355": 790,
      "m_x_5_89351": 280,
      "m_x_5_89357": 856.58,
      "m_x_5_89434": 3299.02,
      "m_x_5_89448": 19999.97,
      "m_x_5_89436": 3819,
      "m_x_5_89450": 15554.09,
      "m_x_5_89438": 3666,
      "m_x_5_89452": 13600,
      "m_x_5_89439": 2999.99,
      "m_x_5_89453": 19499,
      "m_x_5_89440": 3090,
      "m_x_5_89454": 15611,
      "m_x_5_89441": 3280,
      "m_x_5_89455": 19797,
      "m_x_5_89443": 3500.79,
      "m_x_5_89444": 4111.02,
      "m_x_5_89458": 24998.88,
      "m_x_5_89445": 3158,
      "m_x_5_89459": 26700,
      "m_x_5_89446": 5333.28,
      "m_x_5_89460": 38998.76,
      "m_x_5_89329": 455.07,
      "m_x_5_89335": 1000.33,
      "m_x_5_89330": 333.11,
      "m_x_5_89336": 2279.08,
      "m_x_5_89331": 380.54,
      "m_x_5_89337": 1088.1,
      "m_x_5_89368": 458.77,
      "m_x_5_89372": 1804.99,
      "m_x_5_89369": 944,
      "m_x_5_89373": 2963.57,
      "m_x_5_90436": 53.63,
      "m_x_5_89379": 2897,
      "m_x_5_89397": 21009.77,
      "m_x_5_89380": 3666.46,
      "m_x_5_90437": 30,
      "m_x_5_89381": 5848,
      "m_x_5_89383": 4270.1,
      "m_x_5_89384": 4013.93,
      "m_x_5_89385": 4129.7,
      "m_x_5_89386": 4783.71,
      "m_x_5_89404": 17766.62,
      "m_x_5_89388": 3300,
      "m_x_5_89406": 20000,
      "m_x_5_89389": 3555.54,
      "m_x_5_89407": 19999.88,
      "m_x_5_89390": 3411.41,
      "m_x_5_89408": 21111.58,
      "m_x_5_89391": 3698.91,
      "m_x_5_89409": 19995,
      "m_x_5_89392": 3221,
      "m_x_5_89393": 4111.1,
      "m_x_5_89411": 22222.22,
      "m_x_5_89394": 4887.64,
      "m_x_5_89412": 21000.7,
      "m_x_5_89395": 3998.55,
      "m_x_5_89396": 3322.94,
      "m_x_5_89432": 927.31,
      "m_x_10_1281": 994.98,
      "m_x_10_1894": 59.99,
      "m_x_10_2229": 379.11,
      "m_x_5_89317": 698.99,
      "m_x_10_2028": 1019.99,
      "m_x_5_89319": 150.01,
      "m_x_5_89320": 239.88,
      "m_x_5_89426": 1197.06,
      "m_x_5_89427": 989.11,
      "m_x_5_89428": 1570.68,
      "m_x_5_89347": 886.55,
      "m_x_5_89356": 580,
      "m_x_5_89358": 746.19,
      "m_x_5_89323": 1335,
      "m_x_5_89326": 1218.45,
      "m_x_5_89334": 1219.5,
      "m_x_5_89338": 2000,
      "m_x_5_89339": 999,
      "m_x_5_11521": 0.1,
      "m_x_5_26232": 5.11,
      "m_x_5_5232": 2.48,
      "m_x_5_5231": 3,
      "m_x_5_5230": 2.84,
      "m_x_5_5229": 2.95,
      "m_x_5_31050": 9.55,
      "m_x_5_2304": 5999.72,
      "m_x_5_31052": 1888.88,
      "m_x_5_31055": 3.2,
      "m_x_5_2299": 5554.01,
      "m_x_5_31056": 183.92,
      "m_x_5_2300": 5854.93,
      "m_x_5_31057": 221,
      "m_x_5_71268": 94.92,
      "m_x_5_71270": 138.6,
      "m_x_5_71271": 109.51,
      "m_x_5_71272": 141.38,
      "m_x_5_71273": 119.96,
      "m_x_5_71274": 88.4,
      "m_x_5_71275": 145.53,
      "m_x_5_71276": 20.1,
      "m_x_5_71278": 88.6,
      "m_x_5_71279": 44.09,
      "m_x_5_3505": 2555.55,
      "m_x_5_71280": 28.83,
      "m_x_5_71282": 48.63,
      "m_x_5_71283": 25.72,
      "m_x_5_71284": 107.96,
      "m_x_5_71286": 123.98,
      "m_x_5_71287": 86,
      "m_x_5_71288": 90.68,
      "m_x_5_71289": 28,
      "m_x_5_71290": 27.91,
      "m_x_5_71291": 20.33,
      "m_x_5_71294": 500.13,
      "m_x_5_71295": 260.3,
      "m_x_5_71296": 444.59,
      "m_x_5_71297": 255.5,
      "m_x_5_71298": 44.68,
      "m_x_5_71299": 339.17,
      "m_x_5_71300": 5.77,
      "m_x_5_89316": 1000,
      "m_x_5_89318": 1634.32,
      "m_x_5_89361": 56.52,
      "m_x_5_89362": 59.97,
      "m_x_5_89363": 68.48,
      "m_x_5_89364": 95.18,
      "m_x_5_89365": 159.8,
      "m_x_8_616": 290,
      "m_x_8_617": 1399.46,
      "m_x_5_3810": 80,
      "m_x_8_26": 10.8,
      "m_x_5_3782": 6.3,
      "m_x_8_621": 260.6,
      "m_x_8_624": 1299,
      "m_x_8_625": 1299.17,
      "m_x_8_22": 55.88,
      "m_x_8_24": 1.87,
      "m_x_8_626": 1399.56,
      "m_x_8_627": 205.99,
      "m_x_5_2467": 59.16,
      "m_x_8_37": 4.81,
      "m_x_5_5245": 87.51,
      "m_x_5_5246": 80.78,
      "m_x_5_6077": 1.98,
      "m_x_8_31": 5,
      "m_x_8_69": 90,
      "m_x_8_70": 139.72,
      "m_x_5_22145": 58,
      "m_x_5_22917": 88.06,
      "m_x_5_22981": 141.99,
      "m_x_5_31252": 130,
      "m_x_5_71193": 999.97,
      "m_x_5_71194": 1886.91,
      "m_x_5_71195": 1866.64,
      "m_x_5_71196": 1050.2,
      "m_x_5_71197": 1999.61,
      "m_x_5_71198": 1210.4,
      "m_x_5_71199": 1133.58,
      "m_x_5_71200": 1884.27,
      "m_x_5_71201": 1139.66,
      "m_x_5_71202": 1033.69,
      "m_x_5_71203": 2033.99,
      "m_x_5_71204": 1666.67,
      "m_x_5_71205": 1100,
      "m_x_5_71206": 1733.93,
      "m_x_5_71207": 1600.02,
      "m_x_5_71211": 1578.21,
      "m_x_5_71214": 1044.1,
      "m_x_5_71215": 1960,
      "m_x_5_71216": 500.3,
      "m_x_5_71217": 604.51,
      "m_x_5_71218": 539,
      "m_x_5_71219": 666,
      "m_x_5_71220": 260,
      "m_x_5_71221": 342.85,
      "m_x_5_71222": 310.96,
      "m_x_5_71223": 324.78,
      "m_x_5_71224": 166.82,
      "m_x_5_71225": 211.74,
      "m_x_5_71226": 350.96,
      "m_x_5_71227": 300.5,
      "m_x_5_71228": 233.5,
      "m_x_5_71229": 785.07,
      "m_x_5_71230": 666.76,
      "m_x_5_71231": 699.99,
      "m_x_5_71233": 555.25,
      "m_x_5_71234": 598.38,
      "m_x_5_71235": 470.6,
      "m_x_5_71236": 558,
      "m_x_5_71237": 333.04,
      "m_x_5_71238": 350.68,
      "m_x_5_71239": 555.99,
      "m_x_5_89461": 1098.98,
      "m_x_5_89462": 1295.63,
      "m_x_5_89463": 920.13,
      "m_x_5_89464": 853.93,
      "m_x_5_89465": 1195.64,
      "m_x_5_89466": 707.91,
      "m_x_5_89467": 1318,
      "m_x_5_89468": 999.23,
      "m_x_5_89469": 1487.62,
      "m_x_5_89470": 788.35,
      "m_x_5_89471": 1279.8,
      "m_x_5_89472": 1007.3,
      "m_x_5_89473": 1529.77,
      "m_x_5_90289": 322.19,
      "m_x_5_31099": 17,
      "m_x_5_31103": 19.25,
      "m_x_5_31104": 155.86,
      "m_x_5_31105": 266.69,
      "m_x_5_31106": 2.02,
      "m_x_5_31108": 69.77,
      "m_x_5_40538": 82.98,
      "m_x_5_71242": 84.17,
      "m_x_5_71243": 143.49,
      "m_x_5_71244": 120.41,
      "m_x_5_71245": 76.99,
      "m_x_5_71246": 186,
      "m_x_5_71247": 112.91,
      "m_x_5_71248": 128.62,
      "m_x_5_71250": 55.73,
      "m_x_5_71251": 70.5,
      "m_x_5_71252": 38.77,
      "m_x_5_71253": 67.75,
      "m_x_5_71254": 85.28,
      "m_x_5_71255": 35.36,
      "m_x_5_71256": 70,
      "m_x_5_71257": 59,
      "m_x_5_71259": 92.08,
      "m_x_5_71260": 136,
      "m_x_5_71261": 100,
      "m_x_5_71262": 102.16,
      "m_x_5_71263": 48.98,
      "m_x_5_71264": 80.23,
      "m_x_5_71265": 28.72,
      "m_x_5_89341": 94.98,
      "m_x_5_89342": 65,
      "m_x_5_89343": 87,
      "m_x_5_89344": 94,
      "m_x_5_89345": 73.1,
      "m_x_5_89724": 180.01,
      "m_x_5_2631": 5.77,
      "m_x_8_631": 999,
      "m_x_5_2189": 8.88,
      "m_x_5_2594": 2.25,
      "m_x_8_17539": 589,
      "m_x_5_2603": 12.02,
      "m_x_8_633": 298,
      "m_x_8_635": 1000,
      "m_x_8_17544": 450.92,
      "m_x_8_17545": 665.95,
      "m_x_8_17546": 628.22,
      "m_x_5_6024": 1.92,
      "m_x_5_6247": 1.2,
      "m_x_5_6248": 1.23,
      "m_x_5_10028": 63.67,
      "m_x_5_31140": 108,
      "m_x_5_31141": 267.63,
      "m_x_5_40539": 99.36,
      "m_x_5_71129": 100.44,
      "m_x_5_71130": 100.36,
      "m_x_5_71131": 70.98,
      "m_x_5_71132": 190.43,
      "m_x_5_71133": 1111.21,
      "m_x_5_71134": 2022.04,
      "m_x_5_71135": 1649.99,
      "m_x_5_71137": 2644.23,
      "m_x_5_71138": 1500.02,
      "m_x_5_71139": 1600.74,
      "m_x_5_71141": 2099.11,
      "m_x_5_71142": 2888.88,
      "m_x_5_71143": 1937.4,
      "m_x_5_71144": 1535.4,
      "m_x_5_71145": 1177,
      "m_x_5_71147": 1700.81,
      "m_x_5_71148": 1100.1,
      "m_x_5_71149": 1499.46,
      "m_x_5_71150": 1266.19,
      "m_x_5_71151": 1265,
      "m_x_5_71152": 2500,
      "m_x_5_71153": 2555,
      "m_x_5_71156": 2703.11,
      "m_x_5_71157": 2500.61,
      "m_x_5_71159": 1500,
      "m_x_5_71160": 1088,
      "m_x_5_71164": 298,
      "m_x_5_71166": 314.53,
      "m_x_5_71168": 333.64,
      "m_x_5_71169": 166.48,
      "m_x_5_71170": 255.17,
      "m_x_5_71171": 266.84,
      "m_x_5_71173": 334,
      "m_x_5_71174": 450.64,
      "m_x_5_71175": 489.69,
      "m_x_5_71176": 882.1,
      "m_x_5_71181": 298.88,
      "m_x_5_71182": 332.64,
      "m_x_5_71184": 444,
      "m_x_5_71185": 532.53,
      "m_x_5_71187": 368.88,
      "m_x_5_71189": 39.4,
      "m_x_5_71190": 38.68,
      "m_x_5_71191": 77.43,
      "m_x_5_89415": 749,
      "m_x_5_89416": 1190.27,
      "m_x_5_89417": 940,
      "m_x_5_89418": 690.88,
      "m_x_5_89419": 1134.3,
      "m_x_5_89420": 955.75,
      "m_x_5_89421": 873.45,
      "m_x_5_89422": 749.43,
      "m_x_5_89423": 768.76,
      "m_x_5_89424": 999.63,
      "m_x_5_89425": 1243,
      "m_x_5_89429": 1683.67,
      "m_x_5_89430": 1167.65,
      "m_x_5_90213": 7.89,
      "m_x_10_171": 1876,
      "m_x_10_172": 2838,
      "m_x_5_35004": 20.88,
      "m_x_5_35005": 3.28,
      "m_x_5_35006": 3.14,
      "m_x_5_35007": 3.47,
      "m_x_5_35044": 0.01,
      "m_x_10_151": 1496.44,
      "m_x_10_152": 1959.99,
      "m_x_10_153": 1668.13,
      "m_x_10_154": 1846,
      "m_x_10_155": 2636.74,
      "m_x_10_156": 337.28,
      "m_x_10_158": 699.86,
      "m_x_10_159": 1951,
      "m_x_10_160": 2836.76,
      "m_x_10_161": 2850.87,
      "m_x_10_162": 3285.74,
      "m_x_10_165": 1498.03,
      "m_x_10_166": 1656.03,
      "m_x_10_167": 1470.74,
      "m_x_10_168": 1990.73,
      "m_x_10_169": 1646.99,
      "m_x_10_94": 386.99,
      "m_x_10_95": 268,
      "m_x_10_96": 170,
      "m_x_10_97": 136,
      "m_x_10_98": 267.99,
      "m_x_10_99": 112,
      "m_x_10_100": 342.99,
      "m_x_10_101": 117,
      "m_x_10_103": 197,
      "m_x_10_104": 276,
      "m_x_10_105": 135.99,
      "m_x_10_106": 198.99,
      "m_x_10_107": 152,
      "m_x_10_108": 399.99,
      "m_x_10_109": 498.84,
      "m_x_10_110": 388,
      "m_x_5_35771": 754.4,
      "m_x_5_35773": 130,
      "m_x_5_35774": 578.99,
      "m_x_5_35775": 120.8,
      "m_x_10_131": 935,
      "m_x_10_133": 299.96,
      "m_x_10_134": 592,
      "m_x_10_135": 299.27,
      "m_x_10_137": 752.38,
      "m_x_10_139": 657.95,
      "m_x_10_140": 1446.04,
      "m_x_10_142": 401.17,
      "m_x_10_143": 1085.75,
      "m_x_10_145": 1249,
      "m_x_10_146": 869,
      "m_x_10_147": 900,
      "m_x_10_148": 30,
      "m_x_10_149": 2405,
      "m_x_10_130": 499.89,
      "m_x_10_111": 299,
      "m_x_10_112": 379,
      "m_x_10_114": 995.99,
      "m_x_10_115": 419.99,
      "m_x_10_116": 992.23,
      "m_x_10_117": 1686.76,
      "m_x_10_119": 1000.16,
      "m_x_10_120": 90.17,
      "m_x_10_121": 432.89,
      "m_x_10_122": 998.96,
      "m_x_10_123": 1771,
      "m_x_10_124": 2476.73,
      "m_x_10_125": 1139.94,
      "m_x_10_126": 1190.96,
      "m_x_10_127": 2436.73,
      "m_x_10_128": 2474.98,
      "m_x_10_129": 1446.99,
      "m_x_10_421": 1634.74,
      "m_x_10_429": 964.97,
      "m_x_10_433": 1446.04,
      "m_x_10_434": 550.4,
      "m_x_10_436": 1990,
      "m_x_10_437": 1990,
      "m_x_10_438": 2164.98,
      "m_x_10_444": 4999.99,
      "m_x_10_446": 1450.04,
      "m_x_10_447": 1958,
      "m_x_10_450": 1190.15,
      "m_x_10_469": 1997.96,
      "m_x_10_470": 971.81,
      "m_x_10_471": 2837,
      "m_x_10_490": 3120.15,
      "m_x_10_492": 1691,
      "m_x_10_493": 3634,
      "m_x_10_504": 2215.75,
      "m_x_5_38127": 700.4,
      "m_x_5_38373": 1848.76,
      "m_x_5_38374": 1197.78,
      "m_x_5_38927": 4.96,
      "m_x_10_672": 2636.74,
      "m_x_10_673": 1170.03,
      "m_x_10_674": 1313.27,
      "m_x_10_675": 1097.88,
      "m_x_10_676": 1781.87,
      "m_x_10_677": 2234.97,
      "m_x_10_678": 1616,
      "m_x_10_681": 444.08,
      "m_x_10_682": 2149.99,
      "m_x_10_683": 1658,
      "m_x_10_684": 1496.44,
      "m_x_10_685": 2943.96,
      "m_x_10_686": 1548.96,
      "m_x_10_957": 667.96,
      "m_x_10_1083": 606.31,
      "m_x_10_1085": 999.32,
      "m_x_10_1086": 1280.97,
      "m_x_10_1087": 996.96,
      "m_x_10_1088": 1267.97,
      "m_x_10_1089": 1187.97,
      "m_x_10_1090": 864.97,
      "m_x_10_1277": 999.34,
      "m_x_10_1278": 998.94,
      "m_x_10_1279": 997,
      "m_x_10_1280": 1185.75,
      "m_x_10_687": 2690.92,
      "m_x_10_688": 1189.98,
      "m_x_10_943": 1375.91,
      "m_x_10_944": 655.9,
      "m_x_10_945": 1020.73,
      "m_x_10_946": 894.95,
      "m_x_10_947": 1353.46,
      "m_x_10_949": 500.99,
      "m_x_10_950": 558.52,
      "m_x_10_951": 458,
      "m_x_10_952": 1593.42,
      "m_x_10_954": 1083.1,
      "m_x_10_955": 700.89,
      "m_x_10_1570": 1591.93,
      "m_x_10_1571": 1886.96,
      "m_x_10_1572": 1940.99,
      "m_x_10_1573": 315.44,
      "m_x_10_1574": 997,
      "m_x_10_1575": 537.56,
      "m_x_10_1576": 518.69,
      "m_x_10_1577": 998.7,
      "m_x_10_1578": 998.56,
      "m_x_10_1587": 340.02,
      "m_x_10_1605": 2091.99,
      "m_x_10_1606": 1688.93,
      "m_x_10_1772": 2873.94,
      "m_x_10_1773": 2862.94,
      "m_x_10_1774": 1154.75,
      "m_x_10_1775": 1715.15,
      "m_x_10_1776": 1761.47,
      "m_x_10_1777": 1760.02,
      "m_x_10_1282": 395.86,
      "m_x_10_1283": 617.04,
      "m_x_10_1284": 250.21,
      "m_x_10_1285": 993.72,
      "m_x_10_1286": 1474.98,
      "m_x_10_1477": 694.7,
      "m_x_10_1453": 644,
      "m_x_10_1454": 60.37,
      "m_x_10_1455": 45.8,
      "m_x_10_1456": 60.49,
      "m_x_10_1458": 45.62,
      "m_x_10_1460": 1000.97,
      "m_x_10_1461": 1399.99,
      "m_x_10_1462": 1599.98,
      "m_x_10_1463": 1695.04,
      "m_x_10_1464": 970.91,
      "m_x_10_1465": 800.19,
      "m_x_10_2036": 3020.98,
      "m_x_10_2097": 482.8,
      "m_x_10_2098": 1585.75,
      "m_x_10_2099": 1490.97,
      "m_x_10_2100": 950.04,
      "m_x_10_2101": 200,
      "m_x_10_2103": 299.97,
      "m_x_10_2104": 299.97,
      "m_x_10_2105": 300,
      "m_x_10_2230": 362.04,
      "m_x_10_2231": 445.99,
      "m_x_10_2232": 300,
      "m_x_10_1780": 1598.27,
      "m_x_10_1879": 932.97,
      "m_x_10_1895": 287.08,
      "m_x_10_1896": 145.22,
      "m_x_10_1897": 164.04,
      "m_x_10_1898": 107.22,
      "m_x_10_1881": 886.83,
      "m_x_10_2029": 2455.93,
      "m_x_10_2030": 1051.97,
      "m_x_10_2031": 895.35,
      "m_x_10_2032": 377.92,
      "m_x_10_2033": 998.99,
      "m_x_10_2035": 1299.33,
      "m_x_10_2233": 262.55,
      "m_x_10_2235": 555.22,
      "m_x_10_2236": 498.03,
      "m_x_10_2237": 498.44,
      "m_x_10_2238": 255.08,
      "m_x_10_2242": 1400.49,
      "m_x_10_2243": 1888.85,
      "m_x_10_2244": 1888.85,
      "m_x_5_87875": 338.36,
      "m_x_5_87874": 300,
      "m_x_5_87873": 400,
      "m_x_5_87872": 777.11,
      "m_x_5_87871": 300,
      "m_x_5_87870": 280,
      "m_x_5_87869": 400,
      "m_x_5_87868": 400,
      "m_x_5_87867": 399.99,
      "m_x_5_87866": 400,
      "m_x_5_87862": 400,
      "m_x_5_87860": 799.33,
      "m_x_5_87859": 400,
      "m_x_5_87857": 499.66,
      "m_x_5_87856": 399.99,
      "m_x_5_87855": 799.77,
      "m_x_5_87854": 400,
      "m_x_5_87852": 398.7,
      "m_x_5_87849": 700.5,
      "m_x_5_87848": 799.88,
      "m_x_5_87846": 400,
      "m_x_5_87845": 799.99,
      "m_x_5_87833": 799.77,
      "m_x_5_87831": 400,
      "m_x_5_87829": 797.77,
      "m_x_5_87828": 400,
      "m_x_5_87820": 798.55,
      "m_x_5_87818": 692.61,
      "m_x_5_87816": 795,
      "m_x_5_87815": 799,
      "m_x_5_87814": 750.32,
      "m_x_5_87813": 299,
      "m_x_5_87812": 797.76,
      "m_x_5_87809": 799.22,
      "m_x_5_87807": 799.44,
      "m_x_5_87806": 799.44,
      "m_x_5_90212": 35,
      "m_x_5_31983": 0.87,
      "m_x_5_31975": 1.79,
      "m_x_5_31979": 1.39,
      "m_x_5_31981": 3.01,
      "m_x_5_31971": 0.8,
      "m_x_5_32010": 1,
      "m_x_5_31982": 0.66,
      "m_x_5_35786": 2.48,
      "m_x_5_36491": 0.97,
      "m_x_5_47758": 1.86,
      "m_x_5_68121": 10000,
      "m_x_5_78164": 3.52,
      "m_x_5_40562": 65.86,
      "m_x_5_6250": 2.36,
      "m_x_5_6251": 1.99,
      "m_x_5_10030": 8.2,
      "m_x_5_35780": 9.99,
      "m_x_5_2871": 5.57,
      "m_x_5_3843": 1.72,
      "m_x_5_3574": 1.5
    },
    "s_feilong": {
      "dimai": 28499.75,
      "fengwangjiang": 152.5,
      "shoupijiao": 50.44,
      "qicaixian": 125.96,
      "bairanxian": 4.64,
      "fengyu_yi": 1355,
      "m_m_5_30852": 19.11,
      "m_m_5_30853": 130.51,
      "m_m_5_30828": 6.87,
      "guajian_bei": 49.68,
      "baihua_bu": 61,
      "guajian_yao": 166.66,
      "shuran_bu": 84.31,
      "shuran_bag": 50,
      "jinfeng_bag": 9999,
      "wuseshi": 110.66,
      "m_m_5_30856": 17.5,
      "m_m_5_30855": 152.84,
      "geyin_zhang": 170.33,
      "m_m_5_89298": 20.34,
      "m_m_5_30679": 15.06,
      "m_m_5_32004": 25,
      "m_m_5_30847": 31.99,
      "m_m_5_30846": 2.04,
      "yinsi_duan": 100.96,
      "m_m_5_30848": 18.46,
      "m_m_5_30850": 110.36,
      "m_m_5_30845": 118.97,
      "m_m_5_31397": 2.5,
      "m_m_5_89433": 3111,
      "m_m_5_31253": 351.67,
      "m_m_5_30844": 0.21,
      "m_m_5_90210": 99.75,
      "m_m_5_30873": 12.69,
      "m_m_5_90205": 10.6,
      "m_m_8_614": 1666,
      "shanshui_juan": 200.87,
      "m_m_8_36148": 1200.74,
      "m_m_5_89474": 1155,
      "m_m_5_30827": 1.4,
      "m_m_5_89970": 108.87,
      "m_m_5_32014": 198,
      "lucai": 15.85,
      "m_m_5_1831": 49.07,
      "m_m_5_31973": 2,
      "m_m_5_30849": 6,
      "m_m_5_71293": 28.1,
      "m_m_5_30826": 1,
      "m_m_5_89171": 23.81,
      "m_m_5_71292": 33,
      "m_m_5_30824": 0.69,
      "m_m_5_71281": 16,
      "m_m_5_30823": 0.46,
      "m_m_5_71277": 29.21,
      "m_m_5_89315": 895.36,
      "m_m_5_89969": 74.23,
      "m_m_5_31976": 0.79,
      "m_m_5_89303": 1898.18,
      "m_m_5_89971": 102.86,
      "lushui": 18.2,
      "m_m_5_30875": 0.35,
      "m_m_5_30829": 1.03,
      "m_m_5_30843": 0.57,
      "m_m_5_30874": 13.93,
      "m_m_5_30842": 0.29,
      "m_m_5_5270": 0.68,
      "m_m_5_31013": 120.94,
      "gancao": 9.9,
      "m_m_5_31012": 225.66,
      "m_m_5_89304": 1698.21,
      "m_m_5_26057": 1850,
      "m_m_5_26231": 4.95,
      "m_m_5_89352": 281,
      "m_m_5_89350": 288,
      "m_m_5_71269": 115,
      "m_m_5_89346": 369.86,
      "m_m_5_89348": 119.67,
      "m_m_5_71285": 80,
      "m_m_5_30836": 1.5,
      "m_m_5_30832": 6.58,
      "m_m_5_30833": 1.85,
      "m_m_5_89324": 40.28,
      "m_m_5_30831": 2.39,
      "m_m_5_89973": 92.21,
      "m_m_5_71240": 75,
      "m_m_5_71266": 31.59,
      "m_m_5_30838": 2.83,
      "m_m_5_30835": 5.48,
      "m_m_5_89974": 37.97,
      "m_m_5_71267": 25.83,
      "m_m_5_90029": 380,
      "m_m_5_89168": 19,
      "yaoyin": 89.98,
      "m_m_5_89322": 444.44,
      "shaoyao": 3.01,
      "m_m_5_90206": 99.93,
      "m_m_5_30834": 3.49,
      "m_m_5_31998": 25,
      "m_m_5_89328": 355,
      "m_m_5_89332": 610.23,
      "m_m_5_89340": 63.86,
      "m_m_5_89325": 353.96,
      "m_m_5_71258": 71.67,
      "m_m_5_89327": 52.66,
      "m_m_5_89966": 64.99,
      "m_m_5_10176": 6.62,
      "m_m_5_31991": 5.28,
      "m_m_5_89968": 76.88,
      "m_m_5_89376": 145,
      "m_m_5_89965": 70.55,
      "m_m_5_31992": 3,
      "m_m_5_89963": 81.17,
      "m_m_5_31994": 9.98,
      "m_m_5_89962": 49,
      "m_m_5_31139": 4980,
      "m_m_5_89964": 85,
      "m_m_5_10027": 79.57,
      "m_m_5_89961": 61.7,
      "tiekuang": 3.99,
      "m_m_5_30676": 4.94,
      "m_m_5_30678": 1.94,
      "m_m_5_30674": 3.99,
      "m_m_5_30675": 4.74,
      "m_m_5_89967": 70.64,
      "m_m_5_6246": 0.02,
      "m_m_8_25762": 24.49,
      "m_m_5_30841": 5.8,
      "m_m_5_10172": 32,
      "m_m_8_634": 1666,
      "m_m_5_6066": 0.05,
      "muban": 27.84,
      "muliao": 4.23,
      "m_m_5_35707": 28.9,
      "m_m_5_35703": 23.99,
      "qiwuling": 28.38,
      "m_m_5_35716": 20.69,
      "m_m_5_35702": 25,
      "m_m_5_35715": 25.55,
      "zhuzi": 3.5,
      "m_m_5_35567": 3.4,
      "m_m_5_35704": 24,
      "m_m_5_35714": 39.95,
      "m_m_5_35701": 25.98,
      "m_m_5_35713": 26.19,
      "m_m_5_35705": 2.24,
      "m_m_5_35717": 6.63,
      "m_m_5_52337": 1510,
      "m_m_5_40232": 5888.88,
      "m_m_5_35772": 998.5,
      "m_m_5_87917": 250.04,
      "m_m_5_87881": 8000,
      "zasui": 1.16,
      "g_5_30681": 1.71,
      "g_5_30680": 0.69,
      "m_x_5_89353": 861.82,
      "m_x_5_89305": 1500.2,
      "m_x_5_89349": 288,
      "m_x_5_89351": 520,
      "m_x_5_89357": 800.98,
      "m_x_5_89434": 2666,
      "m_x_5_89436": 3299,
      "m_x_5_89438": 3665.99,
      "m_x_5_89439": 2888,
      "m_x_5_89440": 3222,
      "m_x_5_89454": 16100,
      "m_x_5_89441": 3277,
      "m_x_5_89456": 21111,
      "m_x_5_89443": 3242,
      "m_x_5_89444": 3433,
      "m_x_5_89445": 3133,
      "m_x_5_89446": 2999,
      "m_x_5_89329": 555,
      "m_x_5_89335": 920,
      "m_x_5_89330": 300.23,
      "m_x_5_89336": 760,
      "m_x_5_89331": 370,
      "m_x_5_89337": 1444,
      "m_x_5_89368": 399,
      "m_x_5_89372": 1577,
      "m_x_5_90436": 85.38,
      "m_x_5_89379": 2666,
      "m_x_5_89397": 17777,
      "m_x_5_90437": 42.99,
      "m_x_5_89381": 2888,
      "m_x_5_89384": 3333,
      "m_x_5_89386": 2999,
      "m_x_5_89388": 2955,
      "m_x_5_89406": 17555,
      "m_x_5_89389": 3198,
      "m_x_5_89390": 3100,
      "m_x_5_89391": 3266,
      "m_x_5_89409": 23122,
      "m_x_5_89411": 18888,
      "m_x_5_89394": 3554,
      "m_x_5_89395": 3333,
      "m_x_5_89396": 3999,
      "m_x_10_2229": 298,
      "m_x_5_89317": 545.3,
      "m_x_10_2241": 1847,
      "m_x_5_89320": 650,
      "m_x_5_89426": 1000,
      "m_x_5_89427": 998,
      "m_x_5_89428": 1166,
      "m_x_5_89347": 643.17,
      "m_x_5_89356": 500,
      "m_x_5_89358": 754.99,
      "m_x_5_89447": 15999,
      "m_x_5_89326": 1029.66,
      "m_x_5_89334": 1154.6,
      "m_x_5_26232": 2.95,
      "m_x_5_5232": 2.57,
      "m_x_5_5231": 4.46,
      "m_x_5_5230": 0.97,
      "m_x_5_5229": 1.18,
      "m_x_5_31051": 500.18,
      "m_x_5_31055": 222,
      "m_x_5_2299": 16666.66,
      "m_x_5_31057": 87.95,
      "m_x_5_2305": 3333,
      "m_x_5_31061": 302.99,
      "m_x_5_31062": 170.38,
      "m_x_5_71268": 117.81,
      "m_x_5_71270": 88,
      "m_x_5_2302": 2421.99,
      "m_x_5_71271": 140.2,
      "m_x_5_71272": 82.88,
      "m_x_5_71273": 80.08,
      "m_x_5_71274": 98.92,
      "m_x_5_71278": 30,
      "m_x_5_71279": 20,
      "m_x_5_71280": 33,
      "m_x_5_3485": 110.98,
      "m_x_5_71282": 9.12,
      "m_x_5_3236": 999.59,
      "m_x_5_71284": 85.4,
      "m_x_5_71286": 90,
      "m_x_5_71287": 88,
      "m_x_5_71288": 79.79,
      "m_x_5_71290": 18.59,
      "m_x_5_71291": 41.7,
      "m_x_5_71294": 388.45,
      "m_x_5_71295": 355.02,
      "m_x_5_71297": 70.91,
      "m_x_5_71298": 67.51,
      "m_x_5_71299": 300.26,
      "m_x_5_71300": 4.99,
      "m_x_5_89316": 1140.22,
      "m_x_5_89318": 1740.22,
      "m_x_5_89361": 45,
      "m_x_5_89362": 43.44,
      "m_x_5_89363": 70.82,
      "m_x_5_89364": 64,
      "m_x_8_616": 1000.13,
      "m_x_5_3810": 60.55,
      "m_x_8_21": 1,
      "m_x_8_621": 1666,
      "m_x_5_5245": 88.63,
      "m_x_5_5246": 88.38,
      "m_x_8_31": 5.02,
      "m_x_8_69": 87.93,
      "m_x_8_70": 366.66,
      "m_x_5_22145": 55.38,
      "m_x_5_22917": 85.41,
      "m_x_5_22981": 185.99,
      "m_x_5_31252": 235.64,
      "m_x_5_71194": 1422,
      "m_x_5_71196": 988,
      "m_x_5_71198": 996.4,
      "m_x_5_71199": 1088,
      "m_x_5_71200": 1849.3,
      "m_x_5_71201": 1176.16,
      "m_x_5_71202": 999.52,
      "m_x_5_71203": 1800.54,
      "m_x_5_71204": 1244,
      "m_x_5_71205": 1529.91,
      "m_x_5_71206": 2011.99,
      "m_x_5_71211": 1777,
      "m_x_5_71214": 1333,
      "m_x_5_71215": 1931.11,
      "m_x_5_71221": 266,
      "m_x_5_71222": 366,
      "m_x_5_71224": 266,
      "m_x_5_71225": 365,
      "m_x_5_71228": 298,
      "m_x_5_71229": 699.99,
      "m_x_5_89461": 1167.94,
      "m_x_5_89463": 1700.5,
      "m_x_5_89464": 800,
      "m_x_5_89465": 1333,
      "m_x_5_89466": 888.13,
      "m_x_5_89467": 899,
      "m_x_5_89468": 1067.74,
      "m_x_5_89469": 799,
      "m_x_5_89471": 1898.53,
      "m_x_5_89472": 966,
      "m_x_5_89473": 1033,
      "m_x_5_90289": 380.4,
      "m_x_5_31099": 88.58,
      "m_x_5_31103": 7,
      "m_x_5_31104": 89.98,
      "m_x_5_31105": 88,
      "m_x_5_31106": 1,
      "m_x_5_31108": 185.99,
      "m_x_5_40538": 223.16,
      "m_x_5_71242": 88.38,
      "m_x_5_71243": 139.58,
      "m_x_5_71244": 155,
      "m_x_5_71245": 50.92,
      "m_x_5_71246": 91.09,
      "m_x_5_71247": 120.36,
      "m_x_5_71248": 119.57,
      "m_x_5_71249": 80,
      "m_x_5_71250": 30,
      "m_x_5_71251": 50,
      "m_x_5_71252": 29,
      "m_x_5_71253": 87.38,
      "m_x_5_71254": 44,
      "m_x_5_71255": 30.99,
      "m_x_5_71259": 123.57,
      "m_x_5_71260": 91.91,
      "m_x_5_71261": 118.18,
      "m_x_5_71262": 80.06,
      "m_x_5_71264": 39,
      "m_x_5_71265": 31,
      "m_x_5_89341": 98,
      "m_x_5_89342": 45.3,
      "m_x_5_89343": 63,
      "m_x_5_89344": 117.48,
      "m_x_5_89345": 50.18,
      "m_x_5_89724": 361.09,
      "m_x_5_2631": 35.42,
      "m_x_8_630": 1322,
      "m_x_5_2189": 22.1,
      "m_x_5_2603": 17,
      "m_x_5_6024": 1,
      "m_x_5_6247": 1.93,
      "m_x_5_6248": 2,
      "m_x_5_10028": 70.99,
      "m_x_5_31141": 158.94,
      "m_x_5_31142": 453,
      "m_x_5_31143": 242.31,
      "m_x_5_40539": 299.38,
      "m_x_5_71129": 109.4,
      "m_x_5_71130": 115.41,
      "m_x_5_71131": 97.61,
      "m_x_5_71132": 140.71,
      "m_x_5_71133": 1299.97,
      "m_x_5_71134": 2000.17,
      "m_x_5_71136": 1217.89,
      "m_x_5_71139": 1666,
      "m_x_5_71141": 1433,
      "m_x_5_71144": 1848.03,
      "m_x_5_71145": 1321.99,
      "m_x_5_71148": 1699,
      "m_x_5_71149": 1711,
      "m_x_5_71151": 1955,
      "m_x_5_71159": 1555,
      "m_x_5_71166": 277,
      "m_x_5_71170": 299,
      "m_x_5_71171": 411,
      "m_x_5_71173": 333,
      "m_x_5_71174": 699,
      "m_x_5_71184": 333,
      "m_x_5_71185": 411,
      "m_x_5_71190": 25.84,
      "m_x_5_89415": 1000.41,
      "m_x_5_89416": 944,
      "m_x_5_89417": 778,
      "m_x_5_89418": 952.88,
      "m_x_5_89419": 1645.8,
      "m_x_5_89420": 1411.79,
      "m_x_5_89421": 755,
      "m_x_5_89422": 799,
      "m_x_5_89423": 1065.31,
      "m_x_5_89424": 911,
      "m_x_5_89425": 1133,
      "m_x_5_89429": 1300,
      "m_x_5_89431": 1666.55,
      "m_x_5_90213": 2.7,
      "m_x_5_35004": 3.49,
      "m_x_5_35005": 4,
      "m_x_5_35006": 3.26,
      "m_x_5_35007": 3.8,
      "m_x_10_163": 388,
      "m_x_5_35771": 694.12,
      "m_x_5_35775": 399,
      "m_x_10_112": 388,
      "m_x_5_38927": 7.4,
      "m_x_10_1454": 45.8,
      "m_x_10_1455": 45.96,
      "m_x_10_1456": 50.98,
      "m_x_10_1457": 78.69,
      "m_x_10_1458": 46.87,
      "m_x_10_2101": 380,
      "m_x_10_2102": 350,
      "m_x_10_2103": 360,
      "m_x_10_2104": 370,
      "m_x_10_2105": 390,
      "m_x_10_2106": 360,
      "m_x_10_2107": 360,
      "m_x_10_2231": 298,
      "m_x_10_1897": 178,
      "m_x_10_2233": 298,
      "m_x_10_2234": 298,
      "m_x_10_2235": 298,
      "m_x_10_2236": 298,
      "m_x_10_2237": 298,
      "m_x_10_2238": 298,
      "m_x_10_2242": 2000,
      "m_x_10_2243": 2000,
      "m_x_10_2244": 1845,
      "m_x_5_87873": 687.99,
      "m_x_5_87870": 280.31,
      "m_x_5_87807": 288,
      "m_x_5_90212": 55,
      "m_x_5_34184": 1,
      "m_x_5_54059": 5.88,
      "m_x_5_40562": 49.98,
      "m_x_5_6251": 5.49,
      "m_x_5_35780": 25.52
    },
    "s_jiutian": {
      "shoupijiao": 55.82,
      "qicaixian": 69,
      "bairanxian": 4.39,
      "m_m_5_30852": 31,
      "m_m_5_30853": 552.3,
      "m_m_5_30828": 6.48,
      "m_m_5_32000": 0.81,
      "guajian_bei": 53.49,
      "baihua_bu": 40.42,
      "guajian_yao": 46.98,
      "shuran_bu": 55.5,
      "m_m_5_32001": 1.49,
      "m_m_5_10173": 43.99,
      "wuseshi": 68,
      "m_m_5_30856": 26.19,
      "m_m_5_30855": 98.42,
      "geyin_zhang": 470.08,
      "m_m_5_89298": 6,
      "m_m_5_30679": 17.98,
      "m_m_5_32004": 1.28,
      "m_m_5_30847": 17.48,
      "m_m_5_30846": 8.49,
      "yinsi_duan": 58.49,
      "m_m_5_30848": 10.59,
      "m_m_5_30850": 170.56,
      "m_m_5_30845": 157.5,
      "m_m_5_30844": 0.3,
      "m_m_5_30873": 13.49,
      "m_m_5_90205": 39.11,
      "m_m_5_3819": 39.8,
      "m_m_5_30827": 2.14,
      "m_m_5_89970": 80,
      "m_m_5_31985": 0.66,
      "lucai": 12,
      "m_m_5_1831": 50.72,
      "m_m_5_30849": 7.5,
      "m_m_5_30826": 0.09,
      "m_m_5_30825": 0.1,
      "m_m_5_89171": 20.2,
      "m_m_5_30824": 5.25,
      "m_m_5_31967": 0.69,
      "m_m_5_71281": 99.1,
      "m_m_5_30823": 0.34,
      "m_m_5_31969": 0.75,
      "m_m_5_71277": 222.33,
      "m_m_5_89315": 429.04,
      "m_m_5_89969": 34,
      "m_m_5_31976": 0.95,
      "m_m_5_89303": 1800,
      "m_m_5_89971": 88,
      "lushui": 7.91,
      "m_m_5_30875": 1.89,
      "m_m_5_30843": 0.35,
      "m_m_5_30874": 10.82,
      "m_m_5_30842": 3,
      "m_m_5_5270": 0.19,
      "m_m_5_31970": 0.76,
      "m_m_5_5269": 0.02,
      "m_m_5_31013": 150.96,
      "gancao": 5.39,
      "m_m_5_31012": 329.88,
      "m_m_5_89304": 1697,
      "m_m_5_26057": 1662.16,
      "m_m_5_26231": 5,
      "m_m_5_89352": 1027.6,
      "m_m_5_89350": 1377.86,
      "m_m_5_89346": 558,
      "m_m_5_89348": 220.26,
      "m_m_5_71285": 360,
      "jieyuan_dan": 25.2,
      "m_m_5_30836": 5,
      "m_m_5_30832": 5,
      "m_m_5_30833": 3.1,
      "m_m_5_89324": 126.11,
      "m_m_5_30831": 3.54,
      "m_m_5_89973": 72.66,
      "m_m_5_31996": 1.49,
      "m_m_5_30838": 6.5,
      "shanhu": 10.9,
      "m_m_5_30835": 8,
      "m_m_5_89974": 99.21,
      "m_m_5_89168": 66.21,
      "yaoyin": 70,
      "m_m_5_31100": 59.99,
      "shaoyao": 5.64,
      "m_m_5_30834": 6,
      "m_m_5_31998": 0.79,
      "m_m_5_89328": 596,
      "m_m_5_89340": 158.87,
      "m_m_5_89325": 580,
      "m_m_5_89327": 159.73,
      "m_m_5_89966": 37.7,
      "m_m_5_89377": 350,
      "m_m_5_89968": 52.48,
      "m_m_5_31993": 6.9,
      "m_m_5_89376": 249.85,
      "m_m_5_89965": 60.09,
      "m_m_5_31992": 6.29,
      "m_m_5_89375": 495.99,
      "m_m_5_89963": 45.18,
      "m_m_5_89962": 60.11,
      "m_m_5_89964": 87.15,
      "m_m_5_10027": 49.89,
      "m_m_5_89961": 40.39,
      "tiekuang": 5.33,
      "m_m_5_30676": 5,
      "m_m_5_30678": 5.23,
      "m_m_5_30674": 4.54,
      "m_m_5_30675": 5.98,
      "m_m_5_89967": 45.74,
      "m_m_8_17541": 150.1,
      "muban": 25.69,
      "muliao": 4.78,
      "m_m_5_35703": 2.79,
      "qiwuling": 80,
      "m_m_5_35716": 58.36,
      "m_m_5_35702": 0.69,
      "m_m_5_35715": 25.99,
      "zhuzi": 4.01,
      "m_m_5_35567": 2.95,
      "m_m_5_35704": 1,
      "m_m_5_35714": 42.36,
      "m_m_5_35701": 0.69,
      "m_m_5_35713": 29.95,
      "m_m_5_35717": 1.43,
      "m_m_5_52337": 1339.84,
      "m_m_5_35772": 1000.22,
      "m_m_5_87917": 336.64,
      "zasui": 1.19,
      "g_5_30681": 1,
      "g_5_30680": 1.86,
      "m_x_5_89305": 2437,
      "m_x_5_89308": 1989,
      "m_x_5_89349": 1748,
      "m_x_5_89351": 653,
      "m_x_5_89441": 5330,
      "m_x_5_89443": 12222.4,
      "m_x_5_89445": 11000.13,
      "m_x_5_89329": 1280.39,
      "m_x_5_89330": 607,
      "m_x_5_89331": 579,
      "m_x_5_89337": 2104.62,
      "m_x_5_89368": 699.19,
      "m_x_5_90436": 43.52,
      "m_x_5_89379": 6553,
      "m_x_5_90437": 29.53,
      "m_x_5_89388": 5989,
      "m_x_5_89391": 3380,
      "m_x_5_38122": 2775,
      "m_x_5_89317": 599.85,
      "m_x_5_89320": 587.94,
      "m_x_5_89426": 1500,
      "m_x_5_89427": 1300,
      "m_x_5_89428": 1660.88,
      "m_x_5_89310": 15884,
      "m_x_5_89347": 1628,
      "m_x_5_89358": 2848,
      "m_x_5_89326": 2034.33,
      "m_x_5_26232": 4,
      "m_x_5_5232": 10.1,
      "m_x_5_5231": 8.55,
      "m_x_5_5230": 5,
      "m_x_5_5229": 5.03,
      "m_x_5_71276": 155.75,
      "m_x_5_71282": 179.99,
      "m_x_5_71286": 447,
      "m_x_5_71287": 387.99,
      "m_x_5_71288": 373,
      "m_x_5_71294": 818,
      "m_x_5_71295": 536.84,
      "m_x_5_71296": 758,
      "m_x_5_71299": 749.65,
      "m_x_5_89316": 636.79,
      "m_x_5_89318": 1299.19,
      "m_x_5_89361": 149.73,
      "m_x_5_89362": 125.59,
      "m_x_5_89364": 133.23,
      "m_x_5_89365": 368,
      "m_x_8_616": 355.98,
      "m_x_8_617": 88,
      "m_x_5_2433": 3.14,
      "m_x_8_621": 88.75,
      "m_x_8_22": 54.43,
      "m_x_8_627": 199.88,
      "m_x_5_2467": 15.09,
      "m_x_8_30": 4.91,
      "m_x_5_5245": 26.19,
      "m_x_5_5246": 29.97,
      "m_x_8_70": 166.27,
      "m_x_5_22145": 46.44,
      "m_x_5_22981": 199,
      "m_x_5_31254": 180,
      "m_x_5_71229": 545,
      "m_x_5_71239": 544,
      "m_x_5_89461": 1229.98,
      "m_x_5_89462": 1111.04,
      "m_x_5_89463": 874.86,
      "m_x_5_89464": 738.37,
      "m_x_5_89465": 1453,
      "m_x_5_89466": 669.78,
      "m_x_5_89467": 1300.66,
      "m_x_5_89468": 993.71,
      "m_x_5_89469": 817,
      "m_x_5_89470": 950.02,
      "m_x_5_89471": 1996.28,
      "m_x_5_89472": 896.92,
      "m_x_5_89473": 1495.54,
      "m_x_5_90289": 646.99,
      "m_x_5_31099": 59.25,
      "m_x_5_31103": 25.1,
      "m_x_5_31104": 39,
      "m_x_5_31105": 94,
      "m_x_5_31106": 39.99,
      "m_x_5_31107": 37,
      "m_x_5_31108": 48.82,
      "m_x_5_40538": 55.42,
      "m_x_5_71247": 330.01,
      "m_x_5_71255": 387.87,
      "m_x_5_71259": 222.22,
      "m_x_5_71261": 444.04,
      "m_x_5_89341": 380.55,
      "m_x_5_89342": 300.1,
      "m_x_5_89343": 220.78,
      "m_x_5_89724": 499,
      "m_x_5_6069": 0.55,
      "m_x_5_6247": 3.54,
      "m_x_5_6248": 4.99,
      "m_x_5_10028": 47.62,
      "m_x_5_31142": 212.8,
      "m_x_5_40539": 100.25,
      "m_x_5_71129": 638.47,
      "m_x_5_71130": 480.88,
      "m_x_5_71131": 208.23,
      "m_x_5_71144": 1440,
      "m_x_5_71150": 1998.44,
      "m_x_5_71153": 3111.85,
      "m_x_5_71174": 738,
      "m_x_5_71184": 1111.29,
      "m_x_5_71189": 80,
      "m_x_5_71190": 139.12,
      "m_x_5_54537": 27.64,
      "m_x_5_89415": 2110,
      "m_x_5_89416": 3333.33,
      "m_x_5_89417": 1337.63,
      "m_x_5_89418": 607.02,
      "m_x_5_89419": 1230.94,
      "m_x_5_89420": 1930.86,
      "m_x_5_89421": 800.04,
      "m_x_5_89422": 999.59,
      "m_x_5_89423": 789.99,
      "m_x_5_89424": 1299,
      "m_x_5_89425": 2190.46,
      "m_x_5_89429": 1985,
      "m_x_5_89430": 2100,
      "m_x_5_35004": 1.46,
      "m_x_5_35005": 1,
      "m_x_5_35006": 4.22,
      "m_x_5_35007": 2.83,
      "m_x_10_96": 390,
      "m_x_10_101": 400,
      "m_x_10_103": 350,
      "m_x_10_104": 387,
      "m_x_10_110": 150,
      "m_x_5_35771": 685.85,
      "m_x_5_35774": 837,
      "m_x_5_35775": 412,
      "m_x_5_38373": 2600.87,
      "m_x_5_38374": 1999.99,
      "m_x_5_38927": 5,
      "m_x_5_31975": 0.75,
      "m_x_5_31979": 0.69,
      "m_x_5_31971": 0.69,
      "m_x_5_32010": 2.66,
      "m_x_5_31982": 1.49,
      "m_x_5_36491": 5.38,
      "m_x_5_6250": 0.88,
      "m_x_5_6251": 6.55,
      "m_x_5_10030": 14.67
    },
    "s_meijianxue": {
      "fengwangjiang": 229,
      "shoupijiao": 50.95,
      "qicaixian": 88.99,
      "bairanxian": 5.17,
      "fengyu_yi": 1102.88,
      "m_m_5_30852": 17.29,
      "m_m_5_30853": 110.11,
      "m_m_5_30828": 3.78,
      "guajian_bei": 58.31,
      "baihua_bu": 63.99,
      "guajian_yao": 87,
      "shuran_bu": 137.75,
      "m_m_5_10173": 31.41,
      "wuseshi": 109.11,
      "m_m_5_30856": 15.98,
      "m_m_5_30855": 155,
      "geyin_zhang": 280,
      "m_m_5_89298": 19.47,
      "m_m_5_30679": 15.3,
      "m_m_5_30847": 9.32,
      "m_m_5_30846": 1.93,
      "yinsi_duan": 89.77,
      "m_m_5_30848": 18.89,
      "m_m_5_30850": 140.38,
      "m_m_5_30845": 140,
      "m_m_5_31397": 1.5,
      "m_m_5_89435": 4110.93,
      "m_m_5_30844": 0.78,
      "m_m_5_90210": 66,
      "m_m_5_30873": 17.97,
      "m_m_5_90205": 84.66,
      "shanshui_juan": 210,
      "m_m_5_3779": 1.95,
      "m_m_5_30827": 1.77,
      "m_m_5_89970": 89,
      "m_m_5_32014": 198.65,
      "lucai": 15.35,
      "m_m_5_31973": 1.1,
      "m_m_5_30849": 6.04,
      "m_m_5_71293": 34.99,
      "m_m_5_30826": 0.2,
      "m_m_5_30825": 0.09,
      "m_m_5_89171": 25.97,
      "m_m_5_31968": 20,
      "m_m_5_71292": 27.12,
      "m_m_5_30824": 1.1,
      "m_m_5_71281": 29.85,
      "m_m_5_30823": 0.68,
      "m_m_5_71277": 44.14,
      "m_m_5_89315": 1078.99,
      "m_m_5_89969": 79,
      "m_m_5_89303": 2474.88,
      "m_m_5_89971": 100.68,
      "lushui": 14,
      "m_m_5_30875": 0.72,
      "m_m_5_30843": 0.63,
      "m_m_5_30874": 10.4,
      "m_m_5_30842": 0.38,
      "m_m_5_5270": 0.71,
      "m_m_5_31970": 1.5,
      "m_m_5_5269": 0.04,
      "m_m_5_31013": 129.9,
      "gancao": 4.35,
      "m_m_5_31012": 210.79,
      "m_m_5_89304": 2696,
      "m_m_5_26231": 5.66,
      "m_m_5_89352": 325.32,
      "m_m_5_89350": 320.04,
      "m_m_5_71269": 118.62,
      "m_m_5_89346": 380.48,
      "m_m_5_89348": 140.39,
      "m_m_5_71285": 94.36,
      "m_m_5_30836": 2.17,
      "m_m_5_30832": 3.02,
      "m_m_5_30833": 2.1,
      "m_m_5_89324": 59.72,
      "m_m_5_30831": 2,
      "m_m_5_89973": 70,
      "m_m_5_31996": 3.97,
      "m_m_5_30838": 2,
      "shanhu": 4.27,
      "m_m_5_6646": 6.9,
      "m_m_5_30835": 3.96,
      "m_m_5_89974": 57.87,
      "m_m_5_71267": 50.1,
      "yaoyin": 115.54,
      "m_m_5_31100": 53,
      "shaoyao": 2.73,
      "m_m_5_90206": 89,
      "m_m_5_30834": 4.4,
      "m_m_5_31998": 3.44,
      "m_m_5_89328": 499.99,
      "m_m_5_89332": 598.4,
      "m_m_5_89340": 65.01,
      "m_m_5_89325": 459.63,
      "m_m_5_71258": 365.43,
      "m_m_5_89327": 94.85,
      "m_m_5_89966": 79.86,
      "m_m_5_89968": 67.99,
      "m_m_5_89376": 115.98,
      "m_m_5_89965": 57,
      "m_m_5_89963": 71,
      "m_m_5_89962": 44.59,
      "m_m_5_31139": 4222.09,
      "m_m_5_89964": 72.65,
      "m_m_5_10027": 69.08,
      "m_m_5_89961": 71.9,
      "tiekuang": 4.09,
      "m_m_5_30676": 4.64,
      "m_m_5_30678": 2.6,
      "m_m_5_30674": 3.3,
      "m_m_5_30675": 3.82,
      "m_m_5_89967": 60.69,
      "m_m_8_25762": 10.5,
      "m_m_5_30841": 2.6,
      "muban": 29.96,
      "muliao": 3.64,
      "qiwuling": 29,
      "m_m_5_35716": 18.58,
      "m_m_5_35715": 29.17,
      "zhuzi": 3.57,
      "m_m_5_35567": 2.33,
      "m_m_5_35714": 77.8,
      "m_m_5_35713": 28.56,
      "m_m_5_89260": 50000,
      "m_m_5_35717": 1.4,
      "m_m_5_52337": 1197.99,
      "m_m_5_35772": 1424.94,
      "m_m_5_87917": 349.88,
      "m_m_5_87881": 8183.48,
      "zasui": 0.36,
      "g_5_30681": 0.38,
      "g_5_30680": 0.96,
      "m_x_5_89353": 420.83,
      "m_x_5_89305": 2485.3,
      "m_x_5_89308": 4500,
      "m_x_5_89349": 471.29,
      "m_x_5_89355": 876.8,
      "m_x_5_89351": 488.81,
      "m_x_5_89357": 989.61,
      "m_x_5_89434": 4222,
      "m_x_5_89436": 4555.96,
      "m_x_5_89450": 20000.88,
      "m_x_5_89452": 19999.77,
      "m_x_5_89453": 18499.43,
      "m_x_5_89440": 3300,
      "m_x_5_89454": 22000,
      "m_x_5_89443": 3850,
      "m_x_5_89444": 3800,
      "m_x_5_89445": 4221.99,
      "m_x_5_89446": 3700,
      "m_x_5_89329": 388,
      "m_x_5_89335": 850,
      "m_x_5_89330": 598.95,
      "m_x_5_89331": 458.93,
      "m_x_5_89337": 980.25,
      "m_x_5_89368": 439.9,
      "m_x_5_89372": 997,
      "m_x_5_89369": 600,
      "m_x_5_90436": 70.75,
      "m_x_5_89380": 4388.88,
      "m_x_5_90437": 28,
      "m_x_5_89383": 4444.94,
      "m_x_5_89385": 3600,
      "m_x_5_89389": 3200,
      "m_x_5_89391": 3600,
      "m_x_5_89409": 18888,
      "m_x_5_89393": 2988,
      "m_x_5_89411": 17777,
      "m_x_5_89394": 3900,
      "m_x_5_89396": 3329.91,
      "m_x_5_89432": 1025,
      "m_x_10_2229": 888.79,
      "m_x_5_89317": 835,
      "m_x_10_2241": 3000.88,
      "m_x_5_89320": 666,
      "m_x_5_89426": 1300.09,
      "m_x_5_89427": 1769.01,
      "m_x_5_89428": 2000,
      "m_x_5_89310": 9332.98,
      "m_x_5_89347": 788.46,
      "m_x_5_89356": 777.46,
      "m_x_5_89358": 700.45,
      "m_x_5_89326": 699.62,
      "m_x_5_89334": 585,
      "m_x_5_5232": 2.01,
      "m_x_5_5231": 2.06,
      "m_x_5_5230": 2.33,
      "m_x_5_5229": 1.99,
      "m_x_5_31050": 29.5,
      "m_x_5_31052": 786.98,
      "m_x_5_31055": 200,
      "m_x_5_31056": 93.45,
      "m_x_5_31058": 2.26,
      "m_x_5_71268": 157.95,
      "m_x_5_71270": 146,
      "m_x_5_71271": 108.42,
      "m_x_5_71272": 137.98,
      "m_x_5_71273": 179.88,
      "m_x_5_71274": 130,
      "m_x_5_71275": 111.86,
      "m_x_5_71278": 25,
      "m_x_5_71279": 50.18,
      "m_x_5_71282": 18.57,
      "m_x_5_3236": 3000,
      "m_x_5_71283": 20.25,
      "m_x_5_71284": 130.88,
      "m_x_5_71286": 90.5,
      "m_x_5_71287": 133,
      "m_x_5_71288": 101.94,
      "m_x_5_71289": 18.77,
      "m_x_5_71290": 25.9,
      "m_x_5_71291": 26.31,
      "m_x_5_71294": 699.63,
      "m_x_5_71295": 545.83,
      "m_x_5_71296": 788,
      "m_x_5_71297": 93.43,
      "m_x_5_71299": 200.74,
      "m_x_5_89316": 1120.09,
      "m_x_5_89318": 1337.7,
      "m_x_5_89361": 59.83,
      "m_x_5_89362": 48.87,
      "m_x_5_89364": 87.96,
      "m_x_5_89365": 207.52,
      "m_x_5_3810": 79,
      "m_x_5_2467": 60,
      "m_x_8_37": 20.39,
      "m_x_5_5245": 99.52,
      "m_x_5_5246": 99.5,
      "m_x_8_69": 114,
      "m_x_5_22145": 55,
      "m_x_5_22917": 93.21,
      "m_x_5_22981": 158.99,
      "m_x_5_71193": 2288.88,
      "m_x_5_71196": 1305.07,
      "m_x_5_71199": 1384,
      "m_x_5_71206": 1928,
      "m_x_5_71214": 500.63,
      "m_x_5_71226": 680.28,
      "m_x_5_71229": 400.93,
      "m_x_5_89461": 1208,
      "m_x_5_89462": 1389,
      "m_x_5_89464": 896.98,
      "m_x_5_89465": 1500,
      "m_x_5_89466": 850.12,
      "m_x_5_89467": 1290,
      "m_x_5_89468": 1400,
      "m_x_5_89469": 1048,
      "m_x_5_89470": 841.32,
      "m_x_5_89471": 1500.36,
      "m_x_5_89472": 1566.55,
      "m_x_5_89473": 1200,
      "m_x_5_90289": 200,
      "m_x_5_31099": 51.88,
      "m_x_5_31103": 8.2,
      "m_x_5_31104": 11.92,
      "m_x_5_31105": 39.72,
      "m_x_5_31108": 152.94,
      "m_x_5_71242": 127,
      "m_x_5_71243": 132.1,
      "m_x_5_71245": 150,
      "m_x_5_71246": 160,
      "m_x_5_71247": 148,
      "m_x_5_71248": 155.8,
      "m_x_5_71250": 44.9,
      "m_x_5_71251": 25.94,
      "m_x_5_71253": 60.49,
      "m_x_5_71254": 30,
      "m_x_5_71255": 50,
      "m_x_5_71259": 145,
      "m_x_5_71260": 178.6,
      "m_x_5_71261": 154.49,
      "m_x_5_71262": 137.95,
      "m_x_5_71264": 31,
      "m_x_5_89341": 156.83,
      "m_x_5_89342": 110.88,
      "m_x_5_89343": 117.99,
      "m_x_5_89344": 107.08,
      "m_x_5_89345": 58.96,
      "m_x_5_2589": 1.88,
      "m_x_5_2631": 15.2,
      "m_x_5_6247": 5.67,
      "m_x_5_6248": 1.22,
      "m_x_5_10028": 70,
      "m_x_5_40539": 328.9,
      "m_x_5_71129": 145.08,
      "m_x_5_71130": 101.98,
      "m_x_5_71131": 88.52,
      "m_x_5_71132": 170.4,
      "m_x_5_71133": 1175.49,
      "m_x_5_71134": 2244.97,
      "m_x_5_71135": 1188.84,
      "m_x_5_71141": 1484,
      "m_x_5_71143": 1998,
      "m_x_5_71148": 1122.99,
      "m_x_5_71149": 719.99,
      "m_x_5_71160": 1280,
      "m_x_5_71174": 565.58,
      "m_x_5_71184": 390.36,
      "m_x_5_71185": 420.27,
      "m_x_5_71189": 22,
      "m_x_5_71190": 28.4,
      "m_x_5_54537": 17.88,
      "m_x_5_89415": 1047.2,
      "m_x_5_89416": 1068.88,
      "m_x_5_89417": 963.77,
      "m_x_5_89418": 722,
      "m_x_5_89419": 1650.21,
      "m_x_5_89420": 1079.26,
      "m_x_5_89421": 822.47,
      "m_x_5_89422": 698.8,
      "m_x_5_89423": 929.99,
      "m_x_5_89425": 1155.53,
      "m_x_5_89429": 1625.21,
      "m_x_5_89430": 1971,
      "m_x_5_89431": 987,
      "m_x_5_90213": 7.99,
      "m_x_5_35004": 3.6,
      "m_x_5_35005": 3.85,
      "m_x_5_35006": 3.78,
      "m_x_5_35007": 3.66,
      "m_x_5_35771": 966.54,
      "m_x_5_35773": 659.23,
      "m_x_10_427": 1500.88,
      "m_x_10_490": 1448.88,
      "m_x_5_38927": 6.1,
      "m_x_10_686": 978.88,
      "m_x_10_2099": 878.26,
      "m_x_10_1898": 450,
      "m_x_10_1881": 1200,
      "m_x_10_2242": 2500.33,
      "m_x_5_87875": 300,
      "m_x_5_41556": 9.7,
      "m_x_5_6251": 0.87,
      "m_x_5_10030": 20,
      "m_x_5_35780": 13.99,
      "m_x_5_3574": 7.39
    },
    "s_shanhai": {
      "fengwangjiang": 219.89,
      "shoupijiao": 67.37,
      "qicaixian": 79.37,
      "bairanxian": 8.65,
      "fengyu_yi": 1888,
      "m_m_5_30852": 15.99,
      "m_m_5_30853": 105,
      "m_m_5_30828": 3.7,
      "guajian_bei": 72.49,
      "baihua_bu": 65.07,
      "guajian_yao": 95.86,
      "shuran_bu": 69,
      "m_m_5_32001": 4.95,
      "m_m_5_10173": 40.9,
      "wuseshi": 113.82,
      "m_m_5_30856": 25.99,
      "m_m_5_30855": 174.63,
      "geyin_zhang": 77.94,
      "m_m_5_89298": 19,
      "m_m_5_30679": 15,
      "m_m_5_30847": 9,
      "m_m_5_30846": 1.76,
      "yinsi_duan": 80,
      "m_m_5_30848": 30,
      "m_m_5_30850": 146.59,
      "m_m_5_30845": 129.67,
      "m_m_5_89433": 6000,
      "m_m_5_89435": 6000.2,
      "m_m_5_30844": 0.19,
      "m_m_5_30873": 10.91,
      "m_m_5_90205": 28,
      "m_m_8_36148": 800,
      "m_m_5_30827": 1,
      "m_m_5_89970": 99,
      "lucai": 14.9,
      "m_m_5_30849": 6,
      "m_m_5_30826": 0.31,
      "m_m_5_30825": 0.01,
      "m_m_5_31974": 1.37,
      "m_m_5_71292": 33.82,
      "m_m_5_30824": 0.16,
      "m_m_5_71281": 8.46,
      "m_m_5_30823": 0.37,
      "m_m_5_89315": 944.4,
      "m_m_5_89969": 85.98,
      "m_m_5_31976": 0.88,
      "m_m_5_89303": 2050.44,
      "m_m_5_89971": 108.1,
      "lushui": 12.66,
      "m_m_5_30875": 0.87,
      "m_m_5_30843": 0.36,
      "m_m_5_30874": 12.48,
      "m_m_5_30842": 0.22,
      "m_m_5_5270": 0.9,
      "m_m_5_5269": 0.07,
      "m_m_5_31013": 130.07,
      "gancao": 4.35,
      "m_m_5_31012": 190.79,
      "m_m_5_89304": 2693.67,
      "m_m_5_26057": 1210.31,
      "m_m_5_26231": 6.33,
      "m_m_5_89352": 348.23,
      "m_m_5_89350": 384.93,
      "m_m_5_71269": 166.26,
      "m_m_5_89346": 340.3,
      "m_m_5_89167": 46,
      "m_m_5_89348": 159.85,
      "m_m_5_71285": 107.1,
      "m_m_5_30836": 1.12,
      "m_m_5_30832": 2,
      "m_m_5_30833": 4.29,
      "m_m_5_89324": 55.28,
      "m_m_5_30831": 1.02,
      "m_m_5_89973": 100.6,
      "m_m_5_31996": 4.42,
      "m_m_5_71240": 45.34,
      "m_m_5_71266": 27.15,
      "m_m_5_30838": 1.83,
      "shanhu": 4.92,
      "m_m_5_30835": 3.49,
      "m_m_5_89974": 39,
      "m_m_5_71267": 31,
      "yaoyin": 103.39,
      "shaoyao": 4.24,
      "m_m_5_90206": 288.99,
      "m_m_5_30834": 5.29,
      "m_m_5_89328": 539.95,
      "m_m_5_89340": 115.66,
      "m_m_5_89325": 390.78,
      "m_m_5_89327": 75,
      "m_m_5_89966": 57,
      "m_m_5_89968": 70.68,
      "m_m_5_89376": 230,
      "m_m_5_89965": 70,
      "m_m_5_89963": 60.14,
      "m_m_5_71188": 1000.88,
      "m_m_5_89962": 59.99,
      "m_m_5_31139": 6800.93,
      "m_m_5_89964": 90.93,
      "m_m_5_10027": 74.76,
      "m_m_5_89961": 57.88,
      "tiekuang": 3.8,
      "m_m_5_30676": 2.62,
      "m_m_5_30678": 2.64,
      "m_m_5_30674": 2.98,
      "m_m_5_30675": 3.36,
      "m_m_5_89967": 90,
      "m_m_5_6246": 0.06,
      "m_m_5_32787": 169.5,
      "m_m_5_30841": 3.21,
      "muban": 45.49,
      "muliao": 6.8,
      "m_m_5_35707": 6.42,
      "m_m_5_35703": 1.5,
      "qiwuling": 30,
      "m_m_5_35716": 18.17,
      "m_m_5_35715": 27,
      "zhuzi": 3.86,
      "m_m_5_35567": 3,
      "m_m_5_35714": 35.94,
      "m_m_5_35713": 27,
      "m_m_5_35717": 2.91,
      "m_m_5_52337": 1479.22,
      "m_m_5_35772": 1853,
      "m_m_5_87917": 505.76,
      "m_m_5_87881": 9999,
      "zasui": 2.34,
      "g_5_30681": 0.55,
      "g_5_30680": 0.25,
      "m_x_5_89353": 598.32,
      "m_x_5_89359": 1100,
      "m_x_5_89305": 2000,
      "m_x_5_89349": 399.98,
      "m_x_5_89351": 494.4,
      "m_x_5_89434": 4500,
      "m_x_5_89436": 4321.09,
      "m_x_5_89438": 4200.66,
      "m_x_5_89452": 30000,
      "m_x_5_89439": 4090.85,
      "m_x_5_89440": 3899,
      "m_x_5_89441": 3666.2,
      "m_x_5_89443": 4988.87,
      "m_x_5_89458": 30000,
      "m_x_5_89445": 4565.91,
      "m_x_5_89459": 30000,
      "m_x_5_89446": 3600.38,
      "m_x_5_89329": 752.35,
      "m_x_5_89335": 1413.39,
      "m_x_5_89330": 821.24,
      "m_x_5_89336": 1888.77,
      "m_x_5_89331": 370,
      "m_x_5_89337": 860.11,
      "m_x_5_89368": 490.92,
      "m_x_5_89372": 2577.99,
      "m_x_5_89369": 800.1,
      "m_x_5_90436": 48.08,
      "m_x_5_89379": 4050.83,
      "m_x_5_89397": 31997,
      "m_x_5_90437": 35,
      "m_x_5_89386": 4499.99,
      "m_x_5_89388": 4444.98,
      "m_x_5_89406": 28878.86,
      "m_x_5_89389": 3600.2,
      "m_x_5_89391": 4342.99,
      "m_x_5_89409": 18000.36,
      "m_x_5_89393": 5888.95,
      "m_x_5_89396": 4199,
      "m_x_5_89317": 600,
      "m_x_5_89426": 1599,
      "m_x_5_89310": 6300.3,
      "m_x_5_89347": 590.78,
      "m_x_5_89358": 640,
      "m_x_5_89326": 780,
      "m_x_5_26232": 2.71,
      "m_x_5_5232": 2.98,
      "m_x_5_5231": 2.47,
      "m_x_5_5230": 1.98,
      "m_x_5_5229": 2,
      "m_x_5_71270": 149,
      "m_x_5_71271": 76,
      "m_x_5_71272": 180,
      "m_x_5_71273": 140.91,
      "m_x_5_71274": 109.83,
      "m_x_5_71278": 5.77,
      "m_x_5_71280": 15.84,
      "m_x_5_71282": 8,
      "m_x_5_71284": 104,
      "m_x_5_71286": 98.93,
      "m_x_5_71287": 102.06,
      "m_x_5_71288": 108,
      "m_x_5_71289": 11.99,
      "m_x_5_71290": 4,
      "m_x_5_71294": 580,
      "m_x_5_71295": 389,
      "m_x_5_71296": 480.55,
      "m_x_5_71297": 230.96,
      "m_x_5_71298": 66.92,
      "m_x_5_71299": 2602.62,
      "m_x_5_71300": 40,
      "m_x_5_89316": 1120.94,
      "m_x_5_89318": 1563.6,
      "m_x_5_89361": 75.12,
      "m_x_5_89362": 44.65,
      "m_x_5_89364": 88.31,
      "m_x_5_89365": 248,
      "m_x_8_25": 8,
      "m_x_5_5246": 88,
      "m_x_8_70": 73,
      "m_x_5_22145": 72,
      "m_x_5_22917": 84.81,
      "m_x_5_22981": 90,
      "m_x_5_71195": 1844.06,
      "m_x_5_71198": 1660.2,
      "m_x_5_71200": 1600,
      "m_x_5_71201": 1300.91,
      "m_x_5_71202": 999.99,
      "m_x_5_71206": 2200.56,
      "m_x_5_71207": 1000.89,
      "m_x_5_71229": 398.99,
      "m_x_5_89461": 1234.47,
      "m_x_5_89462": 1111,
      "m_x_5_89463": 776,
      "m_x_5_89464": 1300.1,
      "m_x_5_89465": 1200,
      "m_x_5_89466": 1151.95,
      "m_x_5_89467": 885.94,
      "m_x_5_89468": 998.36,
      "m_x_5_89469": 1187.86,
      "m_x_5_89471": 1395,
      "m_x_5_89472": 1788.21,
      "m_x_5_90289": 587,
      "m_x_5_31099": 99.41,
      "m_x_5_31103": 12.21,
      "m_x_5_31104": 26,
      "m_x_5_31105": 65.44,
      "m_x_5_31108": 130.86,
      "m_x_5_40538": 180.18,
      "m_x_5_71242": 111.24,
      "m_x_5_71243": 266,
      "m_x_5_71245": 69.05,
      "m_x_5_71246": 235.7,
      "m_x_5_71247": 150.4,
      "m_x_5_71248": 108.87,
      "m_x_5_71249": 150.56,
      "m_x_5_71250": 40.89,
      "m_x_5_71252": 31.99,
      "m_x_5_71254": 33.98,
      "m_x_5_71255": 41.96,
      "m_x_5_71259": 127.07,
      "m_x_5_71260": 188.36,
      "m_x_5_71261": 129.15,
      "m_x_5_71262": 101,
      "m_x_5_71263": 30.3,
      "m_x_5_89341": 80,
      "m_x_5_89342": 106.88,
      "m_x_5_89343": 159,
      "m_x_5_89344": 122,
      "m_x_5_89345": 60,
      "m_x_5_89724": 300,
      "m_x_8_629": 500,
      "m_x_5_6069": 0.06,
      "m_x_5_6247": 1.15,
      "m_x_5_6248": 0.99,
      "m_x_5_10028": 52.83,
      "m_x_5_71129": 118,
      "m_x_5_71130": 99,
      "m_x_5_71133": 1389.89,
      "m_x_5_71134": 1947.33,
      "m_x_5_71141": 1485,
      "m_x_5_71145": 1488,
      "m_x_5_71148": 1050,
      "m_x_5_71169": 395.27,
      "m_x_5_71173": 400.78,
      "m_x_5_71174": 500.1,
      "m_x_5_71185": 888,
      "m_x_5_71189": 44.48,
      "m_x_5_89415": 774.99,
      "m_x_5_89416": 887.98,
      "m_x_5_89417": 1290,
      "m_x_5_89418": 815,
      "m_x_5_89419": 1500.68,
      "m_x_5_89420": 930,
      "m_x_5_89421": 633,
      "m_x_5_89422": 799.66,
      "m_x_5_89423": 699,
      "m_x_5_89425": 1399.08,
      "m_x_5_89429": 1599,
      "m_x_5_89430": 1999,
      "m_x_5_90213": 8.99,
      "m_x_5_35004": 3.29,
      "m_x_5_35005": 2.13,
      "m_x_5_35006": 3.6,
      "m_x_5_35007": 3.58,
      "m_x_5_35771": 818,
      "m_x_10_142": 500,
      "m_x_5_87875": 588.88,
      "m_x_5_90212": 120,
      "m_x_5_32010": 1.3
    },
    "s_aoxue": {
      "fengwangjiang": 620.19,
      "shoupijiao": 40,
      "qicaixian": 300,
      "m_m_5_30852": 69.09,
      "m_m_5_30853": 85,
      "m_m_5_30828": 3.71,
      "guajian_bei": 70,
      "baihua_bu": 140,
      "guajian_yao": 70,
      "shuran_bu": 130,
      "wuseshi": 170,
      "m_m_5_30856": 22.98,
      "m_m_5_30855": 68.99,
      "m_m_5_89298": 51.7,
      "m_m_5_30679": 16.99,
      "m_m_5_30847": 4.04,
      "yinsi_duan": 240,
      "m_m_5_30848": 88.06,
      "m_m_5_30850": 189.9,
      "m_m_5_30845": 134,
      "m_m_5_30844": 0.4,
      "m_m_5_30873": 2.39,
      "m_m_8_36148": 1900,
      "m_m_5_30827": 1.99,
      "m_m_5_89970": 210,
      "lucai": 80,
      "m_m_5_30826": 0.4,
      "m_m_5_30825": 0.1,
      "m_m_5_30824": 0.9,
      "m_m_5_30823": 0.89,
      "m_m_5_89315": 1600,
      "m_m_5_89969": 150,
      "m_m_5_89303": 3320,
      "m_m_5_89971": 220,
      "lushui": 5.22,
      "m_m_5_30875": 0.75,
      "m_m_5_30843": 0.21,
      "m_m_5_30874": 33.78,
      "m_m_5_30842": 0.14,
      "m_m_5_31013": 179.97,
      "gancao": 1.76,
      "m_m_5_31012": 370.77,
      "m_m_5_89304": 3100,
      "m_m_5_89352": 600,
      "m_m_5_89350": 600,
      "m_m_5_71269": 410.89,
      "m_m_5_89346": 967.77,
      "m_m_5_89348": 80.29,
      "m_m_5_71285": 149,
      "jieyuan_dan": 14.33,
      "m_m_5_30836": 2.1,
      "m_m_5_30832": 1,
      "m_m_5_30833": 1.14,
      "m_m_5_89324": 190,
      "m_m_5_30831": 0.88,
      "m_m_5_89973": 200.14,
      "m_m_5_71240": 38,
      "m_m_5_30838": 2.98,
      "m_m_5_30835": 0.96,
      "m_m_5_89974": 170,
      "m_m_5_71267": 111,
      "yaoyin": 145.69,
      "shaoyao": 1.76,
      "m_m_5_31102": 0.15,
      "m_m_5_30834": 3,
      "m_m_5_89328": 500,
      "m_m_5_89332": 1000,
      "m_m_5_89340": 110,
      "m_m_5_89325": 1150,
      "m_m_5_71258": 130.58,
      "m_m_5_89327": 69.9,
      "m_m_5_89963": 135,
      "m_m_5_89962": 120,
      "m_m_5_31139": 3200,
      "m_m_5_89964": 140,
      "m_m_5_10027": 140,
      "m_m_5_89961": 130,
      "tiekuang": 4.88,
      "m_m_5_30676": 3.52,
      "m_m_5_30678": 6.77,
      "m_m_5_30674": 1.79,
      "m_m_5_30675": 3.36,
      "m_m_5_89967": 140,
      "m_m_5_6246": 0.01,
      "muban": 25,
      "muliao": 2.98,
      "qiwuling": 4.58,
      "m_m_5_35716": 25,
      "m_m_5_35715": 50,
      "m_m_5_35567": 0.95,
      "m_m_5_35713": 10,
      "m_m_10_1880": 2170,
      "m_m_5_52337": 800,
      "m_m_5_35772": 500,
      "zasui": 0.89,
      "g_5_30681": 1.94,
      "g_5_30680": 0.09,
      "m_x_5_89305": 3900,
      "m_x_5_89349": 600,
      "m_x_5_89438": 5950,
      "m_x_5_89440": 2670,
      "m_x_5_89441": 2950,
      "m_x_5_89443": 6000,
      "m_x_5_89444": 5999,
      "m_x_5_89445": 6490,
      "m_x_5_89329": 800,
      "m_x_5_89330": 1111,
      "m_x_5_89331": 600,
      "m_x_5_89337": 1099.96,
      "m_x_5_89368": 1110.99,
      "m_x_5_89372": 800,
      "m_x_5_90436": 119.99,
      "m_x_5_89379": 3000,
      "m_x_5_90437": 120,
      "m_x_5_89385": 6880,
      "m_x_5_89388": 2997,
      "m_x_5_89389": 3190,
      "m_x_5_89390": 4890,
      "m_x_5_89391": 3270,
      "m_x_5_89393": 7030,
      "m_x_5_89394": 6473.12,
      "m_x_5_20971": 0.99,
      "m_x_5_89317": 1400,
      "m_x_5_89347": 1111.52,
      "m_x_5_89356": 750,
      "m_x_5_89358": 1577.9,
      "m_x_5_89326": 1111.48,
      "m_x_5_71268": 400.8,
      "m_x_5_71270": 410,
      "m_x_5_71271": 169,
      "m_x_5_71272": 410.87,
      "m_x_5_71273": 410.82,
      "m_x_5_71274": 410,
      "m_x_5_71284": 149.99,
      "m_x_5_71286": 119.8,
      "m_x_5_71287": 139.87,
      "m_x_5_71288": 130.14,
      "m_x_5_71290": 23.66,
      "m_x_5_71294": 380,
      "m_x_5_71295": 690.54,
      "m_x_5_71296": 590.59,
      "m_x_5_71297": 450,
      "m_x_5_71299": 470,
      "m_x_5_89316": 1900,
      "m_x_5_89318": 2350,
      "m_x_5_89361": 80,
      "m_x_5_89362": 120,
      "m_x_5_89363": 310,
      "m_x_5_89364": 120,
      "m_x_5_89365": 190,
      "m_x_5_3810": 155,
      "m_x_5_22145": 399.99,
      "m_x_5_22917": 80,
      "m_x_5_22981": 190,
      "m_x_5_71193": 700,
      "m_x_5_71198": 700,
      "m_x_5_71201": 720,
      "m_x_5_71202": 490,
      "m_x_5_71203": 1330,
      "m_x_5_71206": 1314.38,
      "m_x_5_71214": 400.73,
      "m_x_5_71229": 799.99,
      "m_x_5_89461": 1480,
      "m_x_5_89463": 1050,
      "m_x_5_89464": 880,
      "m_x_5_89469": 780,
      "m_x_5_31103": 19.35,
      "m_x_5_31105": 300,
      "m_x_5_31107": 11.88,
      "m_x_5_71242": 60,
      "m_x_5_71243": 250,
      "m_x_5_71244": 148,
      "m_x_5_71245": 45.3,
      "m_x_5_71246": 439.93,
      "m_x_5_71247": 70,
      "m_x_5_71248": 150,
      "m_x_5_71253": 15,
      "m_x_5_71259": 60,
      "m_x_5_71260": 440,
      "m_x_5_71261": 70,
      "m_x_5_71262": 55,
      "m_x_5_71264": 111,
      "m_x_5_89341": 120,
      "m_x_5_89342": 208.16,
      "m_x_5_89343": 180,
      "m_x_5_89344": 110,
      "m_x_5_89345": 60,
      "m_x_5_2631": 55,
      "m_x_5_6247": 0.09,
      "m_x_5_6248": 0.94,
      "m_x_5_10028": 100,
      "m_x_5_31143": 200,
      "m_x_5_40539": 59.84,
      "m_x_5_71129": 119,
      "m_x_5_71130": 90,
      "m_x_5_71131": 50,
      "m_x_5_71132": 318,
      "m_x_5_71143": 1600,
      "m_x_5_71147": 1540,
      "m_x_5_71148": 974.44,
      "m_x_5_71151": 1300,
      "m_x_5_71170": 699.58,
      "m_x_5_71174": 596,
      "m_x_5_89415": 1040,
      "m_x_5_89416": 1419.99,
      "m_x_5_89418": 1110,
      "m_x_5_89419": 1700,
      "m_x_5_89422": 1130,
      "m_x_5_35004": 1.9,
      "m_x_5_35005": 1.13,
      "m_x_5_35006": 1,
      "m_x_5_35007": 1.28,
      "m_x_5_35044": 0.02,
      "m_x_5_35771": 400,
      "m_x_5_35773": 350,
      "m_x_5_38927": 3.28,
      "m_x_10_1879": 969.99,
      "m_x_10_1881": 1299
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
      "2": 3.87,
      "3": 13.93,
      "4": 45.39,
      "5": 151.7,
      "6": 514.61,
      "7": 8245,
      "8": 23200
    },
    "s_pozhenzi": {
      "1": 0.81,
      "2": 4.89,
      "3": 11.88,
      "4": 44.84,
      "5": 144.76,
      "6": 510.11,
      "7": 8699.86,
      "8": 23000
    },
    "s_dielianhua": {
      "1": 0.8,
      "2": 3.3,
      "3": 13.58,
      "4": 46.94,
      "5": 146.46,
      "6": 510.26,
      "7": 7689.92,
      "8": 26666
    },
    "s_jiandan": {
      "1": 0.83,
      "2": 4.14,
      "3": 13.85,
      "4": 46.19,
      "5": 146.18,
      "6": 510.07,
      "7": 9099,
      "8": 28888.02
    },
    "s_youyuelun": {
      "1": 0.81,
      "2": 4.54,
      "3": 13.88,
      "4": 51.46,
      "5": 160,
      "6": 510.05,
      "7": 9888.88,
      "8": 28888.88
    },
    "s_longzheng": {
      "1": 0.81,
      "2": 4.6,
      "3": 13.89,
      "4": 54.06,
      "5": 137.8,
      "6": 510.06,
      "7": 9300.98,
      "8": 23999.13
    },
    "s_changancheng": {
      "1": 0.82,
      "2": 4.38,
      "3": 13.6,
      "4": 45.99,
      "5": 158.88,
      "6": 510.09,
      "7": 7790.11,
      "8": 24000.59
    },
    "s_douzhuang": {
      "1": 0.85,
      "2": 4,
      "3": 12.3,
      "4": 47.56,
      "5": 152.29,
      "6": 510,
      "7": 8555.33,
      "8": 24998
    },
    "s_qiankun": {
      "1": 0.82,
      "2": 4,
      "3": 12.91,
      "4": 47.29,
      "5": 159,
      "6": 510.36,
      "7": 9888.88,
      "8": 23200.9
    },
    "s_weiwo": {
      "1": 0.81,
      "2": 4.75,
      "3": 12.7,
      "4": 46.94,
      "5": 150.63,
      "6": 515,
      "7": 8665.21,
      "8": 25846.57
    },
    "s_juedai": {
      "1": 0.81,
      "2": 4,
      "3": 13.94,
      "4": 48.27,
      "5": 146.14,
      "6": 514.01,
      "7": 8777.41,
      "8": 24000
    },
    "s_tianeping": {
      "1": 0.81,
      "2": 4.75,
      "3": 13.53,
      "4": 50.1,
      "5": 144.98,
      "6": 510.1,
      "7": 9888.88,
      "8": 29000.33
    },
    "s_feilong": {
      "1": 0.82,
      "2": 4.11,
      "3": 11.92,
      "4": 40.81,
      "5": 142,
      "6": 510,
      "7": 8498,
      "8": 23190
    },
    "s_jiutian": {
      "1": 0.81,
      "2": 4.8,
      "3": 13.36,
      "4": 78.47,
      "5": 160.41,
      "6": 550.2,
      "7": 22666.52,
      "8": 69999.37
    },
    "s_meijianxue": {
      "1": 0.81,
      "2": 3.97,
      "3": 12,
      "4": 54.1,
      "5": 141,
      "6": 510.15,
      "7": 7800.35,
      "8": 23088.88
    },
    "s_shanhai": {
      "1": 0.82,
      "2": 4,
      "3": 12.75,
      "4": 46.99,
      "5": 138.78,
      "6": 555.64,
      "7": 9888.88,
      "8": 26444.64
    },
    "s_aoxue": {
      "1": 1.01,
      "3": 66.52,
      "4": 60.56,
      "5": 210.5,
      "6": 528.99,
      "7": 4494,
      "8": 20000.97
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
