// Painted on a 24 pixel grid. The solid contours stay readable at phone size.
// The German words below the scene are always available as keyboard controls.
const ink='#18293b',brown='#81403b',cup='#fff7d1',paper='#fffdf1',glint='#ffed92'
const red='#df4450',peach='#ff9870',gold='#ffc344',orange='#da7026',plum='#764573'
const leaf='#26835c',lime='#87cb54',sea='#0f6572',teal='#42bdac'
const blue='#3383c3',ice='#99e1f4',sky='#d7f4f6',shadow='#879bac',steel='#456078'
const swatch={schwarz:'#243042',weiß:'#fffbe8',blau:'#2976d6',braun:'#955338',rot:'#ed4545'}
const days={Montag:'Mo',Dienstag:'Di',Mittwoch:'Mi',Donnerstag:'Do',Freitag:'Fr'}
const cache=new Map()
function draw(word){
 const el=document.createElement('canvas')
 el.width=el.height=24
 const c=el.getContext('2d')
 const r=(x,y,w,h,v=ink)=>{c.fillStyle=v;c.fillRect(x,y,w,h)}
 const p=(x,y,v=ink)=>r(x,y,1,1,v)
 const z=(x,y,w,h,v,edge=ink)=>{r(x,y,w,h,edge);r(x+1,y+1,w-2,h-2,v)}
 const o=(cx,cy,w,h,v=ink)=>{
  for(let y=-h;y<=h;y++){
   const dx=Math.round(Math.sqrt(Math.max(0,1-y*y/(h*h)))*w)
   r(cx-dx,cy+y,dx*2+1,1,v)
  }
 }
 const oval=(x,y,w,h,v,edge=ink)=>{o(x,y,w,h,edge);o(x,y,w-1,h-1,v)}
 const line=(x1,y1,x2,y2,v=ink,n=1)=>{
  const dx=x2-x1,dy=y2-y1,k=Math.max(Math.abs(dx),Math.abs(dy),1)
  for(let i=0;i<=k;i++)r(Math.round(x1+dx*i/k),Math.round(y1+dy*i/k),n,n,v)
 }
 const text=(s,x,y,v=paper,size=9)=>{
  c.fillStyle=v;c.font='900 '+size+'px system-ui';c.textAlign='center';c.textBaseline='middle'
  c.fillText(s,x,y,18)
 }
 const veg=(x,y,color,light)=>{
  oval(x,y,4,4,color);r(x-2,y-2,2,2,light);p(x+2,y+2,brown)
  r(x,y-5,1,3,brown);r(x+1,y-5,3,1,leaf)
 }
 const dishes=(food)=>{
  oval(12,14,11,7,sky);o(12,13,10,5,paper);o(12,13,8,4,blue);o(12,13,7,3,food)
  r(5,17,5,1,paper)
 }
 const stems=(x,y,v=teal)=>{
  for(let j=0;j<5;j++){
   r(x+j,y+j,9-2*j,1)
   if(j<4)r(x+1+j,y+j,7-2*j,1,j<2?sky:v)
  }
  r(x+4,y+5,1,4);r(x+1,y+9,7,1)
 }
 const jacket=(color)=>{
  r(8,4,8,4);r(5,6,14,7);r(3,8,18,8);r(2,10,4,8);r(18,10,4,8)
  r(6,9,12,13);r(7,6,10,14,color);r(4,9,3,7,color);r(17,9,3,7,color)
  r(5,8,2,3,color);r(17,8,2,3,color);r(9,5,6,2,cup);r(10,6,4,2,cup)
  r(11,7,2,12,ink);r(12,7,1,12,shadow);r(7,14,3,1,cup);r(14,14,3,1,cup)
  r(7,9,1,5,'#ffffff80');r(15,15,2,5,'#111c3245')
 }
 if(days[word]){
  z(2,4,20,17,paper);r(3,5,18,4,red);r(6,2,2,5);r(16,2,2,5)
  r(3,18,18,2,sky);text(days[word],12,14,ink,9)
 }else if(swatch[word])jacket(swatch[word])
 else switch(word){
 case 'Schlüssel':
  line(5,16,14,7,ink,4);r(3,16,4,5);r(6,17,5,3)
  r(4,15,3,4,gold);line(5,16,13,8,gold,3);r(5,18,5,1,orange)
  line(6,16,13,9,glint);oval(16,7,6,6,gold);oval(17,6,2,2,sky)
  r(12,5,1,4,glint);r(14,11,5,1,orange);break
 case 'Handy':
  z(5,1,14,22,steel);z(6,3,12,17,blue);r(7,4,10,5,ice)
  r(10,2,4,1,shadow);r(11,20,2,1,cup)
  for(let i=0;i<3;i++)for(let j=0;j<2;j++)r(8+i*3,11+j*4,2,2,[glint,peach,sky,teal,cup,lime][j*3+i])
  break
 case 'Stift':case 'Bleistift':
  line(4,15,16,3,ink,5);line(4,15,16,3,word==='Stift'?blue:gold,4)
  line(6,13,16,3,sky,1);line(14,5,16,7,cup);line(17,4,18,5,peach,2)
  r(3,16,4,5);r(4,16,2,4,glint);p(3,20);p(2,21);break
 case 'Heft':case 'Buch':case 'Pass':{
  const book=word==='Buch'
  z(4,2,16,20,word==='Pass'?'#932d4c':book?teal:gold);r(6,3,1,17,book?sea:brown)
  r(5,19,14,2,cup);r(18,3,1,16,'#00162050')
  if(word==='Pass'){
   oval(12,11,4,4,gold,brown);r(11,8,1,7,brown);r(9,11,7,1,brown);r(9,5,7,1,gold)
  }else{
   z(8,5,9,6,paper);r(10,7,5,1,shadow);r(10,9,3,1,steel)
   if(!book)for(let i=0;i<5;i++)r(2,5+i*3,4,1)
   else {r(13,18,3,5,red);p(14,22,cup)}
  }
  break
 }
 case 'Brille':
  line(2,11,6,4,ink,2);line(20,11,16,4,ink,2);r(8,11,8,2,brown)
  for(const x of [6,17]){
   oval(x,13,5,5,brown);o(x,13,3,3,ice);line(x-2,13,x,11,paper)
  }
  break
 case 'Uhr':
  z(8,1,8,22,brown);r(10,2,4,19,orange);oval(12,12,8,8,gold);oval(12,12,6,6,cup)
  r(11,7,2,6);line(12,12,15,14,red,1);p(12,12);break
 case 'Milch':
  z(7,2,10,4,blue);z(5,6,14,16,paper);r(6,7,12,4,ice);r(14,7,4,14,blue)
  r(6,18,8,3,blue);r(7,4,9,2,ice);text('M',10,14,blue,8);break
 case 'Eier':
  z(1,13,22,7,teal)
  for(const x of [5,12,19]){oval(x,10,3,5,cup);r(x-1,7,1,2,paper)}
  r(1,13,22,1);r(2,14,20,4,teal);r(3,14,18,1,ice);r(4,17,16,1,sea);break
 case 'Brot':
  oval(12,14,11,7,brown);o(12,12,10,5,orange);o(10,11,7,3,gold)
  for(const x of [7,12,17])line(x,9,x-2,12,glint,2)
  r(6,18,12,1,orange);break
 case 'Äpfel':
  veg(13,8,lime,glint);veg(6,15,red,peach);veg(17,16,'#cb3146',peach);break
 case 'Käse':
  for(let j=0;j<9;j++)r(2,12-j,20-j,1)
  z(2,11,20,10,gold);for(let j=0;j<7;j++)r(4,11-j,16-j,1,glint)
  o(8,15,2,2,orange);o(16,17,2,2,orange);o(10,9,2,1,gold);break
 case 'Küche':
  z(2,5,20,17,sky);r(4,4,6,2);r(14,4,6,2);r(3,9,18,1);z(5,11,14,9,steel)
  for(const x of [5,9,14,18])r(x,7,2,2,orange)
  r(7,13,9,1,cup);r(9,16,6,2,orange);break
 case 'Bad':
  z(4,2,7,4,shadow);r(4,4,2,11);r(9,6,2,3,ice);r(12,8,1,3,blue)
  r(5,18,2,4);r(17,18,2,4);z(3,13,18,7,ice);z(1,11,22,4,paper)
  for(const x of [12,16,20])oval(x,x===16?7:10,2,2,sky)
  break
 case 'Wohnzimmer':
  z(4,5,16,13,red);r(5,6,14,4,peach);z(3,13,18,7,'#ba3848')
  r(4,19,2,3);r(18,19,2,3);z(1,11,5,7,peach);z(18,11,5,7,peach)
  r(6,14,12,2,red);r(11,6,1,5,brown);break
 case 'Schlafzimmer':
  z(1,6,3,16,brown);z(20,12,3,10,brown);z(3,12,18,7,cup);z(4,9,7,5,paper)
  z(10,10,11,7,blue);r(11,11,9,2,ice);break
 case 'Flur':
  z(3,1,16,21,brown);z(5,3,12,18,orange);r(7,5,8,5,ice);r(7,6,4,1,sky);r(13,12,2,2,glint)
  z(2,19,20,4,teal);break
 case 'Suppe':case 'Salat':{
  const hot=word==='Suppe'
  oval(12,15,9,6,blue);o(12,14,9,5,ice);oval(12,12,10,4,paper)
  o(12,12,8,3,hot?orange:leaf)
  if(hot){
   for(const x of [7,12,17]){
    line(x,3,x-1,5,sky);line(x-1,5,x,7,paper)
    r(x-1,11,2,2,gold)
   }
  }else{
   for(const x of [7,12,17])o(x,x===12?7:10,3,3,lime)
   o(9,11,2,2,red);o(16,8,2,2,red);p(16,7,peach)
  }
  break
 }
 case 'Fisch':
  for(let k=0;k<6;k++)r(1+k,7+k,1,13-k*2,sea)
  oval(13,12,8,5,blue);o(14,14,6,2,ice);r(8,9,5,1,sky)
  r(17,10,2,2);r(15,7,2,1,sea);line(9,6,13,7,sea,2);break
 case 'Fleisch':
  oval(11,14,9,6,cup);oval(16,9,6,5,cup);o(11,14,8,5,'#b23d4c');o(15,10,5,4,red)
  o(16,9,2,2,cup);o(16,9,1,1,brown);line(6,13,10,10,peach,2);break
 case 'Gemüse':
  dishes(leaf);for(const x of [7,12,17]){
   r(x-1,10,3,4,lime);o(x,8,3,3,leaf);r(x-1,6,2,2,lime)
  }
  line(7,14,15,11,orange,3);line(11,13,15,11,gold);break
 case 'Reis':
  dishes(steel);oval(12,10,7,5,paper);o(12,12,7,3,cup)
  for(let j=0;j<6;j++)r(7+j*2,8+j%3,1,1,shadow)
  line(3,15,18,3,brown);line(5,16,21,5,orange);break
 case 'Tasche':
  z(7,3,10,7,cup);z(3,7,18,15,orange);r(5,8,12,12,gold);r(4,10,16,2,brown)
  z(7,13,10,7,peach);r(10,11,4,4,ink);r(11,12,2,2,glint);break
 case 'Wasser':case 'Flasche':
  z(9,1,6,7,sky);z(8,1,8,4,blue);z(6,7,12,16,ice);r(7,8,10,3,sky)
  r(7,15,10,6,blue);r(7,12,10,4,paper);r(8,9,1,4,paper);r(12,13,3,2,teal);break
 case 'Hund-braun':case 'Hund-weiß':case 'Hund-schwarz':{
  const color=swatch[word.slice(5)]||gold
  z(6,16,12,6,red);oval(12,11,9,8,color);oval(4,9,3,6,color);oval(19,9,3,6,color);r(3,6,1,6,'#ffead93f');r(18,6,1,6,'#fff6e33f')
  o(12,15,5,3,cup);r(8,9,2,3);r(14,9,2,3);p(8,9,paper);p(14,9,paper)
  r(10,13,4,2);r(11,15,2,1);r(11,17,2,2,red);r(11,20,2,2,glint)
  break
 }
 case 'Jacke':jacket(orange);break
 case 'Schirm':
  r(11,6,2,15);r(7,20,6,2);r(6,17,2,4);r(11,1,2,3)
  for(let j=0;j<9;j++){
   const w=Math.min(10,3+j)
   r(11-w,3+j,2*w+2,1)
   if(j>0){r(12-w,3+j,2*w,1,red);r(9,3+j,6,1,gold)}
  }
  r(1,12,22,1);break
 case 'Mütze':
  oval(12,14,9,8,red);oval(12,4,3,3,paper);r(7,10,2,6,peach);z(2,15,20,6,paper)
  r(4,18,16,1,peach);break
 case 'Gläser':stems(2,7);stems(13,5,peach);break
 case 'Kuchen':
  z(2,10,20,11,'#ca7c3e');r(3,14,18,2,cup);z(1,8,22,5,paper)
  for(const x of [6,12,18]){o(x,7,2,2,red);p(x-1,6,peach);p(x,4,leaf)}
  break
 case 'Teller':
  for(const y of [16,13,10])oval(12,y,10,5,sky)
  o(12,9,9,4,paper);o(12,9,7,3,blue);o(12,9,6,2,cup);break
 case 'Gabeln':
  for(const x of [6,16]){
   z(x-1,8,4,14,shadow);r(x-3,7,8,3);r(x-2,7,6,2,paper)
   for(const dx of [-3,0,3]){r(x+dx,2,2,6);r(x+dx+1,2,1,sky)}
  }
  break
 case 'Blumen':
  line(12,21,6,10,leaf,2);line(11,21,18,10,leaf,2);r(11,6,2,16,leaf)
  for(const [x,y,v] of [[6,10,peach],[17,10,red],[12,5,plum]]){
   o(x,y,4,4,ink);o(x,y,3,3,v);o(x,y,1,1,glint)
  }
  r(8,17,8,2,peach);break
 case 'Tee':case 'Kaffee':
  oval(11,19,10,2,shadow);z(16,10,7,7,cup);z(3,8,16,12,word==='Tee'?lime:paper)
  oval(11,9,8,2,word==='Tee'?orange:brown);r(6,12,1,5,glint)
  if(word==='Tee'){r(14,9,1,7,paper);z(12,13,5,5,red)}
  for(const x of [7,13]){line(x,1,x-1,3,sky);line(x-1,3,x,5,cup)}break
 case 'Saft':
  z(5,5,14,17,sky);r(6,10,12,11,gold);r(7,8,2,10,paper);r(15,10,2,10,orange)
  line(13,11,16,2,red,2);r(17,2,5,2,red);oval(6,6,4,4,glint,orange);o(6,6,2,2,gold);break
 case '↑':case '←':case '→':
  c.translate(12,12);c.rotate(word==='↑'?0:word==='←'?-Math.PI/2:Math.PI/2)
  z(-3,-3,6,13,cup);for(let i=0;i<8;i++){
   r(-i-1,i-10,2*i+2,1);if(i>1)r(1-i,i-10,2*i-2,1,cup)
  }
  break
 default:throw Error('No shelf item for '+word)
 }
 return el
}
export function objectTile(word,day){
 const name=day===21&&swatch[word]?'Hund-'+word:word
 if(!cache.has(name))cache.set(name,draw(name))
 return cache.get(name)
}
