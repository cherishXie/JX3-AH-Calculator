import { useEffect, useRef } from 'react';
import { View, Text, Canvas } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { stoneLevelInfo } from '../shared/stones';

const IS_WEAPP = process.env.TARO_ENV === 'weapp';
const IS_H5 = process.env.TARO_ENV === 'h5';
const USE_CANVAS = IS_WEAPP || IS_H5;

const PALETTES = {
  1: [215, 224, 232],
  2: [34, 201, 151],
  3: [64, 150, 248],
  4: [155, 108, 248],
  5: [233, 189, 100],
  6: [248, 165, 36],
  7: [238, 78, 72],
  8: [238, 86, 168]
};

function buildMesh() {
  const verts = [[0, -1.24, 0], [0, 1.24, 0]];
  const sides = 6;
  for (let i = 0; i < sides; i++) {
    const a = (i / sides) * Math.PI * 2;
    verts.push([Math.cos(a) * 0.72, -0.44, Math.sin(a) * 0.72]);
  }
  for (let i = 0; i < sides; i++) {
    const a = ((i + 0.5) / sides) * Math.PI * 2;
    verts.push([Math.cos(a) * 0.88, 0.34, Math.sin(a) * 0.88]);
  }
  const faces = [];
  for (let i = 0; i < sides; i++) {
    const u1 = 2 + i;
    const u2 = 2 + ((i + 1) % sides);
    const l1 = 8 + i;
    const l2 = 8 + ((i + 1) % sides);
    faces.push([0, u2, u1], [u1, u2, l1], [u2, l2, l1], [1, l1, l2]);
  }
  return { verts: verts, faces: faces };
}

const MESH = buildMesh();

/**
 * 可手指 360° 旋转的多面体 3D 五行石（微信端 Canvas 2D，其余端纯 View 降级）。
 */
