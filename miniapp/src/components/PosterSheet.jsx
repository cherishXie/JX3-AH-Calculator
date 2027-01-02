import { useEffect, useRef, useState } from 'react';
import { Canvas, Image, ScrollView, Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useStore } from '../store';
import { fmtQty } from '../shared/basket';
import { fmt, fmtInt, fmtSigned, fmtTime } from '../shared/format';
import { getTheme, getThemeMeta, currentRoute } from '../shared/theme';
import { vibrate } from '../shared/haptics';

let posterSeq = 0;
let posterSheetSeq = 0;

function roundRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function clipText(ctx, text, maxW) {
  const str = String(text || '');
  if (!str || ctx.measureText(str).width <= maxW) return str;
  let out = str;
  while (out.length > 1 && ctx.measureText(out + '…').width > maxW) {
    out = out.slice(0, -1);
  }
  return out + '…';
}

function calcPosterHeight(mode, overview, basket) {
  if (mode === 'basket') {
    const ah = ((basket && basket.ahList) || []).slice(0, 7);
    const vd = ((basket && basket.vendorList) || []).slice(0, 5);
    const cr = ((basket && basket.craftList) || []).slice(0, 5);
    const rows = ah.length + vd.length + cr.length + (ah.length ? 1 : 0) + (vd.length ? 1 : 0) + (cr.length ? 1 : 0);
    return Math.max(560, Math.min(1180, 320 + rows * 44));
  }
  const paths = ((overview && overview.paths) || []).slice(0, 8);
  return Math.max(660, 290 + paths.length * 64);
}

