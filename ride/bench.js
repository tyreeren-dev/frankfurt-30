// Short original cases. No shared questions or clips from the full papers.
// The two labels before each explanation are a listening target and the wrong clue.
const tf=['Richtig','Falsch']
const h=(q,script,options,key,focus,why,pics=[],first=0)=>({
 q,sound:script.split('|').map((t,i)=>[t,(i+first)%2]),opts:options?options.split('|'):tf,key,focus,why,pics
})
const read=(text,q,key,focus,why)=>({text,q,opts:tf,key,focus,why})
const ads=(q,a,b,key,focus,why)=>({q,opts:[a,b],key,focus,why})
export const soundTests=[
 [
  h('Was nimmt der Mann zum Brötchen?',
   'Möchten Sie Kaffee zum Brötchen?|Kaffee trinke ich nur zu Hause. Haben Sie Tee?|Leider nicht. Aber wir haben Apfelsaft.|Dann nehme ich den Saft, bitte.',
   'Kaffee|Tee|Apfelsaft',2,'要找最终点的饮料。','问有没有茶只是在打听。店里没有茶，Dann nehme ich … 才是决定。',['☕','🍵','🧃']),
  h('Der Zug nach Mainz fährt heute von Gleis drei.',
   'Achtung am Hauptbahnhof. Der Zug nach Mainz steht heute an Gleis zwei. An Gleis drei steht der Zug nach Köln.',
   null,1,'先记目的地，再把站台和城市配在一起。','开往 Mainz 的车在 2 号站台。3 号也出现了，对应的是 Köln。'),
  h('Wann soll Kim am Eingang sein?',
   'Hallo Kim, hier ist Lara. Unser Zug kommt um zehn nach acht an. Warte bitte ab Viertel nach acht am Eingang. Um halb neun fährt unser Bus. Bis gleich!',
   '8.10 Uhr|8.15 Uhr|8.30 Uhr',1,'分开到站、碰面、换乘。','am Eingang 对应 Viertel nach acht。8:10 是火车到站时间，8:30 是巴士发车时间。')
 ],
 [
  h('Was braucht die Frau für das neue Zimmer?',
   'Brauchst du einen Tisch für dein Zimmer?|Nein, ich habe einen Tisch und zwei Stühle. Aber es ist zu dunkel.|Ich habe noch eine Lampe.|Prima! Kannst du sie morgen mitbringen?',
   'Eine Lampe|Einen Tisch|Einen Stuhl',0,'注意已经有的东西。','桌子和椅子已经有了。zu dunkel 和最后的 sie 指向 Lampe。',['💡','table','🪑'],1),
  h('Man kann heute nach 14 Uhr Pakete abholen.',
   'Liebe Kunden! Wir schließen heute schon um vierzehn Uhr. Ihre Pakete können Sie morgen ab acht wieder abholen.',
   null,1,'先分出 heute 和 morgen。','今天两点就关门。ab acht wieder 说的是明早。'),
  h('Wohin soll Alex den Schlüssel bringen?',
   'Hier ist Ben. Ich bin jetzt in der Bank und später im Büro. Bring den Schlüssel bitte zu Frau Lang im zweiten Stock. Ich hole ihn heute Abend bei ihr ab.',
   'Zur Bank|Ins Büro|Zu Frau Lang',2,'留意接收钥匙的人。','银行和办公室都是 Ben 的行程。Bring … zu 指示送到 Lang 女士那里。',[],1)
 ],
 [
  h('Wie kommt die Frau zur Praxis?',
   'Fährst du heute mit dem Auto zum Arzt?|Mein Auto ist kaputt. Fährt hier ein Bus zur Praxis?|Der Bus kommt erst in einer Stunde.|Dann gehe ich lieber zu Fuß. Es ist ja nicht weit.',
   'Mit dem Bus|Zu Fuß|Mit dem Auto',1,'排除不能使用和来不及的交通方式。','车坏了，公交还要等一小时。zu Fuß gehen 表示步行。',['🚌','🚶','🚗'],1),
  h('Die Apotheke in der Marktstraße ist offen.',
   'Bitte beachten Sie: Unsere Apotheke am Bahnhof ist heute geschlossen. In der Marktstraße bekommen Sie Ihre Medikamente bis zwanzig Uhr.',
   null,0,'同时记住两个地点。','关的是车站药房。市场街那家到晚上八点还供应药品。'),
  h('Was kostet die Reparatur insgesamt?',
   'Guten Tag, hier ist Herr Seidel. Das neue Glas für Ihr Handy kostet dreißig Euro. Für die Arbeit kommen noch zehn Euro dazu. Sie können das Handy um fünfzehn Uhr holen.',
   '40 Euro|30 Euro|15 Euro',0,'insgesamt 问合计。','配件 30 欧，人工另加 10 欧。15 是取货时间。',[],1)
 ],
 [
  h('Wo findet der Kurs heute statt?',
   'Sind wir heute wieder in der Schule?|Nein. Wir treffen uns im Park. Bringen Sie bitte Ihr Buch mit.|Und morgen? Im Café?|Nein, morgen sind wir wieder in der Schule.',
   'In der Schule|Im Park|Im Café',1,'分清今天上课地点与明天安排。','今天在公园。明天回学校，咖啡馆只出现在问题里。',['🏫','🌳','☕']),
  h('Die Eltern sollen ihre Kinder heute früher abholen.',
   'Eine Information für alle Eltern. Der Unterricht ist heute schon um elf zu Ende. Bitte holen Sie Ihre Kinder eine Stunde früher ab.',
   null,0,'要判断时间相对平常有无提前。','schon 和 eine Stunde früher 都指向提前放学、提前接人。'),
  h('Welche Nummer hat der neue Raum?',
   'Hallo Tina. Heute ist unser Treffen nicht in Raum hundertvier. Raum hundertvierzehn ist auch besetzt. Komm bitte um zehn in Raum hundertvierzig. Bis dann!',
   '104|114|140',2,'分辨 vier、vierzehn 和 vierzig。','104 被否定，114 已占用。最后通知去 140 室。')
 ],
 [
  h('Was soll Nils mitbringen?',
   'Soll ich Kuchen zur Party mitbringen?|Den backe ich selbst. Blumen bringt Lea schon mit.|Gut, dann bringe ich Brot mit.|Ja, das fehlt noch.',
   'Brot|Kuchen|Blumen',0,'区分谁负责哪一样。','主人烤蛋糕，Lea 带花。Nils 说自己带面包，主人也确认了。',['bread','🍰','💐'],1),
  h('Das Konzert ist draußen im Garten.',
   'Liebe Gäste, es regnet leider wieder. Das Konzert beginnt wie geplant um sieben, aber heute in der Halle. Der Garten bleibt zu.',
   null,1,'地点和时间只有一项发生变化。','wie geplant 指时间照旧。aber 后改到了室内大厅，花园关闭。'),
  h('Was hat Leni gefunden?',
   'Hallo, ich bin Leni vom Kino. Wir haben deine Jacke gefunden. Eine Tasche war nicht da. Ruf bitte kurz an. Meine Nummer steht auf der Kinokarte.',
   'Eine Kinokarte|Eine Jacke|Eine Tasche',1,'把 gefunden 与物品配对。','找到了夹克。包没找到，电影票上有回电号码。')
 ],
 [
  h('Wo treffen sich die beiden?',
   'Wartest du vor dem Hotel auf mich?|Hier sind so viele Leute. Gehen wir zum Dom?|Der ist zu weit weg. Siehst du die kleine Buchhandlung am Markt?|Ja, ich komme gleich zur Buchhandlung.',
   'Am Dom|Am Hotel|An der Buchhandlung',2,'听最后双方都接受的地点。','酒店太挤，大教堂太远。最后答应到书店。',['⛪','🏨','📚']),
  h('Reisende nach Bonn müssen in Köln umsteigen.',
   'Liebe Fahrgäste, dieser Zug endet heute in Köln. Für die Fahrt nach Bonn nehmen Sie dort bitte den nächsten Zug an Gleis acht.',
   null,0,'判断能否一直坐到终点。','本班车在科隆终到。前往波恩要换下一班车，也就是 umsteigen。'),
  h('Bis wann muss man das Zimmer verlassen?',
   'Guten Morgen, hier ist die Rezeption. Das Frühstück gibt es bis zehn. Bitte geben Sie Ihr Zimmer bis elf Uhr zurück. Der Bus zum Flughafen kommt um zwölf.',
   '11 Uhr|10 Uhr|12 Uhr',0,'听清 Zimmer 和 bis 对应的数字。','早餐到 10 点，11 点前退房，12 点发车。不要只记第一个时间。')
 ]
]
export const readingTests=[
 [
  read('Liebe Kim,\nheute komme ich mit dem Rad. Warte bitte nicht an der Haltestelle. Wir treffen uns direkt vor dem Büro.\nLea','Kim soll an der Haltestelle warten.',1,'分清原来的计划与新的要求。','nicht 明确排除了车站，direkt vor dem Büro 表示直接在办公室门前。'),
  ads('Sie möchten am Sonntag um sieben Uhr frisches Brot kaufen.','Bäckerei Maas\nMontag bis Samstag ab 6 Uhr. Sonntag geschlossen.','Backhaus Nord\nTäglich ab 6.30 Uhr. Auch am Sonntag frische Brötchen und Brot.',1,'周日和早上七点要同时满足。','第一家平日更早，但周日不营业。täglich 和 auch am Sonntag 支持第二家。'),
  read('Fahrkarten\nNur am Automaten. Im Zug verkaufen wir keine Fahrkarten.','Man muss die Fahrkarte vor der Fahrt kaufen.',0,'找购票地点和限制。','车内不卖票，须在乘车前购买。')
 ],
 [
  read('Hallo Ben,\ndas Regal ist schon im Wohnzimmer. Den Tisch hole ich am Freitag ab. Kannst du am Samstag beim Umzug helfen?\nViele Grüße\nMax','Ben soll Max am Samstag helfen.',0,'识别两个人各自的动作。','周五是 Max 取桌子，周六才是他请求 Ben 帮忙的日子。'),
  ads('Sie suchen eine ruhige Wohnung mit zwei Zimmern für höchstens 800 Euro warm.','Zwei Zimmer im Gartenhaus, sehr ruhig. 790 € im Monat mit Nebenkosten.','Zwei Zimmer im Zentrum, Balkon. 750 € plus 120 € Nebenkosten.',0,'höchstens 是上限。','第一套含杂费 790 欧且安静。第二套总支出 870 欧。'),
  read('Poststelle\nPakete bitte hinten abgeben. Am Eingang nur Briefe.','Hier am Eingang kann man Pakete abgeben.',1,'先分信件和包裹。','入口只收信件。包裹交到后面。')
 ],
 [
  read('Guten Morgen, Frau Groß,\nIhr Termin um 15 Uhr fällt leider aus. Können Sie schon heute um 11 Uhr kommen? Bitte rufen Sie kurz an.\nPraxis Kühn','Frau Groß soll am Nachmittag um 15 Uhr kommen.',1,'区分已经取消的安排。','fällt aus 表示取消，诊所提出的替代时间是 11 点，且需要回电。'),
  ads('Sie brauchen heute Abend nach 19 Uhr einen Arzt.','Praxis am Park\nTermine von 8 bis 18 Uhr, nur mit Anmeldung.','Ärztlicher Dienst\nHeute von 18 bis 22 Uhr. Kommen Sie ohne Termin.',1,'看结束时间是否晚于需求。','第一家傍晚六点结束。第二家到晚上十点，不需要预约。'),
  read('Restaurant Linde\nMittagessen 12–15 Uhr. Getränke bis 18 Uhr.','Um 16 Uhr bekommt man hier noch ein Mittagessen.',1,'注意不同商品的供应时间。','四点只能买饮料，午餐到三点。')
 ],
 [
  read('Hallo Leo,\nheute bin ich nicht im Büro. Gib bitte heute die Liste meiner Kollegin Vera. Morgen hole ich sie bei Vera ab.\nDanke!\nMila','Leo soll die Liste heute Vera geben.',0,'弄清 sie 指人还是东西。','Mila 让 Leo 把清单交给 Vera。明天她再去取清单。'),
  ads('Sie arbeiten bis 17 Uhr und möchten zweimal pro Woche Deutsch lernen.','Deutsch A1\nDienstag und Donnerstag 18.30–20 Uhr, auch für Anfänger.','Intensivkurs Deutsch\nMontag bis Freitag 9–13 Uhr.',0,'每周次数和下班时间同时核对。','第一项一周两晚。第二项是五个上午。'),
  read('Sprachschule\nDie Anmeldung ist heute nur online möglich. Das Büro bleibt zu.','Heute kann man sich im Büro anmelden.',1,'nur 把方式限制为一种。','办公室关门，今天只能在线报名。')
 ],
 [
  read('Liebe Anna,\nzum Geburtstag essen wir zuerst bei mir. Den Kuchen bringt Jan. Kannst du ein paar Gläser mitbringen?\nBis bald\nRita','Anna soll den Kuchen mitbringen.',1,'核对委托对象。','蛋糕由 Jan 带。Anna 被请来带玻璃杯。'),
  ads('Sie möchten am Samstag mit zwei Kindern kostenlos ins Kino.','Kinderkino\nSamstag 15 Uhr. Kinder frei, Erwachsene 8 Euro.','Film im Park\nSamstagnachmittag. Eintritt frei für alle. Auch bei Regen.',1,'要把陪同的大人也算进去。','第一则仅儿童免费，第二则 für alle 包括大人。'),
  read('Park am Fluss\nFahrräder bitte am Eingang lassen. Hunde dürfen mit.','Mit einem Hund darf man hier spazieren gehen.',0,'区分自行车和狗的规则。','留在入口的是自行车，允许狗同行。')
 ],
 [
  read('Guten Tag, Herr Li,\nIhr Zimmer ist ab 14 Uhr frei. Sie können Ihren Koffer schon am Morgen bei uns lassen.\nHotel Main','Herr Li kann morgens sein Gepäck im Hotel lassen.',0,'区分行李寄存和办理入住。','14 点才能入住，早上可以存放箱子。Koffer 属于 Gepäck。'),
  ads('Sie möchten vom Bahnhof direkt zum Flughafen fahren, ohne umzusteigen.','Bus 16\nHauptbahnhof – Messe – Flughafen. Bleiben Sie im Bus.','S-Bahn 5\nAm Stadion in den Flughafenbus umsteigen.',0,'中途停站和换车是两件事。','第一班经过展馆，始终坐同一辆车即可。第二项必须换乘。'),
  read('Stadtführung\nTreffpunkt vor dem Rathaus. Karten im Museum. Beginn 10 Uhr.','Die Gruppe trifft sich im Museum.',1,'找 Treffpunkt，区分买票地点。','市政厅前集合。博物馆只是售票点。')
 ]
]

