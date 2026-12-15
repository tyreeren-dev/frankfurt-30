// Recognition of one local utterance. Only the static runtime and model
// are downloaded. Audio and transcripts never enter URLs or persistent storage.
const rate = 16000
const modelUrl = new URL('./de-0.15.tar.gz', import.meta.url)
const demoFolder = new URL('../audio/', import.meta.url)
let loading, engine, idle, busy = false
function release(){
  clearTimeout(idle)
  engine?.worker?.terminate()
  engine = loading = null
}
function say(fn, message){
  if(typeof fn==='function')try{fn(message)}catch{}
}
async function load(report){
  if(loading && engine?.ready)return engine
  report('加载本机识别组件…')
  await import('./vosk.js')
  if(!globalThis.Vosk?.Model || modelUrl.origin!==location.origin)throw Error('本机识别组件不可用')
  report('读取德语模型，首次约 47 MB…')
  const m=engine=new globalThis.Vosk.Model(modelUrl.href,-2)
  loading=new Promise((resolve,reject)=>{
    let timer
    function done(ok){
      clearTimeout(timer)
      m.removeEventListener('progress',progress)
      m.removeEventListener('load',ready)
      m.removeEventListener('error',fail)
      m.worker.removeEventListener('error',fail)
      if(ok)resolve(m)
      else reject(Error('模型未就绪，请检查网络和可用内存后重试'))
    }
    function ready(e){done(e.detail?.result===true)}
    function fail(){done(false)}
    function arm(){
      clearTimeout(timer)
      timer=setTimeout(fail,90000)
    }
    function progress(e){
      arm()
      const {loaded,total,unpack}=e.detail
      if(unpack)report('正在本机展开德语模型…')
      else if(total>0)report('下载德语模型 '+Math.min(100,Math.floor(100*loaded/total))+'%')
      else if(loaded>0)report('下载德语模型 '+Math.floor(loaded/1000000)+' MB')
    }
    arm()
    m.addEventListener('progress',progress)
    m.addEventListener('load',ready)
    m.addEventListener('error',fail)
    m.worker.addEventListener('error',fail)
  })
  return loading
}
async function samples(src){
  let bytes
  if(src instanceof Blob)bytes=await src.arrayBuffer()
  else{
    // Blob URLs belong to this page. Also allow packaged example MP3s only.
    const u=new URL(String(src),document.baseURI)
    const clip=u.href.startsWith(demoFolder.href)&&/^[a-f0-9]{14}\.mp3$/.test(u.href.slice(demoFolder.href.length))
    if(u.origin!==location.origin||(!(u.protocol==='blob:')&&!clip)||u.search||u.hash)throw Error('仅支持当前页面的本机录音')
    const response=await fetch(u,{credentials:'omit',redirect:'error',referrerPolicy:'no-referrer'})
    if(!response.ok)throw Error('录音已过期，请重新录制')
    bytes=await response.arrayBuffer()
  }
  if(!bytes.byteLength||bytes.byteLength>10*1024*1024)throw Error('请录制一小段德语')
  const offline=new OfflineAudioContext(1,1,rate)
  const data=await offline.decodeAudioData(bytes)
  if(data.duration>90)throw Error('请把录音控制在 90 秒以内')
  const out=new Float32Array(data.length)
  for(let k=0;k<data.numberOfChannels;k++){
    const channel=data.getChannelData(k)
    for(let i=0;i<out.length;i++)out[i]+=channel[i]/data.numberOfChannels
  }
  let peak=0
  for(const sample of out)peak=Math.max(peak,Math.abs(sample))
  if(peak<.002)return null
  const factor=Math.min(5,.6/peak)
  if(factor>1)for(let i=0;i<out.length;i++)out[i]*=factor
  return out
}
function transcribe(model,audio,report){
  const rec=new model.KaldiRecognizer(rate)
  // Each posted PCM block yields one partial or final event. A separate
  // flush yields the last final event, even without trailing silence.
  const size=rate, blocks=Math.ceil(audio.length/size)
  return new Promise((resolve,reject)=>{
    const phrases=[]
    let replies=0,ended=false
    const timeout=setTimeout(fail,90000)
    function finish(ok){
      if(ended)return
      ended=true
      clearTimeout(timeout)
      model.worker.removeEventListener('error',fail)
      try{rec.remove()}catch{}
      if(ok)resolve(phrases.join(' ').replace(/\s+/gu,' ').trim())
      else reject(Error('无法在本机识别，请重新录制短句'))
    }
    function fail(){finish(false)}
    function receive(message){
      if(ended)return
      if(message.event==='result'&&message.result?.text)phrases.push(message.result.text)
      replies++
      if(replies===blocks+1)finish(true)
      else if(blocks>3)report('本机转写 '+Math.round(replies/(blocks+1)*100)+'%')
    }
    model.worker.addEventListener('error',fail)
    rec.on('error',fail)
    rec.on('result',receive)
    rec.on('partialresult',receive)
    try{
      for(let pos=0;pos<audio.length;pos+=size)rec.acceptWaveformFloat(audio.subarray(pos,pos+size),rate)
      rec.retrieveFinalResult()
    }catch{fail()}
  })
}
export async function recognize(blobUrl,onProgress){
  if(busy)throw Error('请等上一句转写完成')
  if(!globalThis.WebAssembly||!globalThis.Worker||!globalThis.OfflineAudioContext)throw Error('此浏览器不支持本机转写')
  busy=true
  clearTimeout(idle)
  const report=t=>say(onProgress,t)
  try{
    report('读取本机录音…')
    const pcm=await samples(blobUrl)
    if(!pcm)return ''
    try{
      const model=await load(report)
      report('正在本机识别德语…')
      const result=await transcribe(model,pcm,report)
      report(result?'本机转写完成':'未听清，请再说一遍')
      return result
    }catch(error){release();throw error}
  }catch(error){
    if(error instanceof Error&&/[\u4e00-\u9fff]/.test(error.message))throw error
    throw Error('此设备暂时无法转写，可以回听录音后手动输入')
  }finally{
    busy=false
    if(engine)idle=setTimeout(release,180000)
  }
}
