import {shuffle} from '../lingua.js'

// Two details matter. Offer all four combinations of two colours and
// two sizes, so a single clue never identifies a unique candidate.
export function scenePairs(day,t,seed){
 if(t.format!=='basket'||![16,21].includes(day))return []
 const size=x=>/^(klein|groß|38|40|42)$/.test(x)
 const requested=t.answer.split('+')
 const colors=t.pool.filter(w=>!size(w)),sizes=t.pool.filter(size)
 const pair=(pool,offset)=>{
  const other=shuffle(pool.filter(x=>!requested.includes(x)),seed+offset)[0]
  return pool.filter(x=>x===other||requested.includes(x))
 }
 const result=pair(colors,2).flatMap(c=>pair(sizes,5).map(s=>[c,s]))
 // Independent order from the two distractor draws. The lowest bits of
 // a linear congruential generator alone can leave a colour in one slot.
 let n=(Math.imul(seed,2654435761)+day)>>>0
 for(let i=result.length-1;i>0;i--){
  n=(Math.imul(n,1664525)+1013904223)>>>0
  const j=Math.floor(n/4294967296*(i+1))
  ;[result[i],result[j]]=[result[j],result[i]]
 }
 return result
}
