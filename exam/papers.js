// Original practice forms. Keys use zero-based option indices. A single pipe
// in a conversation signals a change of speaker. No learner data in the bank.
import {reserve} from './reserve.js'
const tf = ['Richtig', 'Falsch']
const audio = (q, opts, key, why, script, first=0, pics='') => ({
  q, opts:opts ? opts.split('|') : tf, key, why,
  sound:script.split('|').map((s,i)=>[s,2*Math.floor(first/2)+(first+i)%2]), pics:pics ? pics.split('|') : []
})
const note = (text,...claims) => claims.map(([q,key,why])=>({q,key,why,opts:tf,text}))
const ad = (q,a,b,key,why) => ({q,key,why,opts:[a,b]})
const sign = (text,...args)=>note(text,args)[0]
const a = {
  id:'A',
  h:[
    audio('Wie fährt Ben heute ins Büro?', 'Mit dem Rad.|Mit dem Bus.|Mit dem Auto.',1,
      'Ben 的车在修，自行车留在家里。heute nehme ich 指今天实际选择的交通工具。',
      'Ben, ist dein Auto wieder da?|Nein, es ist noch in der Werkstatt.|Und bei dem Regen willst du mit dem Rad fahren?|Nein, das bleibt zu Hause. Heute nehme ich den Bus.|Dann komm, der fährt gleich!',0,'🚲|🚌|🚗'),
    audio('Wann fängt der Film an?', 'Um 18.30 Uhr.|Um 19 Uhr.|Um 19.30 Uhr.',2,
      'halb acht 是离八点还差半小时。七点只是碰面时间。',
      'Wann treffen wir uns am Kino? Um halb sieben?|Das ist zu früh. Der Film beginnt erst um halb acht.|Gut, dann bin ich um sieben da.|Prima, ich kaufe schon die Karten.',1,'🕡|🕖|🕢'),
    audio('Was kauft die Frau für ihre Mutter?', 'Ein Buch.|Blumen.|Schokolade.',1,
      '母亲喜欢读书，但已经收过一本书。nehme ich 后面才是这次买的东西。',
      'Ich suche ein Geschenk für meine Mutter. Sie liest so gern.|Da haben wir ein neues Buch über Schokolade.|Ein Buch hat sie schon von mir bekommen. Ach, die Blumen sind schön. Die nehme ich.|Gern. Soll ich sie einpacken?',0,'📕|💐|🍫'),
    audio('Wie viel kosten zwei Karten zusammen?', '12 Euro.|8 Euro.|16 Euro.',0,
      '成人八欧，孩子半价四欧。问的是 zusammen，也就是合计。',
      'Zwei Karten für den Zoo, bitte. Eine für mich und eine für meinen Sohn.|Wie alt ist Ihr Sohn?|Sechs.|Dann zahlen Sie acht Euro und er nur die Hälfte, also vier. Das macht zwölf Euro.',1,'12 €|8 €|16 €'),
    audio('Wo ist Leos Schlüssel?', 'In der Tasche.|Am Fenster.|Auf dem Tisch.',2,
      'schau mal auf den Tisch 是让他检查桌面，结尾确认在报纸下。',
      'Ich finde meinen Schlüssel nicht. In der Tasche ist er nicht.|Hast du schon am Fenster nachgesehen?|Ja. Nichts!|Dann schau mal auf den Tisch, unter die Zeitung.|Ach, da ist er ja. Danke!',1,'👜|window|table'),
    audio('Was möchte die Frau trinken?', 'Apfelsaft.|Tee.|Wasser.',0,
      '没有茶，她谢绝了水。stattdessen 表示改要另外一种饮料。',
      'Haben Sie noch Tee?|Tut mir leid, heute nicht. Möchten Sie ein Glas Wasser?|Nein, danke. Ich nehme stattdessen einen Apfelsaft.|Gern, mit Eis?|Bitte ohne.',0,'🧃|🍵|🥛'),
    audio('Die Kunden sollen jetzt zur Kasse gehen.',null,0,
      'in zehn Minuten 才关门，顾客现在就该去结账。',
      'Liebe Kunden! Unser Geschäft schließt heute in zehn Minuten. Bitte gehen Sie jetzt mit Ihren Waren zu den Kassen im Erdgeschoss. Wir danken Ihnen für Ihren Besuch.'),
    audio('Der Zug nach Mainz fährt heute von Gleis drei ab.',null,1,
      'nicht … sondern … 先否定三站台，再说出新的发车站台。',
      'Achtung, eine Änderung für die Reisenden nach Mainz. Ihr Zug fährt heute nicht von Gleis drei, sondern von Gleis acht. Bitte gehen Sie zu Gleis acht.',1),
    audio('Die Besucher dürfen im Museum Fotos machen.',null,1,
      '休息区可以通电话，展厅和其他区域都不能拍照。',
      'Herzlich willkommen im Stadtmuseum. Bitte lassen Sie Ihre Taschen am Eingang. Telefonieren können Sie im Café. Fotos sind im ganzen Museum leider nicht erlaubt.'),
    audio('Die Fahrgäste müssen an der nächsten Haltestelle in einen anderen Bus steigen.',null,0,
      'alle aussteigen 加上 weiter mit dem Bus 表示换乘，原车到终点了。',
      'Liebe Fahrgäste, dieser Bus fährt nur noch bis zum Markt. Bitte steigen Sie dort alle aus. Der Bus auf der anderen Straßenseite bringt Sie dann weiter zum Bahnhof.',1),
    audio('Wann soll Paul in die Praxis kommen?', 'Montagvormittag.|Montagnachmittag.|Dienstagvormittag.',2,
      '周一两个时段都不行，诊所改约到周二上午九点。',
      'Guten Tag, Herr Weber. Hier ist die Praxis Sommer. Am Montagvormittag ist der Arzt nicht da, und am Nachmittag ist alles voll. Bitte kommen Sie am Dienstag um neun Uhr. Vielen Dank.'),
    audio('Was soll Mia mitbringen?', 'Brot.|Käse.|Milch.',0,
      'Milch 和 Käse 已经在家里。fehlt noch 后面是还缺的东西。',
      'Hallo Mia, ich bin schon zu Hause. Milch und Käse sind noch da. Aber fürs Frühstück fehlt noch Brot. Kannst du auf dem Weg nach Hause beim Bäcker eins kaufen? Danke dir!',1),
    audio('Unter welcher Nummer erreicht man Frau Beck heute?', '53 19.|35 19.|35 90.',1,
      '先说的是无人接听的旧分机。新号码按 einzelne Ziffern 一位一位读。',
      'Hier ist Frau Beck. Mein Telefon im Büro geht heute nicht. Die drei fünf neun null können Sie also vergessen. Rufen Sie bitte die drei fünf eins neun an. Danke!'),
    audio('Wo wartet Tom?', 'Vor dem Hotel.|Im Café.|In der Bank.',1,
      'vor dem Hotel 是原约定。下雨后他坐进了银行旁的咖啡馆。',
      'Hallo, hier ist Tom. Wir wollten uns ja vor dem Hotel treffen. Aber hier regnet es jetzt so stark! Ich sitze schon im Café neben der Bank. Komm bitte direkt hierher.',1),
    audio('Wie lange bleibt das Büro geschlossen?', 'Einen Tag.|Eine Woche.|Zwei Wochen.',2,
      '两周后才重新开门。下周能打电话不代表办公室已营业。',
      'Sie sind mit dem Reisebüro Grün verbunden. Wir machen Urlaub. Unser Büro bleibt zwei Wochen zu. Ab nächster Woche können Sie uns aber wieder von zehn bis zwölf Uhr telefonisch erreichen.')
  ],
  r:[
    ...note('Liebe Jule,\nheute muss ich länger arbeiten. Hol bitte Lotte um vier aus der Schule ab. Sie soll danach gleich nach Hause, nicht wie sonst zum Sport. Der Trainer ist krank. Ich bin um halb sechs zurück und koche für uns alle.\nDanke!\nNils',
      ['Jule soll Lotte von der Schule abholen.',0,'Hol … ab 是 abholen 的命令式，要求 Jule 去接孩子。'],
      ['Lotte hat heute Nachmittag Sport.',1,'nicht wie sonst 表示今天不照常去。']),
    ...note('Hallo zusammen,\nam Freitag räumen wir unsere alten Büros aus. Bringt bitte bis Donnerstag eure Bücher ins neue Haus. Am Freitag gibt es um zwölf eine Pause mit Pizza. Kaffee und Wasser sind schon da. Wer möchte, kann auch Kuchen mitbringen. Ab Montag arbeiten wir alle in der Gartenstraße. Die neuen Schlüssel bekommt ihr Freitag bei mir.\nViele Grüße\nEva',
      ['Am Freitag sollen die Kollegen ihre Bücher in das neue Haus bringen.',1,'bis Donnerstag 要求最迟周四，周五才搬书太晚。'],
      ['In der Mittagspause gibt es etwas zu essen.',0,'十二点有披萨，午休有东西吃。'],
      ['Eva gibt den Kollegen am Freitag die Schlüssel.',0,'bei mir 指发信人 Eva。']),
    ad('Sie möchten am Sonntag ein Fahrrad mieten.', 'Rad am Fluss\nRäder für einen Tag oder eine Woche. Täglich ab 9 Uhr.', 'Radhaus West\nNeue und gebrauchte Fahrräder. Verkauf und Service, Mo–Sa.',0,'第一家按天租且每天营业。第二家周日不开。'),
    ad('Sie suchen am Abend einen Kurs für Ihren ersten Tanz.', 'Tanz am Main\nFür Anfänger von 9 bis 11 Uhr. Abends nur für Lehrer.', 'Schritt für Schritt\nTanzen für Anfänger. Dienstag um 19 Uhr. Auch ohne Partner!',1,'Anfänger 是初学者。第二家晚上有课。'),
    ad('Sie brauchen noch heute Hilfe mit Ihrer kaputten Waschmaschine.', 'Sauber zu Hause\nWir verkaufen Waschmaschinen. Lieferung am nächsten Tag.', 'Schnelle Hilfe\nReparaturen in Ihrer Wohnung. Rufen Sie vor 12 Uhr an. Wir kommen noch heute.',1,'注意 Reparaturen 和 heute。第一家卖新机器。'),
    ad('Sie wollen am Samstag vor 10 Uhr mit dem Zug in Fulda sein.', 'Samstag · RE 50\nFrankfurt ab 08.21 → Fulda an 09.49', 'Samstag · ICE 71\nFulda ab 08.12 → Frankfurt an 09.03',0,'看 an 后的到站时间。第二个车次方向相反。'),
    ad('Sie möchten mit Ihrem Hund im Hotel übernachten.', 'Hotel Südblick\nMit Garten. Hunde kosten fünf Euro pro Nacht.', 'Hotel Tiergarten\nZimmer neben dem Zoo. Leider keine Tiere im Hotel.',0,'Tiergarten 是店名。第二家明确不接受宠物。'),
    sign('Am Schwimmbad\nHeute erst ab 14 Uhr geöffnet. Kasse schließt um 19 Uhr.', 'Heute Vormittag kann man hier schwimmen.',1,'erst ab 表示最早要等到下午两点。'),
    sign('Im Zug\nRuhebereich. Zum Telefonieren bitte in den nächsten Wagen gehen.', 'Hier soll man nicht telefonieren.',0,'打电话须去下一节车厢。'),
    sign('An der Bibliothek\nBücher bitte nach 18 Uhr in den Kasten neben der Tür legen.', 'Auch abends um sieben kann man Bücher zurückgeben.',0,'七点可以投进门边的箱子。'),
    sign('An der Bäckerei\nAb zehn Brötchen gibt es eins gratis!', 'Für fünf Brötchen bekommt man ein Brötchen dazu.',1,'ab zehn 表示十个起送，五个不够。'),
    sign('Am Eingang\nDer Aufzug ist kaputt. Bitte nehmen Sie die Treppe.', 'Sie können heute mit dem Aufzug nach oben fahren.',1,'电梯坏了，要走楼梯。')
  ],
  form:['Anmeldung · Schwimmkurs','Ihre Kollegin Anna Berger wohnt in Hanau. Sie möchte ihre Tochter Emma Berger zum Schwimmen anmelden. Emma ist acht Jahre alt und kann noch nicht schwimmen. Sie hat nur am Freitag Zeit. Die Mutter möchte mit Karte bezahlen.',
    'Familienname des Kindes · Berger',
    [['Vorname des Kindes','Emma'],['Alter in Jahren','8|acht'],['Wohnort der Mutter','Hanau'],['Kurstag','Freitag|am Freitag|freitags|Fr.'],['Zahlung · bar oder Karte','Karte|mit Karte|Kartenzahlung']]],
  mail:['Ihre Freundin Nora hilft Ihnen am Samstag beim Umzug. Schreiben Sie ihr eine Nachricht.',
    ['Danken Sie ihr.','Wann und wo treffen Sie sich?','Bitten Sie um ein Auto.'],
    'Liebe Nora,\nvielen Dank für deine Hilfe beim Umzug! Treffen wir uns am Samstag um neun Uhr vor meiner alten Wohnung? Kannst du bitte dein Auto mitbringen?\nLiebe Grüße\nAlex',
    ['感谢对方帮忙','见面时间和地点都写清楚','明确请对方带车来']],
  oral:[
    ['Buchstabieren Sie bitte Ihren Vornamen.','A, L, E, X.'],
    ['Wie ist Ihre Hausnummer?','Meine Hausnummer ist zweiundvierzig.'],
    ['Arbeit','Pause','Wann haben Sie Pause?','Wie kommen Sie zur Arbeit?','Ich nehme die Straßenbahn.'],
    ['Wohnen','Küche','Wie groß ist Ihre Küche?','Wohnen Sie allein?','Nein, ich wohne mit meiner Schwester.'],
    ['key','Geben Sie mir bitte den Schlüssel.','Kann ich bitte Ihren Stift haben?','Ja, hier, bitte.'],
    ['window','Machen Sie bitte das Fenster auf.','Können Sie bitte die Tür schließen?','Natürlich, das mache ich.']
  ]
}
const b = {
  id:'B',
  h:[
    audio('Wo arbeitet Frau Lang jetzt?', 'In der Schule.|Im Hotel.|Im Krankenhaus.',2,
      'früher 是过去。seit März 表示从三月一直到现在，在医院工作。',
      'Frau Lang, arbeiten Sie noch in der Schule?|Nein, da war ich früher. Seit März bin ich im Krankenhaus, in der Küche.|Ach, in dem neuen neben dem Hotel?|Ja, genau.',1,'🏫|🏨|🏥'),
    audio('Welche Tasche nimmt der Mann?', 'Die blaue.|Die rote.|Die schwarze.',0,
      '红色太小，虽然黑色便宜，他还是更喜欢蓝色。',
      'Die rote Tasche hier ist mir zu klein.|Ich habe noch eine große in Blau und eine in Schwarz. Die schwarze ist billiger.|Hm, die blaue gefällt mir besser. Die kaufe ich.|Gern. Die Kasse ist gleich da vorne.',1,'blue|red|black'),
    audio('Wie viele Eier braucht die Frau noch?', 'Zwei.|Vier.|Sechs.',1,
      '一共要六个，家里已有两个。noch 问还缺多少。',
      'Für den Kuchen brauche ich sechs Eier. Wie viele haben wir noch?|Moment, hier sind noch zwei.|Dann kauf bitte noch vier. Und vergiss das Mehl nicht!|Alles klar, bin gleich wieder da.',0,'2×🥚|4×🥚|6×🥚'),
    audio('Was macht das Paar am Abend?', 'Es geht ins Kino.|Es kocht zu Hause.|Es geht ins Restaurant.',1,
      '电影票卖完，餐厅又贵。最后同意一起在家做饭。',
      'Gehen wir heute Abend ins Kino?|Es gibt leider keine Karten mehr. Wollen wir essen gehen?|Das ist mir zu teuer. Lass uns doch zu Hause zusammen kochen.|Gute Idee! Ich mache den Salat.',0,'🎬|🍳|🍽️'),
    audio('Wann öffnet der Markt am Samstag?', 'Um 7.30 Uhr.|Um 8 Uhr.|Um 9 Uhr.',0,
      'am Samstag 才是问题限定。halb acht 比通常的八点早半小时。',
      'Ich möchte am Samstag früh auf den Markt. Macht der um neun auf?|Nein, in der Woche um acht, aber samstags schon um halb acht.|Gut, dann kaufe ich noch vor der Arbeit ein.',1,'🕢|🕗|🕘'),
    audio('Was hat der Mann im Zug vergessen?', 'Den Koffer.|Den Hut.|Den Schirm.',2,
      '手提箱和帽子都拿回来了。最后发现伞还在列车上。',
      'Hast du alles? Dein Koffer steht hier. Und dein Hut?|Den habe ich auf dem Kopf! Ach nein, mein Schirm!|Ist er noch im Zug?|Ja, er liegt unter dem Sitz. Und der Zug ist schon weg.',0,'🧳|🎩|☂️'),
    audio('Alle Gäste müssen das Schwimmbad sofort verlassen.',null,1,
      '只关闭室外区域，室内仍可游泳。',
      'Liebe Gäste, es regnet sehr stark. Bitte kommen Sie jetzt aus dem Wasser und gehen Sie nach drinnen. Sie können in unserer Halle noch bis zwanzig Uhr schwimmen.',1),
    audio('Die Eltern sollen ihre Tochter am Eingang abholen.',null,0,
      '广播先说找到孩子的地点，接人的地点是入口。',
      'Die kleine Lena sucht ihre Eltern. Wir haben Lena bei den Tieren im Park gefunden. Jetzt wartet sie bei uns am Eingang. Ihre Eltern kommen bitte zum Eingang.'),
    audio('Reisende nach Wien sollen zu Ausgang zwölf gehen.',null,0,
      '登机口从十换到了十二。geändert 提醒注意变化。',
      'Guten Morgen, liebe Gäste auf dem Flug nach Wien. Der Ausgang hat sich geändert. Bitte kommen Sie mit Ihren Karten zum Ausgang zwölf. Am Ausgang zehn können Sie heute nicht einsteigen.',1),
    audio('Im zweiten Stock gibt es heute günstige Schuhe.',null,1,
      '二楼是裤子，一楼才有特价鞋。',
      'Willkommen im Kaufhaus Wolke. Heute kosten alle Hosen im zweiten Stock nur fünfzehn Euro. Schuhe finden Sie im ersten Stock, heute zum halben Preis. Viel Spaß beim Einkaufen!'),
    audio('Was soll Oskar machen?', 'Ein Paket holen.|Bei der Post anrufen.|Ein Paket schicken.',0,
      'holen 的对象是包裹。打给祖母是 Eva 自己的事。',
      'Hallo Oskar, hier ist Eva. Die Post hat ein Paket für uns. Leider muss ich bis sieben arbeiten. Kannst du es bitte abholen? Die Karte liegt im Flur. Ich rufe später noch bei Oma an.'),
    audio('Welche Zimmernummer hat der Deutschkurs ab morgen?', '14.|40.|41.',2,
      '四楼是楼层，十四是旧教室。新教室是 einundvierzig。',
      'Guten Abend, hier ist Ihr Deutschlehrer Herr Fink. Unser Zimmer vierzehn ist zu klein. Ab morgen treffen wir uns im vierten Stock in Zimmer einundvierzig. Die Zeit bleibt gleich. Bis morgen!',1),
    audio('Was kostet das Essen pro Person?', '13 Euro.|30 Euro.|33 Euro.',0,
      'dreißig 指人数。dreizehn Euro 是每位的餐费。',
      'Hier ist das Restaurant Stadtblick. Für Ihre Feier mit dreißig Personen haben wir einen Raum frei. Das Essen kostet dreizehn Euro für jeden Gast. Die Getränke bezahlen Sie extra. Bitte melden Sie sich.'),
    audio('Wann kommt der Mann zurück?', 'Im Juni.|Im Juli.|Im August.',1,
      '问的是回来时间。六月出发，七月中旬回来，八月才开始上班。',
      'Hallo Papa, ich habe jetzt meine Fahrkarten. Ich fahre Ende Juni nach Spanien und komme Mitte Juli zurück. Dann habe ich noch etwas Zeit. Meine neue Arbeit beginnt erst im August.',1),
    audio('Was braucht Frau Klein von Mark?', 'Ein Foto.|Die neue Adresse.|Seine Unterschrift.',2,
      '照片和地址已经有了。动词 unterschreiben 对应名词 Unterschrift。',
      'Guten Tag, Mark, hier ist Frau Klein vom Sportverein. Danke für das Foto und Ihre neue Adresse. Auf dem Formular fehlt unten noch Ihr Name. Können Sie bitte morgen vorbeikommen und unterschreiben?')
  ],
  r:[
    ...note('Hallo Mehmet,\nmein Rad ist wieder in Ordnung. Ich fahre morgen mit dir an den See. Um acht ist es mir aber noch zu kalt. Können wir erst um zehn losfahren? Ich bringe Kaffee mit. Kaufst du bitte ein paar Brötchen?\nBis morgen!\nUte',
      ['Ute will schon um acht Uhr fahren.',1,'erst um zehn 是她提出的出发时间。'],
      ['Mehmet soll etwas zu essen kaufen.',0,'她负责咖啡，请 Mehmet 买面包。']),
    ...note('Liebe Eltern,\ndiesen Donnerstag endet der Unterricht für die Klasse 2 um 11 Uhr. Danach besuchen wir mit den Kindern das Theater. Die Karten kosten nichts. Für den Bus braucht jedes Kind zwei Euro. Bitte geben Sie Ihrem Kind etwas zu trinken mit. Um 15 Uhr sind wir wieder vor der Schule. Sie können die Kinder dort abholen.\nMit freundlichen Grüßen\nMiriam Engel',
      ['Die Klasse geht am Donnerstag ins Theater.',0,'Unterricht endet 表示上课结束，随后去剧院。'],
      ['Die Theaterkarten kosten zwei Euro.',1,'两欧是车费，戏票免费。'],
      ['Die Eltern holen die Kinder am Theater ab.',1,'dort 指上一句的 vor der Schule。']),
    ad('Sie möchten für ein Fest am Abend einen Raum für 40 Gäste mieten.', 'Café Rosen\nFeiern Sie mit uns! Gemütliches Zimmer für bis zu 25 Personen.', 'Gasthof Ritter\nUnser großer Saal für 30 bis 80 Gäste. Frei ab 17 Uhr.',1,'第一家最多容纳 25 人。'),
    ad('Sie suchen eine Arbeit am Wochenende.', 'Stadtbäckerei\nHilfe für den Verkauf gesucht. Sa und So von 6 bis 12 Uhr.', 'Bäckerei Süß\nJetzt auch am Samstag geöffnet. Wir suchen Fahrer für Montag bis Freitag.',0,'第二家周六营业，但招聘的工作在周一到周五。'),
    ad('Sie möchten einen Brief ins Ausland schicken und den Preis wissen.', 'Meine Post\nBriefe in Europa und in die ganze Welt. Was kostet mein Brief?', 'Schreib mal!\nGeschäftsbriefe auf Deutsch. Beispiele und Übungen zum Ausdrucken.',0,'第一家提供国际信件价格。第二家教写信。'),
    ad('Sie suchen eine Wohnung mit Balkon für sechs Monate.', 'Schön wohnen\nDrei Zimmer mit Balkon zu verkaufen. Garten und Garage.', 'Kurz zu Hause\nMöblierte Wohnung, zwei Zimmer, Küche, Bad, Balkon. Miete für 3 bis 12 Monate.',1,'zu verkaufen 指出售，后者租期允许半年。'),
    ad('Sie brauchen am Montag schon um 7 Uhr ein Taxi.', 'Taxi Ost\nWir fahren täglich zwischen 8 und 23 Uhr. Bestellen Sie online!', 'Taxi Blitz\nTag und Nacht, auch an Feiertagen. Auf Wunsch mit Kindersitz.',1,'Tag und Nacht 表示日夜都可叫车。'),
    sign('Im Park\nHier dürfen nur Kinder unter zwölf Jahren spielen.', 'Ein Kind von zehn Jahren darf hier spielen.',0,'unter zwölf 包括十岁。'),
    sign('Am Fahrkartenautomaten\nNur Kartenzahlung. Kein Bargeld.', 'Man kann hier mit Münzen bezahlen.',1,'硬币属于 Bargeld，机器只收卡。'),
    sign('Im Haus\nBitte Fahrräder im Hof abstellen. Flur frei halten!', 'Man darf sein Rad im Flur lassen.',1,'Flur 是走廊，车要停在院子里。'),
    sign('An der Bushaltestelle\nLinie 9 fährt sonntags zweimal pro Stunde, immer um .15 und .45.', 'Am Sonntag kommt um Viertel vor drei ein Bus.',0,'Viertel vor drei 是 2:45。'),
    sign('Am Kino\nIhr Film beginnt erst in 30 Minuten? Warten Sie gern in unserem Café im ersten Stock!', 'Im Kino gibt es ein Café.',0,'im ersten Stock 交代了咖啡馆所在楼层。')
  ],
  form:['Reservierung · Pension Morgenrot','Ihr Freund David Winter aus Bonn fährt mit seinem Bruder und seinem Vater nach Trier. Sie kommen am 12. Mai an und bleiben bis zum 16. Mai. Jeder braucht ein Einzelzimmer. Sie möchten morgens in der Pension frühstücken.',
    'Vorname · David',
    [['Familienname','Winter'],['Wohnort','Bonn'],['Anzahl der Einzelzimmer','3|drei'],['Zahl der Nächte','4|vier'],['Frühstück · ja oder nein','ja|mit Frühstück']]],
  mail:['Sie können morgen nicht zum Deutschkurs kommen. Schreiben Sie Ihrem Lehrer Herrn Blum.',
    ['Entschuldigen Sie sich.','Erklären Sie den Grund.','Fragen Sie nach den Hausaufgaben.'],
    'Lieber Herr Blum,\nleider kann ich morgen nicht zum Deutschkurs kommen. Das tut mir leid. Meine Tochter ist krank. Können Sie mir bitte die Hausaufgaben schicken?\nViele Grüße\nRobin',
    ['向老师致歉','说明明天缺席的原因','询问作业内容或请老师发来作业']],
  oral:[
    ['Buchstabieren Sie bitte den Namen Ihrer Stadt.','B, O, N, N.'],
    ['Wie lautet Ihre Postleitzahl?','Fünf, drei, eins, eins, eins.'],
    ['Reisen','Zug','Reisen Sie gern mit dem Zug?','Wohin fahren Sie im Sommer?','Im Sommer fahre ich nach Hamburg.'],
    ['Freizeit','Musik','Welche Musik hören Sie gern?','Was machen Sie am Sonntag?','Am Sonntag spiele ich Fußball.'],
    ['bread','Geben Sie mir bitte ein Stück Brot.','Bringen Sie mir bitte eine Tasse Tee.','Ja, sehr gern.'],
    ['light','Können Sie bitte das Licht anmachen?','Kann ich bitte Ihr Fahrrad nehmen?','Tut mir leid, ich brauche es selbst.']
  ]
}
const c = {
  id:'C',
  h:[
    audio('Wo treffen sich die Freunde?', 'An der Brücke.|Am Dom.|Im Park.',0,
      '先经过教堂，从桥边集合后再去公园。treffen 对应集合地点。',
      'Gehen wir nachher zusammen in den Park?|Ja, gern! Ich bin noch am Dom. Wo treffen wir uns?|Komm einfach zur Brücke. Da warte ich auf dich.|Gut, bis gleich!',0,'🌉|⛪|🌳'),
    audio('Wie ist das Wetter in Frankfurt jetzt?', 'Es schneit.|Es regnet.|Die Sonne scheint.',2,
      '下雪是对方所在的城市。法兰克福早上有雨，现在晴了。',
      'Hallo, bist du schon in Frankfurt? Hier in München schneit es.|Ja, ich bin schon da. Hier hat es heute Morgen geregnet. Aber jetzt scheint die Sonne.|Wie schön! Dann viel Spaß in Frankfurt!',1,'❄️|🌧️|☀️'),
    audio('Was sucht der Mann?', 'Sein Handy.|Seine Brille.|Seine Uhr.',1,
      '他想看清手表，缺的是眼镜。手机只能帮他查时间。',
      'Was suchst du denn? Dein Handy ist hier.|Das weiß ich. Aber wo ist meine Brille? Ohne die kann ich die Uhr nicht lesen.|Schau doch auf das Handy, da ist die Zeit ganz groß.',0,'📱|👓|⌚'),
    audio('Welche Größe braucht die Frau?', '36.|38.|40.',1,
      '36 太小，40 太大。最后一双正好合脚。',
      'Sind die Schuhe in Größe sechsunddreißig gut?|Nein, zu klein! Die in vierzig sind mir aber zu groß.|Hier ist noch ein Paar in achtunddreißig.|Die passen super. Die nehme ich.',1,'36|38|40'),
    audio('Was machen die Kinder heute Nachmittag?', 'Sie schwimmen.|Sie spielen Fußball.|Sie lesen.',2,
      'das Bad ist zu 排除游泳，下雨也踢不了球。最后去图书馆。',
      'Wollen die Kinder nachher wieder Fußball spielen?|Heute nicht, es regnet. Und das Bad ist auch zu.|Vielleicht haben sie Lust auf Bücher?|Ja! Wir gehen heute Nachmittag in die Bibliothek und lesen dort.',1,'🏊|⚽|📚'),
    audio('Wie lange dauert die Fahrt mit dem Bus?', '15 Minuten.|30 Minuten.|45 Minuten.',0,
      '三刻钟是步行时间，半小时是班次间隔。车程只有一刻钟。',
      'Wie komme ich zur Messe? Kann ich zu Fuß gehen?|Ja, aber das dauert fast eine Dreiviertelstunde. Mit dem Bus sind es nur fünfzehn Minuten.|Fährt der oft?|Alle dreißig Minuten.',0,'15′|30′|45′'),
    audio('Alle Reisenden müssen in Darmstadt aussteigen.',null,1,
      'nur die Fahrgäste nach Heidelberg 限定了人群，其他人可以留在车上。',
      'Nächster Halt, Darmstadt. Die Fahrgäste nach Heidelberg steigen hier bitte um. Alle anderen können in diesem Zug bleiben. Wir fahren in fünf Minuten weiter nach Mannheim.'),
    audio('Die Besucher sollen ihre Jacken mit in den Saal nehmen.',null,1,
      'abgeben 是交到门口寄存。只可带票进场。',
      'Liebe Gäste, unser Konzert fängt gleich an. Bitte geben Sie Ihre Jacken und Taschen am Eingang ab und nehmen Sie nur Ihre Eintrittskarten mit in den Saal. Vielen Dank!',1),
    audio('Wer am Bahnhof eine Tasche verloren hat, kann zur Information gehen.',null,0,
      'gefunden 是被找到，找回失物的地点是大厅问讯处。',
      'Am Fahrkartenautomaten ist eine gelbe Tasche gefunden worden. Ist das Ihre Tasche? Dann kommen Sie bitte mit Ihrem Ausweis zur Information in der großen Halle.'),
    audio('Die Gäste können draußen essen.',null,0,
      'im Garten 和 Essen nach draußen 表示餐点可以带到户外。',
      'Liebe Gäste, alle Tische hier im Restaurant sind leider besetzt. In unserem Garten gibt es noch freie Plätze. Sie können Ihr Essen gern mit nach draußen nehmen.',1),
    audio('Wofür braucht Lara Hilfe?', 'Für die Reise.|Für den Garten.|Für die Katze.',2,
      'Lara 要出门，邻居负责花园。给猫喂食才是她请对方做的事。',
      'Hallo, hier ist Lara. Ich fahre morgen für zwei Tage weg. Mein Nachbar kümmert sich schon um den Garten. Kannst du bitte morgens meiner Katze etwas zu essen geben? Den Schlüssel hast du ja noch.'),
    audio('Auf welchen Tag legt der Chef die Besprechung?', 'Auf Mittwoch.|Auf Donnerstag.|Auf Freitag.',0,
      'vor 表示提前。这次要把周四的会改到前一天。',
      'Guten Morgen, hier ist Herr Schwarz. Am Donnerstag bin ich in Berlin und am Freitag habe ich frei. Wir treffen uns deshalb schon einen Tag vor Donnerstag, also am Mittwoch, um halb neun im Büro.',1),
    audio('Welche Linie soll Lian nehmen?', 'Linie 4.|Linie 14.|Linie 40.',1,
      '四号线停运，vierzig 是车站旁的门牌号。vierzehn 才是公交线路。',
      'Hallo Lian, die Straßenbahn vier fährt heute leider nicht. Nimm einfach den Bus Nummer vierzehn bis zur Post. Ich warte vor dem Haus Nummer vierzig auf dich. Bis gleich!'),
    audio('Was soll der Kunde morgen mitbringen?', 'Den Pass.|Ein Foto.|Die alte Karte.',2,
      'Pass 和 Foto 都不需要了。只需交回旧卡。',
      'Guten Tag, hier ist die Stadtbibliothek. Ihre neue Karte ist fertig. Wir haben Ihr Foto noch. Einen Pass brauchen Sie auch nicht. Bitte bringen Sie morgen nur Ihre alte Karte mit.',1),
    audio('Wann kann man wieder anrufen?', 'Heute ab 13 Uhr.|Heute ab 13.30 Uhr.|Morgen ab 8 Uhr.',1,
      '电话午休到 halb zwei，也就是 13:30。八点是每天开始接听的时间。',
      'Sie hören den Anschluss der Firma Baum. Wir sind montags bis freitags ab acht Uhr für Sie da. Jetzt ist Mittagspause. Rufen Sie bitte heute ab halb zwei wieder an. Wir sind bis fünf Uhr im Büro.')
  ],
  r:[
    ...note('Liebe Sophie,\nich bin schon mit Emil beim Arzt. Die Einkaufsliste liegt auf dem Tisch. Bitte kaufe heute alles außer Obst. Äpfel und Bananen haben wir noch. Geld findest du in meiner blauen Tasche. Ich komme direkt nach dem Termin nach Hause.\nMama',
      ['Sophie soll auch Bananen kaufen.',1,'außer 表示排除，水果都不用买。'],
      ['Das Geld liegt auf dem Tisch.',1,'桌上是清单。钱在蓝色包里。']),
    ...note('Hallo Mark,\nwir machen nächste Woche eine Radtour. Leider kann meine Schwester nicht mitfahren. Du kannst deshalb ihr Rad nehmen. Am Freitagabend essen wir bei mir und am Samstag fahren wir um neun los. Wir schlafen eine Nacht in einem kleinen Hotel am Fluss. Dort bekommen wir auch Frühstück. Am Sonntag wollen wir zum Mittagessen schon wieder zu Hause sein. Kommst du mit?\nDein Tim',
      ['Mark braucht kein eigenes Fahrrad.',0,'可以用 Tim 姐妹的自行车。'],
      ['Die Radtour beginnt am Freitagabend.',1,'周五只聚餐，周六早上才出发。'],
      ['Tim möchte am Sonntag zu Hause Mittag essen.',0,'zum Mittagessen … zu Hause sein 表明希望回家吃午饭。']),
    ad('Sie suchen im Dezember einen warmen Mantel für Ihr Kind.', 'Miniwelt\nJacken und Mäntel für den Winter. Alles für Kinder von 2 bis 12.', 'Winter am Berg\nWarme Kleidung für Damen und Herren. Im Dezember besonders günstig!',0,'第一家明确有童装。'),
    ad('Sie möchten Ihr altes Sofa verkaufen.', 'Möbelhaus Mitte\nNeue Sofas aus Italien! Wir bringen Ihr neues Sofa direkt zu Ihnen.', 'Zweite Hand\nWir kaufen gebrauchte Tische, Schränke und Sofas. Schicken Sie uns ein Foto!',1,'对方收购旧物，你才能卖掉自己的沙发。'),
    ad('Sie sind Anfängerin und möchten am Computer arbeiten lernen.', 'PC für alle\nKurse für den Start. Wir üben Schreiben, E-Mails und das Internet.', 'Arbeit am Computer\nWir suchen Mitarbeiter fürs Büro. Gute Computerkenntnisse sind wichtig.',0,'lernen 是学习需求，第二家在招聘。'),
    ad('Sie möchten mit dem Schiff nur von Frankfurt nach Mainz fahren.', 'Mainfahrt\nMainz 10.00 → Frankfurt 12.30. Von dort weiter bis Hanau.', 'Schiff Blau\nFrankfurt ab 9.00 → Mainz an 12.00. Einfache Fahrt oder hin und zurück.',1,'第二家方向正确且可以买单程。'),
    ad('Sie wollen Ihre Freundin am Flughafen abholen. Ist der Flug pünktlich?', 'Flughafen aktuell\nHeute in Frankfurt. Ankunft und Abflug aller Maschinen mit Uhrzeit und Verspätung.', 'Auto am Flughafen\nAbholen und Parken. Preise für Kurzparker. Bus zum Parkplatz.',0,'查飞机是否晚点要找 Ankunft 与 Verspätung，第二家只介绍停车。'),
    sign('Im Restaurant\nMittagskarte nur von Montag bis Freitag, außer an Feiertagen.', 'An Feiertagen gibt es das Mittagsangebot nicht.',0,'außer an Feiertagen 明确排除节假日。'),
    sign('An der Tür\nZahnarztpraxis im zweiten Stock. Bitte klingeln Sie unten.', 'Man soll zuerst unten klingeln.',0,'unten 是楼下，klingeln 是按铃。'),
    sign('Am See\nSchwimmen erlaubt. Hunde dürfen nicht ins Wasser.', 'Man darf hier mit seinem Hund im See schwimmen.',1,'人可以游泳，狗不能下水。'),
    sign('Im Geschäft\nDrei Tassen kaufen, nur zwei bezahlen. Gilt heute bis 18 Uhr.', 'Sie kaufen heute um 17 Uhr drei Tassen und bezahlen zwei.',0,'下午五点还没到活动截止时间。'),
    sign('Am Rathaus\nHeute keine Termine ohne Anmeldung. Melden Sie sich bitte vorher online an.', 'Man kann heute ohne Anmeldung ins Büro kommen.',1,'vorher 意为事先，需要提前网上登记。')
  ],
  form:['Bestellung · Blumen am Markt','Ihre Nachbarin Jasmin Wolf bestellt Blumen zum Geburtstag ihres Vaters. Er heißt Peter Wolf und wohnt in der Parkstraße 27 in Kassel. Am Dienstag soll er die Blumen bekommen. Jasmin bestellt zwölf rote Rosen und bezahlt bar.',
    'Bestellerin · Jasmin Wolf',
    [['Vorname des Vaters','Peter'],['Hausnummer','27|siebenundzwanzig'],['Ort','Kassel'],['Lieferung am','Dienstag|am Dienstag|Di.'],['Anzahl der Rosen','12|zwölf|zwoelf']]],
  mail:['Sie wollen in einer Musikschule Klavier lernen. Schreiben Sie eine E-Mail an die Schule.',
    ['Was möchten Sie lernen?','Wann haben Sie Zeit?','Fragen Sie nach dem Preis.'],
    'Sehr geehrte Damen und Herren,\nich möchte gern Klavier spielen lernen. Ich kann am Montag und am Mittwoch ab 18 Uhr kommen. Wie viel kostet eine Stunde?\nViele Grüße\nKim',
    ['说明想学钢琴','写明自己有空的时间','主动询问费用']],
  oral:[
    ['Buchstabieren Sie bitte Ihren Familiennamen.','K, O, C, H.'],
    ['Nennen Sie bitte eine Telefonnummer.','Null, eins, fünf, null, null, null, null.'],
    ['Essen','Obst','Welches Obst essen Sie gern?','Was essen Sie morgens?','Meistens esse ich Brot und Käse.'],
    ['Familie','Eltern','Wo wohnen Ihre Eltern?','Haben Sie Geschwister?','Ja, ich habe einen Bruder.'],
    ['bag','Können Sie bitte meine Tasche tragen?','Zeigen Sie mir bitte den Weg zur Post.','Gern. Gehen Sie hier nach rechts.'],
    ['phone','Darf ich bitte Ihr Telefon benutzen?','Geben Sie mir bitte die Zeitung.','Hier ist sie. Bitte schön.']
  ]
}

