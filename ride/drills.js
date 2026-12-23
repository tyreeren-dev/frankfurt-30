// One editing decision and one interpretation in a new context per lesson.
// Answers are meaning-bearing. Both options can appear in a German sentence.
const lines=`
替乘客补好目的地。他要去科隆。|Eine Fahrkarte ___ Köln, bitte.|nach|aus|nach Köln 表示去科隆。aus Köln 表示从科隆来。|朋友会在哪里下车？|Der Bus kommt aus Bonn und fährt nach Ulm. Ich steige in Ulm aus.|Ulm|Bonn|aus Bonn 是出发地。in Ulm aussteigen 是在乌尔姆下车。|先分清来处和去处。
代同事介绍自己叫 Eva。|Hallo, ich ___ Eva.|bin|bist|说话人用 ich，sein 跟着变成 bin。bist 配 du。|给客人递对名片。姓是什么？|Guten Tag. Mein Name ist Anna Roth. Anna ist mein Vorname.|Roth|Anna|Vorname 是名，Roth 才是姓。|先找这是谁的姓名或动作。
Kim 只要一只面包卷。|Ich möchte ___ Brötchen, bitte.|ein|eine|单数 das Brötchen，搭配 ein。-chen 结尾的指小词是中性。|给客人装几个面包卷？|Zwei Brötchen für mich und noch eins für Sara, bitte.|三个|两个|noch eins 是在两个之外再加一个。|同时留意计量词和数量。
家里已经有面包，短信说不用买。|Wir haben noch Brot. Kauf bitte ___ Brot.|kein|ein|kein 放在中性名词 Brot 前，表示一个也不用买。|哪件还要去买？|Ich habe keine Eier, aber noch viel Milch.|Eier|Milch|keine Eier 表示没有鸡蛋，noch viel Milch 是还剩许多牛奶。|kein / keine 放在所否定的名词前。
向房东确认租金，期待对方答是或否。|___ die Wohnung 700 Euro im Monat?|Kostet|Wie viel kostet|一般疑问句用变位动词起头。Wie viel kostet die Wohnung? 则需要对方报出金额。|哪套房的月支出更低？|A　580 € kalt, dazu 90 € Nebenkosten／B　660 € mit Nebenkosten|B|A|A 要付 670 欧，B 已含杂费。|dazu 是另加，mit 表示已包含。
你只想知道有几间房。|___ Zimmer hat die Wohnung?|Wie viele|Wo|Wie viele 加复数问数量。Wo 问地点。|客人想泡澡，给他哪把钥匙？|A　Zimmer mit Dusche, ohne Badewanne／B　Zimmer mit Badewanne|B|A|mit Badewanne 才有浴缸。ohne 表示没有。|读清设备和它前面的介词。
请人把灯拿进厨房。|Bringen Sie die Lampe bitte ___ Küche.|in die|in der|动词 bringen 表示带到某处，方向用 in die Küche。|先去哪儿拿椅子？|Der Stuhl steht im Flur. Stell ihn bitte ins Bad.|Flur|Bad|steht im Flur 说的是当前位置。ins Bad 是要搬去的地方。|先分辨在哪里和到哪里。
把邀请定在周五。|Kommst du ___ Freitag um drei?|am|um|am 加星期，um 加具体时刻。|把开饭时间填进日历。|Kommt ab 17 Uhr. Wir essen um halb sieben am Abend.|18:30|17:00|ab 17 Uhr 开始迎客。halb sieben 是六点半，晚上用 18:30。|找准活动对应的时刻。
你想开户，补上放在句末的动词。|Ich möchte ein Konto ___.|eröffnen|eröffne|möchte 已经变位，句末保留动词原形 eröffnen。|叫到哪个号码了？|Nummer 23, bitte zu Schalter 12.|23|12|Nummer 后面是被叫的号码。Schalter 是柜台。|先找动作和对应的对象。
提醒寄件人写上邮编，使用礼貌称呼。|___ Sie bitte die Postleitzahl auf den Brief.|Schreiben|Schreib|Sie 的请求常用动词原形加 Sie。Schreib 是对 du 的请求。|退信要寄还给谁？|Von Li Ma, Mainz. An Paul Kern, Köln.|Li Ma|Paul Kern|退信回到寄件人处。von 在这里是从谁那里寄来。|寄信看清方向和身份。
告诉客户你晚点回电。|Ich rufe Sie später ___.|zurück|mit|zurückrufen 是回电话。前半部分 rufe 变位，zurück 留到句尾。|哪个时间会有人打电话来？|Ich komme um acht zu Ihnen. Vorher rufe ich Sie um sieben an.|7:00|8:00|rufe … an 是打电话，komme 是人到了。|把句子末尾的部分和动词拼起来。
游客要去车站，补足方向。|Wie komme ich ___ Bahnhof?|zum|im|zum 是 zu dem，表示前往。im 是 in dem，表示已经在里面。|过了银行该往哪边转？|Links sehen Sie die Bank. Nach der Bank gehen Sie rechts.|右|左|银行在左手边，经过之后要右转。|分清看见的地标和要做的动作。
症状从周二一直持续到现在。|Ich habe ___ Dienstag Schmerzen.|seit|bis|seit 标记起点并持续到现在。bis 给出终点。|病人哪天不用来？|Am Freitag ist die Praxis zu. Kommen Sie bitte am Donnerstag.|Freitag|Donnerstag|zu 在这里表示关门。Donnerstag 才来。|先看问题要找开始、结束还是例外。
你想要给孩子用的药。|Das ist ___ mein Kind.|für|ohne|für 表示为某人。ohne 表示缺少。|取哪瓶药给客人？|Ich brauche etwas gegen Husten, bitte ohne Zucker.／A　mit Zucker／B　zuckerfrei|B|A|zuckerfrei 和 ohne Zucker 都表示无糖。|长词可先看最后一段。
替朋友点一杯茶。|Ich nehme ___ Tee.|einen|ein|der Tee 是阳性，作 nehmen 的宾语时用 einen。|端哪盘给不吃肉的那位？|A　Kartoffeln mit Fisch／B　Reis mit Hähnchen／Er isst Fisch, aber kein Fleisch.|A|B|这位客人明确说自己吃鱼。Hähnchen 是鸡肉。|不要漏掉补充条件。
店员问具体选哪一件夹克。|___ Jacke möchten Sie?|Welche|Welchen|Jacke 是阴性。这里问哪一件用 Welche Jacke。|试衣间里要送哪件？|Die rote in Größe 38 ist zu klein. Haben Sie die auch in 40?|红色 40|红色 38|die 代指前面那件红色夹克。38 太小，客人想换 40。|先记商品，再根据评价更新规格。
房间有点闷，请把窗打开。|Machen Sie das Fenster bitte ___.|auf|zu|aufmachen 打开，zumachen 关上。最后一个词决定动作。|会在哪间房开会？|Wir gehen nicht in Raum 4. Die Sitzung findet heute in Raum 6 statt.|6|4|findet … statt 表示举行，nicht 已排除 4 号。|动词要听到句尾。
通知同事明天自己休息。|Morgen ___ ich frei.|habe|haben|Morgen 占第一位。变位动词 habe 紧跟，ich 放在它后面。|周一谁替人工作？|Am Montag habe ich frei. Für mich arbeitet Ana. Viele Grüße, Jan|Ana|Jan|Jan 写信说他休息，Ana 原本在句尾，仍然是 arbeitet 的主语。|找谁真正执行动作。
报名表示希望学习德语。|Ich will Deutsch ___.|lernen|lerne|will 随 ich 变位，lernen 以原形留到句末。|想现在报名，应去哪儿？|Der Kurs beginnt im Mai. Anmelden können Sie sich jetzt im Büro, Unterricht ist in Raum 8.|Büro|Raum 8|anmelden 是报名，Unterricht 是上课。两个活动有不同地点。|先锁定要办的事。
对方是 Leo 的妈妈。向她礼貌确认。|Ist das ___ Sohn, Frau Klein?|Ihr|dein|正式称呼 Frau Klein 通常配 Sie，您的用大写 Ihr。|谁来接小孩？|Meine Schwester bringt Leo zur Schule. Ich hole ihn ab. Liebe Grüße, Tina|Tina|Tinas Schwester|bringt 是送去，hole … ab 是接走。Ich 是署名 Tina。|代词要和说话人对应。
公园标志写着狗不得入内。|Hunde ___ hier nicht spielen.|dürfen|möchten|nicht dürfen 是禁止。nicht möchten 表达不想做。|哪儿可以遛狗？|Hunde im Park nur an der Leine. Auf dem Spielplatz keine Hunde.|公园里牵绳|游乐场里牵绳|nur an der Leine 表示须牵绳。游乐场明确禁狗。|注意 nur 对许可加的条件。
下雨时你仍想去跑步。|Es regnet, ___ ich gehe laufen.|aber|oder|aber 表示转折。oder 给出另一个选择。|今天带哪件东西最合适？|Morgens ist es warm. Am Abend wird es kalt. Du kommst erst am Abend.|一件外套|只有短袖|erst am Abend 表示直到晚上才到，不能按早晨的气温选择。|先确定自己所处的时间。
生日定在五月三日。|Die Feier ist am ___ Mai.|dritten|drei|把 am dritten Mai 当成整组。日期在 am 后读序数形式。|哪天带礼物去聚会？|Am 15. habe ich Geburtstag. Wir feiern erst am 17.|17 日|15 日|生日在 15 日，庆祝在 17 日。|找和问题相同的动作。
问朋友是否买了票。|Hast du die Karten schon ___?|gekauft|kaufen|hast 加 gekauft 表示买了。schon 是已经。|正片几点开始？|Einlass 18:30. Werbung ab 19 Uhr. Filmstart um Viertel nach sieben am Abend.|19:15|19:00|Werbung 是广告。Filmstart 才是正片开始时间。|找到具体事件，再读时间。
描述自己的包丢了。|Ich habe ___ Tasche verloren.|meine|mein|die Tasche 配 meine。verloren 表示丢失。|应该联系哪位失主？|Gefunden im Bus: eine blaue Tasche.／A　Meine Tasche ist rot.／B　Ich suche eine blaue Tasche.|B|A|gefunden 是捡到。颜色和物品都要吻合。|失物和招领从不同方向描述同一件东西。
说明自己昨天坐车去了汉堡。|Ich ___ gestern nach Hamburg gefahren.|bin|habe|这里说人从一地到另一地，整句记作 ich bin … gefahren。|下一站能直接到哪里？|Der Zug nach Köln fällt aus. Bitte fahren Sie zuerst mit dem Bus nach Bonn und steigen Sie dort um.|Bonn|Köln|fällt aus 是取消。zuerst 和 dort umsteigen 提示第一段先到波恩。|整段行程可先抓第一段。
给前台说明已经订了房。|Ich habe ein Zimmer ___.|reserviert|gereserviert|reservieren 以 -ieren 结尾，过去分词 reserviert 不加 ge-。|房卡应该写哪天离店？|Anreise am 6. Juni, zwei Nächte. Abreise am 8. Juni.|8 日|6 日|Anreise 是到达，Abreise 是离开，两晚后是 8 日。|识别日期旁的前缀。
告诉家人昨天有时间。|Gestern ___ ich Zeit.|hatte|war|有时间用 Zeit haben。过去的 ich habe 是 ich hatte。|谁想要咖啡？|Tom möchte Wasser, für Anna bitte einen Kaffee. Ich trinke nur Tee.|Anna|Tom|für Anna 指明咖啡给谁。Tom 要水。|给谁和谁说话可能不同。
介绍自己的工作。|Ich ___ in Frankfurt und arbeite in Mainz.|wohne|wohnt|ich 配 wohne 和 arbeite。两个动作共用同一个主语。|填表时 Wohnort 写什么？|Geboren in Berlin. Ich arbeite in Bonn und wohne in Köln.|Köln|Bonn|Wohnort 是居住地。Arbeitsort 是工作地。|读字段时找相同的词根。
先吃饭，随后一起去节日庆典。|Wir essen zuerst. Dann ___ wir zum Fest.|gehen|geht|dann 占第一位，gehen 跟在后面，配主语 wir。|要和朋友碰面，第一站去哪？|Vor dem Konzert treffen wir uns am Markt. Dann gehen wir zusammen zur Kirche.|Markt|Kirche|vor dem Konzert 指演出前，dann 表示下一步。|顺序词可以决定路线。
`.trim().split('\n').map(s=>s.split('|'))
export function craft(day,style=0){
 const row=lines[day-1],side=(style%2)*5
 const [goal,de,answer,other,explain]=row.slice(side,side+5)
 return {kind:'job',variant:side?'evidence':'editing',name:side?'值班员':'改稿人',goal,de,answer,other,explain,tip:row[10],label:side?'Kontrolle':'Korrektur',who:0}
}
export const audio=lines.map(r=>[r[1].replace('___',r[2]),0])