function drawPoster(ctx, W, H, opts) {
  const meta = opts.meta;
  const isDark = !!meta.isDark;
  const bg = meta.bg || '#ffefc2';
  const surface = meta.surface || '#ffffff';
  const ink = meta.ink || '#3f2e2b';
  const ink2 = meta.ink2 || '#6e524b';
  const muted = meta.muted || '#8c6d64';
  const primary = meta.primary || '#ffb592';
  const primaryInk = meta.primaryInk || '#9c3c1a';
  const posInk = meta.down || '#136b52';
  const negInk = meta.dangerInk || '#b52b46';
  const line = meta.lineStrong || '#8e6252';
  const subtleBg = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)';

  // 1. 背景底板
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // 2. 主体卡片
  const pad = 28;
  const cardW = W - pad * 2;
  const cardH = H - pad * 2;
  roundRect(ctx, pad, pad, cardW, cardH, 24);
  ctx.fillStyle = surface;
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = line;
  ctx.stroke();

  // 3. 顶部主题色带与标题
  const inX = pad + 26;
  const inW = cardW - 52;
  let y = pad + 28;

  roundRect(ctx, inX, y, 168, 30, 15);
  ctx.fillStyle = primary;
  ctx.fill();
  ctx.fillStyle = meta.onPrimary || ink;
  ctx.font = 'bold 16px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('剑网3 · 精力做什么', inX + 16, y + 15);

  ctx.fillStyle = muted;
  ctx.font = 'bold 16px sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(clipText(ctx, opts.serverName || '本服', 220), inX + inW, y + 15);
  y += 48;

  ctx.fillStyle = ink;
  ctx.font = 'bold 28px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(
    opts.mode === 'basket' ? '今日分渠道备料采购战报' : '8 路精力收益对比战报',
    inX,
    y
  );
  y += 30;

  ctx.fillStyle = ink2;
  ctx.font = '17px sans-serif';
  const subLine = opts.mode === 'basket'
    ? ('待做 ' + ((opts.basket && opts.basket.entries && opts.basket.entries.length) || 0) + ' 款配方 · 耗 ' + fmtInt((opts.basket && opts.basket.totalEnergy) || 0) + ' 精力')
    : (fmtInt(opts.budget || 3000) + ' 精力 · ' + (opts.critPct != null ? opts.critPct : 10) + '% 暴击 · ' + (opts.realizableMode ? '实战扣48h压价' : '账面税后'));
  ctx.fillText(subLine, inX, y);
  y += 24;

  // 分割虚线
  ctx.strokeStyle = line;
  ctx.globalAlpha = 0.28;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(inX, y);
  ctx.lineTo(inX + inW, y);
  ctx.stroke();
  ctx.globalAlpha = 1;
  y += 24;

  if (opts.mode === 'overview') {
    const paths = ((opts.overview && opts.overview.paths) || []).slice(0, 8);
    const maxPos = Math.max.apply(null, paths.map(function (p) { return Math.max(0, p.profit); }).concat([1000]));
    const paoding = opts.overview && opts.overview.paodingAnchor ? opts.overview.paodingAnchor.profit : 0;
    const anchorRatio = paoding > 0 ? Math.min(0.95, Math.max(0.08, paoding / maxPos)) : 0;

    paths.forEach(function (item, idx) {
      const isNeg = item.profit < 0;
      const ratio = Math.min(1, Math.max(0.06, Math.abs(item.profit) / maxPos));

      // 名称与收益数字
      ctx.fillStyle = idx === 0 ? primaryInk : ink;
      ctx.font = 'bold 20px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText((idx + 1) + '. ' + item.name, inX, y + 6);

      ctx.fillStyle = muted;
      ctx.font = '15px sans-serif';
      ctx.fillText(clipText(ctx, item.sub || '', 210), inX + 128, y + 6);

      ctx.fillStyle = isNeg ? negInk : (idx === 0 ? posInk : ink);
      ctx.font = 'bold 20px sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(fmtSigned(item.profit, 0) + ' 金', inX + inW, y + 6);

      // 进度条
      const barY = y + 22;
      const barH = 14;
      const barW = inW - 110;
      roundRect(ctx, inX, barY, barW, barH, 7);
      ctx.fillStyle = subtleBg;
      ctx.fill();

      roundRect(ctx, inX, barY, Math.max(12, Math.round(barW * ratio)), barH, 7);
      ctx.fillStyle = isNeg ? negInk : (idx === 0 ? posInk : primary);
      ctx.fill();

      if (anchorRatio > 0) {
        const ax = inX + Math.round(barW * anchorRatio);
        ctx.strokeStyle = negInk;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(ax, barY - 3);
        ctx.lineTo(ax, barY + barH + 3);
        ctx.stroke();
      }

      ctx.fillStyle = muted;
      ctx.font = 'bold 15px sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(fmt(item.perEnergy, 2) + '/精', inX + inW, barY + 7);

      y += 62;
    });
  } else {
    const b = opts.basket || {};
    // 顶部三格汇总
    const kpiW = (inW - 20) / 3;
    const kpis = [
      { lbl: '实付采购', val: fmt(b.needMatCost || 0, 0) + '金', col: ink },
      { lbl: '库存省下', val: fmt(b.stockSavedCost || 0, 0) + '金', col: (b.stockSavedCost || 0) > 0 ? posInk : muted },
      { lbl: (b.totalProfit || 0) >= 0 ? '预估净赚' : '预估盈亏', val: fmtSigned(b.totalProfit || 0, 0) + '金', col: (b.totalProfit || 0) >= 0 ? posInk : negInk }
    ];
    kpis.forEach(function (k, idx) {
      const kx = inX + idx * (kpiW + 10);
      roundRect(ctx, kx, y, kpiW, 68, 14);
      ctx.fillStyle = subtleBg;
      ctx.fill();
      ctx.fillStyle = muted;
      ctx.font = '15px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(k.lbl, kx + kpiW / 2, y + 22);
      ctx.fillStyle = k.col;
      ctx.font = 'bold 21px sans-serif';
      ctx.fillText(k.val, kx + kpiW / 2, y + 48);
    });
    y += 90;

    function drawChannelGroup(title, subtotal, list, maxRows) {
      if (!list || !list.length) return;
      ctx.fillStyle = primaryInk;
      ctx.font = 'bold 18px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(title + '（' + list.length + ' 项）', inX, y + 8);
      ctx.fillStyle = ink2;
      ctx.font = 'bold 16px sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('约 ' + fmt(subtotal || 0, 0) + ' 金', inX + inW, y + 8);
      y += 38;

      list.slice(0, maxRows).forEach(function (m) {
        const rightStr = m.usedStockQty > 0
          ? (m.needQty <= 0 ? '库存已齐' : ('买 ' + fmtQty(m.needQty) + ' · ' + fmt(m.needCost, 0) + '金'))
          : ('×' + fmtQty(m.qty) + ' · ' + fmt(m.cost, 0) + '金');
        ctx.fillStyle = ink;
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'left';
        const tag = m.channel === 'craft' ? ' [自产成本]' : (m.vendorSource ? (' [' + m.vendorSource + ']') : '');
        ctx.fillText(clipText(ctx, m.name + tag, inW - 190), inX, y + 6);
        ctx.fillStyle = m.needQty <= 0 && m.usedStockQty > 0 ? posInk : ink2;
        ctx.font = '17px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(rightStr, inX + inW, y + 6);
        y += 40;
      });
      y += 8;
    }

    drawChannelGroup('交易行采购', b.ahNeedCost, b.ahList || [], 7);
    drawChannelGroup('主城商店直购', b.vendorNeedCost, b.vendorList || [], 5);
    drawChannelGroup('自产半成品', b.craftNeedCost, b.craftList || [], 5);
  }

  // 底部时间戳与水印
  ctx.strokeStyle = line;
  ctx.globalAlpha = 0.22;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(inX, H - pad - 54);
  ctx.lineTo(inX + inW, H - pad - 54);
  ctx.stroke();
  ctx.globalAlpha = 1;

  ctx.fillStyle = muted;
  ctx.font = '15px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('生成时间 ' + fmtTime(Date.now()) + ' · 主题：' + meta.name, inX, H - pad - 28);
  ctx.textAlign = 'right';
  ctx.fillText('长按图片可直接转发/保存', inX + inW, H - pad - 28);
}

