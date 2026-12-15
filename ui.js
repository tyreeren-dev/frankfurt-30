export const $=s=>document.querySelector(s)
const paths={
 day:'M4 5h16v16H4z M4 10h16M8 3v4M16 3v4M8 14h2M14 14h2M8 17h2',
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 review:'M3 9a9 9 0 1 1 1 9M3 4v6h6M12 7v5l3 2',
 file:'M6 4h12a2 2 0 0 1 2 2v15H4V6q0-2 2-2M9 2h6v5H9zM8 14l3 3 5-6',
 sound:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14',
 mute:'M3 9h4l5-5v16l-5-5H3zM16 9l6 6M22 9l-6 6',
 save:'M4 4h13l4 4v13H3V4zM8 4v6h8V4M7 21v-7h10v7',
 bag:'M4 8h16q2 0 2 2v10H2V10q0-2 2-2M8 8V5q0-2 2-2h4q2 0 2 2v3M2 12q10 5 20 0M12 13v3',
 clock:'M12 3a9 9 0 1 0 .1 0M12 7v5l4 2',
 mail:'M3 4h18v14H8l-5 4zM7 9h10M7 13h7',
 play:'M7 4v16l13-8z',next:'M4 12h16M14 6l6 6-6 6',
 mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0zM5 10v2a7 7 0 0 0 14 0v-2M12 19v3',
 cc:'M2 5h20v14H2zM10 10Q6 8 6 12t4 2M18 10q-4-2-4 2t4 2',
 ticket:'M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4zM14 6v2m0 3v2m0 3v2',
 train:'M5 5q0-3 7-3t7 3v12H5zM5 11h14M12 4v7M8 17l-3 5m11-5 3 5M8 20h8M8 14h1m6 0h1',
 info:'M12 3a9 9 0 1 0 .1 0M12 11v5m0-9v.5',sun:'M12 7a5 5 0 1 0 .1 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
}
export const icon=k=>'<svg viewBox="0 0 24 24" fill="'+(k==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'
export const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
export const norm=t=>t.toLocaleLowerCase('de').replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[^a-z0-9 ]/g,' ').replace(/ +/g,' ').trim()
export const money=c=>(c/100).toFixed(2).replace('.',',')+' €'
export const button=(id,label,cls='primary')=>'<button class="'+cls+'" data-act="'+id+'">'+label+'</button>'
export const ga=(id,label,cls='primary')=>'<button data-ga-action="'+id+'" class="'+cls+'">'+label+'</button>'
export const bars='<span class="audioBars">'+[6,10,16,8,18,22,10,14,7,12,17,8,15,20,12,7,10,4].map((h,i)=>'<i style="height:'+h+'px;animation-delay:-'+i*73+'ms"></i>').join('')+'</span>'
let timer,clean
export function toast(t){clearTimeout(timer);$('#toast').textContent=t;$('#toast').className='show';timer=setTimeout(()=>$('#toast').className='',2800)}
export function modal(title,html,cb){clean?.();clean=cb;$('#panel h2').textContent=title;$('#inside').innerHTML=html;$('#panel').showModal();$('#panel').scrollTop=0}
export function close(){$('#panel').close()}
$('#close').onclick=close
$('#panel').onclose=()=>{clean?.();clean=null}
$('#panel').onclick=e=>{if(e.target===$('#panel')&&e.offsetX<0)close()}
export function shuffle(a,seed){a=[...a];for(let i=a.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;let j=seed%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