const intro = 'Willkommen! Ich bin Carla. Ich komme aus Bonn und fahre gern Rad. Stellen Sie sich jetzt bitte vor.'
const ask = 'Jetzt stellen Sie eine Frage. Ein Beispiel zum Thema Schule. Wann beginnt der Unterricht?'
const request = 'Nun bitten Sie um etwas. Zum Beispiel: Einen Kaffee, bitte!'
const speaking = p => {
  const [sp,num,q,r,x,y]=p.oral
  const cards=[
    [1,'自我介绍','Name · Alter · Land · Wohnort · Sprachen · Beruf · Hobby',intro,'Ich heiße Alex Koch, bin dreißig und komme aus Österreich. Ich wohne in Bonn und arbeite als Koch. Ich spreche Deutsch und Englisch und lese gern.'],
    [1,'拼读','Buchstabieren',...sp],
    [1,'说数字','Eine Nummer',...num],
    ...[q,r].flatMap(([topic,word,model,peer,reply],i)=>[
      [2,'按词卡提问',topic+' · '+word,'Fragen Sie bitte zum Thema '+topic+'.',model,null,i?[]:[[ask,0],['Um acht Uhr.',1]]],
      [1,'回应同伴',topic,peer,reply,null,[],1]
    ]),
    ...[x,y].flatMap(([icon,model,peer,reply],i)=>[
      [2,'根据图卡提出请求','Eine Bitte','Sie haben eine Bitte.',model,icon,i?[]:[[request,0],['Sehr gern!',1]]],
      [1,'回应请求','Ihre Reaktion',peer,reply,null,[],1]
    ])
  ]
  return cards.map(([max,name,card,line,model,icon,before=[],voice=0],i)=>({
    max,name,card,model,icon,part:i<3?1:i<7?2:3,sound:[...before,[line,voice]]
  }))
}
export const papers=[a,b,c,...reserve({audio,note,ad,sign})].map(p=>({...p,s:speaking(p)}))
export const testVoice = [['Guten Tag. Hören Sie mich gut?',0],['Ja, ich höre Sie sehr gut.',1]]
export const demo = [
  audio('Wohin geht die Frau?', 'Zum Arzt.|Zum Bäcker.|Zum Bahnhof.',1,'Sie kauft Brot beim Bäcker.',
    'Gehst du zum Arzt?|Nein, ich hole nur schnell Brot beim Bäcker.',1,'🩺|🥐|🚉'),
  audio('Es gibt heute kein Frühstück.',null,1,'Frühstück gibt es ab acht.',
    'Liebe Gäste! Unser Frühstück beginnt heute erst um acht Uhr. Danke für Ihr Verständnis.',1)
]
export const directions = [
  'Sie hören sechs Gespräche. Wählen Sie die passende Antwort. Sie hören jedes Gespräch zweimal. Zuerst ein Beispiel.',
  'Jetzt hören Sie vier Durchsagen, jede nur einmal. Ist der Satz richtig oder falsch? Hier ist ein Beispiel.',
  'Sie hören fünf Nachrichten. Jede Nachricht hören Sie zweimal. Wählen Sie die passende Antwort.'
]
export const numberLine = i=>'Nummer '+(i+1)+'.'
const all=[...testVoice,...directions.map(x=>[x,0]),...demo.flatMap(x=>x.sound),...a.h.map((_,i)=>[numberLine(i),0]),
  ...papers.flatMap(p=>[...p.h,...p.s].flatMap(item=>item.sound)),
  ...papers.flatMap(p=>p.s.map(item=>[item.model,0]))]
export const examLines=[...new Map(all.map(line=>[JSON.stringify(line),line])).values()]
