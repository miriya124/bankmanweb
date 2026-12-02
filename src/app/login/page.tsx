import type {Metadata} from 'next';
import {DemoAuthForm} from '@/components/auth/DemoAuthForm';
export const metadata:Metadata={title:'Demo login'};
export default function Page(){return <DemoAuthForm register={false}/>;}
