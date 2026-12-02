export function siteUrl(path){let origin=window.location.origin;try{if(window.parent!==window&&document.referrer)origin=new URL(document.referrer).origin;}catch{}return new URL(path,origin).href;}
