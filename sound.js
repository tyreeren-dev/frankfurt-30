import {voices} from './voices.js'
const audio=new Audio()
let muted=false,ctx,master,mediaNode,finish,live,media,oldUrl,choose=0,requestId=0,counter=0
export function silence(b){
 muted=b
 if(b)stop()
 if(master)master.gain.value=b?0:.94
}
export function stop(){choose++;audio.pause();if(live)window.speechSynthesis?.cancel();finish?.(false)}
function mixer(){
 if(muted||!window.AudioContext)return false
 try{
  if(!ctx){
   ctx=new AudioContext({sampleRate:48000})
   master=ctx.createGain();master.gain.value=.94;master.connect(ctx.destination)
  }
  if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume().catch(()=>{})
  return true
 }catch{return false}
}
// A short, quiet click ends before the first consonant in the recorded dialogue.
const tones={
 Lea:[[732],.075,.017],agency:[[620,825],.09,.018],platform:[[655,981],.09,.018],
 arrival:[[523,659,784],.32,.055],correction:[[393,349],.21,.044],
 'next-service':[[349,293,261],.28,.045],'new-ticket':[[659,845],.10,.02],retry:[[495,620],.095,.019]
}
export function cue(name,show=true){
 const box=show?document.querySelector('#dock'):null
 const occurrence='scene-'+(++counter)
 if(box)box.setAttribute('data-ga-audio-occurrence',occurrence)
 if(!mixer())return
 const [notes,len,level]=tones[name]||tones.agency
 try{
  const bus=ctx.createGain(),start=ctx.currentTime+.012,gap=len<.15?.036:.075
  bus.connect(master)
  notes.forEach((n,i)=>{
   const a=ctx.createOscillator(),v=ctx.createGain(),t=start+i*gap
   a.type='sine';a.frequency.value=n;v.gain.setValueAtTime(.0001,t)
   v.gain.exponentialRampToValueAtTime(level,t+.014);v.gain.exponentialRampToValueAtTime(.0001,t+len)
   a.connect(v);v.connect(bus);a.start(t);a.stop(t+len+.02)
   a.onended=()=>{a.disconnect();v.disconnect();if(i===notes.length-1)bus.disconnect(master)}
  })
  window.__GA_AUDIO_PROBE__?.observeStinger?.(name,bus,start,start+len+gap*(notes.length-1),{role:'station',occurrence})
 }catch{}
}
export function chime(ok=true){cue(ok?'arrival':'correction',false)}
// Street greetings must never cut off a task, an example or a recording.
export function availableToChat(){
 return !finish&&!live&&(!media||media.state==='inactive')
}
export function speak(t,v=0,rate=1,button=null){
 stop();if(muted||!t)return Promise.resolve(false)
 let id=choose
 // Keep direct HTML playback when a browser does not offer a running audio graph.
 if(mixer()&&ctx.state==='running'&&!mediaNode){try{mediaNode=ctx.createMediaElementSource(audio);mediaNode.connect(master)}catch{}}
 return new Promise(res=>{
 const done=ok=>{if(finish!==done)return;finish=null;clearTimeout(timer);button?.classList.remove('playing');live=null;audio.onended=audio.onerror=null;res(ok)}
 finish=done;let timer=setTimeout(()=>done(false),Math.max(18000,t.length*190))
 button?.classList.add('playing')
 function fallback(){
 if(id!==choose||finish!==done)return
 audio.onerror=null
 if(t.startsWith('blob:'))return done(false)
 if(live)return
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
export function endMic(){requestId++;if(media?.state==='recording'){media.onstop=null;media.stop()}media?.stream?.getTracks().forEach(t=>t.stop());media=null;if(oldUrl)URL.revokeObjectURL(oldUrl);oldUrl=null}
export async function recorder(btn,ready,notify){
 if(media?.state==='recording'){media.stop();return}
 if(muted)return notify('静音中，可用输入框或词块练习。')
 stop();endMic()
 const req=requestId
 let stream
 try{
 stream=await navigator.mediaDevices.getUserMedia({audio:true})
 if(req!==requestId||!btn.isConnected||muted){stream.getTracks().forEach(t=>t.stop());return}
 const rec=media=new MediaRecorder(stream),pieces=[],label=btn.innerHTML
 rec.ondataavailable=e=>pieces.push(e.data)
 rec.onstop=()=>{stream.getTracks().forEach(t=>t.stop());if(rec!==media)return;btn.innerHTML=label;ready(oldUrl=URL.createObjectURL(new Blob(pieces,{type:rec.mimeType})))}
 rec.start();btn.textContent='■ 停止录音';setTimeout(()=>{if(rec.state==='recording')rec.stop()},30000)
 }catch{stream?.getTracks().forEach(t=>t.stop());if(req!==requestId)return;endMic();notify('麦克风不可用。可直接用词块或键盘回答。')}
}
