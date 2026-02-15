import { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import type { EChartsOption } from 'echarts';
import type { PricePoint } from '../types/stock';

interface PriceChartProps {
  history: PricePoint[];
  changePercent: number;
}

export function PriceChart({ history, changePercent }: PriceChartProps) {
  const option = useMemo((): EChartsOption => {
    const times = history.map((p) => p.time);
    const prices = history.map((p) => p.price);
    const volumes = history.map((p) => p.volume);
    const lineColor = changePercent >= 0 ? '#ef4444' : '#22c55e';

    return {
      animation: false,
      grid: [
        { left: 0, right: 0, top: 4, bottom: '35%' },
        { left: 0, right: 0, top: '72%', bottom: 4 },
      ],
      xAxis: [
        {
          type: 'category',
          data: times,
          gridIndex: 0,
          show: false,
          boundaryGap: false,
        },
        {
          type: 'category',
          data: times,
          gridIndex: 1,
          show: false,
          boundaryGap: true,
        },
      ],
      yAxis: [
        {
          type: 'value',
          gridIndex: 0,
          show: false,
          scale: true,
        },
        {
          type: 'value',
          gridIndex: 1,
          show: false,
        },
      ],
      series: [
        {
          name: 'Price',
          type: 'line',
          data: prices,
          xAxisIndex: 0,
          yAxisIndex: 0,
          showSymbol: false,
          lineStyle: { color: lineColor, width: 1.5 },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: lineColor + '40' },
                { offset: 1, color: lineColor + '05' },
              ],
            },
          },
        },
        {
          name: 'Volume',
          type: 'bar',
          data: volumes,
          xAxisIndex: 1,
          yAxisIndex: 1,
          itemStyle: { color: '#94a3b840' },
        },
      ],
    };
  }, [history, changePercent]);

  return (
    <ReactECharts
      option={option}
      notMerge={true}
      lazyUpdate={true}
      style={{ height: '120px', width: '100%' }}
      opts={{ renderer: 'canvas' }}
    />
  );
}
