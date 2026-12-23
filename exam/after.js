// The same 11 task types are used on the short practice bench and all five
// full papers. The raw rubric lives here so explanations and scoring agree.
import {labels,sectionsByPart} from '../ride/bench.js'
const tidy=s=>String(s??'').toLocaleLowerCase('de-DE').trim().replace(/[.,!?]+$/,'').replace(/\s+/g,' ')
export const validField=(p,r,i)=>p.form[3][i][1].split('|').map(tidy).includes(tidy(r.w[i]))
export const maxes=p=>[3,3,3,1,...p.s.map(x=>x.max)]
export const rated=(p,r)=>maxes(p).map((max,i)=>{
 const val=r.g[i]
 if(!(i<4?r.mail.trim():r.s[i-4]))return 0
 return [0,max/2,max].includes(val)?val:0
})
const total=a=>a.reduce((s,v)=>s+v,0)
const cap=[6,4,5,5,5,5,5,10,3,6,6]
const area=['听力','阅读','写作','口语']
const how=[
 '先看三张图有什么区别。第一遍辨认在问谁，第二遍核对他最后选了什么。',
 '只有一遍。先圈出判断句的动作和地点，听到 nicht 或 geändert，等更正的信息。',
 '先看问题要时间、地点还是号码。第一遍记答案，第二遍确认是谁给谁留言。',
 '先找发信人和收信人。判断句里的人和原文对上，再看日期和动作。',
 '把需求拆成两条。两则广告各查一次，淘汰只满足一条的。',
 '先看标牌适用的时段和对象。把今天的条件代入，再决定能不能办。',
 '每格先说清要填哪一类资料。留意姓与名、到达与离开、人数和天数。',
 '给三个要求各留一个短句。交卷前逐项指给自己看，最后检查称呼和署名。',
 '介绍完别停。换一个姓拼出来，再把一个号码分组慢慢念。',
 '先把主题和卡片词连成一个问题。轮到回答时，直接给对方要的信息。',
 '图卡上的东西是线索。用 bitte 说清希望对方做什么，换位后用一句话回应请求。'
]
const oralTips=[
 '用虚构身份介绍自己。按姓名、年龄、来自哪里、住址、语言、职业和爱好组织短句。',
 '把姓分成两三个小段，逐个念字母。听辨站可以单独练拼名。',
 '先把号码分组，一个数字一个数字念。开头的零也要说。'
]
const split=(v,starts)=>starts.map((s,i)=>v.slice(s,starts[i+1]))
export function breakdownOf(p,r){
 const grades=rated(p,r)
 const selected=(k,starts)=>split(p[k].map((x,i)=>r[k][i]===x.key?1:Number.isInteger(r[k][i])?0:null),starts)
 const rows=[
  ...selected('h',[0,6,10]),...selected('r',[0,5,10]),
  p.form[3].map((_,i)=>validField(p,r,i)?1:r.w[i]?.trim()?0:null),
  grades.slice(0,4).map(v=>r.mail.trim()?v:null),
  ...split(grades.slice(4).map((v,i)=>r.s[i]?v:null),[0,3,7])
 ]
 return rows.map((row,part)=>{
  const totals=part<7?row.map(()=>1):maxes(p).slice([0,4,7,11][part-7])
  const points=total(row)
  const errors=row.map((v,i)=>v!=null?totals[i]-v:0)
  const i=errors.indexOf(Math.max(...errors))
  let hint=how[part]
  if(part===7&&i===3)hint='把称呼、对对方的称谓和结尾一起看。写给朋友和写给机构，用词不同。'
  if(part===8)hint=oralTips[i]
  if(part===9&&i%2)hint='先听问的是谁、哪里、什么时候还是多少钱。答一句，别只重复卡片上的名词。'
  if(part===10&&i%2)hint='先听对方希望你做什么。能帮可以说“Ja, gern.”，不方便就礼貌拒绝。'
  const title=area[sectionsByPart[part]]+' · '+labels[part]
  const detail=title+' '+points+'/'+cap[part]+(part>=7?'（自评）':'')
  return {part,points,max:cap[part],loss:total(errors),attempted:row.filter(v=>v!=null).length,hint,title,detail}
 })
}
// Select one unused case. Skipped work is not evidence of a misconception.
// If a learner has already done a follow-up for that part since this paper,
// leave it for the review schedule instead of assigning the same task again.
export function followUp(rows,profile,unit=0,mute=false,after=0){
 const log=profile?.lab?.history||{}
 const sorted=rows.filter(x=>x.loss>0&&(!mute||x.part>=3&&x.part<=7))
   .sort((a,b)=>b.loss-a.loss||b.loss/b.max-a.loss/a.max||a.part-b.part)
 for(const item of sorted){
  const part=item.part
  if(after&&Object.values(log).some(e=>e.part===part&&e.at>=after))continue
  for(let i=0;i<6;i++){
   const n=(i+unit)%6
   if(!log[n+'-'+part]&&!profile?.lab?.notes?.[n+'-'+part]){
    return {...item,unit:n,id:'part-'+n+'-'+part}
   }
  }
 }
}
export function fromExam(form,result,profile,unit,mute){
 if(!form||!result||!['h','r','w','s','g'].every(k=>Array.isArray(result[k]))||typeof result.mail!=='string')return
 return followUp(breakdownOf(form,result),profile,unit,mute,result.finishedAt)
}
