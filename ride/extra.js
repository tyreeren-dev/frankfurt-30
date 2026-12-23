import {cities} from '../station.js'
import {cityNames} from './listen.js'
// Objects to act on, with a specific reason why the plausible alternative fails.
// role | request | evidence | appropriate action | near miss | rationale | source type | notes for quick help
const work=`
售票员|乘客要去哪里？把车票递给她。|Ich komme aus Hanau. Eine Fahrkarte nach Mainz, bitte.|Mainz → 美因茨|Hanau → 哈瑙|aus 说她从哪儿来，nach 才引出目的地。|Schalter|aus 从…来 · nach 去
前台|给同事填名牌。只能留姓氏。|Hallo! Ich heiße Lea Koch. Lea ist mein Vorname.|Koch|Lea|Vorname 是名。名牌需要的是 Familienname，即姓。|Namensschild|Vorname 名 · Familienname 姓
面包师|两位客人都提到咖啡。先给谁倒一杯？|A　Was kostet ein Kaffee?／B　Einen Kaffee, bitte!|递给 B|递给 A|A 只在问价钱。B 才明确下了订单。|Bestellung|Was kostet … 多少钱 · bitte 请
清单管理员|挑出一件要从订单里划掉的东西。|Bitte kauf Käse. Brot haben wir noch genug. Und denk an die Eier!|Brot|Eier|noch genug 表示还有足够的量，denk an 提醒你记得买。|Notiz|genug 够了 · denk an 别忘记
租房中介|客人只能付每月 720 欧，含杂费。寄哪套房源？|A　600 € kalt + 150 € Nebenkosten／B　710 € warm|寄出 B|寄出 A|A 每月共 750 欧。B 标出的已经是含杂费的价格。|Wohnungen|kalt 基础房租 · warm 含杂费
房东|两间房，有阳台，不能爬楼梯。发哪份房源？|A　2 Zimmer mit Balkon, 3. Stock, kein Aufzug／B　2 Zimmer mit Balkon, 2. Stock, mit Aufzug|钥匙 B|钥匙 A|两个都有阳台，但 kein Aufzug 表明 A 没有电梯。|Anzeige|Aufzug 电梯 · Stock 楼层
搬家师傅|哪句话直接告诉你把灯送去哪儿？|A　Die Lampe steht im Bad.／B　Stellen Sie die Lampe bitte ins Bad.|照 B 搬|照 A 搬|A 说灯现在在哪儿。B 才让你执行搬放这个动作。|Umzug|steht 在… · stellen 放到…
日程助理|请替邻居标出仍然有效的邀请。|Samstag habe ich leider keine Zeit. Geht es am Sonntag um halb drei?|周日 14:30|周六 14:30|keine Zeit 排除周六。周日的 halb drei 是两点半。|Nachricht|leider 很遗憾 · Geht es … 方便吗
银行职员|核对证件，选出填反的表格。|Name: Berger · Vorname: Jan／A　Vorname: Jan／B　Vorname: Berger|退回 B|退回 A|名字是 Jan，Berger 是姓。先读清字段再抄。|Antrag|按本证件的 Name 和 Vorname 区分姓、名
邮局职员|包裹寄往 Berlin。哪一行要贴在收件处？|Absenderin: Kim Li, Frankfurt／Empfänger: Ben Vogt, Berlin|Ben Vogt|Kim Li|Absenderin 是寄件人，Empfänger 是收件人。|Paket|寄出和收件方向相反
电话客服|客户想听慢些。你该怎么做？|Ich verstehe Sie nicht. Bitte sprechen Sie etwas langsamer.|放慢语速|把音量调大|langsamer 要求慢一点。要求大声会说 lauter。|Anruf|langsam 慢 · laut 响
咨询台|游客想知道怎么到博物馆。哪条答复能带路？|A　Gehen Sie bis zur Ampel, dann links.／B　Heute ist das Museum bis sechs geöffnet.|发送 A|发送 B|A 是路线。B 虽提到了博物馆，却只说开放时间。|Auskunft|bis 到…为止 · Ampel 红绿灯
诊所前台|取下被取消的预约卡。|Ihr Termin am Montag fällt aus. Bitte kommen Sie am Dienstag um neun.|取下 Montag|取下 Dienstag|fällt aus 是取消。Dienstag 是新预约，应保留。|Termin|am Montag 周一 · am Dienstag 周二
药房店员|客户周一 12:30 到店。选一家开门的。|A　Mo–Fr 8–12 und 14–18 Uhr／B　Mo–Sa 9–17 Uhr|B 店|A 店|A 的两个时段之间有午休。B 在 12:30 营业。|Öffnungszeiten|Mo 周一 · Fr 周五 · Sa 周六
餐厅服务员|两位客人各付各的。要打印几张账单？|Wir sitzen zusammen, aber wir zahlen getrennt.|两张|一张|一起坐和一起付是两件事。aber 后才是付款方式。|Rechnung|zusammen 一起 · getrennt 分开
试衣间店员|顾客现在试的是 40 码。下一件拿哪件？|Diese Jacke ist mir leider zu groß. Haben Sie die auch kleiner?|38 码|42 码|zu groß 是太大了，kleiner 表示想试小一号。|Größe|klein 小 · groß 大
会议秘书|只改地点，不改时间。发出哪张新邀请？|Heute um 10 Uhr, Raum 21 statt Raum 12. Die Zeit bleibt gleich.|10:00 · 21|12:00 · 21|statt 后是被替代的地点。12 是旧房间号，时间仍是十点。|Kalender|statt 代替 · bleibt gleich 不变
代班同事|选出唯一还没人代班的那天。|Kim hat von Dienstag bis Donnerstag frei. Lea arbeitet für Kim am Dienstag und Donnerstag.|Mittwoch|Donnerstag|周二到周四包含周三。Lea 只代了首尾两天。|Dienstplan|von … bis … 从…到… · für 替
课程顾问|学生白天工作，只能 18 点之后上零基础课。|A　Deutsch A1 · Mo 19–21 Uhr／B　Deutsch A2 · Di 18:30–20 Uhr|安排 A|安排 B|两班都是晚上。A1 才符合零基础条件，别只对一个关键词。|Kursplan|Deutsch 德语 · Mo 周一 · Di 周二
班主任|今天是星期三。把接孩子的通知发给谁？|Am Mittwoch holt sein Vater Leo ab. Morgen kommt seine Mutter.|Vater|Mutter|父亲今天来接。Morgen 表示明天，母亲明天才来。|Schule|abholen 接人 · morgen 明天
公园管理员|游客牵狗散步。告示允许他做什么？|Hunde dürfen in den Park, aber nicht auf den Spielplatz.|带狗进公园|带狗进儿童游乐场|dürfen 表示允许。aber nicht 排除了儿童游乐场。|Parkordnung|Spielplatz 儿童游乐场
晨跑领队|明天能有户外活动吗？选合适通知。|Heute Wind und Regen. Morgen scheint die Sonne, 19 Grad.|明天约公园|明天因预报下雨取消|下雨是今天。时间词换了，后面的天气也换了。|Wetter|Regen 雨 · Sonne 阳光
派对主人|你想知道客人是否来、带什么、几点到。还缺哪项？|Liebe Mia, ich komme sehr gern zu deiner Feier. Ich bringe einen Kuchen mit. Bis bald! Kim|到达时间|携带的东西|愿意来和带蛋糕都明确了。Bis bald 是告别，不能用来约具体时间。|Einladung|mitbringen 带来 · bis bald 回见
影院检票员|朋友 19:40 到。正片开始了吗？|Einlass 19:15 · Werbung 19:30 · Film 19:45|尚未开场|已开始十分钟|Einlass 是入场，Werbung 是广告，正片从 19:45 开始。|Programm|入场、广告和正片各有自己的时间
失物招领员|失主说包是黑色的，里面有一本书。交给谁？|A　Schwarze Tasche mit einem Buch／B　Schwarzes Buch in einer roten Tasche|取包 A|取包 B|B 的书是黑色，包却是红色。先看颜色修饰的名词。|Fundbüro|schwarz 黑 · rot 红 · mit 带有
车站问讯员|旅客要 12 点前到达，发哪张票？|A　ab 09:52 · an 12:03／B　ab 10:11 · an 11:58|出票 B|出票 A|ab 是发车，an 是抵达。出发早也可能到得晚。|Fahrplan|Abfahrt 出发 · Ankunft 到达
酒店前台|一位客人住两晚，不用早餐。登记哪项？|Guten Tag, ein Zimmer nur für mich, von Freitag bis Sonntag. Ohne Frühstück, bitte.|Einzelzimmer · 2 Nächte|Doppelzimmer · 2 Nächte|nur für mich 是一个人。周五入住，周日退房，住两晚。|Reservierung|Einzel 单人 · Doppel 双人 · ohne 不带
家庭相册编辑|把照片寄给留言里真正想要照片的人。|Mein Bruder hat das Foto gemacht. Meine Schwester möchte es haben.|寄给妹妹|寄给弟弟|Bruder 是拍照者。möchte es haben 指想得到照片的姐妹，此处设定为妹妹。|Familie|Bruder 兄或弟 · Schwester 姐或妹
口试搭档|对方问你的日常工作。哪句直接回答了？|Was machen Sie beruflich?／A　Ich arbeite in einem Hotel.／B　Ich fahre gern in Urlaub.|回答 A|回答 B|beruflich 限定了职业。B 只提到度假的爱好。|Interview|Beruf 职业 · Urlaub 假期
活动负责人|传单只够写一句。选出能让大家准时碰面的那句。|A　Das Fest ist toll und der Eintritt ist frei!／B　Wir treffen uns um sechs am Eingang.|贴出 B|贴出 A|A 有评价和票价，但没有碰面的时间地点。B 能让别人按时到场。|Treffpunkt|am Eingang 在入口 · um sechs 六点
`.trim().split('\n').map(r=>r.split('|'))
export function passenger(seed,visit=0){
 const i=seed%3,from=cities[i],to=cities[(i+1+(visit%2))%3]
 const order=visit%2
 const de=order?'Ich möchte nach '+to+' fahren. Ich komme aus '+from+'.':'Ich komme aus '+from+'. Eine Fahrkarte nach '+to+', bitte.'
 return {...job(1),de,answer:to+' · '+cityNames[to],other:from+' · '+cityNames[from],
  explain:from+' 是她从哪里来。nach '+to+' 才是她要去的地方。'+(order?'目的地这次出现在前半句。':'递票时可以说 Gute Fahrt!'),passenger:true}
}
export function job(day) {
 const [name,goal,de,answer,other,explain,label,tip]=work[day-1]
 return {kind:'job',name,who:0,goal,de,answer,other,explain,label,tip}
}

