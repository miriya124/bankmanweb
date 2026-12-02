import type {Metadata} from 'next';
import QuantsTerminal from '@/components/dashboard/QuantsTerminal';
export const metadata:Metadata={title:'Trading terminal',description:'Quants Bursa Malaysia terminal: charts, watchlists, orders and portfolio records.'};
export default function DashboardPage(){return <QuantsTerminal/>;}
