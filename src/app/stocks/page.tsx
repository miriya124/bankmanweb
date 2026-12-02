import type { Metadata } from 'next';
import { StockDirectory } from '@/components/market/StockDirectory';
export const metadata: Metadata = { title: 'Stock directory' };
export default function StocksPage() { return <StockDirectory />; }
