import {modal,toast,button,$,esc} from './ui.js'
const key='frankfurt-life-v1'
const random=()=>Math.floor(Math.random()*1e8)
export const start=(day=1,seed=random())=>({day,seed,step:0,x:.436,y:.805,done:'playing',turn:0,coins:0,errors:0,assists:0,heard:0,scene:0})
// Start with the shortest place name. Subsequent trips use different routes.
const fresh=()=>({version:1,mute:false,game:start(1,36),done:{},mistakes:[],learn:{},exam:null,bag:[],stamps:{}})
export let db=fresh()
let transient=new URLSearchParams(location.search).has('seed'),failed=false,revision=0
try{const p=JSON.parse(localStorage.getItem(key));if(p?.version===1&&!transient){db={...db,...p};revision=p.revision||0}}catch{failed=true}
if(transient)db.game=start(1,Number(new URLSearchParams(location.search).get('seed'))>>>0)
export function save(force=false){if(transient)return;try{
 const before=JSON.parse(localStorage.getItem(key)||'null')
 if(!force&&before?.revision>revision){toast('另一个标签页更新过进度。已暂停覆盖，请刷新。');return}
 db.revision=revision=Date.now();localStorage.setItem(key,JSON.stringify(db));failed=false
 }catch{toast('浏览器未允许存档，关闭网页前请导出。');failed=true}}
export function mistake(de,zh,why,v=0){
 const item=db.mistakes.find(z=>z.de===de)
 if(item){item.n++;item.due=Date.now();item.pass=0}
 else db.mistakes.push({de,zh,why,v,n:1,pass:0,due:Date.now(),day:db.game.day})
 save()
}
const bytes=n=>crypto.getRandomValues(new Uint8Array(n))
async function derive(pw,salt){
 const encoder=new TextEncoder()
 const k=await crypto.subtle.importKey('raw',encoder.encode(pw),'PBKDF2',false,['deriveKey'])
 return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:350000},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
export function settings(){
 modal('本机存档与迁移','<h3>'+(failed?'未能保存':transient?'试玩模式 · 不写入正式进度':'自动存档已开启')+'</h3><p>第 '+db.game.day+' 天 · '+Object.keys(db.done).length+' 枚纪念章 · '+Object.keys(db.progress2?.skills||{}).length+' 个新主线目标 · '+Object.keys(db.progress2?.lab?.history||{}).length+' 项考场练习 · '+db.mistakes.length+' 条原版错题</p><p class="hint">进度保存在当前浏览器。录音仅在本次练习中回放，离开后丢弃。没有登录、统计或学习记录上传。清理浏览器数据或使用隐私窗口可能丢失进度。</p><hr><h3>在另一台设备继续</h3><p>设一个至少 8 位的迁移口令，导出加密文件。在另一台设备打开本站，输入同一口令后导入。请自己保管口令和文件。</p><input class="field wide" type="password" id="pass" autocomplete="off" placeholder="迁移口令（不保存）"><div class="row task">'+button('export','导出存档')+button('import','导入存档','light')+'</div><input hidden type="file" id="in" accept=".ff30"><div id="importInfo" role="status"></div><hr><p class="hint">这是原创备考游戏。时刻、人物、金额均为剧情设定。听力用预先合成的德语音频，缺少时尝试本机德语语音。仅在你点录音时请求麦克风。建议使用耳机。</p>')
 const info=$('#importInfo'),input=$('#in'),pass=$('#pass')
 const msg=t=>info.textContent=t
 $('[data-act=export]').onclick=async()=>{
 if(pass.value.length<8)return msg('迁移口令至少 8 位。')
 try{let salt=bytes(16),iv=bytes(12),k=await derive(pass.value,salt)
 let encrypted=await crypto.subtle.encrypt({name:'AES-GCM',iv},k,new TextEncoder().encode(JSON.stringify(db)))
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([salt,iv,encrypted]));a.download='Frankfurt-Tag'+db.game.day+'.ff30';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);msg('已生成加密存档。请确认文件已下载。')}catch{msg('此环境无法加密，请通过 HTTPS 打开。')}}
 $('[data-act=import]').onclick=()=>{input.value='';input.click()}
 input.onchange=async()=>{try{
 const file=input.files[0];if(!file||file.size>4000000)throw Error()
 const a=new Uint8Array(await file.arrayBuffer()),k=await derive(pass.value,a.slice(0,16))
 let p=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:a.slice(16,28)},k,a.slice(28))))
 if(p.version!==1||!Number.isInteger(p.game.day)||p.game.day<1||p.game.day>30||!Array.isArray(p.mistakes)||!p.done||!p.learn||!p.game.seed&&p.game.seed!==0)throw Error()
 info.innerHTML='<p>文件进度为第 '+p.game.day+' 天，已完成 '+Object.keys(p.done).length+' 天。确定要覆盖本机进度吗？</p>'+button('replace','确认替换本机存档','danger')
 $('[data-act=replace]').onclick=()=>{const old=db;db=p;transient=false;save(true);if(!failed)location.replace(location.pathname);else db=old}
 }catch{msg('文件损坏、版本不兼容或口令不对。本机进度未改变。')}}
}
