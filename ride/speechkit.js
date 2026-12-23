// Sense groups keep the number, its unit, the negation and its scope together.
// Each part is its own recording. The full line plays independently.
const cuts=[
 'Guten Morgen!|Heute fahren wir|nach *.',
 'Wir fahren heute nach *,|nicht nach *.',
 'Wir fahren heute nicht nach *,|sondern nach *.',
 'Der Zug fährt heute|von Gleis * ab.',
 'Bitte gehen Sie|zu Gleis *.',
 'Nimm bitte den Schlüssel|und das Handy mit.',
 'Nimm bitte den Stift|und das Buch mit.',
 'Das kostet|zwei Euro vierzig.',
 'Das macht|drei Euro zehn.',
 'Zuerst die Küche,|dann das Bad|und zum Schluss das Schlafzimmer.',
 'Erst das Bad,|dann das Wohnzimmer|und zuletzt die Küche.',
 'Wir sehen zuerst das Wohnzimmer.|Dann die Küche|und danach das Bad.',
 'Nicht ins Bad!|Erst in den Flur,|dann in die Küche|und zuletzt ins Schlafzimmer.',
 'Der Tisch kommt ins Wohnzimmer.|Die Lampe bitte ins Bad|und den Stuhl in die Küche.',
 'Das Sofa in den Flur, bitte.|Den Stuhl nicht ins Bad,|ins Wohnzimmer!|Dann die Lampe in die Küche.',
 'Am Samstag|um halb vier|am Nachmittag passt es mir.',
 'Kommen Sie am Sonntag|um Viertel nach zwei|am Nachmittag.',
 'Um drei bin ich noch bei der Arbeit.|Passt es am Nachmittag|um Viertel vor fünf?',
 'Kommen Sie am Sonntag|um halb sechs am Nachmittag.|Um sechs gibt es Kuchen.',
 'Schalter fünfzehn, bitte.|Ich wiederhole:|Nummer achtunddreißig an Schalter fünfzehn.',
 'Meine Postleitzahl ist|eins null vier|null fünf.',
 'Schreib bitte|eins null eins|eins sieben|auf das Paket.',
 'Meine Hausnummer ist drei.|Die Postleitzahl ist|eins null zwei|vier drei.',
 'Die Postleitzahl ist|eins null sechs|zwei drei.|Hausnummer acht, nicht achtzehn.',
 'Ich rufe|um Viertel vor zehn|noch einmal an.',
 'Ich rufe Sie heute|um halb zwölf an.',
 'Heute Vormittag kann ich nicht.|Ich rufe um Viertel nach drei|am Nachmittag an.',
 'Ich rufe Sie um halb neun|am Morgen an.|Um neun muss ich schon weg.',
 'Gehen Sie geradeaus,|dann links|und dann rechts.',
 'Erst rechts,|dann geradeaus|und an der Ecke links.',
 'Gehen Sie nach links.|Dann geradeaus|und am Café rechts.',
 'Das kostet|neun Euro fünfzig.',
 'Heute kostet es nur|sieben Euro achtzig.',
 'Eine Suppe und einen Salat, bitte.|Kein Fleisch.',
 'Ich nehme den Fisch und das Gemüse,|aber keinen Reis.',
 'Ich möchte keinen Salat.|Für mich Fisch mit Reis, bitte.',
 'Die Suppe und das Gemüse, bitte.|Den Fisch möchte ich heute nicht.',
 'Bring mir bitte die blaue Jacke|in Größe vierzig.',
 'Ich brauche die schwarze Jacke|in Größe achtunddreißig.',
 'Ich nehme die blaue Jacke|in Größe achtunddreißig.|Vierzig ist zu groß.',
 'Sie können am Donnerstag|und am Freitag freinehmen.',
 'Der Abendkurs beginnt|um sechs Uhr dreißig.',
 'Ihr Kurs beginnt abends|um Viertel vor acht.',
 'Er braucht sein Heft,|einen Bleistift|und ein Buch.',
 'Bitte die Tasche,|das Heft und die Flasche|nicht vergessen.',
 'Das Buch ist schon da.|Bitte die Flasche,|den Bleistift und die Tasche mitbringen.',
 'Er braucht die Tasche,|sein Buch und das Heft.|Den Bleistift habe ich.',
 'Bitte bring die Gläser|und den Kuchen.',
 'Wir brauchen noch|Teller und Gabeln.',
 'In der Tasche sind|ein Handy und eine Uhr.',
 'Ich sehe einen Schlüssel|und eine Brille.',
 'Zuerst Mainz,|dann Koblenz|und zuletzt Köln.',
 'Erst zum Flughafen,|dann nach Siegburg|und weiter nach Köln.',
 'Heute nicht über Mainz!|Zum Flughafen,|dann nach Bonn|und weiter nach Köln.',
 'Im zweiten Stock.|Zimmer zweihundertvierzig, bitte.',
 'Für Oma Tee,|für mich Wasser|und für Anna Saft.',
 'Anna möchte Wasser,|ich nehme Kaffee|und Oma trinkt Tee.',
 'Zuerst Saft für Anna,|dann Tee für mich|und zuletzt Wasser für Oma.',
 'Nächste Woche am Montag|um halb elf vormittags.',
 'Am Brunnen links,|dann geradeaus|und beim Café rechts.',
 'Erst geradeaus,|dann am Markt rechts|und zum Schluss links.',
 'Geht nach rechts,|dann geradeaus.|An der Bank links, bitte.'
]
const index=new Map(cuts.map(line=>[line.replaceAll('|',' '),line.split('|')]))
const pattern=/\b(Mainz|Wiesbaden|Hanau|vier|sechs|acht)\b/g
export function segments(t){
 const line=t.de
 const standard=index.get(line)
 if(standard)return standard
 if(t.format==='ticket'||t.format==='platform'){
  let i=0
  const dynamic=index.get(line.replace(pattern,'*'))
  const values=line.match(pattern)
  if(dynamic)return dynamic.map(x=>x.replaceAll('*',()=>values[i++]))
 }
 return line.split(/(?<=[.!?,]) (?!bitte[.!?])/)
}

