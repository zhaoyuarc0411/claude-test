export type IndexCode = 'sh000001' | 'sz399001' | 'sz399006' | 'sh000688';

export interface SimpleQuote {
  code: IndexCode;
  name: string;
  currentPrice: number;
  change: number;
  changePercent: number;
  volume: number;
  amount: number;
}

export interface DetailedQuote {
  code: IndexCode;
  name: string;
  open: number;
  prevClose: number;
  currentPrice: number;
  high: number;
  low: number;
  volume: number;
  amount: number;
  date: string;
  time: string;
}

export interface PricePoint {
  time: string;
  price: number;
  volume: number;
}

export interface IndexData {
  code: IndexCode;
  quote: SimpleQuote | null;
  detailedQuote: DetailedQuote | null;
  history: PricePoint[];
}

export interface IndexMeta {
  code: IndexCode;
  simpleCode: string;
  detailedCode: string;
  label: string;
}

export const INDICES: IndexMeta[] = [
  { code: 'sh000001', simpleCode: 's_sh000001', detailedCode: 'sh000001', label: '上证指数' },
  { code: 'sz399001', simpleCode: 's_sz399001', detailedCode: 'sz399001', label: '深证成指' },
  { code: 'sz399006', simpleCode: 's_sz399006', detailedCode: 'sz399006', label: '创业板指' },
  { code: 'sh000688', simpleCode: 's_sh000688', detailedCode: 'sh000688', label: '科创50' },
];
