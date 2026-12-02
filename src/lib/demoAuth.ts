export type DemoProfile={alias:string;persona:'retail'|'desk'};
export const PROFILE_KEY='quants-demo-profiles-v1',SESSION_KEY='quants-demo-session-v1';
export const validAlias=(s:string)=>typeof s==='string'&&/^[\p{L}\p{N}_-]{3,24}$/u.test(s);
export function profiles():DemoProfile[]{try{const raw=JSON.parse(localStorage.getItem(PROFILE_KEY)||'[]');return Array.isArray(raw)?raw.filter((p:DemoProfile)=>p&&validAlias(p.alias)&&['retail','desk'].includes(p.persona)).slice(0,20):[];}catch{return [];}}
export function startSession(profile:DemoProfile){sessionStorage.setItem(SESSION_KEY,JSON.stringify(profile));window.dispatchEvent(new Event('quants-demo-auth'));}
export function sessionSnapshot(){try{const raw=sessionStorage.getItem(SESSION_KEY)||'';if(!raw)return '';const p=JSON.parse(raw);return validAlias(p.alias)&&['retail','desk'].includes(p.persona)?raw:'';}catch{return '';}}
export const subscribeSession=(fn:()=>void)=>{window.addEventListener('quants-demo-auth',fn);return()=>window.removeEventListener('quants-demo-auth',fn);};
