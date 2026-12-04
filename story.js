// All spoken learning lines are centralized. Editorial review: AI language/context check only; human review pending.
const LINE={
 backBedroom:['Mia',"Let's go to my bedroom.",'침실로 돌아가세요.'], backLiving:['Mia',"Let's go to the living room.",'거실로 돌아가세요.'], intro:['Mia','Coco! What is it?'], bed:['Mia','Look under the bed.','침대 아래를 살펴보세요.'], keyFound:['Mia','Look! A key!'], key:['Mia','Take the key.','열쇠를 눌러 가방에 넣으세요.'], keyWord:['Mia','A key!'], box:['Mia','Open the box with the key.','가방에서 열쇠를 선택하고 상자를 누르세요.'], locked:['Mia','The box is locked.'], select:['Mia','Select the key in your bag.'], mapFound:['Mia','There is a map in the box!'], map:['Mia','Take the map.','상자 안의 지도를 눌러 보세요.'], mapWord:['Mia','A map!'], go:['Mia',"Let's show Daddy the map.",'거실에서 아빠를 찾아보세요.'], daddy:['Mia','Show Daddy the map.','가방에서 지도를 선택하고 아빠를 누르세요.'], hello:['Daddy','Hello, Mia!'], noMap:['Daddy','Have you found anything?'], show:['Mia','Look at this map, Daddy!'], reply:['Daddy','I know that place!'], table:['Daddy','Look under the table.','테이블 아래를 살펴보세요.'], cardFound:['Mia','Look! A card!'], card:['Mia','Take the card.','테이블 아래의 카드를 눌러 보세요.'], cardWord:['Mia','A card!'], gardenGo:['Daddy','Look for the treehouse in the garden.','정원에서 나무 위의 작은 집을 찾아보세요.'], treehouse:['Mia','We found the treehouse!'], next:['Mia',"I wonder what is inside."], desk:['Mia','There are books on the desk.'], bedAgain:['Mia','This is my bed.'], coco:['Mia','Good boy, Coco!'], mia:['Mia',"Let's explore!"], sofa:['Mia','This is a sofa.'], tableAgain:['Mia','This is a table.'], shelf:['Mia','There are books on the shelf.'], tree:['Mia','This is a tree.'], bench:['Mia','This is a bench.'], flower:['Mia','Look at the flowers!'], treeEarly:['Mia','A treehouse! What is inside?'], openAgain:['Mia','The box is open.'], showFirst:['Daddy','Show me the map.'], listen:['Daddy','Listen to my clue.'], done:['Mia','What a great adventure!']};
Object.assign(LINE,{"intro": ["Mia", "Coco! What did you find?", ""], "bed": ["Mia", "What's under the bed? Let's look!", "침대 아래를 살펴보세요."], "keyFound": ["Mia", "Wow! A key!", ""], "key": ["Mia", "Pick up the key!", "열쇠를 눌러 가방에 넣으세요."], "box": ["Mia", "Let's open the box with the key!", "가방에서 열쇠를 선택하고 상자를 누르세요."], "mapFound": ["Mia", "Look! There's a map inside!", ""], "map": ["Mia", "Let's take the map!", "상자 안의 지도를 누르세요."], "go": ["Mia", "Come on! Let's show Daddy the map!", "거실로 이동하세요."], "reply": ["Daddy", "Oh! A piece is missing.", ""], "table": ["Daddy", "I have an idea. Look under the table.", "테이블 아래를 살펴보세요."], "cardFound": ["Mia", "We found a clue!", ""], "card": ["Mia", "Pick up the card!", "카드를 누르세요."], "gardenGo": ["Mia", "Let's go to the garden!", "정원으로 이동하세요."], "treehouse": ["Mia", "We did it! We found the treehouse!", ""], "next": ["Mia", "I wonder what's inside!", ""], "backGarden": ["Mia", "Let's go back to the garden.", "정원으로 돌아가세요."], "pot": ["Mia", "Look behind the flowerpot.", "화분 뒤를 살펴보세요."], "pieceFound": ["Mia", "There it is! A piece of the map!", ""], "piece": ["Mia", "Pick up the map piece.", "지도 조각을 누르세요."], "pieceWord": ["Mia", "A map piece!", ""], "combine": ["Mia", "Let's put the pieces together!", "가방에서 지도와 지도 조각을 차례로 선택하세요."], "completeWord": ["Mia", "A complete map!", ""], "combined": ["Mia", "We did it! The map is complete!", ""], "findTree": ["Mia", "Let's find the treehouse!", "나무 위의 집을 찾아보세요."], "selectMap": ["Mia", "Select the map in your bag.", "가방의 지도를 선택하세요."], "selectKey": ["Mia", "Select the key in your bag.", "가방의 열쇠를 선택하세요."], "potEarly": ["Mia", "What a lovely flowerpot!", ""], "treeEarly": ["Mia", "A treehouse! Let's finish the map first.", ""]});

