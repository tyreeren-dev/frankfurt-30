// Recognition is deliberately bounded. Only a curated equivalent or one of
// the short polite frames below passes. Other wording can be checked by ear.
import {norm} from '../lingua.js'
const digits=['null','eins','zwei','drei','vier','fuenf','sechs','sieben','acht','neun','zehn','elf','zwoelf','dreizehn','vierzehn','fuenfzehn','sechzehn','siebzehn','achtzehn','neunzehn','zwanzig']
const extra=[
 '',
 'Hi, ich bin Kim.;Mein Name ist Kim. Ich bin neu.;Ich bin Kim und bin neu hier.',
 'Ich hätte gerne zwei Brötchen.;Ich möchte gern zwei Brötchen kaufen.;Ich kaufe zwei Brötchen.;Geben Sie mir zwei Brötchen.;Kann ich zwei Brötchen haben?;Kann ich zwei Brötchen bekommen?;Für mich zwei Brötchen.',
 'Was müssen wir noch kaufen?;Was brauchen wir denn noch?;Was fehlt uns?;Brauchen wir noch etwas?;Was soll ich mitbringen?;Was brauchen wir noch für heute?',
 'Ist die Wohnung noch da?;Ist diese Wohnung noch frei?;Kann man die Wohnung noch mieten?;Ist Ihre Wohnung noch frei?;Haben Sie die Wohnung noch frei?',
 'Wie viele Zimmer hat diese Wohnung?;Wie viele Zimmer hat Ihre Wohnung?;Wie viele Zimmer sind in der Wohnung?;Wie viele Zimmer gibt es in der Wohnung?',
 'Kannst du mir helfen, den Tisch zu tragen?;Hilf mir, den Tisch zu tragen!;Kannst du mir mit dem Tisch helfen?;Könntest du mir mit dem Tisch helfen?;Kannst du mir beim Tragen des Tisches helfen?',
 'Ich wohne im 2. Stock.;Ja, ich wohne im 2. Stock.;Ja, im zweiten.;Im 2. Stock.;Ja, in der zweiten Etage.;Ich wohne in der 2. Etage.',
 'Ich möchte bei Ihnen ein Konto eröffnen.;Ich würde hier gern ein Konto eröffnen.;Ein Konto eröffnen.;Ich möchte hier ein Konto eröffnen.;Ich möchte ein neues Konto eröffnen.',
 'Ich möchte ein Paket verschicken.;Ich würde gern ein Paket verschicken.;Ich möchte dieses Paket schicken.;Kann ich hier ein Paket schicken?;Ich muss ein Paket schicken.',
 'Das Internet zu Hause funktioniert nicht.;Zu Hause habe ich kein Internet.;Ich habe zu Hause kein Internet.;Mein Internet geht nicht mehr.;Mein Internet funktioniert nicht mehr.;Zu Hause funktioniert mein Internet nicht.',
 'Wie komme ich von hier zum Museum?;Wo finde ich das Museum?;Wo geht es zum Museum?;Können Sie mir sagen, wie ich zum Museum komme?;Wie komme ich denn zum Museum?',
 'Haben Sie noch einen Termin für heute?;Gibt es für heute noch einen Termin?;Ist heute noch etwas frei?;Kann ich für heute einen Termin bekommen?;Haben Sie heute einen Termin frei?;Haben Sie heute noch Zeit?',
 'Ich hätte gern ein Fieberthermometer.;Haben Sie hier ein Thermometer?;Haben Sie Thermometer?;Kann ich ein Thermometer haben?;Ich möchte ein Thermometer kaufen.;Ich nehme ein Thermometer.;Ein Fieberthermometer.',
 'Wir möchten einen Tisch für zwei Personen.;Einen Tisch für zwei Leute.;Haben Sie noch einen Tisch für zwei?;Haben Sie für zwei Personen einen Tisch frei?;Wir möchten einen Tisch für zwei.;Haben Sie einen Tisch für zwei frei?;Für zwei Personen, bitte.',
 'Kann ich diese Jacke mal anprobieren?;Kann ich die Jacke mal anprobieren?;Ich würde die Jacke gern anprobieren.;Ich möchte diese Jacke anprobieren.;Darf ich sie anprobieren?',
 'Wann fängt das Treffen an?;Wann haben wir die Besprechung?;Um wie viel Uhr fängt die Besprechung an?;Wann ist das Meeting?;Wann ist das Treffen?;Wann geht die Besprechung los?',
 'Ich hätte nächste Woche gern frei.;Kann ich nächste Woche frei haben?;Darf ich nächste Woche Urlaub nehmen?;Ich möchte nächste Woche Urlaub machen.;Ich möchte nächste Woche frei nehmen.;Ich möchte nächste Woche freinehmen.',
 'Ich will Deutsch lernen. Wann beginnt der Kurs?;Ich möchte Deutsch lernen. Wann ist der Kurs?;Ich möchte Deutsch lernen. Wann beginnt der Deutschkurs?;Wann fängt der Deutschkurs an?;Deutsch lernen. Wann beginnt der Kurs?',
 'Wo sind denn die Kinder?;Wo sind die Kinder gerade?;Wo sind jetzt die Kinder?;Wo sind unsere Kinder?;Wissen Sie, wo die Kinder sind?',
 'Wie sieht er aus?;Wie sieht Ihr Hund denn aus?;Ist Ihr Hund groß oder klein?;Welche Farbe hat der Hund?;Wie groß ist der Hund?',
 'Wie ist das Wetter denn heute?;Wie wird heute das Wetter?;Was für Wetter haben wir heute?;Was für ein Wetter haben wir heute?',
 'Gratuliere zum Geburtstag!;Ich gratuliere dir zum Geburtstag.;Alles Gute!;Zum Geburtstag alles Gute!;Ich wünsche dir einen schönen Geburtstag!',
 'Um wie viel Uhr startet der Film?;Wann geht der Film los?;Wann ist der Film?;Wann fängt denn der Film an?;Um wie viel Uhr läuft der Film?',
 'Ich habe eine Tasche verloren.;Ich vermisse meine Tasche.;Ich kann meine Tasche nicht finden.;Meine Tasche ist verschwunden.',
 'Wo hält dieser Zug?;Wo hält der Zug nach Köln?;Wo hält der Zug noch?;Wo hält dieser Zug an?;Wo fährt der Zug hin und wo hält er?',
 'Ich habe ein Einzelzimmer bei Ihnen reserviert.;Ich habe ein Einzelzimmer bestellt.;Ja, ich habe ein Einzelzimmer gebucht.;Ich habe für heute ein Einzelzimmer reserviert.',
 'Kannst du mir helfen, den Tisch zu decken?;Deckst du den Tisch?;Hilfst du mir beim Tischdecken?;Können wir den Tisch zusammen decken?;Könntest du den Tisch decken?',
 'Ich wohne in Frankfurt. Ich arbeite im Büro.;Ich wohne in Frankfurt und ich arbeite im Büro.;Ich wohne in Frankfurt und arbeite in einem Büro.;Ich arbeite in einem Büro. Ich wohne in Frankfurt.;In Frankfurt wohne ich und ich arbeite im Büro.',
 'Wollen wir zum Fest?;Gehen wir zusammen aufs Fest?;Kommst du mit aufs Fest?;Wollen wir zusammen aufs Fest gehen?;Kommst du mit mir zum Fest?;Möchtest du mit mir zum Fest gehen?;Sollen wir zusammen zum Fest gehen?'
]
export const alternatives=day=>(extra[day-1]||'').split(';').filter(Boolean)
export const plain=t=>norm(t.normalize('NFC'))
 .replace(/^(guten tag|guten morgen|guten abend|hallo|hi|entschuldigung|entschuldigen sie) /,'')
 .replace(/\bgerne\b/g,'gern')
 .replace(/\b(ich moechte|wir moechten) gern /g,'$1 ')
 .split(' ').map(w=>digits.includes(w)?String(digits.indexOf(w)):w).join(' ')
