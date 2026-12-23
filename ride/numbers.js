import {nums} from '../station.js'
// These are ways to read a value, never a lookup of the correct answer.
// Keep a parcel code's leading zeros. Room numbers are read as a single number.
const small=[...nums,'dreizehn','vierzehn','fünfzehn','sechzehn','siebzehn','achtzehn','neunzehn']
const tens=['','','zwanzig','dreißig','vierzig','fünfzig','sechzig','siebzig','achtzig','neunzig']
export function cardinal(n){
 if(!Number.isInteger(n)||n<0||n>=1000)return ''
 if(n<20)return small[n]
 if(n<100){
  const u=n%10
  return (u?(u===1?'ein':small[u])+'und':'')+tens[Math.floor(n/10)]
 }
 const hundreds=Math.floor(n/100)
 return (hundreds===1?'':small[hundreds])+'hundert'+(n%100?cardinal(n%100):'')
}
const field={
 5:['Warmmiete','月租',3],8:['Besuch','来访',4],9:['Schalter','柜台',2],
 10:['Postleitzahl','邮编',5],11:['Rückruf','回电',4],13:['Termin','预约',4],
 17:['Raum','会议室',3],19:['Kursbeginn','上课',4],24:['Filmstart','开映',4],
 27:['Zimmer','房间',3],29:['Gespräch','面谈',4]
}
const hour=h=>(h===1?'ein':cardinal(h))+' Uhr'
const timeName=(h,m)=>{
 const a=small[h%12||12],b=small[(h+1)%12||12]
 if(m===30)return 'halb '+b
 if([5,10,15,20].includes(m))return (m===15?'Viertel':cardinal(m))+' nach '+a
 if([40,45,50,55].includes(m))return (m===45?'Viertel':cardinal(60-m))+' vor '+b
 return hour(h)+(m?' '+cardinal(m):'')
}
export function asTime(value=''){
 if(typeof value!=='string'||!/^\d{1,2}:?\d{2}$/.test(value))return null
 const n=value.replace(':','').padStart(4,'0')
 const h=Number(n.slice(0,2)),m=Number(n.slice(2))
 if(h>23||m>59)return null
 return {h,m,digital:n.slice(0,2)+':'+n.slice(2),spoken:timeName(h,m)}
}
export function inputTag(t,value=''){
 const [name,zh,n]=field[t.day]||[]
 if(!name||!['digits','clock'].includes(t.format))return null
 if(t.format==='clock'){
  const v=asTime(value)
  return {name,zh,main:v?v.digital+' Uhr':'––:––',line:v?v.spoken:''}
 }
 const x=String(value).replace(/\D/g,'').slice(0,n)
 const code=t.day===10,ready=x.length===n
 let line=''
 if(ready){
  line=code||x.startsWith('0')?[...x].map(c=>nums[+c]).join(' '):cardinal(+x)
  if(t.day===5)line+=' Euro'
 }
 return {name,zh,main:(code?x.padEnd(n,'–').split('').join(' '):x.padEnd(n,'–'))+(t.day===5?' €':''),line}
}
export function showValue(el,t,s){
 if(!el)return
 const tag=inputTag(t,s.value)
 if(!tag)return
 const teach=s.speed===0||s.clue||s.tries
 el.querySelector('[data-number]').textContent=tag.main
 const line=el.querySelector('[data-said]')
 line.hidden=!teach||!tag.line
 line.textContent=line.hidden?'':tag.line
 el.querySelector('[data-label]').textContent=tag.zh+' · '+(s.value?'你的输入':'待填写')
}
