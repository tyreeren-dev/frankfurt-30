import {route,tracks,cities,fixed} from './station.js'
import {money,norm,shuffle} from './ui.js'
export function station(g){
 const r=route(g.seed),{city,time,price,track,old,delay}=r
 const lea={name:'Lea',who:1,v:0,tag:'同事的语音消息',x:.44},man={name:'Weber',who:2,v:1,tag:'售票员 · Schalter',x:.19}
 const msg={de:r.msg,zh:'早上好，我是 Lea。今天在 '+city+' 有个预约。请坐 '+time+' 的车，我去车站接你。'}
 const steps=[
 {...lea,...msg,title:'入职第一天。听听 Lea 让你坐哪趟车，去哪里。',go:'去售票窗',tip:'in 后面留意地名，um 后面是时刻。'},
 {...man,tag:'到达售票窗 · Schalter',de:fixed[0][0],zh:'早上好！您想去哪儿？',title:'买一张去约定城市的票。',answer:r.order,parts:['Eine','Fahrkarte','nach',...cities,'bitte','von'],accept:t=>new RegExp('^(guten (morgen|tag) )?(ich (moechte|haette gern|brauche|nehme) )?(bitte )?((eine? )?(fahrkarte|ticket|mal)|einmal|einfach)? ?(von frankfurt )?nach '+city.toLowerCase()+'( fahren)?( bitte)?$').test(t),tip:'去城市用 nach。试试 Eine Fahrkarte nach …, bitte. 忘了地名可重听留言。'},
 {...man,de:fixed[1][0],zh:'单程还是往返？',title:'公司安排了回程。只买去程就好。',answer:fixed[2][0],parts:['Nur','hin','und','zurück','bitte'],accept:t=>/^(bitte )?(nur hin|einfach|nur eine hinfahrt|eine hinfahrt|nur die hinfahrt|nur einfach)( bitte)?$/.test(t),tip:'einfach 在这里指单程。hin 是去，zurück 是回。'},
 {...man,title:'钱包里有零钱。听清报价，把刚好的钱放在柜台上。',de:r.cost,zh:'一共 '+money(price)+'。',type:'pay',price,tip:'Euro 前面是欧元，后面是欧分。100 Cent = 1 Euro。'},
 {...man,de:fixed[3][0],zh:'谢谢！这是您的票。旅途愉快！',title:'在发车屏上标记 Lea 说的那班车。',type:'board',trains:shuffle([{city,time,track:old,ok:true},{city:cities[(cities.indexOf(city)+1)%3],time,track,ok:false},{city,time:time==='08:32'?'08:24':'08:32',track:tracks.find(i=>i!==old&&i!==track),ok:false}],g.seed).sort((a,b)=>a.time.localeCompare(b.time)),x:.37,tip:'Abfahrt 是出发，Gleis 是站台。城市和时刻都要对上。',review:msg},
 {name:'Ansage',who:2,v:0,x:.49,tag:'车站广播 · Gleiswechsel',title:'等等，站台临时变了！听完广播，走到新站台。',de:r.change,zh:'开往 '+city+' 的列车今天从 '+track+' 站台开出，原来是 '+old+' 站台。',type:'track',track,tip:'nicht 后面是旧站台，sondern 后面是新站台。'},
 {...man,x:.65,tag:'站台工作人员',title:'向站务员问一下，这班车什么时候发车。',de:'',answer:fixed[4][0],parts:['Entschuldigung','wann','fährt','der Zug','ab','wo'],accept:t=>/^(entschuldigung )?(wann|um wie viel uhr) (faehrt|geht) (der|mein|dieser) zug( nach [a-z]+)?( ab)?( bitte)?$/.test(t),tip:'问时间用 wann。abfahren 是可分动词，前半部分 ab 放在句末。'},
 {...man,x:.77,v:1,tag:'站务员的答复 · 给 Lea 留言',title:'听听列车情况，告诉 Lea 你是否会晚到。',de:r.late,zh:delay?'车今天晚点 '+delay+' 分钟。':'今天列车准点。',answer:r.reply,parts:['Ich','komme','fünf','zehn','Minuten','später','pünktlich'],accept:t=>[norm(r.reply),norm(r.reply).replace(/fuenf|zehn/,String(delay))].includes(t.replace('zu spaet','spaeter')),tip:'pünktlich 表示准时。晚到时，在 später 前加上分钟数。'},
 {...lea,x:.88,de:fixed[13][0],zh:'我在入口等你。一会儿见！',title:'检票通过。带上车票，出发去 '+city+'！',go:'登上列车',tip:'am Eingang 表示在入口处。'}
 ]
 return {...steps[g.step],length:steps.length,msg,r,location:'法兰克福中央车站',place:'Frankfurt (Main) Hbf',reward:'第一张车票',scene:0,time:'08:'+String([0,2,3,4,5,7,9,10,12][g.step]).padStart(2,'0')}
}
