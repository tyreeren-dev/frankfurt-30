import {cities} from '../station.js'
import {norm} from '../lingua.js'

// A small route sketch for familiar place names, never a correctness check.
// An incomplete or contradictory utterance should not get a made-up journey.
const named=['Frankfurt',...cities]
const places=new Map(named.map(name=>[norm(name),name]))
export function ticketRoute(value=''){
 const tokens=norm(value).split(' ')
 const empty={from:'…',to:'…',direction:''}
 if(tokens.some(x=>/^(nicht|nie|kein(e|en|em)?|oder|statt|sondern)$/.test(x)))return empty
 let origin=null,destination=null,direction=''
 for(const [i,x] of tokens.entries()){
  if(!['nach','von','aus'].includes(x))continue
  const place=places.get(tokens[i+1])||'…'
  if(x==='nach'){
   if(destination!==null)return empty
   destination=place
  }else{
   if(origin!==null)return empty
   origin=place
  }
  direction=x
 }
 return {from:origin||'Frankfurt',to:destination||'…',direction}
}
export function showRoute(el,value){
 if(!el)return
 const {from,to,direction}=ticketRoute(value)
 const fromNode=el.querySelector('[data-end=from]'),toNode=el.querySelector('[data-end=to]')
 const note=direction==='nach'?'nach · 去':direction?direction+' · 从':'车票预览'
 if(el.dataset.frame===from+'/'+to+'/'+direction)return
 el.dataset.frame=from+'/'+to+'/'+direction
 fromNode.textContent=from
 toNode.textContent=to
 el.querySelector('[data-end=word]').textContent=note
 el.dataset.heading=direction==='nach'?'to':direction?'from':''
}
