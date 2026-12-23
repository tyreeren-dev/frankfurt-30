export const norm=t=>t.toLocaleLowerCase('de').replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[^a-z0-9 ]/g,' ').replace(/ +/g,' ').trim()
export function shuffle(a,seed){a=[...a];for(let i=a.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;let j=seed%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
export const conjugation=w=>w.de==='regnen'?'es regnet':['ich','du','er/sie/es','wir','ihr','sie/Sie'].map((a,i)=>a+' '+w.present[i]).join(' · ')
