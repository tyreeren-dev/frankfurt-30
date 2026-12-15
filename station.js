export const cities=['Mainz','Hanau','Wiesbaden']
export const tracks=[4,6,8]
export const nums=['null','eins','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn','elf','zwölf']
export function route(seed){
 const city=cities[seed%3],old=tracks[(seed>>>2)%3],track=tracks[(tracks.indexOf(old)+1+(seed>>>4)%2)%3],price=[650,820,740][seed%3],delay=[5,10,0][(seed>>>6)%3]
 const time=['08:16','08:24','08:32'][(seed>>>8)%3],msg='Guten Morgen! Hier ist Lea. Wir haben heute einen Termin in '+city+'. Nimm bitte den Zug um '+time+' Uhr. Ich hole dich am Bahnhof ab.'
 const change='Achtung, eine Durchsage! Der Zug nach '+city+' fährt heute nicht von Gleis '+old+', sondern von Gleis '+track+'.'
 return {city,old,track,price,delay,time,msg,change,order:'Eine Fahrkarte nach '+city+', bitte.',cost:'Das macht '+Math.floor(price/100)+' Euro '+price%100+'.',late:delay?'Der Zug hat heute '+delay+' Minuten Verspätung.':'Heute ist der Zug pünktlich.',reply:delay?'Ich komme '+nums[delay]+' Minuten später.':'Ich komme pünktlich.'}
}
export const fixed=[['Guten Morgen! Wohin möchten Sie fahren?',1],['Einfach oder hin und zurück?',1],['Nur hin, bitte.',0],['Danke! Hier ist Ihre Fahrkarte. Gute Fahrt!',1],['Entschuldigung, wann fährt der Zug ab?',0],['Gute Reise!',1],['Können Sie das bitte wiederholen?',0],['Können Sie bitte langsamer sprechen?',0],['Auf welchem Gleis fährt der Zug ab?',0],['Kaffee oder Tee?',1],['Einen Kaffee, bitte.',0],['Wie bitte?',0],['Bitte einsteigen! Die Türen schließen.',1],['Ich warte am Eingang. Bis gleich!',0]]
export let stationLines=[...fixed]
for(let i=0;i<768;i++){
 const r=route(i);stationLines.push([r.msg,0],[r.change,0],[r.order,0],[r.cost,1],[r.late,1],[r.reply,0],['Der Zug fährt um '+r.time+' Uhr ab.',1])
}
