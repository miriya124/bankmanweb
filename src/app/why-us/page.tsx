import type {Metadata} from 'next';
import {AboutHero,AboutStory} from '@/components/about/AboutStory';
export const metadata:Metadata={title:'About Quants'};
export default function About(){return <><AboutHero/><div className="page-wrap information-page page-why-us about-quants"><AboutStory/></div></>}
