import {episodes} from '../episodes.js'
import {route,cities,tracks,nums} from '../station.js'
import {plans} from './curriculum.js'

// The first two variants are the short, previously recorded lines. The two later
// variants test transfer: the useful information can come FIRST or LAST.
const rows=`
Schlüssel 钥匙/Handy 手机/Stift 笔/Buch 书/Brille 眼镜|带钥匙和手机。|带笔和书。|Das Buch bleibt hier. Nimm bitte die Brille und den Schlüssel mit.|书放这里，带眼镜和钥匙。|Brille+Schlüssel|Du brauchst dein Handy und den Stift. Das Buch habe ich schon.|需要手机和笔，书我已经有了。|Handy+Stift
|两欧元四十。|三欧元十。|Das Brot kostet drei Euro. Für die Brötchen zahlen Sie zusammen zwei Euro sechzig.|大面包三欧，小圆面包一共付两欧六十。|€260|Für Sie sind es vier Euro zwanzig. Fünf Euro kostet das Frühstück mit Kaffee.|您这单四欧二十，含咖啡的早餐才是五欧。|€420
Milch 牛奶/Eier 鸡蛋/Brot 面包/Äpfel 苹果/Käse 奶酪|还有面包，买牛奶和鸡蛋。|牛奶有了，请带面包和苹果。|Käse ist noch da. Wir brauchen Eier und Brot, keine Milch.|有奶酪，还需要鸡蛋和面包，不要牛奶。|Eier+Brot|Bring bitte Milch und Käse mit. Die Äpfel habe ich schon gekauft.|带牛奶和奶酪。苹果我买过了。|Milch+Käse
|不含杂费六百二十欧，含杂费七百五十欧。|租金七百欧，加上杂费是八百四十欧。|Mit Nebenkosten sind es achthundertzehn Euro. Kalt sind es nur sechshundertneunzig.|含杂费八百一十，基础租金六百九十。|#810|Die kleine Wohnung kostet fünfhundert Euro kalt. Warm zahlen Sie sechshundertdreißig Euro.|小公寓不含杂费五百，含杂费六百三十。|#630
Küche 厨房/Bad 浴室/Schlafzimmer 卧室/Wohnzimmer 客厅/Flur 走廊|先厨房，然后浴室，最后卧室。|先浴室，然后客厅，最后厨房。|Wir sehen zuerst das Wohnzimmer. Dann die Küche und danach das Bad.|先看客厅，再厨房，最后浴室。|>Wohnzimmer+Küche+Bad|Nicht ins Bad! Erst in den Flur, dann in die Küche und zuletzt ins Schlafzimmer.|不去浴室。先去走廊，再厨房，最后卧室。|>Flur+Küche+Schlafzimmer
Küche 厨房/Bad 浴室/Schlafzimmer 卧室/Wohnzimmer 客厅/Flur 走廊|灯去卧室，椅子去厨房，沙发去客厅。|沙发去客厅，灯去走廊，椅子去卧室。|Der Tisch kommt ins Wohnzimmer. Die Lampe bitte ins Bad und den Stuhl in die Küche.|桌子放客厅，灯放浴室，椅子放厨房。|>Wohnzimmer+Bad+Küche|Das Sofa in den Flur, bitte. Den Stuhl nicht ins Bad, ins Wohnzimmer! Dann die Lampe in die Küche.|沙发放走廊，椅子不放浴室，放客厅。灯放厨房。|>Flur+Wohnzimmer+Küche
|周六下午三点半。|周日下午两点一刻来。|Um drei bin ich noch bei der Arbeit. Passt es am Nachmittag um Viertel vor fünf?|三点我还在上班，下午四点四十五行吗？|@16:45|Kommen Sie am Sonntag um halb sechs am Nachmittag. Um sechs gibt es Kuchen.|周日下午五点半来，六点有蛋糕。|@17:30
|三十八号，到十二号柜台。|三十八号，请到二十号柜台。|Schalter fünfzehn, bitte. Ich wiederhole: Nummer achtunddreißig an Schalter fünfzehn.|请去十五号柜台。重复一遍，三十八号去十五号柜台。|#15|Nummer achtunddreißig, Schalter sieben ist zu. Bitte gehen Sie zu Schalter siebzehn.|三十八号，七号柜台已关，请去十七号。|#17
|邮编是一零四零五。|请在包裹上写一零一一七。|Meine Hausnummer ist drei. Die Postleitzahl ist eins null zwei vier drei.|门牌号是三，邮编一零二四三。|#10243|Die Postleitzahl ist eins null sechs zwei drei. Hausnummer acht, nicht achtzehn.|邮编一零六二三，门牌八号，不是十八号。|#10623
|九点四十五再打电话。|今天十一点半回电。|Heute Vormittag kann ich nicht. Ich rufe um Viertel nach drei am Nachmittag an.|上午没空，下午三点一刻打来。|@15:15|Ich rufe Sie um halb neun am Morgen an. Um neun muss ich schon weg.|早上八点半打来，九点我就要走。|@08:30
↑ 直走/← 左转/→ 右转|先直走，左转再右转。|先右转，直走到拐角左转。|Gehen Sie nach links. Dann geradeaus und am Café rechts.|向左，再直走，到咖啡店右转。|>←+↑+→|Erst geradeaus, dann nach rechts. Am Hotel bitte links.|先直走再右转，酒店左转。|>↑+→+←
|九点不行，请十点一刻来。|要到下午四点半才行。|Heute ist um Viertel vor zwölf noch ein Termin frei. Um zwölf machen wir Mittagspause.|今天十一点四十五还有空，十二点午休。|@11:45|Um zwei ist alles voll. Geht es am Nachmittag um halb vier?|两点已满，下午三点半行吗？|@15:30
|九欧五十。|今天只需七欧八十。|Das große kostet zwölf Euro. Für das kleine Thermometer sind es sechs Euro vierzig.|大的十二欧，这个小体温计六欧四十。|€640|Sie zahlen heute acht Euro zehn. Neun Euro ist der normale Preis.|今天付八欧十，原价九欧。|€810
Suppe 汤/Salat 色拉/Fisch 鱼/Gemüse 蔬菜/Reis 米饭/Fleisch 肉|一份汤、一份色拉，不要肉。|要鱼和蔬菜，不要米饭。|Ich möchte keinen Salat. Für mich Fisch mit Reis, bitte.|不要色拉，我要鱼和米饭。|Fisch+Reis|Die Suppe und das Gemüse, bitte. Den Fisch möchte ich heute nicht.|要汤和蔬菜，今天不要鱼。|Suppe+Gemüse
blau 蓝色/schwarz 黑色/rot 红色/38 三十八/40 四十/42 四十二|蓝色夹克，四十码。|黑色夹克，三十八码。|Die schwarze Jacke ist zu klein. Bitte die rote in Größe zweiundvierzig.|黑的太小，拿红色四十二码。|rot+42|Ich nehme die blaue Jacke in Größe achtunddreißig. Vierzig ist zu groß.|我要蓝色三十八码，四十太大。|blau+38
|不是三零五，改到二一四。|二一四有人，请来三零五。|Wir sind heute in Raum dreihundertzwanzig. Raum dreihundertzwölf ist zu klein.|今天去三二零，三一二太小。|#320|Die Sitzung ist nicht in Zimmer hundertacht. Wir sind im zweiten Stock in Raum zweihundertacht.|不在一零八，改到二楼二零八。|#208
Montag 周一/Dienstag 周二/Mittwoch 周三/Donnerstag 周四/Freitag 周五|周一不行，周二三有空。|周四和周五可以休息。|Sie haben Montag und Freitag frei. Am Mittwoch brauche ich Sie im Büro.|可以休周一和周五，周三需要上班。|Montag+Freitag|Dienstag geht es leider nicht. Mittwoch und Donnerstag sind in Ordnung.|周二不行，周三和周四可以。|Mittwoch+Donnerstag
|晚课六点半开始。|晚课七点四十五开始。|Der Kurs beginnt am Abend um Viertel nach sieben. Ab sieben ist die Tür auf.|晚课七点一刻开课，七点开门。|@19:15|Der Vormittagskurs ist voll. Ihr Kurs beginnt um halb neun am Abend.|上午班满了，你这班晚上八点半开始。|@20:30
Heft 练习本/Bleistift 铅笔/Buch 书/Tasche 书包/Flasche 瓶子|需要练习本、铅笔和一本书。|别忘记带包、练习本和瓶子。|Das Buch ist schon da. Bitte die Flasche, den Bleistift und die Tasche mitbringen.|书已经在了，带瓶子、铅笔和包。|Flasche+Bleistift+Tasche|Er braucht die Tasche, sein Buch und das Heft. Den Bleistift habe ich.|需要包、书和练习本，铅笔我有了。|Tasche+Buch+Heft
klein 小/braun 棕色/groß 大/weiß 白色/schwarz 黑色|小而棕，名字叫 Max。|大而白，名叫 Paul。|Mein Hund ist nicht groß. Er ist klein und weiß. Er heißt Leo.|我的狗不大，又小又白，叫 Leo。|klein+weiß|Schwarz und groß, das ist mein Hund. Der kleine gehört meiner Schwester.|我的是又黑又大的狗，小的是我姐姐的。|schwarz+groß
Jacke 外套/Schirm 伞/Wasser 水/Brille 眼镜/Mütze 帽子|今天下雨，带外套和伞。|今天会热，带水和眼镜。|Heute ist es kalt, aber es regnet nicht. Nehmt eine Jacke und eine Mütze mit.|今天冷但不下雨，带外套和帽子。|Jacke+Mütze|Nehmt Wasser und einen Schirm mit. Am Abend regnet es. Eine Jacke braucht ihr nicht.|带水和伞，傍晚下雨，不需要外套。|Wasser+Schirm
Gläser 杯子/Kuchen 蛋糕/Teller 盘子/Gabeln 叉子/Blumen 花|请带杯子和蛋糕来。|需要盘子和叉子。|Teller haben wir. Bring bitte die Blumen und die Gläser mit.|盘子有了，带花和杯子。|Blumen+Gläser|Bring bitte Kuchen und Teller mit. Um die Gabeln kümmert sich Tom.|带蛋糕和盘子，叉子由 Tom 负责。|Kuchen+Teller
|八点广告，二十点十五正片。|晚九点半正片，之前有广告。|Der Film läuft um Viertel vor neun am Abend. Die Werbung beginnt schon um halb neun.|正片二十点四十五，广告二十点三十开始。|@20:45|Der Film beginnt heute schon um sieben Uhr abends. Um neun ist er zu Ende.|正片晚上七点就开场，九点结束。|@19:00
Handy 手机/Uhr 手表/Schlüssel 钥匙/Brille 眼镜/Pass 护照|包里有手机和手表。|看到钥匙和眼镜。|Ich sehe einen Pass und ein Handy, aber keine Uhr.|看到护照和手机，没看到手表。|Pass+Handy|Eine Brille ist nicht da. Hier sind ein Schlüssel und ein Pass.|没有眼镜，这里有钥匙和护照。|Schlüssel+Pass
Mainz 美因茨/Koblenz 科布伦茨/Köln 科隆/Flughafen 机场/Siegburg 锡格堡/Bonn 波恩|先美因茨，然后科布伦茨，最后科隆。|先到机场，再到锡格堡，接着到科隆。|Erst halten wir in Mainz, danach in Bonn. Unser Ziel ist Köln.|先停美因茨，再到波恩，终点科隆。|>Mainz+Bonn+Köln|Heute nicht über Mainz! Zum Flughafen, dann nach Bonn und weiter nach Köln.|今天不经美因茨，先去机场，经过波恩再到科隆。|>Flughafen+Bonn+Köln
|三楼，三零八房。|二楼，二四零房。|Ihr Zimmer ist die vierhundertzwölf im vierten Stock. Frühstück im ersten Stock.|房号四一二，在四楼。早餐在一楼。|#412|Sie bekommen nicht die hundertvier, sondern die hundertvierzehn. Erste Etage.|不是一零四，是一一四，在一楼。|#114
Tee 茶/Wasser 水/Saft 果汁/Kaffee 咖啡/Milch 牛奶|奶奶要茶，我要水，Anna 要果汁。|Anna 要水，我要咖啡，奶奶喝茶。|Ich möchte Milch, für Oma bitte Kaffee. Anna nimmt keinen Saft, sie möchte Tee.|我要牛奶，奶奶咖啡，Anna 不要果汁，要茶。|>Milch+Kaffee+Tee|Zuerst Saft für Anna, dann Tee für mich und zuletzt Wasser für Oma.|先给 Anna 果汁，再给我茶，最后给奶奶水。|>Saft+Tee+Wasser
|明天上午九点一刻在办公室。|下周一上午十点半。|Das Gespräch ist um zehn vor neun am Morgen. Bitte kommen Sie fünf Minuten früher.|面谈是上午八点五十，请提前五分钟来。|@08:50|Morgen geht es nicht. Am Freitag um zwanzig nach elf sehen wir uns hier.|明天不行，周五十一点二十在这儿见。|@11:20
↑ 直走/← 左转/→ 右转|喷泉左转，直走，咖啡店右转。|先直走，在市场右转，然后向左。|Geht nach rechts, dann geradeaus. An der Bank links, bitte.|先右转再直走，银行处左转。|>→+↑+←|Geradeaus bis zum Markt. Nicht links! Erst rechts, dann links.|直走到市场，不要先左转。先向右，再向左。|>↑+→+←
`.trim().split('\n').map(r=>r.split('|'))
export const cityNames={Mainz:'美因茨',Wiesbaden:'威斯巴登',Hanau:'哈瑙'}
export function arrival(seed=0,advanced=false){
 const {city}=route(seed)
 const other=cities[(cities.indexOf(city)+1)%3]
 const reversed=advanced&&Math.floor(seed/3)%2===1
 const de=!advanced?'Guten Morgen! Heute fahren wir nach '+city+'.':
   reversed?'Wir fahren heute nicht nach '+other+', sondern nach '+city+'.':'Wir fahren heute nach '+city+', nicht nach '+other+'.'
 const zh=!advanced?'早上好，今天去'+cityNames[city]+'。':
   reversed?'今天不去'+cityNames[other]+'，改去'+cityNames[city]+'。':'今天去'+cityNames[city]+'。不去'+cityNames[other]+'。'
 return {kind:'hear',format:'ticket',name:'Lea',who:1,v:0,goal:advanced?'Lea 最终约你去哪座城？':'上班第一天，Lea 约你去哪座城？',de,zh,reversed,excluded:advanced?other:'',
   tip:advanced?'nach 带出城市。nicht nach 后的城市要排除。':'nach 表示“去”。听它后面的地名。',pool:advanced?cities:[city,other],dict:cityNames,answer:city}
}
const hints={
 2:'Nimm … mit 是带上。听中间的两件物品，先拿听清的那件。',3:'Euro 前是整欧元，后面是欧分。别把 zwei Euro vierzig 当成四十二欧。',
 7:'按说话顺序记地点。ins 是 in das，in den 和 in die 也可以标去处。',8:'halb 是离下一个整点还差半小时，Viertel nach 是过一刻。下午记得加 12。',
 10:'邮编有五位。先记前三位再记后两位，别丢掉 null。',11:'先听 vor 还是 nach。Viertel vor 是差一刻，halb 是差半小时。',
 13:'听到 geht nicht 就排除前一个时间。halb 后报的是下一个整点。',14:'听 zahlen 或 kostet 后面的金额。整欧和欧分用 Euro 隔开。',
 16:'先听颜色再听 Größe。acht-und-dreißig 是 8 加 30。',17:'不要只记最后的数字。besetzt 或 zu klein 的房间都不能用。',
 18:'frei 或 in Ordnung 是可选日期。geht nicht 的那天不可用。',20:'nicht vergessen 的整组意思是别忘记。schon da 的东西才不需要再带。',
 21:'听形容词，大或小，加一种颜色。名字不用登记。',22:'抓住 Nehmt … mit，中间才是要带的东西。',
 23:'bringen 是请你带，haben wir 是我们有了。',25:'留心 kein 或 nicht，排除没有找到的东西。',
 26:'erst 或 zuerst 是第一站，danach 接下一站，Ziel 是终点。',28:'按提到的人依次摆好饮料。听到 keinen 先别倒，等对方说真正想喝的。',
 29:'输入面谈时间。vor 是差，nach 是过，别把提前到场的时间当成面谈时间。',30:'听清直走、左转、右转的顺序。nicht 后的方向要排除。'
}
// Name what actually happens to the things the player selects.
const errand={
 2:['收拾工位','装进包里','工作包已装好'],4:['买菜','装进购物袋','已放入购物袋'],
 5:['核对房租','记下月租','含杂费月租'],6:['看房','按顺序参观','看房路线'],7:['搬家','告诉师傅','送货顺序'],
 9:['找柜台','去这个柜台','已找到柜台'],10:['寄包裹','写上邮编','已写好邮编'],
 15:['帮忙点单','下单','点好了'],16:['试衣间','拿这件','已取出夹克'],17:['找会议室','去开会','会议室'],
 18:['排班','记入日历','已记下日期'],20:['整理书包','装进书包','书包已收好'],21:['找小狗','就是这只','找到小狗了'],
 22:['公园晨跑','准备出门','出门带上'],23:['布置餐桌','端上桌','已摆上桌'],25:['失物招领','核对完毕','找到的物品'],
 26:['列车路线','按这条线走','途经车站'],27:['领房卡','取房卡','房间号'],28:['帮忙倒饮料','按顺序倒','已倒好饮料']
}
export function listening(day,index=0,seed=0){
 const n=index%4
 if(day===1){
  const {track,old,city}=route(seed)
  // A simple and a changed announcement for the same service must agree.
  const v=n%2?track:tracks.find(k=>k!==old&&k!==track),no=old
  const de=['Der Zug fährt heute von Gleis '+nums[v]+' ab.','Bitte gehen Sie zu Gleis '+nums[v]+'.','Nicht Gleis '+nums[no]+', sondern Gleis '+nums[v]+'!','Heute von Gleis '+nums[v]+', nicht von Gleis '+nums[no]+'.'][n]
  return {kind:'hear',format:'platform',name:'广播',who:2,excluded:n>=2?String(no):'',goal:n<2?'听站台号，走到正确的站台。':'临时变更！听清哪个站台还有效。',de,v:1,zh:'去'+cityNames[city]+'的车从 '+v+' 号站台出发。',pool:['4','6','8'],dict:{4:'vier',6:'sechs',8:'acht'},answer:String(v),tip:n<2?'听到 Gleis 就等一个数字。vier 是 4，sechs 是 6，acht 是 8。':n===2?'nicht 表示否定。划掉那一站，sondern 后才是新站台。':'听到 nicht von Gleis，就排除后面的号码。再确认哪个站台还有效。'}
 }
 const e=episodes[day-2]
 const [legend,za,zb,dc,zc,ac,dd,zd,ad]=rows[day-2]
 const raw=[...e.targets,ac,ad][n],prefix=raw[0]
 const format=({'#':'digits','€':'price','@':'clock','>':legend.includes('↑')?'walk':'order'})[prefix]||'basket'
 const dict=Object.fromEntries(legend?legend.split('/').map(x=>x.split(' ')):[])
 const pool=Object.keys(dict)
 return {kind:'hear',day,errand:errand[day],format,name:e.name,who:e.who,v:e.v,goal:({3:'只付小圆面包的钱。',7:'按提到家具的先后，给搬家师傅排好收货房间。',8:'只记到访时间。用 24 小时制设提醒。',10:'把 Ben 说的邮编写到包裹上。',14:'购买小体温计，付今天的价钱。',16:'听清要的颜色和尺码，取出这件夹克。',17:'核对会议通知，输入要去的房间号。',28:'按先后顺序摆出三杯实际要喝的饮料。',29:'只记面谈开始时间。用 24 小时制。'})[day]||e.task,tip:hints[day]||plans[day-1].tip,
 de:[...e.lines,dc,dd][n],zh:[za,zb,zc,zd][n],answer:format==='basket'?raw:raw.slice(1),pool,dict}
}

