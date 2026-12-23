// Optional exchanges in the street, never a graded step. Keep politeness and
// familiar forms consistent between the neighbour and the learner.
const lines=`
Gute Fahrt!|一路顺风！|Danke schön!|谢谢！|1
Willkommen im Team!|欢迎加入团队！|Vielen Dank!|非常感谢！|0
Sonst noch etwas?|还要别的吗？|Nein, das ist alles.|不用了，就这些。|0
Brauchen Sie eine Tüte?|您要袋子吗？|Nein danke, ich habe eine.|不用，谢谢，我有一个。|1
Suchen Sie eine Wohnung?|您在找房子吗？|Ja, in der Nähe.|对，在附近。|0
Kommen Sie doch rein!|请进来吧！|Danke, sehr gern.|谢谢，好啊。|1
Kann ich dir helfen?|要我帮忙吗？|Ja, das wäre nett.|好啊，那太好了。|1
Wie geht es Ihnen?|您好吗？|Danke, gut. Und Ihnen?|很好，谢谢。您呢？|0
Sind Sie schon dran?|轮到您了吗？|Nein, Sie sind dran.|还没，到您了。|1
Haben Sie eine Briefmarke?|您有邮票吗？|Einen Moment, bitte.|请稍等一下。|0
Können Sie mich hören?|听得到我说话吗？|Ja, jetzt geht es.|可以，现在听得见了。|1
Verstehen Sie mich?|您听懂我了吗？|Bitte etwas langsamer.|请慢一点。|0
Gute Besserung!|祝早日康复！|Danke, sehr nett von Ihnen.|谢谢，您真好。|0
Kann ich Ihnen helfen?|您需要帮忙吗？|Ja, ich habe eine Frage.|是的，我有个问题。|1
Guten Appetit!|祝你用餐愉快！|Danke, gleichfalls!|谢谢，你也是！|1
Gefällt Ihnen die Farbe?|您喜欢这个颜色吗？|Ja, sehr gut.|很喜欢。|0
Hast du einen Moment?|你有空吗？|Ja, was gibt's?|有，什么事？|0
Schönen Feierabend!|祝下班后过得愉快！|Danke, dir auch!|谢谢，你也是！|1
Ist das klar?|清楚了吗？|Wie bitte? Noch einmal, bitte.|什么？请再说一遍。|0
Wie schreibt man das?|这个怎么写？|Ich buchstabiere das.|我来拼一下。|1
Sind Hunde hier erlaubt?|这里允许带狗吗？|Ja, aber nur hier.|可以，但只限这儿。|1
Kommst du mit?|你一起来吗？|Ja, gern!|好啊！|0
Schön, dich zu sehen!|见到你真好！|Ich freue mich auch!|我也很高兴！|0
Viel Spaß!|玩得开心！|Danke, bis später!|谢谢，待会儿见！|1
Ist das Ihr Schlüssel?|这是您的钥匙吗？|Ja, vielen Dank!|是的，非常感谢！|0
Ist hier noch frei?|这里还空着吗？|Ja, bitte.|空着，请坐。|1
Haben Sie gut geschlafen?|您睡得好吗？|Ja, danke, sehr gut.|是的，非常好，谢谢。|0
Möchtest du noch Tee?|你还想喝点茶吗？|Nur ein bisschen, bitte.|一点点就好，谢谢。|1
Wie war dein erster Monat hier?|你在这儿的第一个月过得如何？|Sehr schön. Ich lerne viel.|很愉快。我学了很多。|0
Bis zum nächsten Mal!|下次见！|Bis bald!|回头见！|0
`.trim().split('\n')
export const chat=lines.map(row=>{
 const [de,zh,reply,meaning,v]=row.split('|')
 return {de,zh,reply,meaning,v:+v}
})
export const audio=chat.flatMap(a=>[[a.de,a.v],[a.reply,0]])
