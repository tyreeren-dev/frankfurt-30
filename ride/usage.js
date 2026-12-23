// One original retrieval context for each production priority. Only text
// between [ ] is requested. Alternatives are checked locally, never generated.
// Headword | context | meaning | optional cue | optional alternative fillings
const contexts=`
nach|Dieser Zug fährt [nach] Mainz.|这趟车开往美因茨。|问去哪个城市时找方向词。
fahren|Er [fährt] heute nach Mainz.|他今天乘车去美因茨。|er 需要第三人称单数，注意 a 变音。
die Fahrkarte|Ich brauche [eine Fahrkarte] nach Hanau.|我需要一张去哈瑙的车票。|一张，用不定冠词。
das Gleis|Von welchem [Gleis] fährt der Zug ab?|火车从几号站台开？|welchem 已经担当限定词。
der Zug|Ich nehme [den Zug] um neun.|我坐九点那趟火车。|特指九点这趟，nehmen 后用第四格。
der Bahnhof|Wir treffen uns vor [dem Bahnhof].|我们在火车站前见。|在某处，vor 后用第三格，加定冠词。
ankommen|Wann [kommt] ihr in Frankfurt an?|你们什么时候到法兰克福？|最后的 an 已经给出，主语是 ihr。
abfahren|Wann [fährt] der Zug ab?|这趟火车什么时候开？|句尾已经有 ab，只填写变位的部分。
einsteigen|Bitte [steigen] Sie jetzt ein!|请您现在上车！|礼貌请求，ein 已经放到结尾。
aussteigen|Hier steigen wir [aus].|我们在这里下车。|这里要填表示离开车厢的前缀。
hier|Ich warte [hier] auf dich.|我在这里等你。|就在说话的这个地方。

ich|Heute bin [ich] neu im Büro.|今天我是办公室的新人。|看 bin 的人称。
sein|Du [bist] also Kim!|原来你就是 Kim！|du 配什么形式？
heißen|Wie [heißt] du?|你叫什么名字？|注意 ß 后的词尾。
der Name|Mein [Name] ist Kim Li.|我的名字是 Kim Li。|Mein 后不再加冠词。
arbeiten|Wo [arbeitet] deine Schwester?|你姐姐在哪里工作？|看单数主语，词干末尾是 t。
kommen|Woher [kommst] du?|你从哪里来？|主语是 du。
aus|Lea kommt [aus] Bonn.|Lea 来自波恩。|说明来自哪个城市。
Sie|Wie heißen [Sie]?|请问您叫什么名字？|礼貌称呼，首字母大写。
mein|Das ist [meine] Kollegin Lea.|这位是我的同事 Lea。|Kollegin 是阴性。
bei|Ich arbeite [bei] einer Bank.|我在一家银行工作。|表示为一家机构工作。
die Arbeit|Nach [der Arbeit] gehe ich nach Hause.|下班后我回家。|nach 后用第三格，加定冠词。

das Brötchen|Ich nehme zwei [Brötchen].|我要两个小圆面包。|两个也保留原来的样子。
bitte|Einen Tee, [bitte]!|请来一杯茶！|让点单听起来更客气。
der Kaffee|Ich möchte [einen Kaffee].|我想要一杯咖啡。|阳性，一杯，作宾语。
mitnehmen|Kann ich das [mitnehmen]?|我可以把这个带走吗？|kann 后的动词在句尾保持完整。
bar|Kann ich [bar] bezahlen?|可以付现金吗？|不用卡，直接用现金。
danke|Nein, [danke]. Ich habe schon Brot.|不用了，谢谢。我已经有面包了。|用一个词表示感谢。
möchten|Was [möchtest] du trinken?|你想喝什么？|du 的礼貌愿望形式。
gern|Ich esse [gern] Brötchen.|我喜欢吃小圆面包。|用表示乐意的副词。|gerne
das Brot|Wie viel kostet [das Brot] hier?|这里这个面包多少钱？|指眼前这个，用定冠词。
mit|Für mich einen Kaffee [mit] Milch, bitte.|请给我一杯加奶咖啡。|表示加了什么。
die Milch|Ist [die Milch] noch gut?|这牛奶还新鲜吗？|说的是手边的牛奶，加定冠词。

kaufen|Was [kaufst] du heute?|你今天买什么？|主语是 du。
kein|Wir haben [keine] Eier mehr.|我们没有鸡蛋了。|否定复数名词。
die Flasche|Bitte bring zwei [Flaschen] Wasser mit.|请带两瓶水来。|数字后要复数。
bezahlen|Wo kann ich [bezahlen]?|我可以在哪里付款？|kann 后放完整动词。|zahlen
das Gemüse|Ich wasche [das Gemüse].|我把这些蔬菜洗一洗。|用定冠词，Gemüse 作整体说。
kosten|Was [kosten] die Äpfel?|这些苹果多少钱？|注意主语是复数。
das Obst|Wo finde ich [das Obst]?|请问水果放在哪里？|用定冠词，表示这一类商品。
der Apfel|Ich brauche noch [einen Apfel].|我还需要一个苹果。|一个阳性名词作宾语。
einkaufen|Wir kaufen heute zusammen [ein].|我们今天一起采购。|猜一猜 kaufen 少了哪个前缀。
nein|[Nein], wir brauchen keine Milch.|不，我们不需要牛奶。|先用一个词否定。
die Kasse|Ich warte an [der Kasse].|我在收银台等。|是位置，an 后跟第三格定冠词。

die Wohnung|Ist [die Wohnung] noch frei?|这套公寓还空着吗？|特指广告里的这套。
die Miete|Wie hoch ist [die Miete]?|租金是多少？|德语常问租金有多高，加定冠词。
mieten|Wir möchten ein Zimmer [mieten].|我们想租一个房间。|möchten 后用动词原形。
günstig|Das Zimmer ist sehr [günstig].|这个房间很实惠。|用 g 开头的词。
ruhig|Ist es hier nachts [ruhig]?|这里晚上安静吗？|问噪声情况。
haben|Die Wohnung [hat] zwei Zimmer.|这套公寓有两个房间。|主语是一套公寓。
wohnen|Wo [wohnt] ihr jetzt?|你们现在住在哪里？|主语是 ihr。
wie|[Wie] groß ist das Bad?|浴室有多大？|问程度或大小。
in|Wir wohnen [in] Frankfurt.|我们住在法兰克福。|是在城里居住。
die Straße|Wie heißt [die Straße]?|这条街叫什么名字？|加定冠词。
das Haus|Vor [dem Haus] ist ein Garten.|房子前面有个花园。|说位置，用第三格定冠词。

das Bad|Die Dusche ist im [Bad].|淋浴在浴室里。|im 已经包括冠词。
die Küche|Wir sitzen in [der Küche].|我们坐在厨房里。|表示位置，用第三格定冠词。
der Stock|Ich wohne im zweiten [Stock].|我住在二楼。|序数词后填楼层名词。|Stockwerk
die Treppe|Ich nehme [die Treppe].|我走楼梯。|指这里的楼梯，带定冠词。
der Aufzug|Gibt es hier [einen Aufzug]?|这里有电梯吗？|es gibt 后用第四格，加不定冠词。
der Schlüssel|Haben Sie [den Schlüssel] für mich?|您有留给我的那把钥匙吗？|特指一把，作宾语。
oben|Das Schlafzimmer ist [oben].|卧室在楼上。|与 unten 相对。
unten|Der Eingang ist [unten].|入口在楼下。|与 oben 相对。
öffnen|Können Sie das Fenster [öffnen]?|您能打开窗户吗？|礼貌请求，句尾放完整动词。|aufmachen
schließen|Bitte [schließen] Sie die Tür.|请您把门关上。|礼貌命令的动词放在 Sie 前。
die Dusche|Das Zimmer hat [eine Dusche].|这个房间有一个淋浴间。|一间，用不定冠词。

helfen|[Hilfst] du mir mit dem Tisch?|你帮我搬一下桌子好吗？|du 的形式里 e 变成 i。
das Sofa|Das Buch liegt auf [dem Sofa].|书在沙发上。|说位置，auf 后接第三格定冠词。
der Schrank|Ich stelle die Lampe neben [den Schrank].|我把灯放到柜子旁边。|移动到那里，用第四格定冠词。
stellen|Wohin [stellen] wir den Tisch?|我们把桌子放到哪里？|主语是 wir。
die Möbel|Unsere [Möbel] kommen heute.|我们的家具今天送来。|这个词在这里用复数。
anmachen|Mach bitte das Licht [an]!|请把灯打开！|句尾放表示打开的前缀。
neu|Der Tisch ist [neu].|这张桌子是新的。|放在 ist 后，不加词尾。
das Licht|Kannst du [das Licht] ausmachen?|你能把灯关上吗？|用定冠词。
schwer|Die Kiste ist zu [schwer].|这个箱子太重了。|与 leicht 相对。
fertig|Sind wir schon [fertig]?|我们已经弄完了吗？|描述完成的状态。
auf|Die Brille liegt [auf] dem Tisch.|眼镜在桌子上。|表示接触桌面。

bitten|Ich [bitte] dich um Hilfe.|我请你帮忙。|jemanden um Hilfe bitten。
besuchen|Wann [besuchst] du uns?|你什么时候来我们这里做客？|问 du 的安排。
kennenlernen|Wir lernen heute die Nachbarn [kennen].|我们今天认识新邻居。|kennenlernen 的一部分会留在句尾。
hallo|[Hallo], ich bin Mia!|你好，我是 Mia！|说一个以 H 开头的招呼语。
die Frau|Wie heißt [die Frau] von nebenan?|隔壁那位女士叫什么？|指出特定的人，用定冠词。
auch|Wohnst du [auch] hier?|你也住在这里吗？|表示和对方一样。
unser|Das ist [unsere] Küche.|这是我们的厨房。|Küche 是阴性。
wir|Morgen kommen [wir] zu euch.|明天我们去你们那里。|填说话人这一方的复数主语。
zu|Kommst du am Samstag [zu] mir?|你周六来我家吗？|去某个人那里，后接第三格。
dein|Ist das [deine] Tasche?|这是你的包吗？|Tasche 是阴性。
entschuldigen|[Entschuldigen] Sie bitte, ist hier noch frei?|打扰一下，这里还有空位吗？|礼貌地叫住陌生人。


das Konto|Ich möchte [ein Konto] eröffnen.|我想开一个账户。|一个，用不定冠词。
der Ausweis|Bitte zeigen Sie mir [den Ausweis].|请给我看一下您的证件。|特指手头的证件，用第四格定冠词。|Ihren Ausweis
das Formular|Ich brauche [ein Formular].|我需要一张表格。|中性名词，用不定冠词。
der Vorname|Wie ist Ihr [Vorname]?|您的名是什么？|不包含姓。
der Familienname|Bitte schreiben Sie hier Ihren [Familiennamen].|请把您的姓写在这里。|Name 作宾语时加 n。|Nachnamen
die Bank|Ich gehe jetzt zur [Bank].|我现在去银行。|zur 已包含冠词。
das Geld|Wo kann ich [Geld] abholen?|我可以在哪里取钱？|泛指钱，不加冠词。
ausfüllen|Bitte füllen Sie diese Seite [aus].|请您把这一页填好。|ausfüllen 的前缀在句末。
ja|[Ja], die Adresse ist richtig.|是的，地址没错。|先用一个词肯定。
wie viel|[Wie viel] Geld brauchen Sie?|您需要多少钱？|Geld 不按个数来数。
die Unterschrift|Hier fehlt noch Ihre [Unterschrift].|这里还少您的签名。|填名词，不用动词 unterschreiben。

der Absender|Wer ist [der Absender]?|寄件人是谁？|定冠词和名词一起写。
der Empfänger|Für [den Empfänger] ist das Paket kostenlos.|收件人不用付这个包裹的钱。|für 后的阳性名词用第四格定冠词。
die Adresse|Wie ist Ihre neue [Adresse]?|您的新地址是什么？|前面已有 Ihre。
die Postleitzahl|Bitte nennen Sie mir [die Postleitzahl].|请告诉我邮编。|用定冠词，把 Post、Leit 和 Zahl 连起来写。
schicken|Wohin [schicken] Sie das Paket?|您要把包裹寄到哪里？|主语是礼貌的 Sie。|verschicken
schreiben|Ich [schreibe] meiner Schwester eine Karte.|我给姐姐写一张明信片。|主语是 ich。
der Brief|Ich möchte [einen Brief] schicken.|我想寄一封信。|一封，第四格。
der Gruß|Viele [Grüße] aus Frankfurt!|从法兰克福送来问候！|信末的常用复数。
die Post|Ich muss noch zur [Post].|我还得去一趟邮局。|zur 已包含阴性冠词。
der Buchstabe|Der erste [Buchstabe] ist ein M.|第一个字母是 M。|用单数主格。
liebe|[Liebe] Mia, wie geht es dir?|亲爱的 Mia，你好吗？|给女性朋友写信的称呼。

anrufen|Ich rufe dich morgen [an].|我明天给你打电话。|anrufen 的前缀放句尾。
die Nummer|Haben Sie meine [Nummer]?|您有我的号码吗？|前面已有 meine。|Telefonnummer
langsam|Sprechen Sie bitte etwas [langsamer].|请您说慢一些。|etwas 后面在比较语速。
sprechen|[Sprichst] du Deutsch?|你会说德语吗？|du 的词干元音会变。
wiederholen|Können Sie das bitte [wiederholen]?|您可以再说一遍吗？|重复的意思，整个动词放在句尾。
hören|Ich [höre] Sie nicht gut.|我听不清您说的话。|主语是 ich。
telefonieren|Er [telefoniert] gerade.|他正在打电话。|主语是 er。
buchstabieren|Wie [buchstabiert] man das?|这个怎么拼？|man 后用第三人称单数。
das Handy|Wo ist mein [Handy]?|我的手机在哪里？|德语日常说手机常用 H 开头的词。
das Problem|Ich habe [ein Problem] mit dem Internet.|我的网络出了点问题。|一个问题，用中性不定冠词。
der Moment|[Einen Moment] bitte!|请稍等！|把它当成第四格的固定短语。|Moment

geradeaus|Gehen Sie immer [geradeaus].|请一直往前走。|这里不转弯。
links|An der Ampel bitte nach [links].|到红绿灯请左转。|和 rechts 相反。
rechts|Das Hotel ist [rechts] neben der Bank.|酒店在银行右边。|和 links 相反。
die Haltestelle|Wir warten an [der Haltestelle].|我们在公交站等。|在某处，用第三格定冠词。
die Ecke|Die Post ist gleich um [die Ecke].|邮局拐个弯就到。|um 后接第四格，用定冠词。
der Bus|Ich fahre mit [dem Bus] zur Arbeit.|我坐公交去上班。|mit 后用第三格定冠词。
stehen|Wo [steht] dein Auto?|你的车停在哪里？|Auto 是单数。
dort|Das Museum ist gleich [dort] drüben.|博物馆就在那边。|和 hier 相对。|da
dann|Erst links, [dann] rechts.|先左转，然后右转。|和 erst 搭配。|danach
der Eingang|Wir treffen uns am [Eingang].|我们在入口见。|am 已包含定冠词。
die Entschuldigung|[Entschuldigung], wo ist das Museum?|打扰一下，请问博物馆在哪里？|问路前，用一个名词打招呼。

der Termin|Ich brauche heute noch [einen Termin].|我今天还需要一个预约。|一个，阳性第四格。
die Praxis|Wann öffnet [die Praxis]?|这家诊所几点开门？|特指这家，用定冠词。
seit|Ich bin [seit] zwei Tagen krank.|我生病两天了。|从过去一直到现在。
heute|Kann ich noch [heute] kommen?|我今天还能来吗？|就在说话的这一天。
krank|Ich kann nicht arbeiten. Ich bin [krank].|我没法工作。我生病了。|描述身体状态。
der Arzt|Morgen gehe ich zum [Arzt].|我明天去看医生。|zum 已包括冠词。
gehen|Wie [geht] es Ihnen?|您好吗？|这里主语是 es。
jetzt|Haben Sie [jetzt] Zeit?|您现在有时间吗？|表示此刻。|gerade
die Uhr|Die Praxis öffnet um acht [Uhr].|诊所八点开门。|数字后补报时的单位。
um|Mein Termin ist [um] halb zehn.|我预约在九点半。|具体时刻前用什么介词？
warten|Bitte [warten] Sie hier.|请您在这里等。|礼貌请求，动词在前。

bekommen|Wo [bekomme] ich hier Wasser?|这里哪里能买到水？|主语是 ich，强调能取得什么。
nehmen|Wie oft [nimmst] du die Tabletten?|你多久吃一次这些药片？|du 形式里 nehmen 的词干要换。
ohne|Den Tee bitte [ohne] Zucker.|茶请别加糖。|和 mit 相对。
brauchen|Wir [brauchen] noch ein Thermometer.|我们还需要一个体温计。|主语是 wir。
für|Das ist [für] meinen Sohn.|这是给我儿子的。|指出东西给谁。
müssen|Ich [muss] heute zu Hause bleiben.|我今天必须待在家。|ich 的形式里注意变音。
nicht|Der Tee ist [nicht] heiß.|这茶不烫。|否定的是形容词。
gut|Mir geht es wieder [gut].|我又好起来了。|表示状态恢复。
der Tee|Ich trinke [einen Tee].|我喝一杯茶。|一杯，阳性第四格。
trinken|Was [trinkt] ihr morgens?|你们早晨喝什么？|主语是 ihr。
sollen|Was [soll] ich jetzt tun?|我现在该做什么？|询问别人的建议。

bestellen|Wir möchten jetzt [bestellen].|我们现在想点单。|möchten 后用动词原形。
die Rechnung|[Die Rechnung], bitte!|麻烦结账！|直接要账单，加定冠词。
der Salat|Als Vorspeise nehme ich [einen Salat].|前菜我要一份沙拉。|一份，阳性第四格。
die Karte|Kann ich bitte [die Karte] haben?|能给我看看菜单吗？|这里是问服务员要菜单，用定冠词。|die Speisekarte
das Glas|Für mich [ein Glas] Wasser, bitte.|请给我一杯水。|一个玻璃杯，中性。
essen|Was [isst] du gern?|你喜欢吃什么？|du 的形式，注意与 ist 区分。
das Essen|Wie war [das Essen]?|这顿饭怎么样？|特指刚吃的饭，加定冠词。
bringen|[Bringen] Sie uns bitte zwei Gläser.|请给我们拿两个玻璃杯来。|正式请求的动词放在句首。
das Restaurant|Wir essen heute im [Restaurant].|我们今天在餐馆吃饭。|im 已包括冠词。
mögen|[Magst] du Fisch?|你喜欢吃鱼吗？|问通常喜欢什么，主语是 du。
der Tisch|Ist [der Tisch] am Fenster noch frei?|窗边这张桌子还空着吗？|问特定桌子，在句中作主语。

die Jacke|Ich möchte [die Jacke] anprobieren.|我想试穿这件夹克。|特指眼前这件，加定冠词。
die Farbe|Welche [Farbe] gefällt Ihnen?|您喜欢哪种颜色？|Welche 后是单数名词。
die Größe|Haben Sie das auch in meiner [Größe]?|这款有我的尺码吗？|前面已经有 meiner。
dieser|[Diese] Jacke ist zu klein.|这件夹克太小了。|Jacke 是阴性。
welcher|[Welchen] Pullover möchten Sie?|您想要哪件套头衫？|阳性名词作宾语。
gefallen|Die Schuhe [gefallen] mir.|我喜欢这双鞋。|这里做主语的是复数的鞋。
lieber|Ich nehme [lieber] die blaue Jacke.|我更愿意拿那件蓝夹克。|gern 的比较级。
der Preis|Ist [der Preis] für beide zusammen?|这个价格是两件加起来的吗？|这里是特指的主语。
teuer|Das ist mir zu [teuer].|对我来说太贵了。|和 billig 相反。
billig|Die Tasche war sehr [billig].|这个包很便宜。|用 b 开头的词。
sehr|Die Jacke gefällt mir [sehr] gut.|我非常喜欢这件夹克。|在 gut 前面加强语气。


der Raum|Wir treffen uns in [Raum] zwölf.|我们在十二号房间见面。|后面直接跟编号，不加冠词。|Zimmer
die Frage|Ich habe noch [eine Frage].|我还有一个问题。|一个，用阴性不定冠词。
antworten|Bitte [antworten] Sie heute noch.|请您今天之内答复。|表示礼貌请求。
wichtig|Die Besprechung ist [wichtig].|这次会议很重要。|放在 ist 后面，词尾不变。
pünktlich|Bitte kommen Sie [pünktlich].|请您准时来。|留意 ü。
aber|Um fünf geht es, [aber] um vier nicht.|五点可以，但四点不行。|后半句转折。
fragen|Ich [frage] meinen Chef.|我去问问上司。|主语是 ich。
sagen|Können Sie mir die Uhrzeit [sagen]?|您能告诉我时间吗？|können 后的动作在句尾。
warum|[Warum] kommt Ben später?|Ben 为什么会晚一点来？|问原因。
was|[Was] machen wir jetzt?|我们现在做什么？|问事情。
schon|Ist Lea [schon] da?|Lea 已经到了吗？|表示比预想的时间早。|bereits

der Urlaub|Ich bin nächste Woche im [Urlaub].|我下周休假。|im 已经包含冠词。
frei|Am Freitag habe ich [frei].|我周五休息。|frei haben 表示不用上班。
ab|[Ab] Montag bin ich wieder da.|我从周一开始回来上班。|强调接下来的起点。
bis|Ich arbeite heute [bis] fünf.|我今天工作到五点。|只填结束时间前的词。
denn|Ich gehe früher, [denn] ich habe einen Termin.|我提早走，因为我有个预约。|原因句里的动词仍在第二位。
morgen|Heute geht es nicht. Passt es [morgen]?|今天不行。明天合适吗？|不是问上午，是说第二天。
leider|Ich kann [leider] nicht kommen.|很遗憾，我来不了。|用一个词委婉拒绝。
wann|[Wann] hast du Urlaub?|你什么时候休假？|问时间。
die Zeit|Haben Sie kurz [Zeit]?|您有一点时间吗？|固定说法，不加冠词。
die Stunde|Ich komme [eine Stunde] später.|我晚一个小时到。|说时长，小时用阴性名词。
viel|Heute haben wir [viel] Arbeit.|我们今天工作很多。|Arbeit 作为整体，不用复数。

der Kurs|Wann beginnt [der Kurs]?|这门课何时开始？|课程是句子的主语，加定冠词。
lernen|Wie lange [lernst] du schon Deutsch?|你学德语多久了？|主语是 du。
die Sprache|Welche [Sprachen] sprechen Sie?|您会说哪些语言？|问好几种，用复数。
verstehen|Das [verstehe] ich nicht.|这点我不明白。|Das 放在句首，主语仍是 ich。
die Prüfung|Ich habe morgen [eine Prüfung].|我明天有一场考试。|一场，用不定冠词。
sich anmelden|Ich melde [mich] für den Kurs an.|我报名参加这门课。|sich 在 ich 后要换成哪个代词？
bedeuten|Was [bedeutet] dieses Wort?|这个词是什么意思？|主语是单数，词干以 t 结尾。
das Beispiel|Können Sie [ein Beispiel] geben?|您能举个例子吗？|一个，用中性不定冠词。
das Wort|Ich kenne schon viele [Wörter].|我已经认识很多单词。|单个词的复数要变音。
der Satz|Schreiben Sie bitte [einen Satz].|请写一个句子。|一个，阳性第四格。
richtig|Ist meine Antwort [richtig]?|我的回答正确吗？|和 falsch 相对。

das Kind|Wo sind [die Kinder]?|孩子们在哪里？|句中的动词是 sind，名词用复数，加定冠词。
die Schule|Nach [der Schule] gehe ich nach Hause.|放学后我回家。|nach 后用第三格定冠词。
abholen|Wer holt dich heute [ab]?|今天谁接你？|可分动词的小尾巴。
der Bleistift|Kann ich [einen Bleistift] haben?|可以给我一支铅笔吗？|一支，阳性第四格。
die Eltern|Ich spreche mit [den Eltern].|我在和家长们说话。|mit 后用第三格，复数定冠词也要变。
lesen|Was [liest] du da?|你在读什么？|lesen 的 du 形式里 e 变 ie。
das Buch|Ich suche [das Buch] von Leo.|我在找 Leo 的那本书。|特指那一本，用定冠词。
der Vater|Das ist mein [Vater].|这是我父亲。|前面已有 mein。
die Tochter|Meine [Tochter] ist sieben Jahre alt.|我女儿七岁。|前面已有 meine。
der Lehrer|Ich möchte mit [dem Lehrer] sprechen.|我想和那位男老师谈谈。|mit 后面用第三格定冠词。
alt|Wie [alt] ist Ihr Sohn?|您的儿子多大了？|问年龄常用的形容词。

der Hund|Wir haben [einen Hund].|我们养了一只狗。|一只，阳性第四格。
der Baum|Er sitzt unter [dem Baum].|它坐在树下。|表示位置，unter 后用第三格定冠词。
erlauben|Hier sind Hunde [erlaubt].|这里允许带狗。|看告示，用表示获准的形式。
dürfen|[Darf] ich hier spielen?|我可以在这里玩吗？|问许可，主语是 ich。
verboten|Hier ist Radfahren [verboten].|这里禁止骑车。|看表示禁止的告示。
spielen|Die Kinder [spielen] im Park.|孩子们在公园玩。|主语是复数。
man|Darf [man] hier grillen?|这里可以烧烤吗？|泛指人，不是 Mann。
immer|Er kommt [immer] um acht.|他总是八点来。|表示每次都这样。
nie|Ben raucht [nie].|Ben 从来不抽烟。|和 immer 相反。|niemals
das Fahrrad|Ich komme mit [dem Fahrrad].|我骑自行车来。|mit 后用第三格定冠词。|dem Rad
der Garten|Der Hund ist im [Garten].|狗在花园里。|im 已经包括冠词。

das Wetter|Wie ist [das Wetter] heute?|今天天气怎么样？|加定冠词，说天气本身。
regnen|Morgen [regnet] es.|明天下雨。|天气用 es，注意词尾。
der Wind|[Der Wind] ist heute sehr stark.|今天风很大。|指今天的风，主语带定冠词。
die Sonne|Heute scheint [die Sonne].|今天阳光明媚。|scheint 后填主语，带定冠词。
das Wasser|Ich möchte ein Glas [Wasser].|我想要一杯水。|说完一杯就直接接饮料名。
es|Im Winter ist [es] hier kalt.|这里冬天冷。|说天气常用的代词。
das Hobby|Was sind deine [Hobbys]?|你的爱好有哪些？|留心德语复数保留 y。
schwimmen|Im Sommer gehen wir oft [schwimmen].|夏天我们常去游泳。|gehen 后面表示活动的动词不变位。
laufen|Mia [läuft] jeden Morgen am Main.|Mia 每天早晨在美因河边跑步。|第三人称单数里 au 会变音。
oft|Wie [oft] machst du Sport?|你多久运动一次？|询问频率。
die Freizeit|Was machst du in deiner [Freizeit]?|你闲暇时做什么？|deiner 后不再加冠词。

der Geburtstag|Alles Gute zum [Geburtstag]!|祝你生日快乐！|zum 已包含冠词。
einladen|Ich lade dich zum Essen [ein].|我请你吃饭。|einladen 的前缀放到句末。
mitbringen|Was soll ich [mitbringen]?|我该带什么来？|soll 后用完整动词。
der Kuchen|Ich bringe [einen Kuchen] mit.|我带一个蛋糕来。|一个，阳性第四格。
das Geschenk|Das ist [ein Geschenk] für dich.|这是给你的一份礼物。|一份，用中性不定冠词。
und|Lea [und] Ben kommen auch.|Lea 和 Ben 也来。|两个人都来，连接并列人名。
wollen|[Wollt] ihr mitkommen?|你们想一起来吗？|主语是 ihr，动词在问句开头。
machen|Was [machst] du am Samstag?|你周六做什么？|主语是 du。
der Freund|Er kommt mit [einem Freund].|他和一个朋友一起来。|mit 后用第三格不定冠词。
sich freuen|Wir freuen [uns] auf dein Fest.|我们很期待你的聚会。|主语是 wir，反身代词也要换。
sich treffen|Wann treffen [wir uns]?|我们什么时候见面？|补上主语和与它配对的反身代词。

der Film|Wann beginnt [der Film]?|这部电影什么时候开始？|指这一部，做主语。
das Kino|Wir gehen heute ins [Kino].|我们今天去电影院。|ins 已包含冠词。
beginnen|Der Film [beginnt] um acht.|电影八点开始。|用 b 开头的动词，主语是单数。
der Platz|Ist [der Platz] hier noch frei?|这里这个座位还空着吗？|特指这个位子，做主语。
das Ticket|Wir brauchen zwei [Tickets].|我们需要两张票。|两张，用复数。
sehen|[Siehst] du das Kino?|你看得到电影院吗？|du 的形式里 e 变 ie。
sitzen|Wo [sitzt] du?|你坐在哪里？|du 的形式留意 tz 后的词尾。
das Bild|Auf [dem Bild] ist ein Hund.|图上有一只狗。|说图上有什么，auf 后用第三格定冠词。
der Eintritt|Was kostet [der Eintritt]?|入场费是多少？|这里指特定场所的入场费。
die Zeitung|Ich lese morgens [die Zeitung].|我早晨看报纸。|这里按有定冠词的习惯说法填写。|Zeitung
das Lied|Das ist mein Lieblingslied. Kennst du [das Lied]?|这是我最喜欢的歌。你知道这首歌吗？|用带定冠词的名词复述。


die Tasche|Ist das [Ihre Tasche]?|这是您的包吗？|用礼貌的“您的”，注意阴性。
finden|Wo [finde] ich das Büro?|在哪里能找到这间办公室？|主语是 ich。
suchen|Ich [suche] meine Tasche.|我在找我的包。|主语是 ich，强调正在找。
gehören|Wem [gehört] die Tasche?|这个包是谁的？|做主语的是包。
der Pass|Ich habe [meinen Pass] verloren.|我弄丢了我的护照。|用“我的”，注意阳性第四格。
wer|[Wer] hat meine Tasche gesehen?|谁看见我的包了？|询问做动作的人。
wissen|Ich [weiß] es nicht.|我不知道。|注意 ich 形式的不规则变化。
der Mann|Kennen Sie [den Mann] dort?|您认识那边的那位男士吗？|指远处这位，第四格定冠词。
nichts|Ich habe [nichts] gefunden.|我什么都没找到。|否定的是找到的东西。
die Hilfe|Danke für Ihre [Hilfe]!|感谢您的帮助！|Ihre 后面填名词。
das Foto|Haben Sie [ein Foto] davon?|您有一张它的照片吗？|一张，用中性不定冠词。|ein Bild

die Reise|Gute [Reise]!|旅途愉快！|出发前送给朋友的祝福。
das Gepäck|Wo ist mein [Gepäck]?|我的行李在哪里？|前面已有 mein。
von|Der Zug fährt [von] Köln nach Frankfurt.|火车从科隆开往法兰克福。|与 nach 一起指出路线。
zurück|Wann kommst du [zurück]?|你什么时候回来？|表示回到原来的地方。
wohin|[Wohin] fährst du am Wochenende?|你周末去哪里？|问去向，不问所在位置。
reisen|Wir [reisen] gern mit dem Zug.|我们喜欢坐火车旅行。|用 r 开头的动词。
das Land|Ich möchte viele [Länder] sehen.|我想去看看很多国家。|复数有变音。
fliegen|Ben [fliegt] am Montag nach Berlin.|Ben 周一飞往柏林。|主语是 Ben。
der Flughafen|Wie komme ich zum [Flughafen]?|去机场怎么走？|zum 已包含冠词。
der Ausflug|Wir machen [einen Ausflug] nach Bonn.|我们去波恩短途游玩。|一次短途旅行，machen 后用第四格。
der Abflug|Wann ist [der Abflug]?|这班飞机几点起飞？|问特定航班的起飞时间。

das Zimmer|Ist [das Zimmer] schon frei?|这个房间已经空出来了吗？|特指这间房，做主语。
das Hotel|Wir schlafen heute im [Hotel].|我们今天住酒店。|im 已有冠词。
das Einzelzimmer|Ich möchte [ein Einzelzimmer] für eine Nacht.|我想订一间单人房，住一晚。|一间，用中性不定冠词。
die Rezeption|Bitte fragen Sie an [der Rezeption].|请您在前台问一下。|表示位置，an 后用第三格定冠词。
bleiben|Wie lange [bleiben] Sie hier?|您要在这里待多久？|主语是礼貌的 Sie。
wo|[Wo] gibt es Frühstück?|在哪里吃早餐？|只问地点。
zahlen|Kann ich mit Karte [zahlen]?|我能刷卡付款吗？|kann 后用原形。|bezahlen
schlafen|Wie [schläfst] du hier?|你在这里睡得怎么样？|du 的形式要变音。
das Bett|Wir brauchen noch [ein Bett].|我们还需要一张床。|一张，用中性不定冠词。
das Doppelzimmer|Haben Sie noch [ein Doppelzimmer] frei?|您还有空的双人房吗？|两个人住一间，用不定冠词。
die Toilette|Wo ist [die Toilette]?|请问洗手间在哪里？|用定冠词。|das WC

die Familie|Ich besuche [meine Familie].|我去探望我的家人。|用“我的”，注意阴性。
die Mutter|Das ist meine [Mutter].|这是我母亲。|meine 后面只填名词。
der Bruder|Ben hat zwei [Brüder].|Ben 有两个兄弟。|复数里元音要变。
die Oma|Wir fahren zu [unserer Oma].|我们去看我们的奶奶。|zu 后用第三格，带“我们的”。|unserer Großmutter
erzählen|Was [erzählst] du den Kindern?|你给孩子们讲什么？|主语是 du。
die Schwester|Meine [Schwester] wohnt in Berlin.|我姐姐住在柏林。|手足中的女性。
der Sohn|Sie haben zwei [Söhne].|他们有两个儿子。|两个人，用复数并留意变音。
beide|Meine Brüder wohnen [beide] in Köln.|我的两个兄弟都住在科隆。|这个词指提到的两个人。
die Großeltern|Ich bin bei [meinen Großeltern].|我在我祖父母家。|用“我的”，bei 后面是复数第三格。
die Geschwister|Hast du [Geschwister]?|你有兄弟姐妹吗？|不需要说明性别。
heiraten|Meine Schwester [heiratet] im Mai.|我姐姐五月结婚。|单数主语。词干以 t 结尾。

der Beruf|Was sind Sie von [Beruf]?|您的职业是什么？|固定短语，不用冠词。
die Stelle|Ich suche [eine Stelle] im Büro.|我在找一份办公室工作。|用阴性不定冠词。
studieren|Was [studierst] du?|你在大学学什么？|主语是 du。
leben|Seit wann [leben] Sie in Deutschland?|您从什么时候起住在德国？|用 l 开头的词。
sich vorstellen|Ich möchte [mich] kurz vorstellen.|我想简单介绍一下自己。|sich 跟着 ich 变化。
können|Ich [kann] ein bisschen Deutsch sprechen.|我会说一点德语。|表达能力，用 ich 的形式。
woher|[Woher] kommen Sie?|您来自哪里？|问来处。
das Studium|Mein [Studium] beginnt im Oktober.|我的大学课程十月开始。|mein 后填与 studieren 对应的名词。
geboren|Ich bin in Berlin [geboren].|我在柏林出生。|和 bin 连用的出生表达。
werden|Ich möchte Lehrer [werden].|我想成为一名教师。|möchte 后用完整动词。
der Job|Wie ist [dein Job]?|你的工作怎么样？|对朋友说，用“你的”。

die Stadt|Frankfurt ist [eine Stadt] am Main.|法兰克福是美因河畔的一座城市。|一座，阴性不定冠词。
die Gruppe|Ich gehe mit [der Gruppe] zum Markt.|我和这组人一起去市场。|mit 后用第三格定冠词。
zusammen|Gehen wir [zusammen] zum Fest?|我们一起去参加庆典吗？|强调两人同行。|gemeinsam
danken|Ich [danke] dir für alles.|我谢谢你为我做的一切。|主语是 ich，后面跟 dir。
die Führung|Wann beginnt [die Führung]?|这场导览什么时候开始？|特指这场导览，做主语。
schön|Es war sehr [schön] mit euch.|和你们在一起很开心。|用 sch 开头的词形容这次相聚。
bald|Bis [bald]!|回头见！|表示不久又会见面。
tschüss|[Tschüss], bis morgen!|再见，明天见！|朋友之间告别，用 T 开头的词。|Tschüs
herzlich|[Herzlich] willkommen in Frankfurt!|热烈欢迎你来到法兰克福！|willkommen 前常用的欢迎词。
die Information|Danke für [die Information].|谢谢你提供的这条信息。|特指刚才的消息，加定冠词。|die Info
die Leute|Viele [Leute] tanzen auf dem Platz.|许多人在广场上跳舞。|用表示人们的复数名词。|Menschen
`
export const usage=Object.fromEntries(contexts.trim().split('\n').filter(Boolean).map(row=>{
 const [lemma,marked,zh,hint,alts]=row.split('|')
 const [before,fill,after]=marked.split(/[\[\]]/)
 return [lemma,{lemma,before,fill,after,zh,hint,accept:alts?alts.split(';'):[],line:before+fill+after}]
}))
export const audio=Object.values(usage).map(x=>[x.line,0])
