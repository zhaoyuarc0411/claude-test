export function formatVolume(vol: number): string {
  if (vol >= 100000000) return (vol / 100000000).toFixed(2) + '亿手';
  if (vol >= 10000) return (vol / 10000).toFixed(2) + '万手';
  return vol.toFixed(0) + '手';
}

export function formatAmount(amount: number): string {
  if (amount >= 10000) return (amount / 10000).toFixed(2) + '亿';
  return amount.toFixed(2) + '万';
}

export function formatChange(change: number): string {
  return (change >= 0 ? '+' : '') + change.toFixed(2);
}

export function formatPercent(pct: number): string {
  return (pct >= 0 ? '+' : '') + pct.toFixed(2) + '%';
}

export function formatPrice(price: number): string {
  return price.toFixed(2);
}