/**
 * 通用 Canvas 2D 战报海报抽屉（支持 8 路精力收益对比 & 今日分渠道备料单）。
 */
export default function PosterSheet(props) {
  const open = !!props.open;
  const mode = props.mode === 'basket' ? 'basket' : 'overview';
  const [state, actions] = useStore();
  const [imgPath, setImgPath] = useState('');
  const [busy, setBusy] = useState(false);
  const [errMsg, setErrMsg] = useState('');
  const routeRef = useRef('');
  const sheetSuffixRef = useRef('#' + (++posterSheetSeq));
  const canvasIdRef = useRef('poster-cvs-' + (++posterSeq));
  const canvasId = canvasIdRef.current;

  const meta = getThemeMeta(getTheme(state));
  const hapticsOn = state.settings && state.settings.haptics !== false;
  const posterW = 640;
  const posterH = calcPosterHeight(mode, props.overview, props.basket);

  useEffect(function () {
    if (open) routeRef.current = currentRoute();
    const r = routeRef.current;
    actions.setSheetOpen('poster_sheet' + sheetSuffixRef.current, open, r);
    return function () { actions.setSheetOpen('poster_sheet' + sheetSuffixRef.current, false, r); };
  }, [open]);

  useEffect(function () {
    if (!open) {
      setImgPath('');
      setErrMsg('');
      return;
    }
    let cancelled = false;
    setBusy(true);
    setErrMsg('');
    setImgPath('');

    const timer = setTimeout(function () {
      if (cancelled) return;
      try {
        const query = Taro.createSelectorQuery();
        query.select('#' + canvasId).fields({ node: true, size: true }).exec(function (res) {
          if (cancelled) return;
          try {
            const hit = res && res[0];
            let node = hit && hit.node;
            if (node && typeof node.querySelector === 'function') {
              const inner = node.querySelector('canvas');
              if (inner) node = inner;
            }
            const ctx = node && typeof node.getContext === 'function' ? node.getContext('2d') : null;
            if (!ctx || typeof ctx.measureText !== 'function') {
              setBusy(false);
              setErrMsg('当前环境不支持 Canvas 2D 海报生成，请使用复制文本分享。');
              return;
            }
            let dpr = 2;
            try {
              const sys = Taro.getWindowInfo ? Taro.getWindowInfo() : Taro.getSystemInfoSync();
              dpr = Math.min(2, Math.max(1, Number(sys && sys.pixelRatio) || 2));
            } catch (e) {}

            node.width = posterW * dpr;
            node.height = posterH * dpr;
            ctx.scale(dpr, dpr);
            drawPoster(ctx, posterW, posterH, {
              mode: mode,
              meta: meta,
              serverName: props.serverName,
              budget: props.budget,
              critPct: props.critPct,
              realizableMode: props.realizableMode,
              overview: props.overview,
              basket: props.basket
            });

            if (process.env.TARO_ENV === 'h5' && typeof node.toDataURL === 'function') {
              const dataUrl = node.toDataURL('image/png');
              if (!cancelled) {
                setImgPath(dataUrl);
                setBusy(false);
              }
              return;
            }

            Taro.canvasToTempFilePath({
              canvas: node,
              destWidth: posterW * dpr,
              destHeight: posterH * dpr,
              fileType: 'png',
              success: function (out) {
                if (cancelled) return;
                setImgPath(out && out.tempFilePath ? out.tempFilePath : '');
                setBusy(false);
              },
              fail: function () {
                if (cancelled) return;
                setBusy(false);
                setErrMsg('海报导出失败，请重试或使用复制文本分享。');
              }
            });
          } catch (e) {
            if (!cancelled) {
              setBusy(false);
              setErrMsg('海报生成异常，请重试。');
            }
          }
        });
      } catch (e) {
        if (!cancelled) {
          setBusy(false);
          setErrMsg('海报生成异常，请重试。');
        }
      }
    }, 140);

    return function () {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [open, mode, posterH, props.serverName, props.budget, props.critPct, props.realizableMode, props.basket, props.overview, meta.id]);

  if (!open) return null;

  function shareImage() {
    if (!imgPath) return;
    vibrate('light', hapticsOn);
    if (Taro.showShareImageMenu) {
      Taro.showShareImageMenu({
        path: imgPath,
        fail: function () {
          Taro.previewImage({ urls: [imgPath], current: imgPath });
        }
      });
    } else {
      Taro.previewImage({ urls: [imgPath], current: imgPath });
    }
  }

  function saveImage() {
    if (!imgPath) return;
    vibrate('medium', hapticsOn);
    Taro.saveImageToPhotosAlbum({
      filePath: imgPath,
      success: function () {
        Taro.showToast({ title: '已保存到手机相册', icon: 'none' });
      },
      fail: function (err) {
        const msg = String((err && err.errMsg) || '');
        if (msg.indexOf('auth deny') >= 0 || msg.indexOf('authorize') >= 0) {
          Taro.showModal({
            title: '需要相册权限',
            content: '请在设置中开启「保存到相册」权限后重试，或直接长按上方预览图保存。',
            confirmText: '去设置',
            success: function (r) {
              if (r && r.confirm && Taro.openSetting) Taro.openSetting({});
            }
          });
        } else {
          Taro.showToast({ title: '请长按图片保存或转发', icon: 'none' });
        }
      }
    });
  }

  return (
    <View>
      <View className='v2-mask' catchMove onClick={props.onClose} />
      <View className='v2-sheet' onClick={function (e) { e.stopPropagation(); }}>
        <View className='v2-sheet-grip' catchMove />
        <View className='v2-sheet-head' catchMove>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text className='v2-sheet-t'>{mode === 'basket' ? '采购单海报' : '8 路收益战报长图'}</Text>
            <Text className='v2-tiny' style={{ marginTop: '4rpx' }}>支持长按转发给亲友或保存到相册</Text>
          </View>
          <View className='v2-sheet-x v5-press' onClick={props.onClose}>
            <Text className='v5-unskew'>✕</Text>
          </View>
        </View>

        <ScrollView scrollY className='v2-sheet-body'>
          <View className='v5-poster-stage'>
            {busy ? (
              <View className='v2-empty'>
                <View className='t'>正在绘制战报海报…</View>
                <View className='s'>按当前「{meta.name}」主题配色生成高清长图</View>
              </View>
            ) : errMsg ? (
              <View className='v2-empty'>
                <View className='t'>{errMsg}</View>
              </View>
            ) : imgPath ? (
              <Image
                className='v5-poster-img'
                src={imgPath}
                mode='widthFix'
                showMenuByLongpress
                onClick={function () { Taro.previewImage({ urls: [imgPath], current: imgPath }); }}
              />
            ) : null}
          </View>
        </ScrollView>

        <View className='v2-sheet-foot' catchMove>
          <View className='v5-btn v5-btn-soft v5-press' onClick={shareImage}>
            <Text className='v5-unskew-lg'>转发给好友</Text>
          </View>
          <View className='v5-btn v5-press' onClick={saveImage}>
            <Text className='v5-unskew-lg'>保存到相册</Text>
          </View>
        </View>

        <Canvas
          type='2d'
          id={canvasId}
          canvasId={canvasId}
          style={{
            position: 'fixed',
            left: '-9999px',
            top: '-9999px',
            width: posterW + 'px',
            height: posterH + 'px'
          }}
        />
      </View>
    </View>
  );
}