// Day 9: natural language, not artificial vocabulary labels.
Object.assign(LINE, {
 intro:['Mia',"Coco! What did you find?"],
 piece:['Mia',"Pick up the piece of the map.",'지도 조각을 누르세요.'],
 pieceWord:['Mia',"A piece of the map!"],
 completeWord:['Mia',"The map is complete!"],
 combined:['Mia',"We did it!"],
 treehouse:['Mia',"There it is! We found the treehouse!"],
 next:['Mia',"What's inside? Let's find out next time!"],
 treeEarly:['Mia',"A treehouse! Let's finish the map first."],
 replyAgain:['Daddy',"Let's look for the missing piece."],
 findTree:['Mia',"Let's find the treehouse!",'나무 위의 집을 찾아보세요.']
});
const ITEM_LABEL={key:'key',map:'map',card:'card',piece:'piece',complete:'map'};
const BOOK_PAGES=[
 {room:'bedroom',art:'coco',text:"Coco is in Mia's bedroom. Mia looks under the bed."},
 {room:'bedroom',art:'key',text:'Mia finds a key. She opens the box with the key.'},
 {room:'bedroom',art:'map',text:'There is a map in the box. Mia takes the map.'},
 {room:'living',art:'daddy',text:'Mia shows Daddy the map. A piece is missing!'},
 {room:'living',art:'card',text:'Daddy asks Mia to look under the table. She finds a card with a picture of a flowerpot.'},
 {room:'garden',art:'piece',text:'Mia looks behind the flowerpot. She finds the missing piece.'},
 {room:'garden',art:'complete',text:'Mia puts the pieces together. The map is complete!'},
 {room:'garden',art:'treehouse',text:'Mia finds the treehouse. What is inside?'}
];
const MEANINGS=[
 {title:'complete + map',parts:[['complete','완전한','complete'],['map','지도','map']],result:'a complete map',example:'The map is complete.',kind:'형용사 + 명사 (명사구)',speech:'Complete. Map. A complete map. The map is complete.'},
 {title:'tree + house',parts:[['tree','나무','tree'],['house','집','house']],result:'treehouse',example:'We found the treehouse!',kind:'합성어 (명사)',speech:'Tree. House. Treehouse. We found the treehouse!'},
 {title:'flower + pot',parts:[['flower','꽃','flower'],['pot','용기, 화분','pot']],result:'flowerpot',example:'Look behind the flowerpot.',kind:'합성어 (명사)',speech:'Flower. Pot. Flowerpot. Look behind the flowerpot.'}
];
const REVIEW_WORDS=[['key','열쇠','key'],['map','지도','map'],['card','카드','card'],['piece','조각','piece'],['flowerpot','화분','pot'],['treehouse','나무 위의 집','treehouse']];
const REVIEW_EXPRESSIONS=[['Look under the bed.','침대 아래를 살펴보세요.','bedroom'],['Look behind the flowerpot.','화분 뒤를 살펴보세요.','pot'],['Put the pieces together.','조각들을 합쳐 보세요.','complete'],['The map is complete.','지도가 완성됐어요.','complete'],['Pick up the key.','열쇠를 집어 드세요.','key']];
const QUIZ=[{prompt:'Find the key.',options:['key','card','map'],answer:'key'},{prompt:'Find the flowerpot.',options:['map','pot','key'],answer:'pot'},{prompt:'Find the treehouse.',options:['treehouse','house','tree'],answer:'treehouse'}];
const NEXT_EPISODE={title:'The Secret Treehouse',text:"What's inside? Let's find out next time!"};
const REVIEW={status:'AI editorial review only; independent educator and audio review pending',dialect:'American English',lines:Object.entries(LINE).map(([id,[speaker,text,hint]])=>({id,speaker,text,hint:hint||''})),book:BOOK_PAGES,meanings:MEANINGS,words:REVIEW_WORDS,expressions:REVIEW_EXPRESSIONS,quiz:QUIZ};
