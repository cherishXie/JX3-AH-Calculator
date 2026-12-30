/* 物价走势数据订阅：复用 trends.js 并发去重与增量缓存，组件间实时同步。 */
import { useEffect, useState } from 'react';
import { getTrendData, getTrendMeta, loadTrendData, subscribeTrends } from './trends';

export function useTrendData() {
  const [data, setData] = useState(getTrendData);
  const [meta, setMeta] = useState(getTrendMeta);

  useEffect(function () {
    let alive = true;
    const unsub = subscribeTrends(function () {
      if (!alive) return;
      setData(getTrendData());
      setMeta(getTrendMeta());
    });
    loadTrendData(false).then(function () {
      if (!alive) return;
      setData(getTrendData());
      setMeta(getTrendMeta());
    }).catch(function () {});
    return function () {
      alive = false;
      unsub();
    };
  }, []);

  return { data: data, meta: meta };
}
