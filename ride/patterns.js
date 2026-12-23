// One controllable change per turn. Brackets mark the pieces that move
// together. The short messages and explanations are original to this game.
const text=`
31|来处和去处|我从柏林来。|Ich komme [aus Berlin].|告诉同伴，你要坐车去柏林。|Ich fahre [nach Berlin].|我要从法兰克福去美因茨。用 Ich fahre 开头。|Ich fahre [von Frankfurt] [nach Mainz].|说来自哪座城用 aus。报路线把 von … nach … 放在一起。|Wohin 抓去向，Woher 抓来处。
3|换人也要换动词|我刚来。|[Ich bin] neu hier.|你替自己和同事介绍。我们都是新来的。|[Wir sind] neu hier.|向同事说，你今天在这里。用 du。|[Du bist] heute hier.|把 ich bin、du bist、wir sind 当作三个小块。|先决定谁在说，再选 bin、bist 或 sind。
13|面包店的数量|请给我一个圆面包。|[Ein Brötchen], bitte.|同一种面包要两个。|[Zwei Brötchen], bitte.|你指着橱窗里的小蛋糕。改为要两块。单数是 ein Stück Kuchen。|[Zwei Stück Kuchen], bitte.|Brötchen 的单复数相同。表示份量时，两个单位可说 zwei Stück。|数量词替换 ein，不要把 ein 也留下。
15|清单上缺什么|我们有牛奶。|Wir haben [Milch].|告诉同伴家里没有牛奶。|Wir haben [keine Milch].|把缺的东西改成面包。das Brot。|Wir haben [kein Brot].|说没有某物，常把 kein 放在名词前。Milch 是阴性，Brot 是中性。|可对照 eine / keine，ein / kein。
10|等对方回答是或否|这套房还空着。|[Die Wohnung ist] noch frei.|打电话向房东确认，房子还空着吗？|[Ist die Wohnung] noch frei?|换成问房间。das Zimmer。|[Ist das Zimmer] noch frei?|需要 Ja 或 Nein 时，把变位动词移到句首。|找出 ist，再决定它放在哪儿。
9|房间数与租金|房租是多少？|[Wie viel] kostet die Wohnung?|问公寓有多少房间。用 Zimmer 和 hat。|[Wie viele Zimmer] hat die Wohnung?|看房时追问这套房有多少扇窗。das Fenster 的复数是 Fenster。|[Wie viele Fenster] hat die Wohnung?|问数量用 wie viele 加复数。问价钱常用 wie viel kostet …。|看你要对方报总价，还是数东西。
20|请谁帮谁|你能帮我吗？|Kannst du [mir] helfen?|替你和室友求助，请邻居帮我们。|Kannst du [uns] helfen?|换成你主动帮一位朋友，问我能帮你吗。|Kann ich [dir] helfen?|helfen 后面说帮谁，用 mir、dir、uns。先把这三个常用形式说顺。|说话的人变了，接受帮助的人也可能变。
30|星期和钟点|我们周一三点来。|Wir kommen [am Montag] [um drei].|改在周六四点来。|Wir kommen [am Samstag] [um vier].|改在周日下午三点半来。用 halb。|Wir kommen [am Sonntag] [um halb vier].|星期前用 am，钟点前用 um。halb vier 是四点前半小时。|先填星期，再填整点或半点。
5|想做什么|我想开一个账户。|Ich [möchte] ein Konto [eröffnen].|换成想取钱。Geld abheben。|Ich [möchte] Geld [abheben].|换成想付现金。bar bezahlen。|Ich [möchte] bar [bezahlen].|möchte 随人变化，真正要做的动作以原形留在句尾。|先说 Ich möchte，再补东西，最后补动作。
8|礼貌地请人写下来|请写下您的姓名。|[Schreiben Sie] bitte Ihren Namen.|改为请对方写下地址。Ihre Adresse。|[Schreiben Sie] bitte Ihre Adresse.|改为请对方写下邮编。Ihre Postleitzahl。|[Schreiben Sie] bitte Ihre Postleitzahl.|对陌生人用 Sie，请求可以用动词原形加 Sie 开头。|先把 Schreiben Sie bitte 说成一组。
7|回电话|我给您打电话。|Ich [rufe] Sie [an].|说明你稍后回电。用 später 和 zurückrufen。|Ich [rufe] Sie später [zurück].|改为明天回电话给一位朋友。用 dich 和 morgen。|Ich [rufe] dich morgen [zurück].|anrufen 和 zurückrufen 的核心都变成 rufe，词尾 an 或 zurück 说明是打电话还是回电。|听完句尾再判断动作。
31|问路到哪里|我怎么去车站？|Wie komme ich [zum Bahnhof]?|改问怎么去邮局。die Post。|Wie komme ich [zur Post]?|改问怎么去博物馆。das Museum。|Wie komme ich [zum Museum]?|zu dem 合成 zum，zu der 合成 zur。方向和地点要分清。|先想这个地点的冠词。
30|从何时起|我从周一起就一直疼。|Ich habe [seit Montag] Schmerzen.|改成从昨天开始。gestern。|Ich habe [seit gestern] Schmerzen.|改成已经疼了两天。zwei Tage。|Ich habe [seit zwei Tagen] Schmerzen.|一件事从过去一直延续到现在，德语可以用现在时加 seit。天数说 seit zwei Tagen。|听到 seit，接着抓起点或持续时间。
32|东西买给谁|这是给我的。|Das ist [für mich].|改成给我儿子。mein Sohn。|Das ist [für meinen Sohn].|改成给我女儿。meine Tochter。|Das ist [für meine Tochter].|für 后用第四格。阳性 mein Sohn 变 meinen Sohn，阴性 meine Tochter 保持原样。|先说对象，再核对 mein 的词尾。
16|在餐厅点单|我要一个水煮蛋。|Ich nehme [ein Ei].|换成一杯茶。der Tee。|Ich nehme [einen Tee].|换成一碗汤。die Suppe。|Ich nehme [eine Suppe].|nehmen 后点的食物是宾语。阳性用 einen，阴性 eine，中性 ein。|把食物和冠词一起想。
19|挑哪一件|您想要哪件外套？|[Welche Jacke] möchten Sie?|改问哪一件衬衫。das Hemd。|[Welches Hemd] möchten Sie?|改问哪一件毛衣。der Pullover。|[Welchen Pullover] möchten Sie?|问对方想买哪个，第四格里 welches 配中性，welche 配阴性，welchen 配阳性。|用 ich möchte … 回答时，衣服仍是宾语。
7|一句话的最后一个词|请您把窗户打开。|[Machen] Sie bitte das Fenster [auf].|改成请您关窗。zumachen。|[Machen] Sie bitte das Fenster [zu].|改成请您开门。die Tür。|[Machen] Sie bitte die Tür [auf].|aufmachen 和 zumachen 的意思正好相反。听命令要一直听到末尾。|把 machen 和最后的方向词配对。
11|把时间放到最前面|我明天休息。|[Ich habe] morgen frei.|同样的意思，先说 Morgen。|[Morgen habe ich] frei.|换成周一休息，把 Am Montag 放在最前。|[Am Montag habe ich] frei.|第二位按成分算。Am Montag 有两个词，合起来只占一个位置，后面紧接 habe。|先圈出整个时间块，再接变位动词。
6|课程里能做什么|我能学德语。|Ich [kann] Deutsch [lernen].|换成我们，表示我们能学德语。|Wir [können] Deutsch [lernen].|问一位成人，您会说德语吗？用 sprechen。|[Können Sie] Deutsch [sprechen]?|ich 配 kann，wir 和 Sie 配 können。问是或否时把 können 提到开头。|先搭好 können … sprechen，再决定顺序。
20|别把人名说两遍|我去接 Leo。|Ich hole [Leo] ab.|Leo 之前已经提过了。改说我去接他。|Ich hole [ihn] ab.|换成已经提过的 Mia。改说我去接她。|Ich hole [sie] ab.|作接人的对象，他用 ihn，她用 sie。abholen 的 ab 仍在最后。|问谁去接用 wer，问接谁用 wen。
6|公园里的许可|我们可以在这儿玩。|Wir [dürfen] hier spielen.|现在看到禁止标志。改说我们不可以在这儿玩。|Wir [dürfen] hier [nicht] spielen.|你想一个人进来，先问自己可以在这儿玩吗。|[Darf ich] hier spielen?|dürfen 表示被允许，nicht dürfen 表示禁止。darf ich 用来征求许可。|留意 nicht，它会让决定反过来。
11|天气和计划|今天下雨。|[Heute regnet es].|改成明天下雨，用 Morgen 开头。|[Morgen regnet es].|朋友问你今天冷不冷。用 Heute 开头，说今天很冷。|[Heute ist es] kalt.|天气句通常带 es。时间放在前面，动词仍紧随其后，es 放在动词之后。|时间块加变位动词再加 es。
32|生日礼物|礼物是给我妹妹的。|Das Geschenk ist [für meine Schwester].|改成送给我的哥哥。mein Bruder。|Das Geschenk ist [für meinen Bruder].|换成送给你。对朋友说。|Das Geschenk ist [für dich].|für 后面的对象用第四格。把 für dich、für meinen Bruder 当作完整组块。|礼物不变，只更换收礼人。
24|看过电影了吗|我今天看了一部电影。|Ich [habe] heute einen Film [gesehen].|保留同样的内容，问朋友今天看电影了吗？用 du。|[Hast du] heute einen Film [gesehen]?|改为问朋友今天读报纸了吗？die Zeitung，gelesen。|[Hast du] heute die Zeitung [gelesen]?|完成时的助动词随人和句型移动，gesehen、gelesen 留在最后。|问句用 Hast du … 开头，再补句尾。
18|向失物招领描述丢的物件|我找我的包。|Ich suche [meine Tasche].|换成找我的钥匙。der Schlüssel，单数。|Ich suche [meinen Schlüssel].|换成找我的手机。das Handy。|Ich suche [mein Handy].|suchen 后面是要找的东西。mein 随它的性和格变化。|记住 der 变 meinen，die 变 meine，das 变 mein。
25|说一趟已经完成的旅程|我昨天乘车去了科隆。|Ich [bin] gestern nach Köln [gefahren].|换成我们昨天乘车去了科隆。|Wir [sind] gestern nach Köln [gefahren].|改为问一位朋友昨天有没有乘车去科隆。用 du。|[Bist du] gestern nach Köln [gefahren]?|这里说人从一地到了另一地，fahren 的完成时用 sein。只先记这个常用说法。|bin、sind 或 bist 变，gefahren 不变。
24|在酒店睡得怎么样|我睡得很好。|Ich [habe] gut [geschlafen].|向一位客人礼貌地问，您睡得好吗？|[Haben Sie] gut [geschlafen]?|告诉前台，我们睡得不好。用 nicht gut。|Wir [haben] [nicht gut] [geschlafen].|schlafen 的常用过去表达是 haben 加 geschlafen。疑问句把 haben 放在前面。|先想是陈述还是提问。
23|谈旅行的感受|旅途很愉快。|Die Reise [war] schön.|改说这顿饭很好。das Essen，gut。|Das Essen [war] gut.|家人问你有没有时间。回答我昨天有时间。用 gestern 和 Zeit。|Ich [hatte] gestern Zeit.|过去的状态常用 war，过去拥有或有时间常用 hatte。|把 ist 和 war、habe 和 hatte 各连成一对。
2|把自我介绍换成介绍他人|我在法兰克福工作。|[Ich arbeite] in Frankfurt.|现在替 Lea 介绍。她在法兰克福工作。用 sie。|[Sie arbeitet] in Frankfurt.|介绍你和同事。我们在法兰克福工作。|[Wir arbeiten] in Frankfurt.|arbeiten 的词干以 t 结尾。说他或她工作时，读出 arbeitet 里的 e。|单数她 arbeitet，复数他们 arbeiten。
10|提出一个共同的计划|我们一起去市民节。|[Wir gehen] zusammen zum Fest.|换成邀请，问我们一起去市民节好吗？|[Gehen wir] zusammen zum Fest?|同样是邀请，改成我们一起去看电影好吗？用 ins Kino。|[Gehen wir] zusammen ins Kino?|把陈述句里的变位动词提到最前，就能用 Gehen wir …? 提议一起出发。|口试结尾可以再约定时间和碰面地点。
`
export const unmark=t=>t.replaceAll('[','').replaceAll(']','')
export const patterns=text.trim().split('\n').map((row,i)=>{
 const [chapter,title,zh,example,a,first,b,second,hint,tip]=row.split('|')
 return {day:i+1,chapter:+chapter,title,zh,example,changes:[{goal:a,line:first},{goal:b,line:second}],hint,tip}
})
export const audio=patterns.flatMap(t=>[t.example,...t.changes.map(y=>y.line)].map(s=>[unmark(s),0]))
