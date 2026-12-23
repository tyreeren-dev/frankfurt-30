// Original minimal contrasts for the service desk. The examples are personal
// memory aids, not a claim about an official German spelling alphabet.
const mnemonic='Apfel Buch Computer Danke Essen Frau Garten Haus Insel Jahr Kind Lampe Milch Name Oma Post Qualität Reise Sonne Tisch Urlaub Vater Wasser Taxi Baby Zug Äpfel Öl Übung Straße'.split(' ')
export const letters=Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜß').map((letter,i)=>({
 letter,word:mnemonic[i],line:letter==='ß'?'Eszett. Wie in Straße.':letter==='X'?'X. Wie in Taxi.':letter==='Y'?'Ypsilon. Wie in Baby.':letter+' wie '+mnemonic[i]+'.',
 say:['Ah.','Beh.','Zeh.','Deh.','Eh.','Eff.','Geh.','Ha.','Ih.','Jott.','Ka.','Ell.','Em.','En.','Oh.','Peh.','Kuh.','Er.','Ess.','Teh.','Uh.','Fau.','Weh.','Iks.','Ypsilon.','Zett.','Äh.','Öh.','Üh.','Eszett.'][i]
}))
export const topics=[
 ['听清姓名','Buchstabieren','先辨出第一个字母，再比对姓里的元音。卡片上的字母可以逐个听。'],
 ['十几和几十','Zahlen','先听结尾。-zehn 是十几，-zig 或 -ßig 是整十。两位数里听见 und，先把个位放在右边。'],
 ['钟点和预约','Uhrzeit','先找整点。vor 往前减，nach 往后加，halb vier 就是距离四点还差半小时。'],
 ['今天付多少','Preise','先按 Euro 分成两格。前面是欧元，后面是欧分。听清还要付的金额。'],
 ['号码和地址','Nummern','号码先按位记，听清要填的是手机、房号还是邮编。双写和零都要保留。'],
 ['哪一天','Datum','星期、日期、月份分别听。am 常引出哪一天，ab 表示从那时开始。']
]
const bank=`
姓氏，查客人名牌。|Mein Name ist Meier. Ich buchstabiere: M, E, I, E, R.|Meier|Meyer|第三个字母是 I。Meyer 的第三个字母是 Y。
查找名字。|Ich heiße Eva. E, V, A.|Eva|Ewa|V 的字母名听起来接近“fau”，W 的字母名是“weh”。
登记姓名。|Mein Name ist Karl. K, A, R, L.|Karl|Carl|K 的字母名是“ka”，C 的字母名是“zeh”。
姓氏中间是哪个元音？|Schulz. S, C, H, U, L, Z.|Schulz|Schülz|普通 U 和圆唇的 Ü 听感不同。这里拼的是 U。
写下姓氏。|Roth. R, O, T, H.|Roth|Rot|听最后有没有 H，德语 H 的字母名是“ha”。
写下名字。|Ich heiße Jan. J, A, N.|Jan|Yan|J 读“Jott”，Y 读“Ypsilon”。
只登记姓。|Julia Braun. Mein Vorname ist Julia. Den Familiennamen schreibe ich B, R, A, U, N.|Braun|Julia|先找 Familienname，再跟着拼读核对。
登记拼写相近的姓。|Der Name ist Maier, mit A, nicht mit E. M, A, I, E, R.|Maier|Meier|同音拼写就看 mit A 和 nicht mit E。
核对名字最后一个字母。|Lena. Ich wiederhole: L, E, N, A.|Lena|Lene|最后长音 A 区别于 E。
写下姓氏。|Mein Name ist Berg. B wie Buch, E, R, G.|Berg|Berk|词尾 g 在单词里可能听起来接近 k。拼读时最后报 G。
换发名牌，哪个拼法正确？|Frau Wolf, mit W am Anfang. W, O, L, F.|Wolf|Volf|W 的字母名听起来像 weh。普通单词里的发音和字母名要分开。
登记姓名，别漏字母。|Ich heiße Anna. A, N, N, A. Mit zwei N.|Anna|Ana|zwei N 提醒你写两次 N，四个字母。
几号窗口？|Bitte gehen Sie zu Schalter dreizehn.|13|30|dreizehn 结尾是 zehn，数十几。
还有多少分钟？|Der Bus kommt in dreißig Minuten.|30|13|dreißig 是整十。留心结尾 ßig。
登记参加人数。|Wir sind sechzehn Personen.|16|60|sechzehn 的结尾是 zehn，前半部分少了 sechs 的 s。
听几号桌。|Das ist Tisch sechzig.|60|16|sechzig 是六十。整十结尾短。
房间号是多少？|Das ist Zimmer siebzehn.|17|70|siebzehn 是十七，开头没有 sieben 的 en。
一共多少张票？|Wir brauchen siebzig Karten.|70|17|siebzig 是七十，别让 sieb 分散注意力。
哪个是新的门牌号？|Früher war es achtzehn. Jetzt wohne ich in Nummer achtzig.|80|18|früher 是从前。只记 jetzt 后的八十。
多少岁？|Ich bin vierundzwanzig Jahre alt.|24|42|vier + und + zwanzig。先把 4 写在个位，20 放在十位。
今天是哪路车？|Heute nehmen wir die Zweiundvierzig. Die Vierundzwanzig fährt hier nicht.|42|24|zweiundvierzig 是 2 加 40。后面一句排除了 24。
找到对的房号。|Sie haben Zimmer siebenunddreißig, nicht dreiundsiebzig.|37|73|sieben 放在个位，dreißig 是十位。第二个号码被排除了。
退票后还剩几张？|Wir hatten fünfzig Karten. Jetzt haben wir noch fünfzehn.|15|50|hatten 是过去的数量。jetzt 和 noch 之后是剩余数。
请找第几个座位。|Ihr Platz ist Nummer neunundfünfzig, hier am Fenster.|59|95|und 前 neun 是个位，后面五十。
几点出发？按白天算。|Wir fahren um halb neun am Morgen.|08:30|09:30|距离九点还差半小时，八点半。
报到时间是上午几点？|Bitte kommen Sie um Viertel vor zehn.|09:45|10:15|vor 表示往前减一刻。
上午几点见？|Wir sehen uns um Viertel nach elf.|11:15|10:45|nach 是过了这个整点。
下午几点上课？|Der Unterricht beginnt um halb drei am Nachmittag.|14:30|15:30|先从三点减半小时，再换成下午。
晚饭几点？|Wir essen um sieben Uhr abends.|19:00|07:00|abends 是晚上，时刻加十二。
上午几点到站？|Der Zug kommt um fünf vor acht an.|07:55|08:05|fünf vor 是差五分。
只登记医生能看诊的时间。|Um neun geht es nicht. Kommen Sie um zehn nach neun.|09:10|09:00|geht nicht 取消了九点。zehn nach neun 是九点十分。
电影几点开始？|Die Werbung läuft ab Viertel nach acht. Der Film beginnt um halb neun am Abend.|20:30|20:15|广告先开始。问正片就听 der Film。
列车最终几点开？|Der Zug fährt heute um zehn vor sechs am Abend. Sonst fährt er um halb sechs.|17:50|17:30|heute 是今天，sonst 在这里指平时。
什么时候开门？|Wir öffnen um halb zehn. Um zehn beginnt der Kurs.|09:30|10:00|öffnen 是开门，beginnen 是上课开始。
午饭几点吃？|Wir treffen uns um zwölf. Um Viertel vor eins essen wir zusammen.|12:45|12:00|十二点碰面，差一刻到一点钟时吃饭。
确认本次预约时间。|Der Termin ist um zwanzig nach drei am Nachmittag. Bitte seien Sie schon um drei da.|15:20|15:00|预约本身是三点二十，三点是让你提前到。
听清价格。|Zwei Euro fünfzig, bitte.|2,50 €|2,15 €|fünfzig 是五十，放在 Euro 后就是五十欧分。
总额是多少？|Das macht drei Euro fünfzehn.|3,15 €|3,50 €|fünfzehn 是十五。
这杯多少钱？|Ein Kaffee kostet zwei Euro fünf.|2,05 €|2,50 €|Euro 后单说 fünf 是五欧分。小数部分要补零。
这本书多少钱？|Das Buch kostet dreizehn Euro.|13,00 €|30,00 €|dreizehn 听末尾的 zehn。
付款金额是多少？|Das sind vier Euro neunzig.|4,90 €|4,19 €|neunzig 是九十，neunzehn 才是十九。
该付多少？|Neunundneunzig Cent, bitte.|0,99 €|9,90 €|只有 Cent，前面没有整欧。
两张票总价。|Eine Karte kostet sieben Euro. Für beide zahlen Sie vierzehn Euro.|14,00 €|7,00 €|für beide 指两张一起。
折后今天付多少？|Heute kostet die Tasche nur sechzehn Euro. Der normale Preis ist sechzig Euro.|16,00 €|60,00 €|今天的价格放在前面，正常价不适用。
收银员找回多少钱？|Sie geben mir zehn Euro. Das kostet sechs Euro. Hier sind vier Euro zurück.|4,00 €|6,00 €|zurück 是找回的钱。
大瓶多少钱？|Die große Flasche kostet einen Euro dreißig. Die kleine kostet einen Euro dreizehn.|1,30 €|1,13 €|目标是 große。dreißig 是三十。
只听要付的运费。|Das Buch kostet acht Euro. Für das Paket kommen zwei Euro vierzig dazu.|2,40 €|8,00 €|dazu 表示另加。这里问寄件的费用。
今天还欠多少钱？|Sie haben schon zwanzig Euro bezahlt. Bitte zahlen Sie jetzt noch zwölf Euro.|12,00 €|20,00 €|schon bezahlt 是已经付过的，jetzt noch 是还要付的。
核对四位分机。|Meine Nummer ist drei, null, zwei, sieben.|3027|3270|null 也占一位，写到第二格。
邮编是哪一个？|Die Postleitzahl ist sechs, null, drei, eins, eins.|60311|63011|先记六零三，再记一一。
填写四位取件码。|Ihr Code ist eins, acht, null, acht.|1808|1880|一个数字占一格，别跳过中间的零。
哪层楼？|Sie finden uns im dritten Stock.|3|13|dritten 是第三。Stock 表示楼层。
四位分机是多少？|Bitte wählen Sie fünf, fünf, eins, vier.|5514|5144|开头五重复两次。
写下门牌号。|Die Adresse ist Gartenstraße einundzwanzig.|21|12|einundzwanzig 即二十加一。
核对新分机。|Die alte Nummer ist vier, drei, null. Jetzt wählen Sie bitte vier, null, drei.|403|430|alte 说的是旧号码。新的在 jetzt 后面。
只记柜台号。|Nummer einundzwanzig, kommen Sie bitte zu Schalter zwölf.|12|21|叫到的号码和要去的柜台属于两件事。
只填房号。|Ihr Zimmer ist Nummer dreihundertsechs im dritten Stock.|306|3|前一个数字是房号，后一个是楼层。
请确认门牌号。|Die Postleitzahl ist eins, null, eins, eins, sieben. Und die Hausnummer ist siebzehn.|17|10117|听到 Hausnummer 再写，前面的五位是邮编。
开柜取包裹，选取件码。|Ihr Paket liegt in Fach achtzehn. Ihr Code ist eins, acht, eins, null.|1810|18|Fach 是柜格，Code 是取件码。四个数字有顺序。
车站只记站台号。|Die Linie sechs fährt heute von Gleis vier. Ich wiederhole: Gleis vier.|4|6|Linie 是线路，Gleis 才是站台。
约的是几月几日？|Wir treffen uns am dritten Mai.|03.05.|05.03.|日期先写日，再写月。dritten 是第三。
哪天开始？|Der Kurs beginnt am ersten April.|01.04.|04.01.|am ersten 是一号，April 是四月。
生日是哪天？|Ich habe am zwölften Juni Geburtstag.|12.06.|06.12.|先听 zwölften，再听 Juni。
听清星期。|Der Arzt ist am Dienstag da.|Dienstag|Donnerstag|Dienstag 是周二，Donnerstag 是周四。
哪一天去看电影？|Am Samstag gehen wir ins Kino.|Samstag|Sonntag|Samstag 是周六，Sonntag 是周日。
哪个月份放假？|Im März habe ich Urlaub.|März|Mai|März 是三月，Mai 是五月。
哪天庆祝？|Ich habe am achten Juli Geburtstag. Wir feiern am zehnten Juli.|10.07.|08.07.|问庆祝的日期，听 feiern。
哪天仍然开门？|Am Donnerstag sind wir hier. Am Dienstag bleibt das Büro geschlossen.|Donnerstag|Dienstag|geschlossen 表示关门。留意两个相近星期的发音。
约会改到哪一天？|Am Montag geht es nicht. Können wir uns am Mittwoch treffen?|Mittwoch|Montag|geht nicht 排除周一。Mittwoch 是周三。
只填离店日期。|Sie kommen am vierten September und fahren am achten September wieder ab.|08.09.|04.09.|kommen 是抵达，abfahren 是离开。
哪天要还书？|Sie haben das Buch am fünften August bekommen. Bitte bringen Sie es am fünfzehnten August zurück.|15.08.|05.08.|还书看 zurück。fünfzehnten 是十五号。
从哪天起有空位？|Ab dem zweiten Oktober haben wir wieder Plätze. Am ersten Oktober ist noch alles voll.|02.10.|01.10.|ab 是从那一天开始。voll 表示已满。
`.trim().split('\n').map((row,i)=>{
 const [goal,line,answer,other,why]=row.split('|')
 return {id:i,group:Math.floor(i/12),hard:i%12>=6,goal,line,answer,other,why,v:i%4}
})
export const pairs=g=>bank.filter(x=>x.group===g)
export const audio=[...letters.flatMap(x=>[[x.say,0],[x.line,0]]),...bank.map(x=>[x.line,x.v])]
