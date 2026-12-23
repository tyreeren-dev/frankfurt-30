// Keep a single network transfer per backdrop. Only ask for the original PNG
// if the compressed distribution copy is missing or the browser cannot decode it.
const checked=new Set()
export function sceneImage(scene){
 const name=scene===0?'bahnhof':scene<=4?'city':'town'
 const file='art/'+name,slot='--backdrop-'+name
 if(typeof Image!=='undefined'&&!checked.has(name)){
  checked.add(name)
  const picture=new Image()
  picture.onerror=()=>document.documentElement.style.setProperty(slot,'url('+file+'.png)')
  picture.src=file+'.webp'
 }
 return 'var('+slot+',url('+file+'.webp))'
}
