// Pairs for practising the listener's decision. These are independent of the
// six speaking exercises and of all unseen papers. No official marks assigned.
// Prompt | listener's need | met | plausible mismatch | evidence
const material=`
Wie heißen Sie mit Familiennamen?|你要把姓氏写在来访证上。哪句能填好这一栏？|Mein Familienname ist Seidel.|Mein Vorname ist Peter.|Familienname 是姓，Vorname 是名。问了姓，只报名字还不够。
Fragen Sie nach dem Lieblingsessen.|主题 Essen und Trinken。谁真的请对方说出最爱吃的东西？|Was essen Sie am liebsten?|Ich esse am liebsten Reis.|两句话都谈吃的。轮到发问时，对方必须有机会给出新信息。
Sie möchten etwas Wasser. Bitten Sie Ihren Partner darum.|图卡是一杯水。你是搭档，听到哪句应该把水递过去？|Kann ich bitte ein Glas Wasser haben?|Das ist ein Glas Wasser.|指出有一杯水，还没让对方做事。短短一句 Wasser, bitte! 也能表达请求。
Wo wohnen Sie jetzt?|你要登记这位访客现在的居住地。哪一句给了可填的内容？|Ich wohne jetzt in Köln.|Ich komme aus Köln.|wo 是现在住在哪儿，woher 问来自哪里。注意同一个地名可能扮演不同角色。
Fragen Sie nach der Miete.|主题 Wohnen，词卡 Miete。搭档准备报房租，谁问到了？|Wie viel Miete zahlen Sie im Monat?|Wie viele Zimmer hat Ihre Wohnung?|两句都是住房问题。Miete 关乎租金，Zimmer 关乎房间数。先看主题，再看词卡。
Können Sie bitte die Tür öffnen?|对方手里抱着箱子。谁明确回应了开门的请求？|Ja, einen Moment, bitte.|Das ist die Tür.|对方需要你表明愿不愿意帮忙。让他稍等已经回应了请求。
Wie ist Ihre Postleitzahl?|登记表上只差邮编。两句都是数字，哪句能直接填进去？|Fünf, null, eins, zwei, acht.|Ich wohne in der Marktstraße acht.|Postleitzahl 要邮政编码。门牌号不够填这一栏。五位中间的零也不能漏掉。
Fragen Sie nach dem Sport am Wochenende.|主题 Freizeit。你只想了解对方周末做什么运动。|Was für Sport machen Sie am Wochenende?|Machen Sie am Montag Sport?|两句都问运动。注意题目还指定了周末，星期一不在这个范围内。
Darf ich Ihr Handy benutzen?|你的手机刚好没电，谁既说明情况又回应了请求？|Leider nein. Der Akku ist leer.|Ja, bitte. Hier ist das Handy.|能理解的婉拒也能完成回应。先用 leider 表达遗憾，再给一个简单原因。此处按给定情境选。
Welche Sprachen sprechen Sie?|你要把对方会说的语言填进档案。|Ich spreche Deutsch und Englisch.|Ich komme aus England.|知道国籍或来处，仍不能确定对方会哪些语言。先答所问的那一栏。
Fragen Sie nach dem Preis des Kurses.|主题 Deutsch lernen。你想知道这门课有多贵。|Wie viel kostet der Kurs?|Wie lange dauert der Kurs?|wie viel 加 kostet 问价钱，wie lange 加 dauert 问时长。都谈同一门课，答案单位不同。
Bitten Sie um einen Stift.|图卡是一支笔。你是借出笔的人，哪句话告诉你该做什么？|Können Sie mir den Stift geben?|Das ist mein Stift.|完整陈述归属没有提出请求。动词 geben 加上 mir 能告诉搭档把笔递给谁。
Wie alt sind Sie?|你需要登记年龄，哪句能直接作答？|Ich bin neunundzwanzig Jahre alt.|Ich wohne seit neun Jahren in Bonn.|问年龄时听 alt。seit neun Jahren 是从那时起持续九年。先把数字和它表示的事配上。
Fragen Sie, wann das Konzert beginnt.|主题 Freizeit。你已经有地址，现在要问开场时间。|Wann fängt das Konzert an?|Wo findet das Konzert statt?|Wann 问时间，wo 问地点。问对问题比加一句长开场白更有用。
Machen Sie bitte die Musik leiser.|邻居想让你调低音量。谁答应照做了？|Natürlich, ich mache sie gleich leiser.|Gern. Ich mache sie lauter.|两位都很客气。leiser 是轻一点，lauter 恰好相反。
Was sind Sie von Beruf?|面谈记录需要职业。哪句能填上去？|Ich bin Verkäuferin.|Ich arbeite in Frankfurt.|地点只能回答在哪里工作。问 Beruf 时要说做什么工作。
Fragen Sie nach dem Ziel der Reise.|主题 Reisen。你想知道对方要去哪里。|Wohin fahren Sie im Urlaub?|Woher kommen Sie gerade?|Wohin 让搭档给出去处。Woher 让搭档给出来处。听见火车或城市也别忽略方向。
Können Sie mir mit dem Koffer helfen?|你是请求帮助的人。谁明确答应了你，可以把手提箱交给他？|Ja, gern. Ich nehme ihn.|Der Koffer ist sehr schwer.|回答可以很短。ich nehme ihn 表示接手，单说重量没有答应。这里的 ihn 指 der Koffer。
`.trim().split('\n')
export const jury=material.map((row,i)=>{
 const [prompt,goal,good,near,why]=row.split('|')
 const index=[1,0,0,1,1,0,0,1,0,1,0,1,0,1,1,0,1,0][i]
 return {id:i,unit:Math.floor(i/3),part:8+i%3,prompt,goal,pair:index?[near,good]:[good,near],index,why}
})
export const audio=jury.flatMap(x=>[[x.prompt,1],...x.pair.map((v,i)=>[v,i])])
export function unseenJury(history,unit,part){
 const n=unit*3+Math.max(0,(part??8)-8)
 const wanted=part!=null?jury.filter(x=>x.part===part):jury
 return wanted.slice().sort((a,b)=>(a.id-n+18)%18-(b.id-n+18)%18).find(x=>!(x.id in history))
}
