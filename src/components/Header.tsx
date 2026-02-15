import './Header.css';

interface HeaderProps {
  isMarketOpen: boolean;
  lastUpdated: Date | null;
  error: string | null;
}

export function Header({ isMarketOpen, lastUpdated, error }: HeaderProps) {
  return (
    <header className="header">
      <div className="header-main">
        <h1 className="header-title">A股实时行情监控</h1>
        <div className="header-info">
          <span className={`market-status ${isMarketOpen ? 'open' : 'closed'}`}>
            <span className="status-dot" />
            {isMarketOpen ? '交易中' : '已收盘'}
          </span>
          {lastUpdated && (
            <span className="last-updated">
              更新于 {lastUpdated.toLocaleTimeString('zh-CN', { hour12: false })}
            </span>
          )}
        </div>
      </div>
      {error && (
        <div className="error-banner">
          连接异常: {error}
        </div>
      )}
    </header>
  );
}
