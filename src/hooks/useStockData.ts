import { useState, useCallback, useEffect } from 'react';
import type { IndexData, IndexCode, PricePoint } from '../types/stock';
import { INDICES } from '../types/stock';
import { fetchSimpleQuotes, fetchDetailedQuotes } from '../api/sinaApi';
import { useInterval } from './useInterval';

const MAX_HISTORY_POINTS = 1200;

export function useStockData(interval: number = 3000) {
  const [data, setData] = useState<Map<IndexCode, IndexData>>(() => {
    const initial = new Map<IndexCode, IndexData>();
    INDICES.forEach((idx) => {
      initial.set(idx.code, {
        code: idx.code,
        quote: null,
        detailedQuote: null,
        history: [],
      });
    });
    return initial;
  });

  const [isMarketOpen, setIsMarketOpen] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      const [simpleQuotes, detailedQuotes] = await Promise.all([
        fetchSimpleQuotes(),
        fetchDetailedQuotes(),
      ]);

      const now = new Date();
      const timeStr = now.toLocaleTimeString('zh-CN', { hour12: false });

      setData((prev) => {
        const next = new Map(prev);

        simpleQuotes.forEach((sq) => {
          const existing = next.get(sq.code);
          if (!existing) return;

          const detailed = detailedQuotes.find((d) => d.code === sq.code);
          const newPoint: PricePoint = {
            time: timeStr,
            price: sq.currentPrice,
            volume: sq.volume,
          };

          const newHistory = [...existing.history, newPoint];
          if (newHistory.length > MAX_HISTORY_POINTS) {
            newHistory.shift();
          }

          next.set(sq.code, {
            ...existing,
            quote: sq,
            detailedQuote: detailed ?? existing.detailedQuote,
            history: newHistory,
          });
        });

        return next;
      });

      setLastUpdated(now);
      setError(null);

      const hours = now.getHours();
      const minutes = now.getMinutes();
      const totalMinutes = hours * 60 + minutes;
      const isOpen =
        (totalMinutes >= 570 && totalMinutes <= 690) ||
        (totalMinutes >= 780 && totalMinutes <= 900);
      setIsMarketOpen(isOpen);
    } catch (err) {
      setError(err instanceof Error ? err.message : '数据获取失败');
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useInterval(fetchData, interval);

  return { data, isMarketOpen, lastUpdated, error };
}
