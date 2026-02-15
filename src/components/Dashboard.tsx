import { INDICES } from '../types/stock';
import { useStockData } from '../hooks/useStockData';
import { Header } from './Header';
import { IndexCard } from './IndexCard';

export function Dashboard() {
  const { data, isMarketOpen, lastUpdated, error } = useStockData(3000);

  return (
    <div className="dashboard">
      <Header isMarketOpen={isMarketOpen} lastUpdated={lastUpdated} error={error} />
      <div className="index-grid">
        {INDICES.map((idx) => {
          const indexData = data.get(idx.code);
          return indexData ? <IndexCard key={idx.code} data={indexData} /> : null;
        })}
      </div>
    </div>
  );
}
