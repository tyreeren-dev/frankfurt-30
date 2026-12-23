import {episodes} from '../episodes.js'
// The speaker's condition changes. Responses may be very short.
const scripts=`
Einfach oder hin und zurück?|单程还是往返？|只买单程票。|Nur hin, bitte.;Einfach, bitte.;Nur einfach.;Einfach.;Nur hin.|听到 oder，从两种票里选一种。nur hin 是只去。
Möchten Sie auch eine Fahrkarte zurück?|也要一张回程票吗？|要，请买往返票。|Ja, hin und zurück, bitte.;Ja, bitte.;Hin und zurück, bitte.;Ja, gerne.|zurück 指回来。往返票可用 hin und zurück。
Wo sitzt du heute?|今天你坐在哪儿？|今天坐在门边。|An der Tür.;Ich sitze an der Tür.;Heute sitze ich an der Tür.|am Fenster 在窗边，an der Tür 在门边。
Ist der Platz hier noch frei?|这里还空着吗？|邀请同事坐下。|Ja, bitte.;Ja, der Platz ist frei.;Ja, gern.;Ja, setz dich!|听见 frei，多半在确认有没有空位。
Zum Mitnehmen?|要带走吗？|谢绝，打算在店里吃。|Nein danke, ich esse hier.;Ich esse hier.;Nein, hier bitte.;Hier, bitte.|在店里说 hier。要带走再说 zum Mitnehmen。
Möchten Sie den Kaffee hier trinken?|咖啡在这里喝吗？|赶时间，请打包。|Nein, zum Mitnehmen, bitte.;Zum Mitnehmen, bitte.;Ich nehme ihn mit.;Bitte zum Mitnehmen.|Kaffee 是阳性，提过后可用 ihn。
Haben wir noch Brot?|家里还有面包吗？|没有了，请再买。|Nein, bitte kauf Brot.;Nein, kauf bitte Brot.;Wir haben kein Brot mehr. Kauf bitte Brot.|kein … mehr 说明没有了，也可以用 Nein 后接请求。
Brauchen wir noch Äpfel?|还需要苹果吗？|不用了，苹果还有。|Nein, wir haben noch Äpfel.;Wir haben noch Äpfel.;Nein, wir haben genug.|noch 可以说还有，genug 是足够。
Wann können Sie die Wohnung sehen?|您什么时候能来看房？|你下午四点有空。|Um vier Uhr nachmittags.;Um sechzehn Uhr.;Um 16 Uhr.;Ich kann um vier kommen.|下午四点可以说 um vier Uhr nachmittags。
Passt es Ihnen am Montag?|您周一方便吗？|周一不行，问周二可以吗。|Montag geht nicht. Geht es am Dienstag?;Leider nicht. Geht es am Dienstag?;Nein. Passt es am Dienstag?;Am Montag kann ich nicht. Geht es am Dienstag?|先说不行，再提出替代时间。问星期几的安排用 am。
Hat die Wohnung einen Balkon?|房子有阳台吗？|确认有阳台。|Ja, sie hat einen Balkon.;Ja, die Wohnung hat einen Balkon.;Ja, hat sie.;Ja, einen Balkon.|die Wohnung 可用 sie 代替。阳台在 hat 后用 einen。
Gefällt Ihnen die Küche?|您喜欢厨房吗？|不太喜欢，太小了。|Nein, sie ist zu klein.;Sie ist zu klein.;Leider ist die Küche zu klein.;Nein, die Küche ist zu klein.|zu klein 表示小到不合适。注意主语是厨房。
Wo steht der Tisch?|桌子放在哪里？|已经在厨房了。|In der Küche.;Er steht in der Küche.;Der Tisch steht in der Küche.|问现有位置，用 in der Küche。
Wohin soll ich die Lampe stellen?|灯要放到哪里？|请搬去卧室。|Ins Schlafzimmer, bitte.;Bitte ins Schlafzimmer.;Stellen Sie sie bitte ins Schlafzimmer.|问移动的方向，ins 等于 in das。
Möchten Sie auch einen Kaffee?|也来一杯咖啡吗？|婉拒，想喝茶。|Nein danke, lieber Tee.;Lieber Tee, bitte.;Ich möchte lieber Tee.;Einen Tee, bitte.|lieber 是更想要，先致谢也很自然。
Wie wäre es am Sonntag um drei?|周日三点怎么样？|接受并道谢。|Ja, gerne. Danke!;Ja, das passt. Danke!;Gern, vielen Dank.;Ja, danke.;Super, danke!|Das passt. 可以直接回答约时间的问题。
Kann ich bitte Ihren Ausweis sehen?|我能看看您的证件吗？|递上证件。|Ja, hier ist mein Ausweis.;Hier, bitte.;Ja, bitte.;Hier ist mein Ausweis.|递东西时可以说 Hier, bitte。
Haben Sie Ihren Reisepass dabei?|您随身带护照了吗？|今天没带，明天拿来。|Nein, ich bringe ihn morgen mit.;Heute nicht. Ich bringe ihn morgen mit.;Nein. Morgen bringe ich den Pass mit.|带来用 mitbringen。变位以后 mit 在后面。
Wie viel wiegt der Brief?|信有多重？|五十克。|Fünfzig Gramm.;Der Brief wiegt fünfzig Gramm.;50 Gramm.;50 g.|克数用 Gramm。整十的尾音区别于十几。
Wohin möchten Sie das Paket schicken?|您要把包裹寄去哪儿？|寄去柏林。|Nach Berlin, bitte.;Nach Berlin.;Ich möchte es nach Berlin schicken.|城市前直接用 nach。
Können Sie mir Ihre Adresse sagen?|能说一下您的地址吗？|没听清，请对方再说一遍。|Können Sie das bitte wiederholen?;Wie bitte?;Noch einmal, bitte.;Bitte wiederholen Sie das.|重复是 wiederholen。没听懂先问 Wie bitte?
Ist das zu schnell?|说得太快吗？|是的，请慢一点。|Ja, bitte langsamer.;Ja, etwas langsamer, bitte.;Bitte sprechen Sie langsamer.;Ja, bitte sprechen Sie langsamer.|etwas 是一点儿，可以把要求说得更柔和。
Sehen Sie die Post schon?|您已经看到邮局了吗？|还没有，请问邮局在哪。|Noch nicht. Wo ist die Post?;Nein, wo ist die Post?;Nein, wo ist sie?|noch nicht 说明还没。问位置用 wo。
Ist die Bank auf der linken Seite?|银行在左边吗？|纠正对方，在右边。|Nein, rechts.;Sie ist rechts.;Nein, die Bank ist rechts.;Rechts.|左右看 links 和 rechts，别忽略开头的 Nein。
Seit wann sind Sie krank?|您什么时候开始生病的？|从昨天起。|Seit gestern.;Ich bin seit gestern krank.;Seit gestern bin ich krank.|seit 可以接起点 gestern，也可以接时长。
Wie lange haben Sie schon Husten?|您咳嗽多久了？|已经一周了。|Seit einer Woche.;Eine Woche.;Ich habe seit einer Woche Husten.;Schon eine Woche.|持续到现在，eine Woche 在 seit 后变为 einer Woche。
Brauchen Sie eine große Tüte?|需要大袋子吗？|只要一只小袋子。|Nein, eine kleine, bitte.;Nur eine kleine Tüte, bitte.;Eine kleine Tüte, bitte.;Lieber eine kleine.|Tüte 已经提过，可以只说 eine kleine。
Kann ich noch etwas für Sie tun?|还需要我帮您什么吗？|没有了，谢谢。|Nein, danke.;Nein, vielen Dank.;Das ist alles, danke.;Danke, das ist alles.|das ist alles 在购物结尾很实用。
Zahlen Sie getrennt?|分开付吗？|你请客，要一起付。|Nein, zusammen, bitte.;Zusammen, bitte.;Wir zahlen zusammen.;Ich zahle alles.|zusammen 是一起，包括一起付。
Möchten Sie bar oder mit Karte zahlen?|付现金还是刷卡？|用卡支付。|Mit Karte, bitte.;Ich zahle mit Karte.;Mit Karte.;Ich möchte mit Karte zahlen.|听 oder 两边的选择，mit Karte 前常省略冠词。
Wie ist die Hose?|这条裤子怎么样？|太短了。|Sie ist zu kurz.;Die Hose ist zu kurz.;Leider zu kurz.;Zu kurz.|Hose 是阴性，可以用 sie 指代。
Passen die Schuhe?|鞋合脚吗？|不合脚，太小了。|Nein, sie sind zu klein.;Sie sind zu klein.;Die Schuhe sind zu klein.;Leider zu klein.|Schuhe 是复数，跟 sind。
Kannst du bitte das Licht anmachen?|你可以开一下灯吗？|答应马上开灯。|Ja, mache ich gleich.;Ja, gern.;Klar.;Ja, ich mache es gleich an.;Natürlich.|同意帮忙时，说 Ja, gern 就可以完成回应。
Können Sie das Fenster bitte schließen?|您能关窗吗？|很乐意，答应关窗。|Ja, gern.;Natürlich.;Ja, ich mache es zu.;Ja, ich schließe das Fenster.;Sofort.|schließen 和 zumachen 都可以表达关上。
Wer hilft Ihnen am Freitag?|周五谁帮您？|同事 Ben 会来帮你。|Ben hilft mir.;Mein Kollege Ben.;Ben.;Am Freitag hilft mir Ben.|听见 Ihnen，轮到自己回答就换成 mir。
Wann sind Sie wieder da?|您什么时候回来？|周一回来。|Am Montag.;Ich bin am Montag wieder da.;Montag bin ich wieder da.;Am Montag bin ich zurück.|wieder da 可以表示回到岗位。
Wie finden Sie die Lehrerin?|您觉得老师怎么样？|她很友善。|Sie ist sehr nett.;Sehr nett.;Ich finde sie sehr nett.;Die Lehrerin ist sehr nett.|这里的 finden 问评价，可用形容词回答。
Ist der Kurs schwer?|课程难吗？|有一点难，但有意思。|Ein bisschen, aber interessant.;Ein bisschen schwer, aber interessant.;Ja, aber interessant.;Er ist etwas schwer, aber interessant.|aber 连接两种评价。
Wer bringt Ihren Sohn morgen zur Schule?|明天谁送您儿子上学？|他爸爸送。|Sein Vater.;Sein Vater bringt ihn zur Schule.;Morgen kommt sein Vater.;Der Vater.|bringen 是送去，abholen 是接走。
Wann holen Sie Ihren Sohn ab?|您几点接儿子？|下午三点。|Um drei Uhr nachmittags.;Um fünfzehn Uhr.;Um 15 Uhr.;Ich hole ihn um drei ab.|holen … ab 合起来是去接。先回答时间即可。
Wo ist mein Hund?|我的狗在哪儿？|在长椅旁。|Neben der Bank.;Er ist neben der Bank.;Der Hund ist neben der Bank.|此处 Bank 指长椅。问 wo，neben 后面用第三格。
Ist der Hund noch im Park?|狗还在公园里吗？|不，它在房子前面。|Nein, vor dem Haus.;Er ist vor dem Haus.;Nein, er ist vor dem Haus.;Der Hund ist vor dem Haus.|房子是 das Haus，在房前用 vor dem Haus。
Kommst du am Samstag mit?|周六你一起来吗？|不行，你要上班。|Nein, ich muss arbeiten.;Leider nicht, ich muss arbeiten.;Ich muss am Samstag arbeiten.;Am Samstag muss ich arbeiten.|muss 表示不得不，arbeiten 放在最后。
Laufen wir morgen wieder zusammen?|明天还一起跑步吗？|同意，并问几点。|Ja, gern. Um wie viel Uhr?;Gern, wann?;Ja, wann?;Ja, um wie viel Uhr?|答应后追问时间，Wann? 或 Um wie viel Uhr?
Noch ein Glas Saft?|再来一杯果汁？|谢谢，够了。|Nein, danke.;Danke, das reicht.;Nein, vielen Dank.;Danke, es reicht.|das reicht 表示已经够了。
Möchtest du noch etwas essen?|还想吃点东西吗？|已经饱了，感谢对方。|Danke, ich bin schon satt.;Nein danke, ich bin satt.;Ich bin schon satt, danke.;Ich bin satt, danke.|satt 是饱了，schon 是已经。
Möchtest du vorne oder hinten sitzen?|你想坐前排还是后排？|想坐前排。|Vorne, bitte.;Ich möchte vorne sitzen.;Vorne.;Lieber vorne.|vorne 在前面，hinten 在后面。
Wo möchten Sie sitzen?|您想坐在哪里？|想坐中间。|In der Mitte, bitte.;In der Mitte.;Ich möchte in der Mitte sitzen.;Gern in der Mitte.|把 in der Mitte 当作一个词组记。
Gehört der Koffer Ihnen?|行李箱是您的吗？|这是你的行李箱。|Ja, das ist mein Koffer.;Ja, er gehört mir.;Ja, der Koffer gehört mir.;Ja, meiner.|der Koffer 用 er，属于我用 mir。
Ist das Ihr Schlüssel?|这是您的钥匙吗？|告诉对方这把钥匙不属于你。|Nein, das ist nicht mein Schlüssel.;Nein, er gehört mir nicht.;Nein, das ist nicht meiner.;Das ist nicht mein Schlüssel.|mein 前面用 nicht 否定。
Hast du die Karten dabei?|带票了吗？|带了，在包里。|Ja, sie sind in der Tasche.;Ja, in meiner Tasche.;In der Tasche.;Ich habe sie in der Tasche.|Karten 是复数，主语用 sie。
Hast du deinen Pass dabei?|带护照了吗？|忘带了。|Nein, ich habe ihn vergessen.;Ich habe meinen Pass vergessen.;Nein, den habe ich vergessen.;Ich habe ihn vergessen.|der Pass 可以用 ihn 代替。vergessen 的过去分词仍是 vergessen。
Haben Sie noch eine Frage?|您还有问题吗？|早餐在哪儿吃？请问地点。|Wo gibt es Frühstück?;Wo ist der Frühstücksraum?;Wo kann ich frühstücken?;Wo gibt es das Frühstück?|问地方用 wo，问时间用 wann。
Kann ich Ihnen noch helfen?|还需要帮忙吗？|问明早几点供应早餐。|Wann gibt es morgen Frühstück?;Wann gibt es morgen das Frühstück?;Um wie viel Uhr gibt es morgen Frühstück?;Wann beginnt morgen das Frühstück?|morgen 表示明天，wann 引出时间。
Wie war dein Urlaub?|你假期过得怎么样？|度假很愉快。|Mein Urlaub war sehr schön.;Sehr schön.;Er war toll.;Es war schön.|sein 说过去的情况，用 war。
War die Fahrt lang?|路上时间长吗？|很短，只有一小时。|Nein, nur eine Stunde.;Nur eine Stunde.;Sie war kurz, nur eine Stunde.;Nein, die Fahrt war nur eine Stunde lang.|eine Stunde 表示一小时，不加 Uhr。
Welche Sprachen sprechen Sie?|您会哪些语言？|会中文和英语。|Ich spreche Chinesisch und Englisch.;Chinesisch und Englisch.;Englisch und Chinesisch.;Ich kann Englisch und Chinesisch.|说会几种语言，用 sprechen 后接语言名。
Sprechen Sie schon Deutsch?|您已经会德语了吗？|只会一点。|Nur ein bisschen.;Ja, ein bisschen.;Ich spreche nur ein bisschen Deutsch.;Ein wenig.|ein bisschen 表示少量，和语言名连起来说。
Wie findest du den Park?|你觉得这个公园怎么样？|你很喜欢这个公园。|Ich finde ihn sehr schön.;Ich mag den Park sehr.;Er gefällt mir sehr gut.;Ich finde den Park toll.|finden 表达个人评价，用 ich finde 加宾语和形容词。
Wohnst du gern hier?|你喜欢住在这里吗？|很喜欢这里。|Ja, sehr gern.;Ja, ich wohne sehr gern hier.;Ja, es gefällt mir hier.;Ich mag es hier sehr.|gern 和动词连用，表示喜欢做某事。
`.trim().split('\n').map(s=>s.split('|'))
export function follow(day,index=0){
 const e=episodes[day-2]
 const [de,zh,goal,lines,tip]=scripts[(day-1)*2+index%2]
 const [answer,...alt]=lines.split(';')
 return {kind:'reply',exchange:true,name:e?.name||'Weber',who:e?.who??2,de,zh,v:e?.v??1,goal,tip,answer,alt}
}
export const audio=scripts.flatMap((_,i)=>{
 const x=follow((i>>1)+1,i%2)
 return [[x.de,x.v],[x.answer,0]]
})
