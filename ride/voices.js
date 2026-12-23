// Original prompts. The alternatives are examples, never asserted to be the only valid answers.
import {episodes} from '../episodes.js'
import {route} from '../station.js'
const opening=[
 ['Wohin möchten Sie fahren?','您要去哪儿？'],
 ['Hallo! Wer bist du?','你好，你是谁？'],
 ['Guten Morgen! Was darf es sein?','早上好，想来点什么？'],
 ['Gehst du heute einkaufen?','你今天去买东西吗？'],
 ['Hier ist Frau Keller. Guten Tag!','我是 Keller 女士，您好！'],
 ['Willkommen! Haben Sie eine Frage?','欢迎，有什么要问的吗？'],
 ['Was soll ich machen?','我来做什么？'],
 ['Hallo, wohnen Sie auch hier?','您好，您也住在这里吗？'],
 ['Guten Tag! Was kann ich für Sie tun?','您好，能帮您什么？'],
 ['Was möchten Sie verschicken?','您想寄什么？'],
 ['Guten Tag, wie kann ich Ihnen helfen?','您好，我能怎样帮您？'],
 ['Suchen Sie etwas?','您在找什么吗？'],
 ['Praxis Sommer, guten Morgen!','早上好，这里是 Sommer 诊所。'],
 ['Was brauchen Sie?','您需要什么？'],
 ['Guten Tag! Kann ich Ihnen helfen?','您好，需要帮忙吗？'],
 ['Kann ich Ihnen helfen?','需要帮忙吗？'],
 ['Hast du kurz Zeit?','你有空吗？'],
 ['Was kann ich für Sie tun?','需要什么帮助？'],
 ['Welche Sprache möchten Sie lernen?','您想学什么语言？'],
 ['Guten Tag, wen suchen Sie?','您好，您找谁？'],
 ['Mein Hund ist weg!','我的狗走丢了！'],
 ['Gehen wir heute laufen?','今天一起跑步吗？'],
 ['Schön, dass du da bist!','你能来真好！'],
 ['Zwei Karten für den Film?','买两张电影票吗？'],
 ['Was ist passiert?','发生了什么事？'],
 ['Wir fahren heute nach Köln.','我们今天去科隆。'],
 ['Guten Abend! Haben Sie reserviert?','晚上好，您有预订吗？'],
 ['Kann ich etwas tun?','需要我做什么吗？'],
 ['Erzählen Sie mir etwas über sich.','介绍一下您自己吧。'],
 ['Was machen wir heute Abend?','今晚我们做什么？']
]
// instruction | ordered sense groups | one competing chunk | equivalent replies | cue
const lines=`
买一张去 % 的票。|Nach~去/%~目的地/bitte~请|Von~从|Eine Fahrkarte nach %, bitte.;Ich möchte nach % fahren.;Einmal nach %, bitte.;Ich möchte eine Fahrkarte nach %.;Nach %.;Ein Ticket nach %, bitte.;Ich möchte nach %.;Eine Fahrkarte nach %.;Einen Fahrschein nach %, bitte.|去城市用 nach，von 是从哪里出发。末尾加 bitte 会更客气。
在办公室向 Lea 自报姓名。你扮演 Kim。|Ich~我/bin~是/Kim~名字|du~你|Ich heiße Kim.;Hallo, ich heiße Kim.;Mein Name ist Kim.;Hallo, ich bin Kim.;Ich bin Kim. Ich bin neu hier.;Hallo, ich bin Kim. Ich bin neu hier.|对方问 wer bist du，你可以把 du bist 换成 ich bin。也可以用 ich heiße。
请店员拿两个小圆面包。|Zwei~两个/Brötchen~小圆面包/bitte~请|Eins~一|Ich möchte zwei Brötchen.;Ich hätte gern zwei Brötchen.;Ich nehme zwei Brötchen.;Zwei Brötchen.;Bitte zwei Brötchen.|数量在食物前。Brötchen 的单数和复数一样。
先问同事我们还缺什么。|Was~什么/brauchen~需要/wir~我们/noch~还|Wer~谁|Was brauchen wir?;Was fehlt uns noch?;Was soll ich noch kaufen?;Was soll ich kaufen?;Was fehlt noch?|问东西用 was，问人用 wer。带疑问词时，变位动词紧跟其后。
打电话问公寓还有没有空。|Ist~是/die Wohnung~这套公寓/noch frei~还空着|Sind~是（复数）|Ist die Wohnung frei?;Ist das Apartment noch frei?;Ist die Wohnung noch zu haben?;Ist die Wohnung noch verfügbar?|一般疑问句把动词挪到句首。die Wohnung 只指一套，用 ist。
向房东询问这套公寓有几个房间。|Wie viele~多少/Zimmer~房间/hat~有/die Wohnung~这套公寓|Wie viel~多少（不可数）|Wie viele Zimmer gibt es?;Wie viele Zimmer sind es?;Wie viele Zimmer hat sie?;Wie viele Zimmer hat das Apartment?|数得清的房间用 wie viele，整个疑问词组放在句首。
搬家时，请朋友帮你搬桌子。|Kannst du~你能/mir~帮我/mit dem Tisch~处理桌子/helfen~帮忙|mich~我（第四格）|Hilfst du mir mit dem Tisch?;Kannst du mir bitte mit dem Tisch helfen?;Hilf mir bitte mit dem Tisch!;Kannst du mir helfen, den Tisch zu tragen?|先会用 mir helfen。Kannst 负责变位，helfen 待在句尾。
告诉邻居，你住在二楼（2. Stock）。|Ich wohne~我住/im~在/zweiten Stock~二楼|in den~去往|Ja, ich wohne im zweiten Stock.;Im zweiten Stock.;Ich wohne im zweiten Stockwerk.;Ja, im zweiten Stock.;Ich wohne in der zweiten Etage.|问住在哪里用 wo。im 是 in dem 的缩合，楼层整块说 im zweiten Stock。
告诉柜员你想开户。|Ich möchte~我想/ein Konto~一个账户/eröffnen~开立|eine~一个（阴性）|Ich würde gern ein Konto eröffnen.;Ich will ein Konto eröffnen.;Kann ich hier ein Konto eröffnen?;Ich möchte ein Bankkonto eröffnen.|把 möchten 的变位放前面，真正要做的事放句尾。das Konto 配 ein。
告诉邮局工作人员你想寄一个包裹。|Ich möchte~我想/ein Paket~一个包裹/schicken~寄|einen~一个（阳性第四格）|Ich möchte ein Paket verschicken.;Ein Paket, bitte.;Ein Paket.;Ich will ein Paket schicken.;Ich würde gern ein Paket schicken.|Paket 是中性，做宾语还是 ein Paket。也可以用 verschicken。
向客服说明家里的网络不能用。|Mein Internet~我的网络/funktioniert~运行/nicht~不|kein~没有|Das Internet funktioniert nicht.;Mein Internet geht nicht.;Das Internet geht nicht.;Ich habe kein Internet.;Ich habe kein Netz.|否定“能用”说 funktioniert nicht。要说没有网络，也可说 kein Internet。
向路人问去博物馆怎么走。|Wie~怎么/komme ich~我能到/zum Museum~去博物馆|im Museum~在博物馆里|Wo ist das Museum?;Wie komme ich zum Museum, bitte?;Entschuldigung, wie komme ich zum Museum?;Können Sie mir den Weg zum Museum zeigen?|zum 是 zu dem 的缩写。去那里和已经在那里要分清。
问诊所今天还有没有空位。|Haben Sie~您有/heute~今天/noch einen Termin~还有一个预约/frei~空余|ein Termin~一个预约（主格）|Ist heute noch ein Termin frei?;Haben Sie heute noch einen Termin?;Kann ich heute einen Termin bekommen?;Kann ich heute noch kommen?;Gibt es heute noch einen freien Termin?|haben 后面要说 einen Termin。若用 ist 开头，可说 Ist heute noch ein Termin frei?
问药房有没有体温计。|Haben Sie~你们有/ein~一个/Thermometer~体温计|einen~一个（阳性第四格）|Ich brauche ein Thermometer.;Ich möchte ein Thermometer.;Haben Sie ein Fieberthermometer?;Ein Thermometer, bitte.;Gibt es hier ein Thermometer?|把 das Thermometer 当一组记。询问商品可以从 Haben Sie … 开始。
请服务员安排一张两人桌。|Haben Sie~您有/einen Tisch~一张桌子/für zwei~两人用|ein Tisch~一张桌子（主格）|Nein. Haben Sie einen Tisch für zwei?;Nein, haben Sie einen Tisch für zwei Personen?;Haben Sie einen Tisch für zwei Personen?;Einen Tisch für zwei, bitte.;Einen Tisch für zwei Personen, bitte.;Wir brauchen einen Tisch für zwei.;Ist ein Tisch für zwei frei?;Wir hätten gern einen Tisch für zwei.|问有没有桌位时，der Tisch 作宾语变成 einen Tisch。für zwei 是两人用。
问店员能不能试穿这件外套。|Kann ich~我能吗/die Jacke~这件夹克/anprobieren~试穿|anprobiere~我试穿|Darf ich die Jacke anprobieren?;Kann ich diese Jacke anprobieren?;Darf ich diese Jacke anprobieren?;Ich möchte die Jacke anprobieren.;Kann ich sie anprobieren?|有 kann 或 darf，句末用完整的 anprobieren。
问同事会议什么时候开始。|Wann~何时/fängt~开始/die Besprechung~会议/an~分离前缀|Wo~哪里|Wann beginnt die Besprechung?;Wann ist die Besprechung?;Wann beginnt das Treffen?;Wann fängt das Meeting an?;Um wie viel Uhr beginnt die Besprechung?;Wann beginnt das Meeting?|anfangen 拆成 fängt … an。想简短也可以用 beginnt。
向主管提出下周休假。|Ich möchte~我想/nächste Woche~下周/Urlaub nehmen~休假|letzte Woche~上周|Ich möchte nächste Woche frei haben.;Kann ich nächste Woche Urlaub nehmen?;Ich würde gern nächste Woche Urlaub nehmen.;Ich brauche nächste Woche Urlaub.|先说请求，再插入哪一周。Urlaub nehmen 整块记，不加冠词。
告诉前台你想学德语，并问开课时间。|Ich möchte~我想/Deutsch lernen.~学德语/Wann beginnt~何时开始/der Kurs~这门课|Wo beginnt~在哪里开始|Ich möchte Deutsch lernen. Wann fängt der Kurs an?;Deutsch. Wann beginnt der Kurs?;Wann beginnt der Deutschkurs?;Ich möchte Deutsch lernen. Wann startet der Kurs?|分成两句，一句表意愿，一句问时间。也能把 Deutsch 和 Kurs 合成 Deutschkurs。
请老师告诉你孩子们在哪儿。|Wo~哪里/sind~是/die Kinder~孩子们|ist~是（单数）|Wo sind die Kinder jetzt?;Ich suche die Kinder. Wo sind sie?;Wo sind meine Kinder?;Können Sie mir sagen, wo die Kinder sind?|一个孩子是 das Kind，几个孩子用 die Kinder，搭配 sind。
帮忙找狗，先问狗长什么样。|Wie~怎样/sieht~看起来/Ihr Hund~您的狗/aus~分离前缀|heißt~叫做|Wie sieht der Hund aus?;Können Sie Ihren Hund beschreiben?;Welche Farbe hat Ihr Hund?;Wie groß ist Ihr Hund?|aussehen 问外表，heißen 问名字。别忘了最后的 aus。
出门前问朋友今天天气怎么样。|Wie~怎样/ist~是/das Wetter~天气/heute~今天|Wer~谁|Wie ist heute das Wetter?;Wie wird das Wetter heute?;Wie ist das Wetter?;Wie wird das Wetter?|天气和感受都能用 wie 来问。把 heute 放在 Wetter 前或后都可以。
到朋友家，祝她生日快乐。|Alles Gute~一切顺利/zum~zu dem 的合写/Geburtstag~生日|zur~到（阴性）|Herzlichen Glückwunsch zum Geburtstag!;Alles Liebe zum Geburtstag!;Herzlichen Glückwunsch!;Ich wünsche dir alles Gute zum Geburtstag!|祝贺语可以整句记。zum 对应 zu dem，Geburtstag 是阳性。
先问电影几点开始。|Wann~什么时候/beginnt~开始/der Film~电影|Wo~哪里|Wann fängt der Film an?;Um wie viel Uhr beginnt der Film?;Wann startet der Film?;Wann läuft der Film?;Um wie viel Uhr fängt der Film an?|问时间用 wann 或 um wie viel Uhr。地点才用 wo。
向失物招领说明你弄丢了包。|Ich habe~我已经/meine Tasche~我的包/verloren~丢失|mein~我的（阳性或中性主格）|Meine Tasche ist weg.;Ich finde meine Tasche nicht.;Ich habe die Tasche verloren.;Ich suche meine Tasche.|先用简短的 ist weg 也能交代清楚。die Tasche 搭配 meine。
去科隆途中，问这趟车在哪里停。|Wo~哪里/hält~停/der Zug~列车|Wann~什么时候|Wo hält der Zug an?;An welchen Bahnhöfen hält der Zug?;Wo stoppt der Zug?;Wo hält unser Zug?|halten 在 er 或 der Zug 后读 hält。听见 wo 就准备一个地点。
告诉前台，你预订了一间单人房。|Ich habe~我已/ein Einzelzimmer~一间单人房/reserviert~预订|ein Doppelzimmer~一间双人房|Ja, ich habe ein Einzelzimmer reserviert.;Ich habe ein Einzelzimmer gebucht.;Ja, ein Einzelzimmer.;Ein Einzelzimmer habe ich reserviert.|Einzel 是单人，Doppel 是双人。读长词先找末尾的 Zimmer。
请朋友帮你摆餐具。|Kannst du~你能吗/bitte~请/den Tisch~桌子/decken~摆餐具|der Tisch~桌子（主格）|Kannst du den Tisch decken?;Deck bitte den Tisch!;Bitte deck den Tisch!;Kannst du den Tisch bitte decken?;Könntest du bitte den Tisch decken?|den Tisch decken 是摆餐具。du 的请求可以从 Kannst du … 开始。
说你在办公室工作，住在法兰克福。|Ich arbeite~我工作/im Büro~在办公室/und wohne~并且住/in Frankfurt~在法兰克福|aus Frankfurt~来自法兰克福|Ich arbeite im Büro und ich wohne in Frankfurt.;Ich wohne in Frankfurt und arbeite im Büro.;Ich arbeite in einem Büro und wohne in Frankfurt.;Ich arbeite im Büro. Ich wohne in Frankfurt.|同一个主语做两件事，und 后可以省略第二个 ich。
邀请朋友一起去参加庆典。|Gehen wir~我们去吗/zusammen~一起/zum Fest~去庆典|zum Bahnhof~去车站|Wollen wir zusammen zum Fest gehen?;Kommst du mit zum Fest?;Gehen wir zum Fest?;Wollen wir zum Fest gehen?;Hast du Lust, mit zum Fest zu kommen?|动词放到开头，配上 wir，陈述就能变成提议。
`.trim().split('\n')
export function talk(day,seed=0){
 const ep=episodes[day-2]
 const city=route(seed).city
 const [goal,parts,decoy,extra,tip]=lines[day-1].replaceAll('%',city).split('|')
 const pieces=parts.split('/').map(s=>s.split('~'))
 const answer=pieces.map(p=>p[0]).join(' ')+([4,5,6,7,12,13,14,15,16,17,19,20,21,22,24,26,28,30].includes(day)?'?':day===23?'!':'.')
 const proper=answer.replace(/ bitte\.$/,', bitte.')
 return {kind:'talk',day,goal,tip,pieces,decoy:decoy.split('~'),answer:proper,alt:extra.split(';'),de:opening[day-1][0],zh:opening[day-1][1],v:ep?.v??1,name:ep?.name||'Weber',who:ep?.who??2}
}
