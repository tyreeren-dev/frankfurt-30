// These are teaching decisions, not extra requirements for the exam.
// All page references use the paper page numbers of the learner's editions.
export const chapters = {
 1:[8,'人称代词'],2:[10,'现在时词尾'],3:[12,'sein、haben 和 möchten'],4:[14,'换元音的动词'],
 5:[16,'情态动词的位置'],6:[18,'能力、意愿与必要'],7:[20,'可分动词'],8:[22,'请对方行动'],
 9:[26,'带疑问词的问句'],10:[28,'一般疑问句'],11:[30,'动词第二位'],12:[32,'句框'],
 13:[36,'单数与复数'],14:[38,'冠词与零冠词'],15:[40,'kein 和 nicht'],16:[42,'第四格'],
 17:[44,'第三格'],18:[46,'所属关系'],19:[48,'welcher 和 dieser'],20:[50,'人称代词的格'],
 21:[52,'给谁什么',1],22:[54,'helfen、danken 等',1],23:[58,'war 和 hatte'],24:[60,'haben 完成时'],
 25:[62,'sein 完成时',1],26:[64,'过去分词',1],30:[74,'时间词'],31:[76,'mit、nach、seit、zu 等'],
 32:[78,'für、ohne 等'],33:[80,'回答 wo'],34:[82,'wo 与 wohin',1],35:[84,'去哪里',1],
 36:[88,'常用形容词词组',1],37:[90,'日期词组',1],38:[92,'日常比较',1],39:[94,'固定最高级',1],
 40:[98,'und、aber、oder、denn',1],41:[100,'dann 的位置',1],42:[102,'辨认 wenn',1],
 45:[110,'复合名词'],46:[112,'识别词缀',1],47:[114,'组合动词'],48:[116,'名词的性']
}
export const stages=[
 ['初到美因河','先抓住一个词，完成买票、报到和点单。'],
 ['住进街区','把时间、地点和顺序变成能执行的安排。'],
 ['独自办事','筛掉旧消息和无关数字，没听清就追问。'],
 ['一起工作','自己提问，核对条件，替同事补全信息。'],
 ['和朋友约好','从对方的角度判断意图，处理变动。'],
 ['独立出发','在陌生材料里找证据，轮流说、写、确认。']
]
export const areas=['个人','住房','环境','出行','饮食','购物','服务','学习','工作','休闲']
export const topics=['数字','日期','报时','时长','星期','时段','月份','季节','价格','度量','国籍','颜色','方向']
// Shortcuts should predict a decision, not give away that decision.
// goal | textbook unit:pages | grammar | lexical anchors | technique | stress example | sound tip | group | domain
const rows=`
找到终点，买票上车|1:11–13|31 9|nach;fahren;die Fahrkarte;das Gleis;der Zug|把 nach 和后面的城市当成一组。听到 Gleis 再等号码，别把车次当站台。|Nach Mainz, bitte.|Mainz 的 ai 像 ein 里的 ei。重音给地名，bitte 轻一点。|1|4
领到工牌，收好办公用品|1:6–11|1 2 3|ich;sein;heißen;der Name;arbeiten|Wer 问人，wo 问地点。听见 du，回答时换成 ich，动词也跟着换。|Ich bin neu hier.|先听 bin 和 bist 的词尾，再听 wer 里拉长的 e。|11|1
买一份能带走的早餐|4:68–69|13 14 48|das Brötchen;bitte;der Kaffee;mitnehmen;bar|数量放在食物前。Brötchen 单复数同形，留意前面的 ein 或 zwei。|Zwei Brötchen, bitte.|ö 保持圆唇。-chen 轻读，别把它听成另一个词。|9|5
分清家里还有什么、缺什么|10:186–187|15 16 7|kaufen;kein;die Flasche;bezahlen;das Gemüse|noch da 是还有，nicht mehr 是已没有。听到 Kauf 或 Bring 再动手拿。|Wir haben keine Milch mehr.|keine 里的 ei 从 a 滑向 i。再听句末的 mehr。|10|6
算出每月实际房租|10:190、199–200|10 14 38|die Wohnung;die Miete;mieten;günstig;ruhig|先找 warm 或 mit Nebenkosten。kalt 只报基础租金，若已报总租金，就不要再加一次。|Ist die Wohnung noch frei?|德语 w 像英语 v。问句从 Ist 起，句尾略扬。|9|2
看房时问清户型|10:190、199–200|9 13 33|das Bad;die Küche;der Stock;die Treppe;der Aufzug|wie viele 后听复数。参观的先后看 erst、dann、zuletzt，别按房间大小猜。|Wie viele Zimmer hat sie?|Zimmer 的 z 连读为 ts，ie 则是长 i。|1|2
让邻居帮忙搬家具|8:140–141|20 22 34|helfen;das Sofa;der Schrank;stellen;die Möbel|先分清 wo 在哪里、wohin 到哪里。in der Küche 是在厨房，in die Küche 是送到厨房。|Kannst du mir helfen?|用一口气说 Kannst du，重音留给 helfen。|13|2
和邻居约个喝咖啡的时间|6:100–104|30 18|bitten;besuchen;kennenlernen;hallo;die Frau|halb 后面报的是下一个整点。把 halb vier 想成“走到四点的一半”。|Am Samstag um halb vier.|halb 的尾音听起来像 p，vier 的 v 像 f。|3|1
到正确的柜台开户|3:49|5 16 45|das Konto;der Ausweis;das Formular;der Vorname;der Familienname|Nummer 是等候号，Schalter 才是柜台。长词从右向左拆，Familienname 的中心是 Name。|Ich möchte ein Konto eröffnen.|听清 möchte 的 ö，eröffnen 把重音放在 öff。|1|7
给包裹写上正确的地址|1:15|8 45 46|der Absender;der Empfänger;die Adresse;die Postleitzahl;schicken|寄给谁就找 Empfänger。邮编逐位记，0 也占一格。|Wie ist die Postleitzahl?|Post · leit · zahl 分三段，z 读 ts。|10|7
预约上门，听不懂就追问|6:110|7 12 15|anrufen;die Nummer;langsam;sprechen;wiederholen|报时用 vor 说几点差几分，用 nach 说几点过几分。先找整点，再向前或向后移动一刻钟。|Können Sie das bitte wiederholen?|wiederholen 表示重复时，重音在 hol。|3|7
听清左右，走到博物馆|8:142–143|31 35 8|geradeaus;links;rechts;die Haltestelle;die Ecke|把路线切成小段。geradeaus 直走，an der Ecke 到拐角，转弯方向等后面的词。|Wie komme ich zum Museum?|geradeaus 重点听最后的 aus。|13|4
为看诊留出正确时间|6:110|30 31 9|der Termin;die Praxis;seit;heute;krank|Um wie viel Uhr 问几点，seit 接从何时起。geht nicht 划掉旧安排，留意替代时间。|Seit zwei Tagen.|Zeit 和 seit 开头不同。Zeit 起音有 t，seit 没有。|4|1
在药房买到需要的东西|10:186–187|14 16 32|bekommen;nehmen;ohne;brauchen;für|只想要一样东西就用 Ich brauche …。ohne 表示不带，mit 表示带。|Haben Sie ein Thermometer?|Thermometer 的 th 就是 t，重音在 me。|9|6
替同伴下对订单|4:68–69|16 15 3|bestellen;die Rechnung;der Salat;die Karte;das Glas|点一个阳性名词时，der Salat 变成 einen Salat。keinen 和 einen 只差开头的 k。|Einen Salat, bitte.|Einen 直接从元音起，keinen 先有一个 k。点菜时重读菜名。|10|5
试穿合适颜色和尺码的外套|8:144–145|19 36 13|die Jacke;die Farbe;die Größe;dieser;welcher|Welche 问哪一件，Größe 问尺码。21 到 99 的非整十数先说个位再说十位。|Welche Größe haben Sie?|听清 drei 和 dreißig，ß 像清晰的 s。|12|6
更正会议室，替同事开窗|9:164–165|7 12 8|der Raum;die Frage;antworten;wichtig;pünktlich|besetzt 是占用，frei 是空闲。听完再定，不要机械选最后一个数。|Wann fängt das Treffen an?|fängt 和句末 an 合起来表示开始。|1|9
协调自己的休假和代班|5:84–85|11 30 40|der Urlaub;frei;ab;bis;denn|先圈出日期范围，再排除不行的日子。时间放句首时，变位动词仍占第二位。|Morgen habe ich frei.|听清 Morgen 和 morgen 在整句里的位置，不能只靠发音。|5|9
确认德语课开课时间|3:49–50|6 7 11|der Kurs;lernen;die Sprache;verstehen;die Prüfung|beginnen 与 anfangen 都表示开始。遇到 Abendkurs 先按晚上换算。|Wann beginnt der Kurs?|beginnen 的 be 轻，重读 ginn。|6|8
核对书包，交代谁来接人|2:36–37|18 4 20|das Kind;die Schule;abholen;der Bleistift;die Eltern|nicht vergessen 是别忘带。先认出整块，别听到 nicht 就把东西拿掉。|Wer holt ihn ab?|ihn 的 i 拉长，ab 在末尾也有重音。|5|8
帮邻居找狗，读懂公园告示|2:32–33|6 33 42|der Hund;der Baum;erlauben;dürfen;verboten|darf nicht 表示不允许，muss nicht 是不必。辨别禁止和可选。|Darf ich hier spielen?|sp 在 spielen 开头读作 sch 加 p。|12|3
听天气，决定出门带什么|7:124–125|11 40 6|das Wetter;regnen;der Wind;die Sonne;das Wasser|先定位 heute 或 morgen，再取对应天气。denn 之后是原因，语序保持不变。|Heute regnet es.|regnet 有两个音节，第二个轻一些。|8|3
回应生日邀请，带对东西|6:100–104|8 32 37|der Geburtstag;einladen;mitbringen;der Kuchen;das Geschenk|带东西是 mitbringen，跟人一起去是 mitkommen。日期 am 后听序数词。|Was soll ich mitbringen?|mitbringen 的重音在 mit。|2|10
分清广告和电影的开场时间|6:110|24 30 47|der Film;das Kino;beginnen;der Platz;das Ticket|erst 表示要到那时才。先分清 Werbung 和 Film，两个时间都可能是真的。|Wann beginnt der Film?|Film 保留词尾 m，别再加元音。|3|10
给失物招领留下足够线索|7:128–129|18 20 24|die Tasche;finden;suchen;gehören;der Pass|Wem gehört … 问物主，用 mir 回答。描述时说一项颜色和一样包里的东西。|Die Tasche gehört mir.|对比 mein 和 mir，听清最后一个音。|12|7
换车途中辨清来处和去向|9:162–163|31 25 4|die Reise;das Gepäck;von;zurück;wohin|von 或 aus 引出来处，nach 引出城市终点。说已经坐车去了某地，可以整块记 bin … gefahren。|Ich bin nach Köln gefahren.|Köln 的 ö 嘴唇圆，收尾清楚读 n。|13|4
入住酒店，问清早餐安排|7:120、126–128|12 24 26|das Zimmer;das Hotel;das Einzelzimmer;die Rezeption;bleiben|Stock 报楼层，Zimmer 报房号。预订过用 habe … reserviert，注意没有 ge。|Ich habe ein Zimmer reserviert.|reserviert 的重音在 viert，ie 要拉长。|4|4
招待家人，聊聊旅途|3:52–53|23 24 21|die Familie;die Mutter;der Bruder;die Oma;erzählen|先把 für 后面的人和饮料配对。问 Wie war … 时，回答可以复用 war。|Wie war die Reise?|Reise 的 ei 与 sie 的 ie 读音不同。|11|1
介绍工作、语言和住处|5:80–85|1 2 3 11|der Beruf;die Stelle;studieren;leben;sich vorstellen|woher 对应 aus，wo 对应 in。先答被问到的一点，再接一句背景。|Ich arbeite in Frankfurt.|arbeiten 把重音放在第一个音节。|11|9
在市民节独立约人、带路、道谢|8:140–143、148|10 41 22|die Stadt;die Gruppe;zusammen;danken;die Führung|提议时把动词放在前面。给路线时用 dann 起下一步，后面马上接变位动词。|Gehen wir zusammen zum Fest?|zusammen 的重音在 sam，句尾轻轻扬起。|7|10
`.trim().split('\n')
export const plans=rows.map((row,i)=>{
 const [goal,book,ids,anchors,tip,sample,ear,topic,area]=row.split('|')
 const [unit,pages]=book.split(':')
 return {day:i+1,stage:Math.floor(i/5),goal,unit:+unit,pages,refs:ids.split(' ').map(Number),anchors:anchors.split(';'),tip,sample,ear,topic:+topic-1,area:areas[+area-1]}
})
export const sources={
 goals:'https://www.goethe.de/pro/relaunch/prf/de/Pruefungsziele_Testbeschreibung_A1_SD1.pdf#page=56',
 list:'https://www.goethe.de/pro/relaunch/prf/de/A1_SD1_Wortliste_02.pdf',
 guide:'https://www.goethe.de/pro/relaunch/prf/materialien/A1_sd1/sd_1_modellsatz.pdf',
 test:'https://www.goethe.de/de/spr/prf/ueb/pa1.html',
 score:'https://www.goethe.de/de/m/spr/prf/pes/pas1.html'
}

