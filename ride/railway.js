// The first journey has two different places to end. Draw on a low-resolution
// canvas so the window, luggage and station match the traveller's pixel scale.
import {route} from '../station.js'
const ink='#152d41',teal='#186373',gold='#ffc861',cream='#fff1bf',red='#df4141'
const wrap=(x,n)=>(x%n+n)%n
const floor=Math.floor,round=Math.round
export function railway(figure){
 const plane=document.createElement('canvas'),c=plane.getContext('2d')
 let w,left,m,t,actors,old,started,previous
 const h=270
 const box=(col,x,y,a,b)=>{c.fillStyle=col;c.fillRect(round(x),round(y),round(a),round(b))}
 const disc=(col,x,y,r)=>{c.fillStyle=col;c.beginPath();c.arc(round(x),round(y),r,0,2*Math.PI);c.fill()}
 const shape=(col,...p)=>{
  c.fillStyle=col;c.beginPath();c.moveTo(round(p[0]),round(p[1]))
  for(let i=2;i<p.length;i+=2)c.lineTo(round(p[i]),round(p[i+1]))
  c.closePath();c.fill()
 }
 const line=(col,x,y,a,b,size=1)=>{
  const n=Math.max(Math.abs(a-x),Math.abs(b-y),1)
  for(let i=0;i<=n;i++)box(col,x+(a-x)*i/n,y+(b-y)*i/n,size,size)
 }
 const blend=(y,height,a,b)=>{
  const g=c.createLinearGradient(0,y,0,y+height)
  g.addColorStop(0,a);g.addColorStop(1,b)
  box(g,0,y,w,height)
 }
 function horizon(moving){
  const f=moving?t:0
  blend(0,135,moving?'#299bcd':'#697ca2',moving?'#fff5b9':'#ffcc9b')
  disc('#ffe093',left*.83,83,19);disc('#fff8c9',left*.83,83,15)
  for(let i=0;i<w/85+2;i++){
   let x=wrap(95*i-f*.0014,w+115)-55,y=64+((i*19)%33)
   box('#f8fff29e',x,y,55,3);box('#f8fff29e',x+9,y-4,24,4)
   box('#fffbeecd',x+26,y-8,13,8);box('#fffffde6',x+30,y-10,6,2)
   box('#e2f2ecbb',x+47,y+5,19,2)
  }
  for(let i=0;i<=w;i+=4){
   const y=103+Math.sin(i*.03)*5+Math.sin(i*.1)*3
   box(moving?'#87b6b6':'#b2a1a9',i,y,4,42)
  }
  // Distant office blocks, lit windows, aerials, then the riverbank.
  for(let i=0;i<Math.ceil((w+70)/19);i++){
   const x=wrap(i*19-f*.005,w+60)-28
   const height=9+(i*73%26)+(i%6===3?23:0),y=133-height
   const p=i%2===0?'#578499':'#49637c'
   box(p,x,y,17,height);box('#ffaa60',x+13,y,3,height)
   box('#dbe5d9',x,y,16,1)
   if(height>31){box(p,x+2,y-4,8,4);box(p,x+5,y-17,1,13);box('#fff6d0',x+5,y-18,1,2)}
   for(let n=0;n<height-3;n+=4){
    box('#94b4b8',x+1,y+n+2,11,1)
    if(n%3===0)box('#F2E9C3',x+7,y+n+2,4,1)
   }
  }
  for(let i=0;i<=w+10;i+=7){
   const x=wrap(i-f*.011,w+14)-7
   const y=129+Math.cos(i*.13)*3
   disc('#297b78',x,y,6);box('#6fa67e',x-2,y-5,5,2)
  }
  if(!moving)return
  blend(134,46,'#47a2b3','#85d6c7')
  box('#184b56',0,132,w,2);box('#ffeed4',0,134,w,1)
  for(let i=0;i<70;i++)box(i%6?'#cbece1':'#fff5cd',wrap(i*83-f*.024,w),137+i*17%30,1+i%11,1)
  for(let i=0;i<w/90+3;i++){
   const x=wrap(i*90-f*.026,90*(Math.ceil(w/90)+2))-90
   if(i===2)continue
   box('#416579',x,139,89,2);box('#efcc8a',x,138,89,1)
   box('#3d5264',x,140,4,11)
   for(const r of [-1,1])line('#7c5661',x+44,122,x+44+r*44,138)
   box('#895b5a',x+43,117,3,23)
  }
  // A passing viaduct is closest to the window.
  for(let i=0;i<w/48+1;i++){
   let x=wrap(i*48-f*.07,48*(Math.ceil(w/48)+1))-48
   box('#274555',x,151,3,32);box('#fbe3ab',x,152,1,28)
  }
  box('#143a4e',0,151,w,3)
  box('#dcead9',0,151,w,1)
  const q=w+170
  const x=wrap(q-1-f*.105,q)-44
  box('#375666',x,20,6,160);box('#a7c5bb',x,22,2,152)
  box('#586c72',x-16,83,35,3)
 }
 function sign(x,y,city){
  const width=Math.max(77,city.length*8+27)
  box('#081e32',x-width/2,y,width,20);box('#406876',x-width/2+1,y,width-2,2)
  box('#031725',x-width/2+3,y+3,width-6,14)
  c.save();c.font='bold 11px monospace';c.fillStyle='#ffdd70';c.textAlign='center';c.textBaseline='middle'
  c.fillText(city.toUpperCase(),round(x+6),round(y+11));c.restore()
  const at=x-width/2+6
  box(gold,at,y+10,9,2);line(gold,at+6,y+7,at+9,y+10,2);line(gold,at+6,y+13,at+9,y+10,2)
 }
 function suitcase(x,y,tone){
  box(ink,x+7,y-5,11,6);box('#f0bc68',x+9,y-3,7,3)
  box(ink,x,y,25,16);box(tone,x+1,y+1,23,14);box('#ffe39e',x+1,y+1,22,1)
  box('#7a4239',x+4,y+1,2,14);box('#7a4239',x+18,y+1,2,14)
  box(cream,x+10,y+5,6,4);box('#ec7664',x+10,y+5,6,1)
 }
 function seat(x,y){
  box(ink,x+5,y+4,49,79);box(ink,x,y+10,59,68)
  box('#742e41',x+2,y+11,55,61);box('#a63b46',x+7,y+6,45,65)
  box('#d55b53',x+6,y+5,45,56)
  box('#f79169',x+7,y+6,42,2)
  box('#82384a',x+7,y+26,45,2)
  for(let i=0;i<5;i++)for(let j=0;j<3;j++)box('#f3a16d',x+10+i*9,y+33+j*9,2,2)
  box('#f0d9ad',x+13,y+5,29,15);box(cream,x+13,y+6,29,5)
  box('#a05153',x+8,y+56,46,7);box(ink,x-2,y+63,63,11)
  box('#d85652',x-1,y+65,61,6);box('#f78d6a',x-1,y+64,61,2)
 }
 function actor(id,who,x,y,pose,prop,facing,frame){
  const phase=(1+Math.sin(frame*.003))*.24+.40
  const bob=figure(c,x,y,2,who,frame,false,facing,false,pose,phase,prop)
  actors.push({id,who,bob,facing,x,y:y-66,height:66,ground:y*2,role:who===0?'player':'npc',state:pose})
 }
 function inside(g,frame){
  horizon(true)
  const band='#31586b'
  blend(167,53,'#ffdf9e','#ba7558')
  blend(220,50,'#3f6572','#153f51')
  for(let i=0;i<4;i++)box('#65898a',0,225+i*i*4,w,1)
  box(ink,0,163,w,8);box('#e7c692',0,168,w,6);box('#fff0c3',0,169,w,2)
  box('#926348',0,176,w,2);box('#854f43',0,215,w,5)
  box('#f4cf84',0,211,w,3)
  shape('#fffce83d',0,78,left*.37,78,left*.13,163,0,163)
  shape('#fffce837',left*.42,78,left*.48,78,left*.24,163,left*.18,163)
  shape('#f9efa729',left*.18,221,left*.51,221,left*.96,270,left*.39,270)
  const b=Math.max(153,left-17)
  for(let i=-1;i<=w/b+1;i++){
   const x=left*.5+i*b-b/2
   box(ink,x-7,58,15,115);box(band,x-5,60,11,108)
   box('#f4e6bf',x-4,66,7,101);box('#a67e61',x+1,66,3,102)
   for(const side of [-1,1]){
    box(ink,x+(side<0?-10:6),68,5,8)
    box(ink,x+(side<0?-10:6),157,5,8)
   }
   seat(x-28,145)
  }
  // Ribbed roof, rack, bags and hanging hand straps.
  blend(0,66,'#113447','#33748a')
  for(let i=0;i<5;i++)box('#194655',0,6+i*8,w,2)
  box('#d0ac7d',0,41,w,3);box('#102b41',0,44,w,13)
  for(let i=2;i<w;i+=87){
   suitcase(i+3,38,'#b45342');suitcase(i+33,38,'#497b82')
   box('#679297',i+66,40,13,15);box(ink,i+62,48,20,7)
   box('#ffc565',i+62,50,19,2)
  }
  box(ink,0,54,w,16);box('#d3be98',0,55,w,8)
  box('#fff2c6',0,57,w,2);box('#426274',0,64,w,4)
  for(let i=19;i<w;i+=64){
   box(ink,i,69,3,9)
   line(ink,i,78,i-6,87,2);line(ink,i,78,i+6,87,2)
   box(ink,i-6,87,14,2);box('#ffc359',i-4,87,10,1)
  }
  sign(left*.5,53,route(g.seed).city)
  const space=Math.min(57,left*.19)
  const me=left*.5-space,staff=left*.5+space
  actor('partner',2,staff,218,'react','',true,frame)
  actor('traveller',0,me,227,'celebrate','ticket',false,frame)
  suitcase(me-39,216,'#d7793d')
  box(ink,me-36,232,4,2);box(ink,me-22,232,4,2)
  for(let i=5;i<w;i+=Math.max(left-10,162)){
   box(ink,i,67,5,200);box('#80aaac',i+1,67,3,200);box(cream,i+2,68,1,198)
  }
  for(let i=0;i<17;i++){
   const a=wrap(31*i-frame*.009,w),y=wrap(i*37+5*Math.sin(i+frame/700),122)
   box('#fffccaab',a,83+y,i%2+1,1)
  }
 }

 function train(cx,bottom,scale){
  c.save();c.translate(round(cx),round(bottom));c.scale(scale,scale)
  box(ink,-38,-9,76,10)
  for(let a of [-32,21]){
   box('#30526a',a,-4,11,5);box('#17293a',a,-3,11,3)
  }
  box(ink,-41,-103,82,95);box(ink,-36,-112,72,108)
  box('#728a92',-37,-104,74,10);box('#acb8b0',-32,-110,64,8)
  box('#a42639',-39,-94,78,82);box(red,-35,-101,70,86)
  box(ink,-34,-95,68,52);box('#284863',-31,-89,62,40)
  shape('#7da9bf',-30,-89,1,-89,-20,-49,-30,-49)
  shape('#6791ae',8,-89,16,-89,-6,-49,-13,-49)
  box(ink,-18,-97,36,10);box(gold,-10,-94,20,3)
  box(cream,-38,-41,76,8);box('#aa223a',-32,-26,64,9)
  for(let side of [-1,1]){
   box('#17283e',side*27-7,-37,14,14)
   disc('#ff6362',side*27,-30,5);disc('#fff1ba',side*27,-30,2)
  }
  box('#b28065',-6,-10,12,6)
  c.restore()
 }
 function late(frame,reduced){
  horizon(false)
  const vx=left*.69,vy=135
  const conv=(x,y)=>vx+(x-vx)*(y-vy)/(h-vy)
  blend(vy,h-vy,'#698992','#263b51')
  for(let n=0;n<16;n++){
   const z=n/15,y=vy+4+z*z*135
   const start=conv(vx-58,y)
   box('#282c3c',start,y,(vx-start)*2,1+8*z)
   box('#94765d',start,y,(vx-start)*2,1+3*z)
  }
  for(const r of [vx-39,vx+39,vx+143,vx+220]){
   shape(ink,vx,vy,r,h,r+9,h)
   shape('#fdcd8e',vx,vy,r,h,r+4,h)
  }
  const edge=left*.42-36
  shape('#583f45',0,vy,vx-5,vy,edge+12,h,0,h)
  shape('#ce9a79',0,vy,vx-6,vy,edge,h,0,h)
  shape('#edc492',0,vy,vx-6,vy,edge,264,0,264)
  for(let i=-5;i<2;i++)line('#b2856a',vx-7,vy,edge+i*55,268)
  for(let i=0;i<7;i++){
   const y=vy+4+i*i*3.8
   box('#af876e',0,y,Math.max(0,conv(edge,y)-5),i>4?2:1)
  }
  shape('#834c44',vx-8,vy,edge-23,h,edge-5,h)
  shape('#ffca62',vx-8,vy,edge-19,h,edge-7,h)
  for(let i=0;i<12;i++){
   const y=vy+2+i*i*1.1
   box('#d88947',conv(edge-14,y)-4,y,Math.min(7,i),2)
  }
  // Receding overhead power lines and red tail lamps.
  for(let i=0;i<6;i++){
   const x=vx+14+i*i*9
   box('#364456',x,112-i*13,2+floor(i/2),31+16*i)
   box('#424152',x-14-i*7,114-i*13,16+i*7,1+i*.4)
  }
  line('#354353',vx,124,vx+25,0)
  const u=reduced?4:Math.max(0,t-200)/900
  const z=1/(1+u+u*u*.55)
  const d=Math.max(.18,z)
  const tx=vx+16*d,ty=vy+101*d
  train(tx,ty,d)
  if(d<.58)for(const side of [-1,1])disc('#fa4735',tx+side*d*27,ty-d*30,1.5)
  // The canopy, a clock and a red signal stay on the near platform.
  box(ink,0,0,w,40);box(teal,0,8,w,23)
  for(let x=0;x<w;x+=39){line('#21506a',x,10,x+27,31,5);line('#447d8e',x+27,31,x+39,10,4)}
  box('#558c8d',0,32,w,4);box('#ffc373',0,37,w,2)
  shape(ink,0,36,0,91,vx,125,0,77)
  shape('#1d4b58',0,39,0,80,vx,123,0,68)
  line('#e8ac5f',0,80,vx,125,2)
  for(let i=0;i<6;i++){
   const x=left*(.055+i*.09)
   const y=81+i*6
   box(ink,x,y,6-i,118-i*15);box('#488280',x+1,y,3-i*.4,114-i*15)
  }
  const clockX=round(left*.47)
  box(ink,clockX-2,38,4,27);disc(ink,clockX,80,22);disc('#f39c5f',clockX,80,20)
  disc(cream,clockX,80,18)
  for(let j=0;j<12;j++)disc(ink,clockX+Math.sin(j*Math.PI/6)*15,80+Math.cos(j*Math.PI/6)*15,1)
  line(ink,clockX,80,clockX-8,84,2);line(ink,clockX,80,clockX+11,76,2);disc('#972933',clockX,80,2)
  const post=round(left*.47)
  box(ink,post-3,130,6,54);box('#557372',post-2,130,2,52);box(ink,post-8,181,16,4)
  box(ink,post-9,112,18,34)
  disc('#944243',post,122,7);disc('#ff5b47',post,122,5);disc('#ffd186',post-1,121,2)
  disc('#3d4951',post,137,5)
  const me=left*.25
  actor('traveller',0,me,218,'fail','',false,frame)
  suitcase(me-27,207,'#b46542')
  for(let i=0;i<11;i++){
   const x=wrap(216*i+frame*.052,w),y=wrap(71*i+frame*.032,241)
   shape('#ffe295',x,y,x+3,y-1,x+6,y+1,x+2,y+2)
  }
 }
 // World coordinates are adapted to a portrait stage or the area beside
 // the desktop dialogue. The camera stays still for reduced motion.
 return (canvas,ctx,g,now,zone,reduced,revision,action)=>{
  const key=g.seed+'-'+g.done
  if(old!==g||previous!==key){started=now;old=g;previous=key}
  const cw=canvas.clientWidth,ch=canvas.clientHeight
  w=Math.max(120,round(h*cw/ch))
  left=round(w*zone)
  t=reduced?3900:Math.max(0,now-started)
  if(plane.width!==w||plane.height!==h){plane.width=w;plane.height=h;c.imageSmoothingEnabled=false}
  actors=[]
  if(g.done==='won')inside(g,t)
  else late(t,reduced)
  ctx.setTransform(1,0,0,1,0,0)
  ctx.imageSmoothingEnabled=false
  ctx.drawImage(plane,0,0,canvas.width,canvas.height)
  return {actors:actors.map(a=>({...a,revision,action:action||g.done,x:a.x*cw/w,y:a.y*ch/h,height:a.height*ch/h})),width:cw,height:ch,fieldHeight:ch,top:0,
   depth:{mode:'layered',origin:{x:cw*.4,y:ch*.8},across:{x:cw*.6,y:ch*.8},away:{x:cw*.4,y:ch*.7},raised:{x:cw*.4,y:ch*.55}}}
 }
}
