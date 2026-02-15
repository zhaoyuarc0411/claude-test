import type { SimpleQuote, DetailedQuote, IndexCode } from '../types/stock';
import { INDICES } from '../types/stock';

function buildSimpleUrl(): string {
  const codes = INDICES.map((i) => i.simpleCode).join(',');
  return `/api/sina/list=${codes}`;
}

function buildDetailedUrl(): string {
  const codes = INDICES.map((i) => i.detailedCode).join(',');
  return `/api/sina/list=${codes}`;
}

async function fetchSinaData(url: string): Promise<string> {
  const response = await fetch(url);
  const buffer = await response.arrayBuffer();
  const decoder = new TextDecoder('gbk');
  return decoder.decode(buffer);
}

export async function fetchSimpleQuotes(): Promise<SimpleQuote[]> {
  const text = await fetchSinaData(buildSimpleUrl());
  const lines = text.split('\n').filter((line) => line.includes('='));

  return lines.map((line) => {
    const codeMatch = line.match(/hq_str_s_(\w+)=/);
    const code = codeMatch ? (codeMatch[1] as IndexCode) : ('' as IndexCode);

    const dataMatch = line.match(/"(.+)"/);
    if (!dataMatch) throw new Error(`Failed to parse line: ${line}`);

    const fields = dataMatch[1].split(',');

    return {
      code,
      name: fields[0],
      currentPrice: parseFloat(fields[1]),
      change: parseFloat(fields[2]),
      changePercent: parseFloat(fields[3]),
      volume: parseInt(fields[4], 10),
      amount: parseInt(fields[5], 10),
    };
  });
}

export async function fetchDetailedQuotes(): Promise<DetailedQuote[]> {
  const text = await fetchSinaData(buildDetailedUrl());
  const lines = text.split('\n').filter((line) => line.includes('='));

  return lines
    .map((line) => {
      const codeMatch = line.match(/hq_str_(\w+)=/);
      const code = codeMatch ? (codeMatch[1] as IndexCode) : ('' as IndexCode);

      const dataMatch = line.match(/"(.+)"/);
      if (!dataMatch) return null;

      const fields = dataMatch[1].split(',');
      if (fields.length < 32) return null;

      return {
        code,
        name: fields[0],
        open: parseFloat(fields[1]),
        prevClose: parseFloat(fields[2]),
        currentPrice: parseFloat(fields[3]),
        high: parseFloat(fields[4]),
        low: parseFloat(fields[5]),
        volume: parseInt(fields[8], 10),
        amount: parseFloat(fields[9]),
        date: fields[30],
        time: fields[31],
      };
    })
    .filter((q): q is DetailedQuote => q !== null);
}
