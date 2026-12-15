export const objects=[
['die Pflanze','绿植','Ich möchte eine Pflanze kaufen.',1,'🌿'],
['die Lampe','台灯','Wie viel kostet die Lampe?',2,'💡'],
['das Buch','书','Ich suche ein Buch über Frankfurt.',1,'📚'],
['die Uhr','钟','Haben Sie eine Uhr?',2,'⏰'],
['das Bild','画','Ich finde das Bild sehr schön.',2,'🖼️'],
['die Blumen','花','Ich hätte gern ein paar Blumen.',1,'💐'],
['das Radio','收音机','Kann ich das Radio hier kaufen?',3,'📻'],
['die Katze','猫','Ich möchte eine Katze aus dem Tierheim holen.',4,'🐈'],
['das Sofa','沙发','Können Sie das Sofa bitte liefern?',4,'🛋️'],
['das Fahrrad','自行车','Ich brauche ein Fahrrad für die Arbeit.',5,'🚲'],
['der Computer','电脑','Ich möchte den Computer ausprobieren.',5,'🖥️'],
['der Fernseher','电视机','Funktioniert der Fernseher noch?',6,'📺']]
export const locations=[['links','左边'],['in der Mitte','中间'],['rechts','右边']]
export const favors=[
 ['Stell bitte die Pflanze nach links und die Lampe nach rechts.','请把绿植放左边，台灯放右边。',[[0,0],[1,2]]],
 ['Die Blumen kommen in die Mitte und das Buch nach links.','花放在中间，书放在左边。',[[5,1],[2,0]]],
 ['Das Bild kommt nach rechts, die Uhr in die Mitte.','画放在右边，钟放在中间。',[[4,2],[3,1]]],
 ['Stell das Radio bitte nach links. Das Sofa kommt nach rechts.','请把收音机放在左边，沙发放在右边。',[[6,0],[8,2]]],
 ['Das Fahrrad steht links, der Computer steht rechts.','自行车在左边，电脑在右边。',[[9,0],[10,2]]],
 ['Die Katze sitzt in der Mitte. Der Fernseher steht rechts.','猫坐在中间，电视在右边。',[[7,1],[11,2]]]
]
export const homeLines=[...objects.flatMap(w=>[[w[0],0],[w[2],0]]),...favors.map(w=>[w[0],0])]