// New tasks for a different setting. Two distinct deliveries per skill, plus the
// original spontaneous line and its listening variants. No automatic ASR grade.
const shifts=`
问路时告诉司机，你去科隆。|Nach Köln, bitte.;Ich möchte nach Köln.;Ich möchte nach Köln fahren.;Einmal nach Köln, bitte.|在售票处买一张去柏林的票。|Eine Fahrkarte nach Berlin, bitte.;Nach Berlin, bitte.;Ein Ticket nach Berlin, bitte.;Einmal nach Berlin, bitte.|目的地放在 nach 后面。
代 Lea 到新课堂报到，介绍自己叫 Lea。|Ich heiße Lea.;Ich bin Lea.;Mein Name ist Lea.|接电话。报出名字 Kim。|Hier ist Kim.;Kim hier.;Ich bin Kim.;Mein Name ist Kim.|介绍自己可以用 ich bin 或 ich heiße，电话里还可以用 Hier ist …
在午餐柜台要两杯咖啡。|Zwei Kaffee, bitte.;Zwei Kaffees, bitte.;Ich möchte zwei Kaffee.;Ich hätte gern zwei Kaffee.|在早餐店要三个小面包。|Drei Brötchen, bitte.;Ich möchte drei Brötchen.;Ich nehme drei Brötchen.|把数量放在商品前，Brötchen 不变形。
筹备聚会。问还缺什么。|Was fehlt noch?;Was brauchen wir noch?;Was soll ich noch kaufen?|冰箱空了。告诉室友没有牛奶了。|Wir haben keine Milch mehr.;Es ist keine Milch mehr da.;Die Milch ist alle.;Es gibt keine Milch mehr.|noch 表示还，keine … mehr 表示已经没有。
在火车上，询问这个座位还空着吗。|Ist der Platz noch frei?;Ist hier noch frei?;Ist dieser Platz noch frei?;Ist der Platz frei?|给酒店打电话。问还有空房吗。|Ist noch ein Zimmer frei?;Haben Sie noch ein Zimmer frei?;Haben Sie ein Zimmer frei?;Ist ein Zimmer frei?|把 ist 或 haben 放句首，注意名词前的冠词。
去学校登记，问班里有几个孩子。|Wie viele Kinder sind in der Klasse?;Wie viele Kinder gibt es in der Klasse?;Wie viele Kinder hat die Klasse?|在前台问酒店有几个房间。|Wie viele Zimmer hat das Hotel?;Wie viele Zimmer gibt es im Hotel?|Wie viele 后面接复数。
拿着行李，礼貌问陌生人能帮我吗。|Können Sie mir helfen?;Können Sie mir bitte helfen?;Könnten Sie mir helfen?;Könnten Sie mir bitte helfen?|朋友帮了忙，向他道谢。|Ich danke dir.;Vielen Dank!;Danke schön!;Danke dir!;Danke!|帮我是 mir helfen，谢谢你是 dir danken。
告诉快递员自己住在三楼（3. Stock）。|Ich wohne im dritten Stock.;Im dritten Stock.;Ich wohne in der dritten Etage.|告诉朋友下午三点半见。|Wir treffen uns um halb vier.;Um halb vier.;Um fünfzehn Uhr dreißig.;Um 15:30 Uhr.|楼层说 im，钟点说 um。三点半的下一个整点是四点。
在商店说你想买一本书。|Ich möchte ein Buch kaufen.;Ich möchte ein Buch.;Ich hätte gern ein Buch.|在车站说你想买一张票。|Ich möchte eine Fahrkarte kaufen.;Ich möchte ein Ticket kaufen.;Ich hätte gern eine Fahrkarte.;Eine Fahrkarte, bitte.|Ich möchte … 后可放物品，做什么放在句尾。
在旅馆前台问邮编是多少。|Wie ist die Postleitzahl?;Wie lautet die Postleitzahl?;Was ist die Postleitzahl?|在邮局说想寄一封信。|Ich möchte einen Brief schicken.;Ich möchte einen Brief verschicken.;Ich möchte einen Brief senden.|der Brief 在这里变成 einen Brief。
没听清医生的话，请对方说慢点。|Können Sie bitte langsamer sprechen?;Bitte sprechen Sie langsamer.;Sprechen Sie bitte langsamer.;Etwas langsamer, bitte.;Langsamer, bitte.|没听清姓名，礼貌请对方再说一遍。|Können Sie das bitte wiederholen?;Wie bitte?;Noch einmal, bitte.;Bitte wiederholen Sie das.;Könnten Sie das wiederholen?|langsamer 是放慢，wiederholen 是重复。
从公园出来，问车站怎么走。|Wie komme ich zum Bahnhof?;Wo ist der Bahnhof?;Entschuldigung, wie komme ich zum Bahnhof?|在车站问邮局怎么走。|Wie komme ich zur Post?;Wo ist die Post?;Wo finde ich die Post?|der Bahnhof 对应 zum，die Post 对应 zur。
在理发店问明天有没有预约空位。|Haben Sie morgen noch einen Termin frei?;Ist morgen noch ein Termin frei?;Haben Sie morgen einen Termin frei?;Kann ich morgen kommen?|同事问你病了多久，答三天了。|Seit drei Tagen.;Ich bin seit drei Tagen krank.;Seit 3 Tagen.|um 定时间点，seit 表示持续至今。
在文具店问有没有圆珠笔。|Haben Sie einen Kugelschreiber?;Gibt es hier einen Kugelschreiber?;Haben Sie einen Kuli?|在旅行途中问有没有水。|Haben Sie Wasser?;Gibt es hier Wasser?;Haben Sie etwas Wasser?|物品在 Haben Sie … 后，der Kugelschreiber 变成 einen。
替朋友点一杯水。|Ein Glas Wasser, bitte.;Ich hätte gern ein Glas Wasser.;Ich möchte ein Glas Wasser.|结账时告诉服务员分开付。|Wir zahlen getrennt, bitte.;Getrennt, bitte.;Wir möchten getrennt zahlen.;Wir zahlen getrennt.|合起来付 zusammen，分开付 getrennt。
问能不能试穿这双鞋。|Kann ich die Schuhe anprobieren?;Darf ich diese Schuhe anprobieren?;Darf ich die Schuhe anprobieren?;Kann ich diese Schuhe anprobieren?|告诉店员裤子太大了。|Die Hose ist zu groß.;Sie ist zu groß.;Die Hose ist mir zu groß.;Leider ist die Hose zu groß.|有 kann 或 darf 时，句尾动词用原形。
打电话问语言课什么时候开始。|Wann fängt der Kurs an?;Wann beginnt der Kurs?;Um wie viel Uhr beginnt der Kurs?|问火车什么时候发车。|Wann fährt der Zug ab?;Wann fährt der Zug?;Um wie viel Uhr fährt der Zug ab?|anfangen 和 abfahren 的前缀在普通问句末尾。
从明天开始休假。用 Morgen 开头告诉同事明天不用上班。|Morgen habe ich frei.;Morgen arbeite ich nicht.;Morgen muss ich nicht arbeiten.|用 Heute 开头说你今天没时间。|Heute habe ich keine Zeit.;Heute habe ich leider keine Zeit.|时间站第一位，动词紧接着，再说 ich。
告诉老师你想学英语。|Ich möchte Englisch lernen.;Ich will Englisch lernen.;Ich würde gern Englisch lernen.|问英语课什么时候开始。|Wann beginnt der Englischkurs?;Wann fängt der Englischkurs an?;Wann beginnt der Kurs?|语言名词大写，问时间用 wann。
在新教室里问书在哪里。注意有好几本。|Wo sind die Bücher?;Wo sind meine Bücher?|在幼儿园问孩子在哪里。只有一个。|Wo ist das Kind?;Wo ist mein Kind?|一个人或东西用 ist，多个用 sind。
在失物招领处问对方的包长什么样。|Wie sieht Ihre Tasche aus?;Wie sieht die Tasche aus?;Können Sie Ihre Tasche beschreiben?|询问这里能不能带狗入内。|Darf ich meinen Hund mitbringen?;Sind Hunde hier erlaubt?;Dürfen Hunde hier rein?;Darf mein Hund hier rein?|外观问 Wie sieht … aus，许可问 darf。
约朋友去郊游，问明天天气怎么样。|Wie wird das Wetter morgen?;Wie ist das Wetter morgen?;Wie wird morgen das Wetter?|同事问天气，告诉他今天下雨。|Heute regnet es.;Es regnet heute.;Es regnet.|天气表达里用 es。时间在前时，regnet 跟在它后面。
朋友发来邀请。问该带什么。|Was soll ich mitbringen?;Was kann ich mitbringen?;Soll ich etwas mitbringen?|告诉朋友你会带一个蛋糕。|Ich bringe einen Kuchen mit.;Ich bringe Kuchen mit.;Ich bring einen Kuchen mit.|mitbringen 在带 soll 的问句里保持完整，普通陈述里分开。
请问音乐会几点开始。|Wann beginnt das Konzert?;Wann fängt das Konzert an?;Um wie viel Uhr beginnt das Konzert?|问电影什么时候结束。|Wann endet der Film?;Wann ist der Film zu Ende?;Wann ist der Film aus?|beginnen 问开始，enden 问结束。
在机场报失行李箱。|Ich habe meinen Koffer verloren.;Mein Koffer ist weg.;Ich finde meinen Koffer nicht.|捡到一串钥匙，问这是谁的钥匙。|Wem gehört der Schlüssel?;Wem gehören die Schlüssel?;Wem gehört dieser Schlüssel?|der Koffer 做宾语变成 meinen Koffer，问物主用 wem。
问巴士在哪儿停。|Wo hält der Bus?;Wo hält der Bus an?;Wo ist die Bushaltestelle?|同事问你昨天去了哪，回答坐车去波恩了。|Ich bin nach Bonn gefahren.;Gestern bin ich nach Bonn gefahren.;Nach Bonn.|移动到别的城市，常用 bin … gefahren。
前台问预订情况。回答预订了双人间。|Ich habe ein Doppelzimmer reserviert.;Ich habe ein Doppelzimmer gebucht.;Ein Doppelzimmer, bitte.;Ja, ein Doppelzimmer.|向前台问早餐是什么时候。|Wann gibt es Frühstück?;Wann ist das Frühstück?;Um wie viel Uhr gibt es Frühstück?|Einzelzimmer 和 Doppelzimmer 先听前半段。
请朋友开窗。|Kannst du bitte das Fenster öffnen?;Kannst du das Fenster aufmachen?;Mach bitte das Fenster auf!;Öffne bitte das Fenster!|告诉朋友旅行很愉快。|Die Reise war sehr schön.;Die Reise war schön.;Es war sehr schön.;Die Reise war toll.|Kannst du 后用原形。说过去的感受可以用 war。
向邻居说你住在法兰克福。|Ich wohne in Frankfurt.;Ich lebe in Frankfurt.;In Frankfurt.|在语言学校说你会中文和一点德语。|Ich spreche Chinesisch und etwas Deutsch.;Ich spreche Chinesisch und ein bisschen Deutsch.;Chinesisch und ein bisschen Deutsch.|住在哪里用 in，会的语言直接放在 spreche 后。
邀请同事一起去看电影。|Gehen wir zusammen ins Kino?;Wollen wir zusammen ins Kino gehen?;Gehen wir ins Kino?;Kommst du mit ins Kino?|约朋友六点在入口见。|Wir treffen uns um sechs am Eingang.;Um sechs am Eingang.;Wir treffen uns am Eingang um sechs.;Treffen wir uns um sechs am Eingang?|去电影院用 ins Kino，约时间地点用 um … am …
`.trim().split('\n').map(r=>r.split('|'))
export function move(day,index=0){
 const row=shifts[day-1],i=(index%2)*2
 const [answer,...alt]=row[i+1].split(';')
 return {kind:'move',name:'Kim',who:0,goal:row[i],answer,alt,tip:row[4],de:'',zh:'',v:0}
}
export const audio=shifts.flatMap((_,i)=>[0,1].map(j=>[move(i+1,j).answer,0])).concat(cities.flatMap((_,i)=>[0,1].map(n=>[passenger(i,n).de,0])))
