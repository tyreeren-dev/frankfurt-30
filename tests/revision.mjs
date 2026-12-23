// Refresh the browser import map after editing modules. No dependencies or
// bundled output. Original relative paths still work on older browsers.
import {readdirSync,readFileSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
import {join} from 'node:path'
const base=fileURLToPath(new URL('../',import.meta.url))
const read=s=>readFileSync(join(base,s))
const version=s=>createHash('sha256').update(read(s)).digest('hex').slice(0,12)
const imports={}
for(const dir of ['','exam/','ride/']){
 for(const name of readdirSync(join(base,dir)).sort()){
  if(!name.endsWith('.js')||name==='main.js'&&!dir)continue
  const path=dir+name
  imports['./'+path]='./'+path+'?v='+version(path)
 }
}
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
 .replace(/(href|src)="(main\.js|style\.css|exam\/exam\.css|ride\/ride\.css)(\?v=[^"]+)?"/g,
    (_,kind,path)=>kind+'="'+path+'?v='+version(path)+'"')
if(process.argv.includes('--write'))writeFileSync(join(base,'index.html'),html)
else if(html!==original)throw Error('Update asset references with node tests/revision.mjs --write')
console.log('Checked',Object.keys(imports).length,'module references, styles and entry script.')