const form=(name,text,example,fields,focus)=>({name,text,example,fields,focus})
export const forms=[
 form('Anmeldung · Frühstück im Büro','Am Dienstag frühstückt das Team zusammen. Ihre Kollegin Lara König kommt aus Hanau. Sie meldet sich und zwei Kollegen an. Alle drei kommen um acht Uhr. Lara möchte Tee und bezahlt bar.','Familienname · König',[
  ['Vorname','Lara'],['Wohnort','Hanau'],['Personen insgesamt','3|drei'],['Uhrzeit','8|08|8.00|08.00|8:00|08:00|acht|acht Uhr|8 Uhr|08 Uhr|08:00 Uhr|8:00 Uhr'],['Zahlungsart','bar|Barzahlung']
 ],'先看示例姓氏。总人数包括报名的 Lara 自己。'),
 form('Paket abholen','Herr Erik Seifert aus Bonn möchte ein Paket an seine Schwester Ella in Berlin schicken. Der Paketdienst soll es am Mittwoch in der Gartenstraße 6 abholen. Das Paket wiegt vier Kilo.','Empfängerin · Ella Seifert',[
  ['Vorname des Absenders','Erik'],['Abholort · Stadt','Bonn'],['Straße und Hausnummer','Gartenstraße 6|Gartenstrasse 6|Gartenstr. 6|Gartenstr.6'],['Abholtag','Mittwoch|am Mittwoch|Mi'],['Gewicht in kg','4|vier|4 kg|vier Kilo|4 Kilo']
 ],'要填写取件地点。Berlin 是寄往的城市，Erik 住在 Bonn。'),
 form('Termin in der Praxis','Ihre Nachbarin Ida Berg ist 64 Jahre alt. Sie sucht einen Termin beim Arzt für ihren Mann Udo Berg. Er ist 67, wohnt in Wiesbaden und hat seit drei Tagen Schmerzen im Rücken. Am Freitag hat er Zeit.','Familienname des Patienten · Berg',[
  ['Vorname des Patienten','Udo'],['Alter in Jahren','67|siebenundsechzig|67 Jahre'],['Wohnort','Wiesbaden'],['Seit wie vielen Tagen?','3|drei|seit drei Tagen|3 Tagen|drei Tagen|3 Tage|drei Tage'],['Wunschtag','Freitag|am Freitag|Fr']
 ],'先确定病人是谁。填写 Udo 的年龄和日期。'),
 form('Ferienkurs','Frau Brandt wohnt in Mainz und arbeitet in Frankfurt. Sie meldet ihren Sohn Paul Brandt für einen Englischkurs an. Paul ist zwölf Jahre alt und wohnt bei seiner Mutter. Er möchte im Juli am Vormittag lernen.','Familienname des Kindes · Brandt',[
  ['Vorname','Paul'],['Alter','12|zwölf|12 Jahre|zwölf Jahre'],['Wohnort','Mainz'],['Sprache','Englisch'],['Monat','Juli|im Juli|07|7']
 ],'孩子和母亲同住，Wohnort 要填住处。工作地点和上课时段都是额外信息。'),
 form('Fahrräder leihen','Ihr Freund Luis Kern plant am Sonntag einen Ausflug. Er braucht zwei Fahrräder für Erwachsene und eins für seine Tochter. Er will die Räder von 9 bis 14 Uhr leihen und mit Karte bezahlen.','Vorname · Luis',[
  ['Familienname','Kern'],['Tag','Sonntag|am Sonntag|So'],['Fahrräder insgesamt','3|drei'],['Dauer in Stunden','5|fünf|5 Stunden|fünf Stunden'],['Bezahlung','Karte|mit Karte|Kartenzahlung']
 ],'insgesamt 包括儿童车。Dauer 问时长，14 减 9 等于 5。'),
 form('Übernachtung in Köln','Ihre Freundin Nele Hahn fährt mit ihrer Schwester aus Bremen nach Köln. Sie kommen am 12. Mai an und bleiben bis zum 15. Mai. Sie möchten ein Doppelzimmer mit Frühstück. Für die Fahrt brauchen sie keinen Parkplatz.','Familienname · Hahn',[
  ['Vorname','Nele'],['Anreise · Tag und Monat','12. Mai|12 Mai|12.05|12.5|12/05|12/5|12. 05|12. 5|12.Mai'],['Nächte','3|drei|3 Nächte|drei Nächte'],['Zimmerart','Doppelzimmer|ein Doppelzimmer|DZ'],['Frühstück · ja oder nein','ja|mit Frühstück|mit']
 ],'住宿按夜晚算，12、13、14 日合计三晚。15 日是离店日期。')
]
const mail=(example,checklist,draft,gap,why,topic,points,rubric,solution)=>({example,checklist,draft,gap,why,topic,points,rubric,solution})
export const messages=[
 mail('朋友约你吃早饭。', ['接受邀请','约好时间','说明带什么'],
  'Hallo Jo,\nja, ich komme gern zum Frühstück! Ich bringe frisches Brot und zwei Flaschen Saft mit.\nViele Grüße\nMia',1,'接受和带食物都写到了。读完还不知道何时见面。',
  'Sie möchten mit Ihrer Kollegin Lea zu Mittag essen. Schreiben Sie an Lea.',
  ['Laden Sie Lea ein.','Wann und wo?','Fragen Sie nach ihrem Lieblingsessen.'],
  ['邀请 Lea 一起吃午饭','写明见面时间和地点','询问她最爱吃什么'],
  'Liebe Lea,\nmöchtest du mit mir zu Mittag essen? Wir können uns morgen um zwölf vor dem Büro treffen. Was isst du besonders gern?\nViele Grüße\nKim'),
 mail('新邻居请你代收一个包裹。',['答应帮忙','问包裹什么时候到','说清到哪里取'],
  'Hallo Sven,\nich nehme dein Paket gern an. Wann kommt es denn? Das Paket ist bestimmt sehr schwer.\nViele Grüße\nIda',2,'在家说明有空。还没有告诉对方应该在哪里取包裹。',
  'Sie ziehen um. Bitten Sie Ihren Freund Max um Hilfe.',
  ['Was ist neu?','Wann und wo brauchen Sie Hilfe?','Bitten Sie um Kartons.'],
  ['交代要搬到新住处','什么时候、在哪儿需要帮忙','请对方带纸箱'],
  'Lieber Max,\nich habe eine neue Wohnung. Kannst du mir am Freitag um drei in der Parkstraße 5 beim Umzug helfen? Bitte bring ein paar Kartons mit.\nLiebe Grüße\nKim'),
 mail('要取消牙医预约。',['明确取消原预约','说明原因','询问其他时间'],
  'Guten Tag,\nam Mittwoch muss ich arbeiten. Haben Sie am Freitag noch einen Termin für mich?\nViele Grüße\nLeo Kern',0,'写出了工作冲突和新时间的请求。原预约没有指明，诊所无法确定要取消哪一场。',
  'Sie können einen Termin mit Frau Groß nicht einhalten. Schreiben Sie an Frau Groß.',
  ['Welcher Termin?','Warum können Sie nicht kommen?','Schlagen Sie einen neuen Termin vor.'],
  ['说明原来约的时间并告知不能来','写明原因','给出新的具体时间'],
  'Sehr geehrte Frau Groß,\nleider kann ich morgen um neun nicht zu Ihnen kommen. Mein Sohn ist krank. Haben Sie am Freitag um zehn Zeit?\nMit freundlichen Grüßen\nKim Li'),
 mail('你要向学校咨询一门夜课。',['说想学哪种语言','问开课时间','询问价格'],
  'Guten Tag,\nich möchte abends Französisch lernen. Was kostet der Kurs? Ich wohne ganz in der Nähe.\nViele Grüße\nBen',1,'写的是晚上有空，仍缺少向学校询问开课时间的句子。',
  'Sie möchten einen Computerkurs besuchen. Schreiben Sie an die Schule.',
  ['Warum schreiben Sie?','Wann haben Sie Zeit?','Fragen Sie nach dem Preis.'],
  ['说明想参加电脑课','写自己何时有空','询问价格'],
  'Sehr geehrte Damen und Herren,\nich möchte einen Computerkurs machen. Ich habe am Montag und am Mittwoch ab 18 Uhr Zeit. Wie viel kostet der Kurs?\nMit freundlichen Grüßen\nKim Li'),
 mail('你想邀请朋友看电影。',['邀请对方','说明想看哪部电影','询问能否订票'],
  'Liebe Tina,\ngehen wir morgen zusammen ins Kino? Ich möchte „Sommer in Wien“ sehen. Der Film ist sehr lustig.\nLiebe Grüße\nTom',2,'有邀请和片名，缺少订票请求。',
  'Sie feiern am Wochenende Geburtstag. Schreiben Sie an Ihren Freund Ben.',
  ['Laden Sie Ben ein.','Wann und wo feiern Sie?','Was soll Ben mitbringen?'],
  ['明确邀请 Ben','交代庆祝的时间和地点','请对方带某样东西'],
  'Lieber Ben,\nich habe Geburtstag und lade dich herzlich ein. Wir feiern am Samstag ab sechs bei mir zu Hause. Kannst du bitte etwas Musik mitbringen?\nLiebe Grüße\nKim'),
 mail('你要向酒店询问住宿。',['写明住几个人','写清入住日期','询问房价'],
  'Guten Tag,\nich möchte am 9. Mai anreisen. Haben Sie noch Zimmer frei? Was kostet eine Nacht mit Frühstück?\nViele Grüße\nAnna',0,'一个人在写信并不说明只有一人入住。要明确人数。',
  'Sie möchten im Juni in Bonn übernachten. Schreiben Sie an das Hotel Stadtpark.',
  ['Wann kommen Sie und wie lange bleiben Sie?','Welches Zimmer möchten Sie?','Fragen Sie nach dem Frühstück.'],
  ['写清到达日期和住宿时长','说明房型','询问早餐'],
  'Sehr geehrte Damen und Herren,\nich komme am 8. Juni nach Bonn und bleibe zwei Nächte. Haben Sie ein Einzelzimmer frei? Ist das Frühstück im Preis?\nMit freundlichen Grüßen\nKim Li')
]

