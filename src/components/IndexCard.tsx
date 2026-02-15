import type { IndexData } from '../types/stock';
import { formatPrice, formatChange, formatPercent, formatVolume, formatAmount } from '../utils/format';
import { PriceChart } from './PriceChart';
import './IndexCard.css';

interface IndexCardProps {
  data: IndexData;
}

export function IndexCard({ data }: IndexCardProps) {
  const { quote, history } = data;

  if (!quote) {
    return (
      <div className="index-card loading">
        <div className="loading-text">加载中...</div>
      </div>
    );
  }

  const direction = quote.changePercent > 0 ? 'up' : quote.changePercent < 0 ? 'down' : 'flat';

  return (
    <div className="index-card">
      <div className="card-header">
        <span className="index-name">{quote.name}</span>
        <span className="index-code">{data.code}</span>
      </div>
      <div className="card-price-row">
        <span className={`current-price price-${direction}`}>
          {formatPrice(quote.currentPrice)}
        </span>
        <div className="change-info">
          <span className={`change-value price-${direction}`}>
            {formatChange(quote.change)}
          </span>
          <span className={`change-percent price-${direction}`}>
            {formatPercent(quote.changePercent)}
          </span>
        </div>
      </div>
      <div className="card-volume-row">
        <span>成交量: {formatVolume(quote.volume)}</span>
        <span>成交额: {formatAmount(quote.amount)}</span>
      </div>
      <div className="card-chart">
        <PriceChart history={history} changePercent={quote.changePercent} />
      </div>
    </div>
  );
}
