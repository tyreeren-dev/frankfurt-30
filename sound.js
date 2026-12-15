import {voices} from './voices.js'
const audio=new Audio()
let muted=false,ctx,finish,live,media,oldUrl,choose=0
export function silence(b){muted=b;if(b)stop()}
export function stop(){choose++;audio.pause();if(live)window.speechSynthesis?.cancel();finish?.(false)}
export function chime(ok=true){
 if(muted)return
 try{ctx??=new AudioContext();if(ctx.state==='suspended')ctx.resume()
 ;(ok?[523,659,784]:[349,293]).forEach((n,i)=>{const a=ctx.createOscillator(),v=ctx.createGain(),t=ctx.currentTime+i*.075;a.type='sine';a.frequency.value=n;v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(.055,t+.025);v.gain.exponentialRampToValueAtTime(.0001,t+.32);a.connect(v);v.connect(ctx.destination);a.start(t);a.stop(t+.34)})}catch{}
}
export function speak(t,v=0,rate=1,button=null){
 stop();if(muted||!t)return Promise.resolve(false)
 let id=choose
 return new Promise(res=>{
 const done=ok=>{if(finish!==done)return;finish=null;clearTimeout(timer);button?.classList.remove('playing');live=null;audio.onended=audio.onerror=null;res(ok)}
 finish=done;let timer=setTimeout(()=>done(false),Math.max(18000,t.length*190))
 button?.classList.add('playing')
 function fallback(){
 if(id!==choose||finish!==done)return
 audio.onerror=null
 const synth=window.speechSynthesis
 if(!synth)return done(false)
 let list=synth.getVoices().filter(z=>z.lang.startsWith('de')&&z.localService)
 if(!list.length)return done(false)
 const u=live=new SpeechSynthesisUtterance(t);u.lang='de-DE';u.voice=list[v%list.length];u.rate=rate*.93;u.onend=()=>done(true);u.onerror=()=>done(false);synth.speak(u)
 }
 const file=voices[v+t]||voices['0'+t]
 if(file||t.startsWith('blob:')){audio.src=file?'audio/'+file+'.mp3':t;audio.playbackRate=rate;audio.onended=()=>done(true);audio.onerror=fallback;audio.play().catch(fallback)}else fallback()
 })
}
window.speechSynthesis?.getVoices()
export function endMic(){if(media?.state==='recording'){media.onstop=null;media.stop()}media?.stream?.getTracks().forEach(t=>t.stop());media=null;if(oldUrl)URL.revokeObjectURL(oldUrl);oldUrl=null}
export async function recorder(btn,ready,notify){
 if(media?.state==='recording'){media.stop();return}
 if(muted)return notify('静音中，可用输入框或词块练习。')
 stop();endMic()
 try{
 let stream=await navigator.mediaDevices.getUserMedia({audio:true})
 if(!btn.isConnected||muted){stream.getTracks().forEach(t=>t.stop());return}
 const rec=media=new MediaRecorder(stream),pieces=[],label=btn.innerHTML
 rec.ondataavailable=e=>pieces.push(e.data)
 rec.onstop=()=>{stream.getTracks().forEach(t=>t.stop());if(rec!==media)return;btn.innerHTML=label;ready(oldUrl=URL.createObjectURL(new Blob(pieces,{type:rec.mimeType})))}
 rec.start();btn.textContent='■ 停止录音';setTimeout(()=>{if(rec.state==='recording')rec.stop()},30000)
 }catch{endMic();notify('麦克风不可用。可直接用词块或键盘回答。')}
}
