import type {Metadata} from 'next';
import {DemoAuthForm} from '@/components/auth/DemoAuthForm';
export const metadata:Metadata={title:'Register demo'};
export default function Page(){return <DemoAuthForm register={true}/>;}