const courteous=x=>{
 const short=x.replace(/^bitte | bitte$/g,'')
  .replace(/^(machen sie|gebt mir|geben sie mir|kann ich|kannst du|koennten sie|koennen sie|haben sie|darf ich|ist|hilf mir|wie komme ich|wann beginnt|moechte ich|kannst du mir|ich moechte|deck|helfen sie mir|koennte ich) bitte /,'$1 ')
  .replace(/ bitte (helfen|aufmachen|zeigen|geben|bringen|bekommen|decken|anprobieren|wiederholen|schreiben|sprechen|haben)$/,' $1')
 return short||x
}
// A known travel task supplies a city. Never infer one from an unrelated prompt.
const destination=t=>t.kind==='talk'&&t.day===1?t.pieces[1][0]:t.kind==='move'?t.destination:''
const greeting=/^(hallo|hi|guten tag|guten morgen|guten abend|entschuldigung|entschuldigen sie|morgen|moin|servus)$/
export function accepts(t,attempt){
 const x=plain(attempt)
 if(!x)return false
 const values=[t.answer,...t.alt,...(t.kind==='talk'?alternatives(t.day):[])]
 const ok=values.some(y=>{
  const v=plain(y)
  if(v===x)return true
  if((t.kind==='talk'||t.kind==='move')&&x.split(' ').filter(w=>w==='bitte').length<2){
   return courteous(x)===courteous(v)
  }
  if(t.kind==='reply'||t.kind==='move'){
   const w=x.replace(/^bitte | bitte$/g,'')
   return !!w&&w===v
  }
  return false
 })
 if(ok)return true
 const place=destination(t)
 if(!place)return false
 const dest='(?:von frankfurt )?nach '+norm(place)
 const ticket='(?:eine (?:fahrkarte|karte)|ein ticket|einen fahrschein|einmal|1 mal)'
 const pattern=[
  '(?:(?:ich (?:moechte|haette gern|brauche|nehme|will)|fuer mich|geben sie mir) )?'+ticket+' '+dest,
  'ich (?:moechte|will|muss) '+ticket+' '+dest+' (?:kaufen|haben|bekommen)',
  '(?:kann|koennte) ich '+ticket+' '+dest+' (?:haben|bekommen|kaufen)',
  '(?:ich (?:moechte|will|muss) |einfach |nur )?'+dest+'(?: fahren)?',
  'ich (?:fahre|reise) '+dest,
  'ich (?:moechte|muss|will|wuerde gern) (?:mit dem zug )?'+dest+' (?:fahren|reisen)',
  '(?:bringen|fahren) sie mich (?:bitte )?'+dest,
  '(?:koennen|koennten) sie mich (?:bitte )?'+dest+' (?:bringen|fahren)'
 ]
 if((x.match(/\bbitte\b/g)||[]).length>1)return false
 return new RegExp('^(?:'+pattern.join('|')+')$').test(courteous(x))
}
// Only record a specific misconception with evidence. Unrelated words or a
// greeting are still an incomplete request, but do not reverse a route.
const cityNames=/\b(mainz|hanau|wiesbaden|frankfurt|koeln|berlin|bonn|dresden|muenchen|hamburg|stuttgart|leipzig|duesseldorf|dortmund|bremen|aachen|freiburg|ulm|wien|basel|zuerich|bern|graz|paris|london)\b/g
export function wrongDestination(t,value=''){
 const target=destination(t)
 if(!target||!value)return false
 const city=plain(target),x=plain(value)
 const cited=x.match(cityNames)||[]
 const routes=Array.from(x.matchAll(/\b(?:nach|zum|zu|in) ([a-z]+)\b/g),m=>m[1])
 if(routes.some(word=>cited.includes(word)&&word!==city))return true
 return cited.length>0&&!cited.includes(city)
}
export function directionTags(t,value=''){
 if(t.kind!=='talk'||t.day!==1||!value.trim())return []
 if(accepts(t,value))return ['K1:follow']
 const x=plain(value)
 if(/\b(nicht|kein|keine|keinen|oder|statt|sondern|nie)\b/.test(x))return []
 const places=x.match(cityNames)||[]
 if(!places.length)return []
 if(wrongDestination(t,value)||(/\b(von|aus)\b/.test(x)&&!/\bnach\b/.test(x)))return ['K1:violate']
 return []
}
// Give one specific repair, without storing the learner's sentence in the review log.
const diagnose=(tag,text)=>({tag,text})
const tokens=s=>s.split(' ').filter(Boolean)
const sorted=s=>tokens(s).sort().join(' ')
const shortEdit=(a,b)=>{
 if(a===b||a.length<3||Math.abs(a.length-b.length)>1)return false
 if(a.length===b.length){
  const diff=[...a].flatMap((x,i)=>x===b[i]?[]:[i])
  if(diff.length===1)return true
  const [i,j]=diff
  return diff.length===2&&j===i+1&&a[i]===b[j]&&a[j]===b[i]
 }
 if(a.length>b.length)[a,b]=[b,a]
 return [...b].some((_,j)=>a===b.slice(0,j)+b.slice(j+1))
}
export function repair(t,value){
 const x=plain(value),target=plain(t.answer)
 const all=[target,...t.alt.map(plain)]
 const de=' '+x+' '
 if(destination(t)){
  const city=plain(destination(t))
  if(greeting.test(x))return diagnose('补上目的地','招呼打好了。再说要去哪里，试试 nach 加城市名。')
  if(/\b(von|aus)\b/.test(x)&&!/\bnach\b/.test(x))return diagnose('来处与去向','von 或 aus 引出来处。问 Wohin 时，要说你想去的城市。')
  if(wrongDestination(t,value))return diagnose('目的地','有一个地名和约定不同。再看一眼刚才的目的地。')
  if(x===city||x===city+' bitte')return diagnose('去向介词','城市选对了。试着在它前面加上表示去向的那个小词。')
 }
 if(t.decoy&&de.includes(' '+plain(t.decoy[0])+' ')){
  return diagnose('容易混的词','你用了 '+t.decoy[0]+'（'+t.decoy[1]+'）。'+t.tip)
 }
 if(all.some(y=>sorted(x)===sorted(y)))return diagnose('词序',/\?$/.test(t.answer)?'词都找齐了。先看有没有疑问词，再找变位动词该放在哪儿。':'词都找齐了。先把变位动词和主语的位置理顺。')
 if(/\b(nicht|kein|keine|keinen|keinem|keiner|nie)\b/.test(x)&&all.every(y=>!/\b(nicht|kein|keine|keinen|keinem|keiner|nie)\b/.test(y)))return diagnose('否定','你加了否定。对方要执行的动作会不会刚好反过来？')
 for(const line of all){
  const a=tokens(x),b=tokens(line)
  if(a.length===b.length){
   const changed=b.flatMap((w,i)=>w===a[i]?[]:[i])
   if(changed.length!==1)continue
   const i=changed[0],w=b[i]
   if(/^(der|die|das|den|dem|ein|eine|einen|einem|einer|mein|meine|meinen|mir|mich)$/.test(w))
    return diagnose('冠词和格','检查第 '+(i+1)+' 个词。先看名词或代词在句子里做什么，再选词尾。')
   if(shortEdit(a[i],w))return diagnose('拼写','第 '+(i+1)+' 个词和参考写法只差一点。检查字母和词尾，ä、ö、ü 也能写成 ae、oe、ue。')
  }
  if(a.length===b.length-1){
   const j=b.findIndex((_,i)=>b.filter((_,j)=>i!==j).join(' ')===x)
   if(j===-1)continue
   const w=b[j]
   if(/^(an|auf|aus|ab|zu|mit|ein|zurueck)$/.test(w)&&j===b.length-1)return diagnose('可分动词','动词还有一小段要放在句尾。想一想它完整的原形。')
   if(/^(ein|eine|einen|den|der|die|das|meine|mein|meinen)$/.test(w))return diagnose('冠词','名词前还缺一个词。先想说的是哪一个，再看它的性和格。')
   if(/^(bin|bist|ist|sind|haben|hat|habe|kann|kannst)$/.test(w))return diagnose('变位动词','还缺一个变位动词。先确定是谁，再想动词的位置。')
  }
 }
 return diagnose('核对表达','还有别的说法。先对照示范核对意思，或自己改一次。')
}
