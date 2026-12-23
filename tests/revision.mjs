// Static distribution. The source modules and the unbundled test harness
// remain usable. The optional speech recognizer must always stay lazy.
import {readdirSync,readFileSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
import {join} from 'node:path'
const base=fileURLToPath(new URL('../',import.meta.url))
const read=s=>readFileSync(join(base,s))
const sha=s=>createHash('sha256').update(s).digest('hex')
const version=s=>sha(read(s)).slice(0,12)
const output='frankfurt.js'
const imports={}
for(const dir of ['','exam/','ride/']){
 for(const name of readdirSync(join(base,dir)).sort()){
  if(!name.endsWith('.js')||!dir&&['main.js',output].includes(name))continue
  const path=dir+name
  imports['./'+path]='./'+path+'?v='+version(path)
 }
}
const write=process.argv.includes('--write')
const localePath='i18n/zh-CN.json'
const stamp=sha(['tests/revision.mjs','main.js',localePath,...Object.keys(imports)].map(path=>path+' '+sha(read(path))).join('\n'))
const banner='// Built from '+stamp+' via node tests/revision.mjs --write.'
if(write){
 const {build,version:engine}=await import('esbuild')
 if(engine!=='0.28.2')throw Error('Use esbuild@0.28.2 to regenerate the static page')
 const code=read('main.js').toString()
 const loader="await fetch('./i18n/zh-CN.json').then(r=>r.json()).catch(()=>null)"
 if(!code.includes(loader))throw Error('Check locale loader in main.js')
 const bundle=await build({
  absWorkingDir:base,
  stdin:{contents:code.replace(loader,()=>JSON.stringify(JSON.parse(read(localePath)))),resolveDir:base,sourcefile:'main.js',loader:'js'},
  banner:{js:banner},bundle:true,write:false,format:'esm',target:'es2020',charset:'utf8',minify:true,legalComments:'eof',metafile:true,
  plugins:[{name:'optional-speech',setup(b){
   b.onResolve({filter:/\/asr\/asr\.js$/},()=>({path:'./asr/asr.js',external:true}))
  }}]
 })
 const parts=Object.values(bundle.metafile.outputs).flatMap(o=>o.imports)
 if(bundle.outputFiles.length!==1||!parts.length||parts.some(e=>!e.external||e.path!=='./asr/asr.js'||e.kind!=='dynamic-import'))
  throw Error('Unexpected module dependency at startup')
 writeFileSync(join(base,output),bundle.outputFiles[0].contents)
}
if(!read(output).toString().startsWith(banner+'\n'))throw Error('Source changed. Run node tests/revision.mjs --write')
const map=JSON.stringify({imports},null,1)
const csp="'sha256-"+createHash('sha256').update(map).digest('base64')+"'"
let html=read('index.html').toString()
const original=html
const old=html.match(/<script type="importmap">([\s\S]*?)<\/script>\n/)
if(old){
 const prev="'sha256-"+createHash('sha256').update(old[1]).digest('base64')+"'"
 html=html.replace(' '+prev,'').replace(old[0],'')
}
html=html.replace('script-src \'self\'','script-src \'self\' '+csp)
 .replace('<script type="module"','<script type="importmap">'+map+'</script>\n<script type="module"')
 .replace(/(href|src)="(frankfurt\.js|style\.css|exam\/exam\.css|ride\/ride\.css)(\?v=[^"]+)?"/g,
    (_,kind,path)=>kind+'="'+path+'?v='+version(path)+'"')
if(!html.includes('<script type="module" src="'+output+'?v='+version(output)+'"'))throw Error('Missing distribution script')
if(write)writeFileSync(join(base,'index.html'),html)
else if(html!==original)throw Error('Update asset references with node tests/revision.mjs --write')
const companionPath='partner/index.html'
const oldCompanion=read(companionPath).toString('utf8')
const companion=oldCompanion.replace(/(href|src)="(practice\.css|session\.js|guest\.svg)(\?v=[^"]+)?"/g,
 (_,attr,path)=>attr+'="'+path+'?v='+version('partner/'+path)+'"')
if(write)writeFileSync(join(base,companionPath),companion)
else if(companion!==oldCompanion)throw Error('Refresh the companion links with node tests/revision.mjs --write')
for(const file of ['partner/cards.pdf','partner/session.mp3','art/bahnhof.webp','art/city.webp','art/town.webp']){
 const bytes=read(file)
 if(bytes.length<30000)throw Error('Missing or incomplete asset '+file)
}
console.log('Checked',Object.keys(imports).length,'source modules, styles, companion and one bundled entry script.')