// Which recording(s) actually carry the requested information? One-based
// positions correspond to the four variants of the daily action. Shown only
// after a decision, never as input to the quiz or to the choice order.
const clues=[
 ['有效站台','2 2 2 1'],['随身物品','12 12 2 1'],['应付总额','2 2 2 1'],['要买和已有','2 2 2 1'],['含杂费房租','2 2 1 2'],
 ['参观顺序','123 123 123 234'],['搬入的房间','123 123 123 134'],['到访时刻','23 23 23 2'],['柜台与排队号','2 2 13 3'],['五位邮编','23 23 34 23'],
 ['回电时刻','2 2 23 12'],['路线顺序','123 123 123 123'],['有效预约','2 2 1 2'],['今天的价钱','2 2 2 1'],['点了哪些菜','1 1 2 1'],
 ['颜色与尺码','12 12 2 12'],['会议室','2 2 1 2'],['哪两天有空','2 12 1 2'],['晚课开课时间','12 12 1 2'],['要带的物品','123 123 23 12'],
 ['大小与颜色','1 1 2 1'],['出门带什么','2 2 3 1'],['该带的东西','12 2 2 1'],['正片开场','2 1 1 1'],['找到的物品','2 12 1 2'],
 ['途经站的顺序','123 123 123 234'],['房号与楼层','2 2 1 2'],['饮料的顺序','123 123 124 123'],['面谈开始时刻','1 2 1 2'],['穿过市集','123 123 123 134']
]
export function keyParts(t,day,index=0){
 const split=segments(t)
 const [name,seq]=t.format==='ticket'?['目的地',t.reversed?'2':split.length===3?'3':'1']:clues[day-1]
 const at=seq.split(' ')[index]||seq.split(' ')[0]
 const keys=[...at].map(x=>Number(x)-1)
 return {name,keys,split}
}
