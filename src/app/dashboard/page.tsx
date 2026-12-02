import type {Metadata} from 'next';
import QuantsTerminal from '@/components/dashboard/QuantsTerminal';
export const metadata:Metadata={title:'Paper trading terminal',description:'Quants educational Bursa Malaysia terminal: charts, watchlists and virtual MYR paper trading.'};
export default function DashboardPage(){return <QuantsTerminal/>;}