export default function Stone3DCanvas(props) {
  const level = Number(props.level) || 6;
  const burstTick = Number(props.burstTick) || 0;
  const active = props.active !== false;
  const info = stoneLevelInfo(level);

  const animRef = useRef({
    rotX: 0.36,
    rotY: 0.45,
    velX: 0.002,
    velY: 0.022,
    dragging: false,
    lastX: 0,
    lastY: 0,
    burst: 0,
    level: level,
    active: active,
    wakeUntil: Date.now() + 2400
  });
  const loopRef = useRef(null);

  function wake(kick) {
    const st = animRef.current;
    st.wakeUntil = Date.now() + 2400;
    if (kick && Math.abs(st.velY) < 0.018) {
      st.velY = 0.022;
    }
    if (loopRef.current && st.active) {
      loopRef.current.start();
    }
  }

  useEffect(function () {
    animRef.current.level = level;
    wake(true);
  }, [level]);

  useEffect(function () {
    animRef.current.active = active;
    if (active) {
      wake(true);
    } else if (loopRef.current) {
      loopRef.current.stop();
    }
  }, [active]);

  useEffect(function () {
    if (burstTick > 0) {
      animRef.current.burst = 1.0;
      wake(true);
    }
  }, [burstTick]);

  useEffect(function () {
    if (!USE_CANVAS) return function () {};
    let alive = true;
    let rafId = null;
    let canvasRef = null;
    let lastDraw = 0;

    function reqFrame(fn) {
      if (canvasRef && typeof canvasRef.requestAnimationFrame === 'function') {
        return canvasRef.requestAnimationFrame(fn);
      }
      if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
        return window.requestAnimationFrame(fn);
      }
      return setTimeout(fn, 16);
    }

    function stopLoop() {
      if (rafId != null) {
        try {
          if (canvasRef && canvasRef.cancelAnimationFrame) canvasRef.cancelAnimationFrame(rafId);
          else if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(rafId);
          else clearTimeout(rafId);
        } catch (e) { /* ignore */ }
        rafId = null;
      }
    }

    function initWithCanvas(canvas, w, h) {
      if (!alive || !canvas || typeof canvas.getContext !== 'function') return;
      canvasRef = canvas;
      const dpr = (typeof window !== 'undefined' && window.devicePixelRatio)
        || (Taro.getSystemInfoSync && Taro.getSystemInfoSync().pixelRatio) || 2;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      function drawFrame() {
        if (!alive || !animRef.current.active) {
          rafId = null;
          return;
        }
        const st = animRef.current;
        const now = Date.now();
        const idle = !st.dragging && st.burst < 0.03;
        if (idle && now - lastDraw < 32) {
          rafId = reqFrame(drawFrame);
          return;
        }
        lastDraw = now;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

          if (!st.dragging) {
            if (now < st.wakeUntil) {
              const remain = Math.max(0, (st.wakeUntil - now) / 2400);
              const targetVelY = 0.015 * remain;
              st.rotY += st.velY + st.burst * 0.24;
              st.rotX += st.velX;
              st.velY = st.velY * 0.93 + targetVelY * 0.07;
              st.velX = st.velX * 0.90;
            } else {
              st.rotY += st.velY + st.burst * 0.24;
              st.rotX += st.velX;
              st.velY *= 0.82;
              st.velX *= 0.82;
            }
          }
          st.burst *= 0.9;

          const rgb = PALETTES[st.level] || PALETTES[6];
          const br = rgb[0], bg = rgb[1], bb = rgb[2];
          const cx = w / 2, cy = h / 2;

          const glow = ctx.createRadialGradient(cx, cy, 6, cx, cy, 56 + st.burst * 14);
          glow.addColorStop(0, 'rgba(' + br + ',' + bg + ',' + bb + ',' + (0.35 + st.burst * 0.35).toFixed(2) + ')');
          glow.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(cx, cy, 62, 0, Math.PI * 2);
          ctx.fill();

          if (st.burst > 0.06) {
            ctx.strokeStyle = 'rgba(255,244,210,' + st.burst.toFixed(2) + ')';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(cx, cy, 30 + (1 - st.burst) * 34, 0, Math.PI * 2);
            ctx.stroke();
          }

          const cosY = Math.cos(st.rotY), sinY = Math.sin(st.rotY);
          const cosX = Math.cos(st.rotX), sinX = Math.sin(st.rotX);
          const proj = MESH.verts.map(function (v) {
            const x1 = v[0] * cosY - v[2] * sinY;
            const z1 = v[0] * sinY + v[2] * cosY;
            const y2 = v[1] * cosX - z1 * sinX;
            const z2 = v[1] * sinX + z1 * cosX;
            const scale = 38 / (3.2 - z2 * 0.45);
            return [cx + x1 * scale, cy + y2 * scale, z2, x1, y2];
          });

          const list = [];
          MESH.faces.forEach(function (f) {
            const a = proj[f[0]], b = proj[f[1]], c = proj[f[2]];
            const ax = b[3] - a[3], ay = b[4] - a[4], az = b[2] - a[2];
            const bx = c[3] - a[3], by = c[4] - a[4], bz = c[2] - a[2];
            const nx = ay * bz - az * by;
            const ny = az * bx - ax * bz;
            const nz = ax * by - ay * bx;
            if (nz <= 0) return;
            const len = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
            const diff = Math.max(0.18, (nx * -0.45 + ny * -0.65 + nz * 0.6) / len);
            const dotH = Math.max(0, (nx * -0.25 + ny * -0.4 + nz * 0.88) / len);
            const spec = Math.pow(dotH, 12);
            list.push({ a: a, b: b, c: c, diff: diff, spec: spec, z: (a[2] + b[2] + c[2]) / 3 });
          });

          list.sort(function (p, q) { return p.z - q.z; });
          list.forEach(function (item) {
            const boost = item.spec * 150 + st.burst * 60;
            const r = Math.min(255, Math.round(br * (0.45 + item.diff * 0.72) + boost));
            const g = Math.min(255, Math.round(bg * (0.45 + item.diff * 0.72) + boost));
            const b = Math.min(255, Math.round(bb * (0.45 + item.diff * 0.72) + boost));
            ctx.fillStyle = 'rgb(' + r + ',' + g + ',' + b + ')';
            ctx.strokeStyle = 'rgba(255,255,255,0.42)';
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(item.a[0], item.a[1]);
            ctx.lineTo(item.b[0], item.b[1]);
            ctx.lineTo(item.c[0], item.c[1]);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          });

        const shouldSleep = !st.dragging && now >= st.wakeUntil && st.burst < 0.01 &&
          Math.abs(st.velY) < 0.0006 && Math.abs(st.velX) < 0.0006;
        if (!animRef.current.active || shouldSleep) {
          st.velX = 0;
          st.velY = 0;
          st.burst = 0;
          rafId = null;
          return;
        }
        rafId = reqFrame(drawFrame);
      }

      function startLoop() {
        if (!alive || !animRef.current.active || rafId != null) return;
        rafId = reqFrame(drawFrame);
      }

      loopRef.current = { start: startLoop, stop: stopLoop };
      if (animRef.current.active) drawFrame();
    }

    const timer = setTimeout(function () {
      if (IS_H5 && typeof document !== 'undefined') {
        const host = document.getElementById('stone-3d-canvas');
        const canvas = host && (typeof host.getContext === 'function' ? host : host.querySelector('canvas'));
        if (canvas) {
          const rect = canvas.getBoundingClientRect ? canvas.getBoundingClientRect() : { width: 135, height: 135 };
          initWithCanvas(canvas, Math.max(120, rect.width || 135), Math.max(120, rect.height || 135));
        }
        return;
      }
      const query = Taro.createSelectorQuery();
      query.select('#stone-3d-canvas').fields({ node: true, size: true }).exec(function (res) {
        const nodeInfo = res && res[0];
        if (!alive || !nodeInfo || !nodeInfo.node) return;
        initWithCanvas(nodeInfo.node, Math.max(120, Number(nodeInfo.width) || 140), Math.max(120, Number(nodeInfo.height) || 140));
      });
    }, 80);

    return function () {
      alive = false;
      loopRef.current = null;
      clearTimeout(timer);
      stopLoop();
    };
  }, []);

  function onTouchStart(e) {
    const t = e.touches && e.touches[0];
    if (!t) return;
    animRef.current.dragging = true;
    animRef.current.lastX = t.clientX;
    animRef.current.lastY = t.clientY;
    wake(false);
  }
  function onTouchMove(e) {
    const t = e.touches && e.touches[0];
    if (!t || !animRef.current.dragging) return;
    const dx = t.clientX - animRef.current.lastX;
    const dy = t.clientY - animRef.current.lastY;
    animRef.current.velY = dx * 0.015;
    animRef.current.velX = dy * 0.015;
    animRef.current.rotY += animRef.current.velY;
    animRef.current.rotX += animRef.current.velX;
    animRef.current.lastX = t.clientX;
    animRef.current.lastY = t.clientY;
    animRef.current.wakeUntil = Date.now() + 2400;
  }
  function onTouchEnd() {
    animRef.current.dragging = false;
    animRef.current.wakeUntil = Date.now() + 2400;
  }

  if (!USE_CANVAS) {
    return (
      <View
        onClick={props.onTap}
        style={{
          width: '220rpx',
          height: '220rpx',
          borderRadius: '44rpx',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'radial-gradient(circle, ' + info.color + '33, var(--surface-muted))',
          border: '3rpx solid ' + info.color
        }}
      >
        <Text style={{ fontSize: '46rpx', fontWeight: 900, color: info.color }}>{level}级</Text>
        <Text style={{ fontSize: '24rpx', color: 'var(--ink-2)', marginTop: '6rpx' }}>点此精炼</Text>
      </View>
    );
  }

  return (
    <View style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
      <Canvas
        type='2d'
        id='stone-3d-canvas'
        className='v4-stone-canvas'
        disableScroll
        style={{ width: '232rpx', height: '232rpx' }}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onTouchCancel={onTouchEnd}
        onClick={props.onTap}
      />
    </View>
  );
}