const people=[
 ['Anna Roth','24','Österreich','Mainz','Deutsch, Englisch','Köchin','Lesen','55116','Ich heiße Anna Roth und bin vierundzwanzig Jahre alt. Ich komme aus Österreich und wohne in Mainz. Ich spreche Deutsch und Englisch. Ich arbeite als Köchin und lese gern.'],
 ['Ben Maier','30','Deutschland','Bonn','Deutsch, Spanisch','Fahrer','Fußball','53111','Mein Name ist Ben Maier. Ich bin dreißig Jahre alt. Ich komme aus Deutschland und lebe in Bonn. Ich spreche Deutsch und Spanisch. Ich bin Fahrer und spiele gern Fußball.'],
 ['Lina Hu','27','China','Köln','Chinesisch, Deutsch','Ärztin','Schwimmen','50667','Ich bin Lina Hu. Ich bin siebenundzwanzig. Ich komme aus China und wohne in Köln. Ich spreche Chinesisch und ein bisschen Deutsch. Ich arbeite als Ärztin. Mein Hobby ist Schwimmen.'],
 ['Leo Kurz','19','der Schweiz','Berlin','Deutsch, Französisch','Student','Fotografieren','10115','Ich heiße Leo Kurz und bin neunzehn. Ich komme aus der Schweiz. Jetzt wohne ich in Berlin. Ich spreche Deutsch und Französisch. Ich bin Student und fotografiere gern.'],
 ['Mia Rossi','36','Italien','Frankfurt','Italienisch, Deutsch','Verkäuferin','Tanzen','60311','Ich heiße Mia Rossi und bin sechsunddreißig Jahre alt. Ich komme aus Italien. Ich wohne in Frankfurt und spreche Italienisch und Deutsch. Ich bin Verkäuferin. Ich tanze gern.'],
 ['Tim Weber','42','Deutschland','Hamburg','Deutsch, Englisch','Lehrer','Reisen','20095','Guten Tag! Mein Name ist Tim Weber. Ich bin zweiundvierzig. Ich komme aus Deutschland und lebe in Hamburg. Ich bin Lehrer. Ich spreche Deutsch und Englisch und reise sehr gern.']
]
const exchanges=[
 ['Essen und Trinken','Frühstück','Was essen Sie zum Frühstück?','Was trinken Sie morgens?','Morgens trinke ich einen Kaffee.','bread','面包','Geben Sie mir bitte etwas Brot.','Können Sie mir bitte den Zucker geben?','Ja, gern. Hier, bitte.'],
 ['Wohnen','Zimmer','Wie viele Zimmer hat Ihre Wohnung?','Wo wohnen Sie?','Ich wohne in Bonn.','key','钥匙','Kann ich bitte den Schlüssel haben?','Machen Sie bitte die Tür zu.','Ja, natürlich.'],
 ['Gesundheit','Sport','Wie oft machen Sie Sport?','Was machen Sie, wenn Sie krank sind?','Ich bleibe zu Hause.','phone','电话','Darf ich bitte Ihr Telefon benutzen?','Können Sie bitte einen Arzt rufen?','Ja, ich rufe gleich an.'],
 ['Deutschkurs','Zeit','Wann beginnt Ihr Deutschkurs?','Wo lernen Sie Deutsch?','Ich lerne Deutsch in der Schule.','window','窗户','Öffnen Sie bitte das Fenster.','Sprechen Sie bitte langsamer.','Ja, gern.'],
 ['Freizeit','Musik','Welche Musik hören Sie gern?','Was machen Sie am Wochenende?','Am Wochenende gehe ich gern ins Kino.','light','灯','Können Sie bitte das Licht anmachen?','Bringen Sie bitte ein Glas Wasser.','Ja, einen Moment bitte.'],
 ['Reisen','Zug','Fahren Sie gern mit dem Zug?','Wohin fahren Sie im Sommer?','Ich fahre nach Wien.','bag','包','Helfen Sie mir bitte mit der Tasche.','Können Sie meinen Koffer tragen?','Tut mir leid, er ist zu schwer für mich.']
]
const numbers=['null','eins','zwei','drei','vier','fünf','sechs','sieben','acht','neun']
const intro='Stellen Sie sich bitte vor.'
const spelling='Buchstabieren Sie bitte Ihren Vornamen.'
const postcode='Wie ist Ihre Postleitzahl?'
export function oral(i){
 const [person,age,from,city,languages,job,hobby,num,own]=people[i]
 const [topic,word,ask,question,answer,pic,alt,req,prompt,reply]=exchanges[i]
 const first=person.split(' ')[0].toUpperCase()
 const address=[...num].map(n=>numbers[+n]).join(', ')+'.'
 return [
  [
   {goal:'介绍一下自己。可以用这张虚构名片。',line:intro,v:1,cue:[person,age+' Jahre','aus '+from,city,languages,job,hobby].join(' · '),sample:own,hint:'说到姓名、年龄、来自哪里、住在哪里、语言、职业和爱好。短句连起来就可以。'},
   {goal:'听考官要求，拼读名片上的信息。',line:spelling,v:1,cue:person,sample:[...first].join(' – '),hint:'Vorname 是名。把字母分开念，重复的字母也要逐个念。',spell:true},
   {goal:'根据考官的要求报一组数字。',line:postcode,v:1,cue:'Hausnummer 7　·　PLZ '+num,sample:address,hint:'Postleitzahl 是邮政编码。数字逐个报，包括中间的 null。'}
  ],
  [
   {goal:'看主题和词卡，向同伴提一个相关问题。',line:'Fragen Sie bitte zum Thema '+topic+'.',v:0,cue:word,theme:topic,sample:ask,hint:'要让对方能够回答。问题同时切合主题和卡上的词。'},
   {goal:'听同伴的问题，回应他。',line:question,v:1,cue:topic,sample:answer,hint:'先听疑问词。给一个具体信息，简短也可以。'}
  ],
  [
   {goal:'根据图卡，向同伴提出一个请求。',line:'Formulieren Sie bitte eine Bitte.',v:0,pic,alt,sample:req,hint:'让同伴知道该做什么。只说物品名称，或问它叫什么，都可能漏掉请求。'},
   {goal:'同伴请你做一件事，给出合适的回应。',line:prompt,v:1,cue:'Ihre Reaktion',sample:reply,hint:'可以答应，也可以礼貌拒绝。让对方知道你能不能做这件事。'}
  ]
 ]
}
export const labels=['听对话','听广播','听留言','读消息','选广告','读告示','填表','短邮件','自我介绍','词卡问答','看图请求']
export const sections=['Hören','Lesen','Schreiben','Sprechen']
export const sectionsByPart=[0,0,0,1,1,1,2,2,3,3,3]
export const chapterNames=['第一份早餐','在家等快递','独自出门办事','赶上晚课','周末聚会','一次短途旅行']
export const audio=soundTests.flat(1).flatMap(t=>t.sound).concat(
 people.flatMap((_,i)=>oral(i).flat().flatMap(z=>[[z.line,z.v],[z.sample,0]])),
 messages.map(m=>[m.solution.replaceAll('\n',' '),0])
)
export const countWords=s=>(s.match(/[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*/gu)||[]).length
const tidy=t=>String(t??'').toLocaleLowerCase('de').trim().replace(/ß/g,'ss').replace(/ü/g,'ue').replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/\s+/g,' ').replace(/[.!?]$/,'')
export const valid=(t,val)=>t.split('|').some(opt=>tidy(opt)===tidy(val))
