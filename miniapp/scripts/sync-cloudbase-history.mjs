#!/usr/bin/env node
/**
 * 把 data/price-history 最近 N 天写入微信云数据库 prices 集合：
 *   prices/history_YYYY-MM-DD  每天的全部节点（base + samples）
 *   prices/history_meta        日期索引/更新时间
 *
 * 复用现有 prices 集合（安全规则 read:true / write:false），不新建集合。
 * 每次都覆盖最近 7 天，保证首次部署也能补齐历史。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildHistoryDocs, preSlimHistoryDay, queryOf, removeQueryOf } from './lib/history-chunks.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '..', '..');
const sourceDir = path.join(repo, 'data', 'price-history');
const catalogFile = path.join(repo, 'miniapp', 'src', 'shared', 'catalog.json');
const APPID = (process.env.WX_APPID || '').trim();
const SECRET = (process.env.WX_APPSECRET || '').trim();
const ENV_ID = (process.env.TCB_ENV_ID || '').trim();
const RETENTION_DAYS = 7;
const CLEANUP_KEEP_DAYS = 10;
const DRY_RUN = process.env.DRY_RUN === '1';

if (!DRY_RUN && (!APPID || !SECRET || !ENV_ID)) {
  console.log('WX_APPID / WX_APPSECRET / TCB_ENV_ID 未配置，跳过趋势历史同步。');
  process.exit(0);
}
if (!fs.existsSync(path.join(sourceDir, 'index.json'))) {
  throw new Error('缺少 data/price-history/index.json');
}
if (!fs.existsSync(catalogFile)) {
  throw new Error('缺少 miniapp/src/shared/catalog.json，请先运行 npm run sync:catalog');
}

const catalog = JSON.parse(fs.readFileSync(catalogFile, 'utf8'));
const coreIdSet = new Set((catalog.items || []).map(function (it) { return it && it.id; }).filter(Boolean));
const stoneLvSet = new Set((catalog.stones || []).map(function (st) { return String(st.level); }));

const index = JSON.parse(fs.readFileSync(path.join(sourceDir, 'index.json'), 'utf8'));
const all = (index.days || []).slice().sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); });
if (!all.length) {
  console.log('物价历史为空，跳过。');
  process.exit(0);
}
const picked = all.slice(-RETENTION_DAYS);
const days = [];
for (const entry of picked) {
  const file = path.join(sourceDir, entry.file || ('days/' + entry.date + '.json'));
  if (!fs.existsSync(file)) throw new Error('缺少历史文件 ' + file);
  const rawDay = JSON.parse(fs.readFileSync(file, 'utf8'));
  const day = preSlimHistoryDay(rawDay, coreIdSet, stoneLvSet);
  if (!day) throw new Error('历史文件格式无效：' + file);
  const bytes = Buffer.byteLength(JSON.stringify(day));
  days.push({ date: entry.date, day: day, bytes: bytes });
}

// 本地自检：只看分片结果与写入顺序（先分片后头文档），不请求微信接口
if (DRY_RUN) {
  for (const item of days) {
    const docs = buildHistoryDocs(item.date, item.day);
    const ordered = docs.length > 1 ? docs.slice(1).concat([docs[0]]) : docs;
    console.log('[dry-run] ' + item.date + ' → ' + ordered.length + ' 篇 · ' +
      ordered.map(function (d) { return d.id + '(' + Math.round(Buffer.byteLength(queryOf(d.id, d.data)) / 1024) + 'KB)'; }).join(' -> '));
  }
  const staleDates = all.slice(0, -CLEANUP_KEEP_DAYS).slice(-14).map(function (e) { return e.date; });
  console.log('[dry-run] 待清理过期日期（> ' + CLEANUP_KEEP_DAYS + ' 天）:', staleDates.length);
  process.exit(0);
}

async function postJson(url, body) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body)
  });
  const text = await res.text();
  let json;
  try { json = JSON.parse(text); } catch (e) {
    throw new Error('接口返回非 JSON（HTTP ' + res.status + '）：' + text.slice(0, 200));
  }
  return json;
}

const tokenJson = await postJson('https://api.weixin.qq.com/cgi-bin/stable_token', {
  grant_type: 'client_credential',
  appid: APPID,
  secret: SECRET,
  force_refresh: false
});
if (!tokenJson.access_token) throw new Error('获取 access_token 失败：' + JSON.stringify(tokenJson));
const token = tokenJson.access_token;

async function setDoc(docId, data) {
  const query = queryOf(docId, data);
  const out = await postJson(
    'https://api.weixin.qq.com/tcb/databaseupdate?access_token=' + encodeURIComponent(token),
    { env: ENV_ID, query: query }
  );
  if (Number(out.errcode) !== 0) {
    throw new Error(docId + ' 写入失败：' + JSON.stringify(out));
  }
  console.log('  ✓ prices/' + docId + '  ' + out.matched + '/' + out.modified);
}

async function removeDocBestEffort(docId) {
  try {
    await postJson(
      'https://api.weixin.qq.com/tcb/databasedelete?access_token=' + encodeURIComponent(token),
      { env: ENV_ID, query: removeQueryOf(docId) }
    );
  } catch (e) { /* 过期文档不存在或网络抖动时忽略 */ }
}

for (const item of days) {
  const docs = buildHistoryDocs(item.date, item.day);
  // 先写全部 _s0.._sN 分片，最后再写 history_DATE 头文档，避免客户端读到未就绪分片
  const ordered = docs.length > 1 ? docs.slice(1).concat([docs[0]]) : docs;
  if (ordered.length > 1) console.log('  ' + item.date + ' 超过单次上限，拆成 ' + ordered.length + ' 篇（先写分片后写头文档）');
  for (const doc of ordered) await setDoc(doc.id, doc.data);
  // 预裁剪后若不再需要旧分片，顺手清理当日多余孤儿 _sN 分片
  const chunkCount = Math.max(0, docs.length - 1);
  for (let i = chunkCount; i < 4; i++) {
    await removeDocBestEffort('history_' + item.date + '_s' + i);
  }
}

const meta = {
  schema: 1,
  updatedAt: index.updatedAt,
  catalogVersion: index.catalogVersion,
  generatedAt: new Date().toISOString(),
  retentionDays: RETENTION_DAYS,
  servers: index.servers || [],
  days: days.map(function (item) {
    return {
      date: item.date,
      points: 1 + ((item.day.samples || []).length),
      itemCount: item.day.itemCount || 0,
      bytes: item.bytes
    };
  })
};
await setDoc('history_meta', meta);

// 清理超过 10 天的过期历史文档及分片，防止云库孤儿文档堆积
const staleEntries = all.slice(0, -CLEANUP_KEEP_DAYS).slice(-14);
for (const entry of staleEntries) {
  const baseId = 'history_' + entry.date;
  await removeDocBestEffort(baseId);
  for (let i = 0; i < 4; i++) await removeDocBestEffort(baseId + '_s' + i);
}

console.log('云数据库趋势历史已更新：' + days.length + ' 天 / ' + days.map(function (d) { return d.date; }).join(', '));