export function platformTags(t,number){
 if(t.answer===number)return ['K2:follow']
 return t.excluded&&number===t.excluded?['K2:violate']:[]
}
export function platformFocus(t,number){
 return t.excluded&&number===t.excluded?'排除旧站台':'听清数字'
}
export function directions(t){
 return t.answer.split('+').map(v=>v+' '+t.dict[v]).join(' · ')
}
// Turn relative to the current walking direction. There is a street on either
// side and two crossings ahead. Each of the three moves is available once.
export function waypoints(list){
 let x=73,y=97,heading=0
 const points=[[x,y]]
 for(const turn of list){
  heading=(heading+({'↑':0,'←':3,'→':1})[turn])%4
  x+=[0,30,0,-30][heading]
  y+=[-35,0,35,0][heading]
  points.push([x,y])
 }
 return points
}

// One actionable hint on a wrong attempt. Keep the original input visible
// so that the learner can revise just the relevant piece.
export function hearingMiss(t,value,focus='听清条件'){
 const goal=t.answer
 const fix=(tag,text)=>({tag,text})
 const pick=String(value)
 switch(t.format){
  case 'ticket':
   if(t.excluded===pick)return fix('排除被否定的城市','听到了这个地名，但前面有 nicht nach。这座城不去。找另一处 nach。')
   return fix('辨认目的地','Lea 没提到这座城。找 nach 后的地名，留意前面有没有 nicht。')
  case 'platform':
   return fix(platformFocus(t,pick),t.excluded===pick?'这个号码前面有 nicht，已经取消了。找仍有效的站台。':'这条广播没报这个号码。还有一次机会，留意 Gleis 后的数字。')
  case 'price':{
   const cue=+pick>+goal?'付多了。':'还差一点。'
   if(Math.floor(+pick/100)===Math.floor(+goal/100))return fix('欧分',cue+'整欧元对了。只核对 Euro 后面的欧分。')
   return fix('整欧元',cue+'先核对 Euro 前面的数字，再补欧分。')
  }
  case 'walk':
  case 'order':{
   const placed=pick.split('+')
   const i=goal.split('+').findIndex((w,k)=>w!==placed[k])
   const route=t.format==='walk'
   const clue=i>0?'前 '+i+' 步对了。':'先找第一步。'
   return fix(focus,clue+(route?'左右以当前朝向为准。':'按说话的顺序来。')+'点「撤回」可以退一步。')
  }
  case 'clock':{
   if(!/^\d{1,2}:?\d{2}$/.test(pick))return fix('时间写法','先写小时，再写两位分钟。可以连写四个数字。')
   const v=pick.replace(':','').padStart(4,'0'),hh=+v.slice(0,2),mm=+v.slice(2)
   const [h,m]=goal.split(':').map(Number)
   if(hh>23||mm>59)return fix('时间写法','小时从 00 到 23，分钟从 00 到 59。')
   if(Math.abs(hh-h)===12)return fix('上午或下午','核对上午还是下午。这里用 24 小时制。')
   if(/\bhalb\b/i.test(t.de)&&m===30&&hh===h+1)return fix('半点','halb 后面说的是下一个整点。小时往前退一格。')
   if(m===45&&hh===h+1&&/Viertel vor/.test(t.de))return fix('差一刻','Viertel vor 是差一刻。例如 Viertel vor acht 是 7:45，小时要退一格。')
   if(m===15&&mm===45&&/Viertel nach/.test(t.de))return fix('过一刻','Viertel nach 是过了一刻，把 15 分钟加在听到的钟点上。')
   if(t.day===29&&hh===8&&mm===45&&goal==='08:50')return fix('时间用途','提前五分钟是到场时间。这里要登记面谈开始的时刻。')
   if(hh===h)return fix('分钟','小时对了。再找分钟，vor 往前减，nach 往后加。')
   return fix(focus,'再核对小时，注意说的是原来的时间，还是最后约好的时间。')
  }
  case 'digits':
   if(pick.length!==goal.length)return fix(focus,'这里需要 '+goal.length+' 位数字。逐位数一下，零也要填。')
   if(t.day===10){
    const at=[...goal].findIndex((c,i)=>c!==pick[i])
    return fix('邮编顺序','从第 '+(at+1)+' 位开始核对，再听数字这一段。每个 null 都要占一格。')
   }
   if(goal.slice(-2)===pick.slice(-2).split('').reverse().join('')&&goal.slice(0,-2)===pick.slice(0,-2)&&/und/.test(t.de)&&+goal.slice(-2)>20&&+goal%10)
    return fix('数字顺序','再核对末两位。听到个位 + und + 整十，写的时候十位在前。')
   return fix(focus,'数字位数对了。先找要填哪种号码，再核对顺序。')
  case 'basket':{
   const required=goal.split('+')
   const missing=required.filter(w=>!pick.split('+').includes(w))
   const bad=missing.length
   if(t.day===21&&bad===1)return ['klein','groß'].includes(missing[0])?
    fix('大小','毛色对了。再分清 klein 和 groß，注意前面有没有 nicht。'):
    fix('毛色','大小对了。只听毛色，别把名字当颜色。')
   if(t.day===16&&bad===1)return /^\d/.test(missing[0])?
    fix('尺码','颜色对了。找 Größe 后的数，听到 und 才要把个位和十位换顺序。'):
    fix('颜色','尺码对了。找对方实际想要的颜色。说 zu klein 的那件不要。')
   if(t.day===18&&bad===1)return fix('日期','只要换掉一天。找和 frei 或 in Ordnung 连在一起的两天。')
   return fix(focus,'有 '+bad+' 项不符。再点一次就能取消，保留听对的部分。')
  }
  default:return fix(focus,t.tip)
 }
}
