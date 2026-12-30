/* =========================================================================
   流通分层与 48h 压价滑点微观指标查询（与笔记 935+ 快照模型同源）
   数据由 scripts/build-miniapp-circulation.mjs 生成至 ./circulation.json
   ========================================================================= */
import data from './circulation.json';

export const CIRCULATION_META = data.meta || {};

const SERVER_INDEX = Object.create(null);
((data.meta && data.meta.servers) || []).forEach(function (sid, idx) {
  SERVER_INDEX[sid] = idx;
});

const TIER_INFO = {
  A: { label: '快销底仓', shortLabel: '快销', cls: 'pos' },
  B: { label: '主力散挂', shortLabel: '主力', cls: 'info' },
  S: { label: '次选高流', shortLabel: '次选', cls: 'warn' },
  C: { label: '高溢价试探', shortLabel: '试探', cls: 'warn' },
  Z: { label: '家园快销', shortLabel: '家园', cls: 'info' },
  D: { label: '冷门慎做', shortLabel: '冷门', cls: 'neg' },
  G: { label: '采集硬通', shortLabel: '硬通', cls: 'pos' },
  U: { label: '自建配方', shortLabel: '自建', cls: 'info' }
};

function clampSlip(v) {
  const n = Number(v);
  if (!Number.isFinite(n)) return -0.05;
  return Math.max(-0.35, Math.min(0, n));
}

function buildAdvice(tier, rec, fill48) {
  if (rec.sc) {
    return '中间半成品多数服缺货需自产，链条长且资金占用高，谨慎批量投入。';
  }
  if (rec.c < 6) {
    return '全服仅 ' + rec.c + '/17 服有挂单，盘口极薄易砸手里，切勿按账面利润盲目批量制作。';
  }
  if (tier === 'A') {
    if (fill48 >= 45) {
      return '48h 穿价率 ' + fill48 + '%：日耗刚需换手快，被同行小压几金无需急撤重挂，分批挂单即可。';
    }
    return '快销走量品（48h 穿价 ' + fill48 + '%）：建议按需分 2–3 组挂单，快进快出稳周转。';
  }
  if (tier === 'B') {
    return '高单价主力附魔（48h 穿价 ' + fill48 + '%）：建议总仓位 ≤30% 精力，选 3–4 个刚需部位各挂 1–2 张，卖掉哪个补哪个。';
  }
  if (tier === 'S') {
    return '次高流补充品（48h 穿价 ' + fill48 + '%）：压价/买断比偏高，建议作快销副仓适量挂单。';
  }
  if (tier === 'C') {
    return '冷门高溢价试探品（买断偏少）：切忌重仓，仅建议老手单次 1–2 件试水出货节奏。';
  }
  if (tier === 'Z') {
    return '家园常用快销件（48h 穿价 ' + fill48 + '%）：受家园赛季周期影响较大，建议随卖随补。';
  }
  if (rec.r > 4.5 && rec.u > 0) {
    return '压价/买断比达 ' + rec.r + '（同行互卷重灾区），久挂易阴跌，非刚需自用慎做。';
  }
  return '买断频次偏低（48h 穿价 ' + fill48 + '%），容易压资金，请先查本服交易行成交厚度。';
}

export function circulationOf(recipe, serverId) {
  if (!recipe || recipe.kind === 'gather') {
    const info = TIER_INFO.G;
    return {
      tier: 'G',
      label: info.label,
      shortLabel: info.shortLabel,
      cls: info.cls,
      slip: 0,
      fill48: 85,
      up14: null,
      avgUp14: null,
      dnUpRatio: null,
      cov: 17,
      medPrice17: 0,
      selfCraft: false,
      isFastOrMain: true,
      isViablePool: true,
      isCold: false,
      advice: '基础采集硬通货，0 本金、不吃制造暴击，交易行即挂即走。'
    };
  }

  const rec = data.recipes && data.recipes[recipe.id];
  if (!rec) {
    const info = TIER_INFO.U;
    return {
      tier: 'U',
      label: info.label,
      shortLabel: info.shortLabel,
      cls: info.cls,
      slip: -0.05,
      fill48: 40,
      up14: null,
      avgUp14: null,
      dnUpRatio: null,
      cov: 0,
      medPrice17: 0,
      selfCraft: false,
      isFastOrMain: false,
      isViablePool: false,
      isCold: false,
      advice: '自定义配方暂无 17 服历史压价样本，默认按 -5.0% 预估滑点折算。'
    };
  }

  const tier = rec.t || 'D';
  const info = TIER_INFO[tier] || TIER_INFO.D;
  const sIdx = serverId && SERVER_INDEX[serverId] != null ? SERVER_INDEX[serverId] : -1;
  const slipPm = rec.ss && sIdx >= 0 ? rec.ss[sIdx] : rec.s;
  const fill48 = rec.sf && sIdx >= 0 ? rec.sf[sIdx] : rec.f;
  const up14 = rec.su && sIdx >= 0 ? rec.su[sIdx] : rec.u;

  return {
    tier: tier,
    label: info.label,
    shortLabel: info.shortLabel,
    cls: info.cls,
    slip: clampSlip((slipPm == null ? -50 : slipPm) / 1000),
    fill48: Number.isFinite(Number(fill48)) ? Number(fill48) : 0,
    up14: Number.isFinite(Number(up14)) ? Number(up14) : 0,
    avgUp14: Number.isFinite(Number(rec.u)) ? Number(rec.u) : 0,
    dnUpRatio: Number.isFinite(Number(rec.r)) ? Number(rec.r) : 99,
    cov: Number(rec.c) || 0,
    medPrice17: Number(rec.p) || 0,
    selfCraft: !!rec.sc,
    isFastOrMain: tier === 'A' || tier === 'B',
    isViablePool: tier === 'A' || tier === 'B' || tier === 'S' || tier === 'Z',
    isCold: tier === 'D' || tier === 'C',
    advice: buildAdvice(tier, rec, Number(fill48) || 0)
  };
}

/**
 * 识别单服空盘异常高价（如唯满侠空盘挂 400 金的渝州酸辣粉）：
 * 仅拦截未手动校价的报价；用户自己手填的价格始终尊重。
 */
export function isEmptyBookQuote(priceObj, circ) {
  if (!priceObj || priceObj.missing || priceObj.user) return false;
  if (!circ || !(circ.medPrice17 > 0)) return false;
  const threshold = Math.max(600, circ.medPrice17 * 2.5);
  return Number(priceObj.v) > threshold;
}
