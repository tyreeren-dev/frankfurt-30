// Two threads per conversation. The learner chooses which information to
// request before hearing any reply. Only the second turn tests listening.
const people=[
 ['Lea',1,0,2,'一起吃早饭','Frühstück','Hallo, hier ist Lea. Wir frühstücken morgen zusammen, ja?','我是 Lea。明天一起吃早饭，好吗？','明天的早餐'],
 ['Ben',4,1,3,'搬家那天','Umzug','Hallo! Hier ist Ben. Ich kann dir beim Umzug helfen.','我是 Ben。我能帮你搬家。','搬家安排'],
 ['Frau Keller',5,0,6,'订两人桌','Restaurant','Restaurant am Markt, Keller. Guten Tag, was kann ich für Sie tun?','这里是市场边的餐厅，我是 Keller。有什么能为您效劳？','餐厅预订'],
 ['Herr Weber',2,1,7,'德语夜校','Deutschkurs','Guten Abend, hier ist Herr Weber von der Sprachschule. Sie haben Fragen zum Deutschkurs?','晚上好，我是语言学校的 Weber。您想了解德语课吗？','上课提醒'],
 ['Mia',3,0,5,'河边野餐','Picknick','Hier ist Mia. Wir machen am Samstag ein Picknick am Main. Kommst du auch?','我是 Mia。周六我们在美因河边野餐，你也来吗？','野餐清单'],
 ['Lea',1,0,0,'从科隆出发','Rückfahrt','Hallo, ich bin schon am Bahnhof in Köln. Der Fahrplan ist heute anders.','我已经在科隆火车站了。今天时刻表有变动。','返程车票']
]
// Intent | German chunks with cues | alternatives | one construction | response with
// key section in brackets | meaning | action | correct / distractors | feedback
const routes=`
问几点碰头|Wann~什么时候/treffen~见面/wir~我们/uns~彼此|Um wie viel Uhr treffen wir uns?;Wann frühstücken wir?;Um wie viel Uhr?;Wann denn?;Wann genau?|决定好要问时间，就用 wann 开头。sich treffen 的 wir 形式是 wir treffen uns。|[Um acht Uhr.] Dann habe ich Zeit.|八点。那时我有空。|把早饭写进日历|08:00/09:00|acht 是 8，neun 才是 9。
问在哪儿见|Wo~在哪里/treffen~见面/wir~我们/uns~彼此|Wo frühstücken wir?;Wo denn?;Wo genau?;Wo ist das Frühstück?|问句只换一个词就能改变对方给你的信息。地点用 wo。|[Im Café am Bahnhof.] Bis morgen!|在车站旁边的咖啡馆。明天见！|给见面地点插旗|Café am Bahnhof/Café am Park|am Bahnhof 是在车站边。两个地方都是 Café，听后半句。
请 Ben 帮忙搬桌子|Kannst du~你能吗/mir~帮我/bitte~请/mit dem Tisch~搬桌子/helfen~帮忙|Hilfst du mir mit dem Tisch?;Kannst du mir mit dem Tisch helfen?;Kannst du bitte den Tisch tragen?;Kannst du mir bitte helfen, den Tisch zu tragen?;Hilf mir bitte mit dem Tisch!|helfen 前先说帮谁，这里用 mir。可以把 mit dem Tisch 整块记。|Ja, gern. Der Tisch kommt [in die Küche.] Den Stuhl stellen wir ins Bad.|好。桌子放进厨房，椅子放进浴室。|给桌子贴上房间标签|Küche/Bad|先认准 Tisch。第二个房间是放椅子的地方。
请 Ben 带上车钥匙|Kannst du~你能吗/bitte~请/den Autoschlüssel~车钥匙/mitbringen~带来|Bring bitte den Autoschlüssel mit!;Bringst du bitte den Autoschlüssel mit?;Kannst du den Autoschlüssel mitbringen?;Kannst du den Schlüssel für das Auto mitbringen?;Kannst du bitte die Autoschlüssel mitbringen?|mitbringen 的前半段会分开。有 kannst 时，整个词留在句尾。|Klar! [Um halb zehn] bin ich da. Um neun fahre ich los.|行！九点半到，九点出发。|只登记 Ben 抵达的时间|09:30/09:00|halb zehn 是离十点还差半小时。bin ich da 表示到达，fahre ich los 表示出发。
问今晚有无两人桌|Haben Sie~您有吗/heute Abend~今晚/einen Tisch~一张桌子/für zwei~两人用|Haben Sie heute Abend noch einen Tisch für zwei Personen?;Ist heute Abend ein Tisch für zwei frei?;Haben Sie einen Tisch für zwei Personen heute Abend?;Haben Sie heute Abend einen Tisch für zwei Personen?;Ist heute Abend noch ein Tisch für zwei frei?|给餐厅打电话用 Sie。用 haben 询问时，一张桌子是 einen Tisch。|Um sieben sind wir voll. Für zwei Personen geht es [um Viertel nach acht.]|七点客满。两个人可以订八点一刻。|订下能用餐的时段|20:15/19:00/19:45|voll 说明已经满了。nach 表示过了这个整点，Viertel 是一刻钟。
问午餐多少钱|Was~什么/kostet~价格是/das Mittagessen~午餐|Wie viel kostet das Mittagessen?;Was kostet das Essen am Mittag?;Was kostet ein Mittagessen?;Wie teuer ist das Mittagessen?|问价格可以说 Was kostet … 或 Wie viel kostet …。|Das Mittagessen kostet [acht Euro fünfzig.] Ein Getränk kostet zwei Euro extra.|午餐八欧五十，饮料另收两欧。|给一个人备好午餐费，不要饮料|8,50 €/10,50 €/8,15 €|先听 Euro，再听欧分。extra 只在加点饮料时才需要算进去。
问课程星期几开始|An welchem Tag~星期几/beginnt~开始/der Kurs~课程|Wann beginnt der Kurs?;Wann fängt der Kurs an?;An welchem Tag fängt der Kurs an?;Wann geht der Kurs los?;Wann beginnt der Deutschkurs?;An welchem Wochentag beginnt der Kurs?|问时间用 wann。要一个具体的日子，可以问 An welchem Tag …。|Der Kurs beginnt [am Dienstag.] Am Donnerstag ist die Schule zu.|课程周二开始，学校周四不开门。|把第一节课圈出来|Dienstag/Donnerstag/Mittwoch|zu 表示关门。Dienstag 和 Donnerstag 都以 D 开头，注意后面的音。
请老师告知教室号|Können Sie~您能吗/mir~告诉我/bitte~请/die Zimmernummer~房号/sagen~说|In welchem Raum ist der Kurs?;In welchem Zimmer ist der Kurs?;Wo ist der Kurs?;Können Sie mir die Zimmernummer sagen?;Wie ist die Zimmernummer?;Können Sie mir bitte die Raumnummer sagen?;Sagen Sie mir bitte die Zimmernummer.|把 Können Sie mir bitte … sagen 当作整体，填进你要的信息。|Der Unterricht ist [in Raum siebzehn], nicht in Raum siebzig. Das Büro ist in Raum sieben.|在十七号上课，七十号不对。办公室在七号。|选好今晚去的教室|Raum 17/Raum 70/Raum 7|siebzehn 是 17，siebzig 是 70。Büro 是办公室，不是教室。
问自己该带什么|Was~什么/soll~该/ich~我/mitbringen~带来|Was kann ich mitbringen?;Was brauchst du noch?;Was brauchen wir noch?;Was soll ich zum Picknick mitbringen?;Soll ich etwas mitbringen?|问自己应该做什么用 Was soll ich …，最后放要做的事。|Brot und Käse haben wir schon. [Bring bitte Äpfel mit.] Wasser kaufe ich selbst.|面包和奶酪已经有了。请带苹果。水我自己买。|只能再往包里放一样东西|Äpfel/Brot/Wasser|schon 是已经，selbst 表示对方自己买。Bring … mit 才是交给你的事。
请 Mia 带水|Kannst du~你能吗/bitte~请/Wasser~水/mitbringen~带来|Bringst du bitte Wasser mit?;Bring bitte Wasser mit!;Kannst du Wasser mitbringen?;Kannst du bitte das Wasser mitbringen?;Könntest du bitte Wasser mitbringen?|对朋友可以用 du。记住 Kannst du bitte … mitbringen?，中间换物品。|Gern. Eine Flasche ist zu wenig. [Ich nehme drei Flaschen Wasser mit.] Zwei Flaschen Saft hat Ben.|好。一瓶太少，我带三瓶水。Ben 有两瓶果汁。|只给 Mia 记录她会带的水|3 Flaschen/1 Flasche/2 Flaschen|zu wenig 排除最初的数量。最后说的两瓶是果汁。
问去法兰克福的列车从几号站台开|Von welchem Gleis~从几号站台/fährt~开行/der Zug~火车/nach Frankfurt~去法兰克福/ab~分离前缀|Auf welchem Gleis fährt der Zug nach Frankfurt ab?;Von welchem Gleis fährt der Zug nach Frankfurt?;Von welchem Gleis fährt unser Zug ab?;Auf welchem Gleis fährt unser Zug ab?;Von welchem Gleis fährt der Zug ab?;Auf welchem Gleis fährt der Zug ab?;Welches Gleis hat der Zug nach Frankfurt?|问从哪里出发用 von。abfahren 拆成 fährt 和 ab。|Der Zug nach Frankfurt fährt heute [von Gleis zwölf.] Gleis zwei ist für den Zug nach Mainz. Gleis zehn ist gesperrt.|去法兰克福的车今天从十二号站台开。二号去美因茨，十号封闭。|把返程车票放到对应的站台口|Gleis 12/Gleis 2/Gleis 10|先锁定 Frankfurt，只记与它配对的 Gleis。gesperrt 表示停用。
问列车什么时候到法兰克福|Wann~什么时候/kommen~到达/wir~我们/in Frankfurt~在法兰克福/an~分离前缀|Wann ist der Zug in Frankfurt?;Wann kommt der Zug in Frankfurt an?;Um wie viel Uhr kommen wir in Frankfurt an?;Wann kommen wir an?;Wann kommen wir in Frankfurt am Main an?;Um wie viel Uhr kommt der Zug in Frankfurt an?|问到达用 ankommen。问句的动词位置留给 kommen，an 放最后。|Um fünf fahren wir los. Wir kommen [um zwanzig vor sieben in Frankfurt an.] Um sieben fährt dann der Bus.|五点出发，六点四十到法兰克福，七点再坐公交。|给朋友发去火车傍晚的抵达时间|18:40/17:00/19:00|los 是出发，an 是到达。zwanzig vor sieben 是七点差二十分。
`.trim().split('\n').map(line=>line.split('|'))
export const calls=people.map(([name,who,v,scene,title,topic,opening,zh,prize],unit)=>{
 const paths=routes.slice(unit*2,unit*2+2).map(([goal,chunks,variations,tip,line,translation,action,list,why],index)=>{
  const pieces=chunks.split('/').map(p=>p.split('~'))
  const answer=pieces.map(p=>p[0]).join(' ')+'?'
  const [before,key,after]=line.split(/[\[\]]/)
  const choices=list.split('/')
  const t={kind:'move',goal,answer,tip,alt:variations.split(';'),name,who,de:'',pieces,v}
  return {id:unit+'-'+index,index,t,before,key,after,line:before+key+after,translation,action,choices,why}
 })
 return {name,who,v,scene,title,topic,opening,zh,prize,paths}
})
export const audio=calls.flatMap(c=>[[c.opening,c.v],...c.paths.flatMap(r=>[[r.t.answer,0],[r.line,c.v],[r.key,c.v],...r.t.pieces.map(([w])=>[w,0])])])