export const readingPath=[
 '读火车上的问答。用手盖住答句，分清哪一问要回答出发地，哪一问要回答目的地。',
 '先看称呼和自我介绍，选一句对同事说，再把熟人称呼换成礼貌的 Sie。',
 '看咖啡馆的食品和结账练习。把价签读成整欧元和欧分，再假装手里拿着零钱。',
 '先看食品广告，再看买东西时的对话。分别找出东西、数量和袋子。',
 '对照找房条件和缩写，找出只报基础租金的广告。杂费要看清是已含还是另加。',
 '换个问题读同页房源。遮住价格，只按房间数量和设备决定要不要联系。',
 '从街道和广场的地点表达迁移到搬家。先说在哪里，再看语法书第 82 页的一对方向表达。',
 '把邀请中的时间、地点、活动各圈一处。用自己住的楼层替换集合地点。',
 '用报名表练姓名、住址等字段。再用同样的方法看开户表格，优先核对姓和名。',
 '看名片里的地址格式。换成包裹标签，区分寄件人地址和收件人地址。',
 '看时间表达。改成在电话里听回电时间，没听清就打断并请对方重说。',
 '跟着问路的表达画一条线，走一步在纸上记一个箭头。',
 '把聚会时刻换成预约时间。先圈出被取消的那一项，再把剩下的写成数字。',
 '把购物对话的物品换成一支体温计，保留对价格和是否需要袋子的回应。',
 '用咖啡馆的点单和付款对话，先替两个人安排食物，再说合付还是分付。',
 '只取服装和颜色词。把采访中的服装词移到试衣场景，先看颜色再核对尺码。',
 '读工作地点的问答和相应介词。改写成一条可以让同事找到会议室的短通知。',
 '从一家人的日程读出谁在哪天做哪件事，再试着对照两个人的代班表。',
 '先用表格核对报名人，再借用活动日程的时间信息，说出开课时刻。',
 '看教室用品和名词单复数，挑三件放进书包，再说出是谁的东西。',
 '用城市建筑和地点词，说清狗在哪儿。能否入内要另读游戏中的告示。',
 '先读天气预报里的时间和天气，再把天气变成一条该带什么的建议。',
 '邀请中提取时间、地点、行动。换成生日聚会，替主人看看回信还缺什么。',
 '读到场时间的不同说法。换成影院的入场、广告和正片三个时间，只留正片时间。',
 '借用 mit 加物品的表达描述失物特征。用书里出现的随身物件造一个新组合。',
 '看通勤路线和交通方式，挑出哪段坐车、从哪儿出发、到哪里下车。',
 '先看酒店介绍，再读前台和用餐情境。分别问房间类型、楼层和早餐时间。',
 '读信区分家庭成员，换成招待客人的场景，给每个人配对饮料。',
 '把职业和日程抽出来，换成一段自我介绍，至少包含工作地与居住地。',
 '从城市地点和路线里选一个集合点。用两句短话说清活动何时开始、怎么走。'
]
