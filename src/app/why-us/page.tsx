import type {Metadata} from 'next';
import {AboutStory} from '@/components/about/AboutStory';
export const metadata:Metadata={title:'About Quants'};
export default function About(){return <div className="page-wrap information-page page-why-us about-quants"><AboutStory/></div>}
