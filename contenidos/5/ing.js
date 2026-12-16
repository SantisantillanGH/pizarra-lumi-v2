/* Pizarra Lumi · contenidos de 5° grado · Inglés
   Fuente: Diseño Curricular PBA (Inglés, segundo ciclo) y NAP Lenguas Extranjeras. */
LUMI.contenido(5,'ing',({R,pick,mix,mc,enNum})=>{
 const S3=[['He','plays','play'],['She','reads','read'],['My mum','works','work'],['Tom','gets up','get up'],['The cat','sleeps','sleep'],['My brother','watches','watch'],['Ana','goes','go'],['My dad','cooks','cook']];
 const P=[['I','play'],['You','read'],['We','watch'],['They','go'],['My friends','eat'],['Tom and I','walk']];
 return {
 habilidades:[
  ['5-ING-01','Present simple: daily routines',['4-ING-07']],
  ['5-ING-02','Present simple: questions and negatives',['5-ING-01']],
  ['5-ING-03','There is / there are',['4-ING-04']],
  ['5-ING-04','Prepositions of place',['5-ING-03']],
  ['5-ING-05','Food and likes',['4-ING-03']],
  ['5-ING-06','Days, months and ordinal numbers',['4-ING-02']],
  ['5-ING-07','Reading: short texts and emails',['4-ING-08']]],
 diag:['5-ING-01','5-ING-03','5-ING-07'],
 gen:{
  '5-ING-01':()=>{if(Math.random()<.6){const s=pick(S3),c=pick(['every day.','on Mondays.','in the morning.','after school.','at the weekend.']);return mc(`Complete: "${s[0]} ___ ${c}" (${s[2]})`,s[1],[s[2],s[2]+'ing',s[1]==='goes'?'gos':s[2]+'ed'],['Con he, she, it (una persona o cosa) el verbo lleva -s.','Go → goes, watch → watches.','I, you, we, they: sin -s.'])}
   const p=pick(P);return mc(`Complete: "${p[0]} ___ to school every day." (${p[1]==='go'?'go':'walk'})`,p[1]==='go'?'go':'walk',p[1]==='go'?['goes','going','went']:['walks','walking','walked'],['¿El sujeto es I, you, we o they?','Con I, you, we, they el verbo va sin -s.','Every day = todos los días: presente simple.'])},
  '5-ING-02':()=>{const v=R(0,2);
   if(v===0){const s=pick([['he','Does'],['she','Does'],['you','Do'],['they','Do'],['your dad','Does'],['the dogs','Do']]),q=pick(['like pizza?','play football?','live near here?','have a pet?']);return mc(`Complete: "___ ${s[0]} ${q}"`,s[1],[s[1]==='Do'?'Does':'Do','Is','Are'],['Las preguntas en presente simple empiezan con Do o Does.','Does: he, she, it. Do: I, you, we, they.','¿El sujeto es una sola persona o cosa?'])}
   if(v===1){const s=pick([['I',"don't"],['She',"doesn't"],['We',"don't"],['He',"doesn't"],['They',"don't"],['My cat',"doesn't"]]),c=pick(['like carrots.','play tennis.','watch TV in the morning.','eat meat.']);return mc(`Complete: "${s[0]} ___ ${c}"`,s[1],[s[1]==="don't"?"doesn't":"don't","isn't","aren't"],['Para negar en presente: don\'t o doesn\'t + verbo.','Doesn\'t: he, she, it.','Don\'t: I, you, we, they.'])}
   const a=pick([['Does she like music?','Yes, she does.'],['Do you play the guitar?','No, I don\'t.'],['Does he live in Mendoza?','Yes, he does.'],['Do they speak English?','Yes, they do.']]);return mc(`"${a[0]}" — Elegí la respuesta correcta.`,a[1],['Yes, she is.','No, I am not.','Yes, he do.','Yes, they does.'],['La respuesta corta repite el auxiliar: do o does.','Si la pregunta usa does, la respuesta también.','"Do you…?" se responde con "I do" o "I don\'t".'])},
  '5-ING-03':()=>{const n=R(0,6),o=pick([['book','books'],['chair','chairs'],['apple','apples'],['tree','trees'],['window','windows'],['computer','computers']]),pl=n!==1;
   const dig=['no',enNum(1),enNum(2),enNum(3),enNum(4),enNum(5),enNum(6)][n];
   if(n===0)return mc(`Complete: "There ___ any ${o[1]} in the room."`,"aren't",["isn't",'is','are'],['Any se usa en negativas y preguntas.','Con plural: there are / there aren\'t.','No hay = there aren\'t any.']);
   return mc(`Complete: "There ___ ${dig} ${pl?o[1]:o[0]} in the classroom."`,pl?'are':'is',pl?['is','am','be']:['are','am','be'],['There is: uno solo (singular).','There are: dos o más (plural).',`¿${dig} es uno o más de uno?`])},
  '5-ING-04':()=>{const P2=[['in','dentro de'],['on','sobre / encima de'],['under','debajo de'],['next to','al lado de'],['behind','detrás de'],['in front of','delante de'],['between','entre']];
   if(Math.random()<.5){const p=pick(P2);return mc(`¿Qué significa "${p[0]}"?`,p[1],mix(P2.filter(x=>x!==p).map(x=>x[1])).slice(0,3),['Pensá en dónde está una cosa respecto de otra.','Under = debajo. On = encima.','Behind = detrás. Next to = al lado.'])}
   const s=pick([['The cat is ___ the bed. (debajo)','under'],['The book is ___ the table. (encima)','on'],['The ball is ___ the box. (dentro)','in'],['The school is ___ the park and the bank. (entre)','between'],['The tree is ___ the house. (detrás)','behind'],['The bike is ___ the door. (al lado)','next to']]);return mc(`Complete: "${s[0]}"`,s[1],P2.map(x=>x[0]).filter(x=>x!==s[1]).sort(()=>Math.random()-.5).slice(0,3),['Leé la pista entre paréntesis.','Under = debajo, on = encima, in = dentro.','Between = entre dos cosas.'])},
  '5-ING-05':()=>{const F=[['bread','pan'],['cheese','queso'],['eggs','huevos'],['meat','carne'],['fish','pescado'],['rice','arroz'],['carrots','zanahorias'],['oranges','naranjas'],['water','agua'],['juice','jugo']];
   if(Math.random()<.5){const f=pick(F);return mc(`¿Qué significa "${f[0]}"?`,f[1],mix(F.filter(x=>x!==f).map(x=>x[1])).slice(0,3),['Pensá en las comidas de todos los días.','Algunas palabras se parecen: rice / arroz… ¡no tanto!','Descartá las que seguro no son.'])}
   const s=pick([['She','likes'],['He','likes'],['I','like'],['We','like'],['My sister','likes'],['They','like']]),f=pick(F);return mc(`Complete: "${s[0]} ___ ${f[0]}."`,s[1],[s[1]==='like'?'likes':'like','liking','is like'],['He, she, it: likes.','I, you, we, they: like.','¿El sujeto es una sola persona?'])},
  '5-ING-06':()=>{const D=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],M=['January','February','March','April','May','June','July','August','September','October','November','December'],O=['first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth'];const v=R(0,2);
   if(v===0){const i=R(0,5);return mc(`What day comes after ${D[i]}?`,D[i+1],D.filter((_,j)=>j!==i+1).sort(()=>Math.random()-.5).slice(0,3),['Recitá los días: Monday, Tuesday, Wednesday…','Monday es lunes.','Buscá el día siguiente.'])}
   if(v===1){const i=R(0,11);return mc(`¿Qué mes es "${M[i]}"? (número de mes)`,String(i+1),[String((i+1)%12+1),String(i===0?12:i),String((i+5)%12+1)],['January es el primer mes.','Recitá los meses en inglés y contá.','Muchos se parecen al castellano: March, April…'])}
   const i=R(0,9);return mc(`How do you say ${i+1}° (ordinal) in English?`,O[i],O.filter((_,j)=>j!==i).sort(()=>Math.random()-.5).slice(0,3),['First, second y third son especiales.','Desde el cuarto se agrega -th: fourth, fifth…','Ojo: fifth, ninth.'])}},
 banco:{
  '5-ING-04':[
   {"q":"Look: the cat is on the box. Where is the cat?","o":["Encima de la caja","Dentro de la caja","Debajo de la caja","Detrás de la caja"],"a":0,"h":["On = sobre, encima.","In = dentro.","Under = debajo."]},
   {"q":"Complete: \"The shoes are ___ the bed.\" (debajo)","o":["under","on","in","behind"],"a":0,"h":["Debajo = under.","On = encima.","Behind = detrás."]},
   {"q":"\"The bank is between the school and the park.\" ¿Dónde está el banco?","o":["Entre la escuela y la plaza","Detrás de la escuela","Encima de la plaza","Lejos de todo"],"a":0,"h":["Between = entre.","Está en el medio de dos cosas.","School = escuela, park = plaza."]},
   {"q":"Complete: \"My bag is ___ the chair.\" (al lado)","o":["next to","under","in","on"],"a":0,"h":["Al lado = next to.","Son dos palabras.","Under = debajo."]},
   {"q":"Complete: \"The teacher is ___ the class.\" (delante)","o":["in front of","behind","under","between"],"a":0,"h":["Delante = in front of.","Son tres palabras.","Behind es lo contrario."]},
   {"q":"\"The dog is behind the tree.\" ¿Dónde está el perro?","o":["Detrás del árbol","Arriba del árbol","Delante del árbol","Dentro del árbol"],"a":0,"h":["Behind = detrás.","No es in front of.","Tree = árbol."]},
   {"q":"Where are your pencils? — \"They're ___ my pencil case.\" (dentro)","o":["in","on","under","next to"],"a":0,"h":["Dentro = in.","Pencil case = cartuchera.","Los lápices se guardan adentro."]}],
  '5-ING-07':[
   {"text":"Hi! I'm Lucas. Every Saturday I go to the market with my mum. We buy fruit, vegetables and bread. I always carry the bags because I'm very strong!","q":"When does Lucas go to the market?","o":["Every Sunday","Every Saturday","Every day","On Mondays"],"a":1,"h":["Buscá \"every\".","Leé la segunda oración.","Saturday = sábado."]},
   {"text":"Hi! I'm Lucas. Every Saturday I go to the market with my mum. We buy fruit, vegetables and bread. I always carry the bags because I'm very strong!","q":"What does Lucas carry?","o":["The bread","The bags","His mum","The fruit"],"a":1,"h":["Buscá \"carry\".","Leé la última oración.","Bags = bolsas."]},
   {"text":"There is a new park near my school. There are swings, a big slide and a lot of trees. There isn't a pool, but there is a small lake with ducks.","q":"Is there a pool in the park?","o":["Yes, there is","No, there isn't","There are two","It doesn't say"],"a":1,"h":["Buscá \"pool\".","Fijate si dice \"is\" o \"isn't\".","Isn't = no hay."]},
   {"text":"There is a new park near my school. There are swings, a big slide and a lot of trees. There isn't a pool, but there is a small lake with ducks.","q":"What animals are in the lake?","o":["Fish","Ducks","Frogs","Dogs"],"a":1,"h":["Buscá \"lake\".","Leé la última parte.","Ducks = patos."]},
   {"text":"Dear Grandma, I'm in Mar del Plata with Dad. The beach is beautiful. In the morning we swim and in the afternoon we play volleyball. I don't like the cold water! Love, Sofi","q":"What do they do in the afternoon?","o":["They swim","They play volleyball","They sleep","They read"],"a":1,"h":["Buscá \"afternoon\".","Leé esa parte de la oración.","Volleyball = vóley."]},
   {"text":"Dear Grandma, I'm in Mar del Plata with Dad. The beach is beautiful. In the morning we swim and in the afternoon we play volleyball. I don't like the cold water! Love, Sofi","q":"What doesn't Sofi like?","o":["The beach","The cold water","Volleyball","Her dad"],"a":1,"h":["Buscá \"don't like\".","Leé esa oración.","Cold = fría."]},
   {"text":"My cat Mishi is very lazy. She sleeps on the sofa all day. In the evening she eats her food and then she sits next to the window and watches the birds.","q":"Where does Mishi sleep?","o":["On the bed","On the sofa","Under the table","In the garden"],"a":1,"h":["Buscá \"sleeps\".","Leé la segunda oración.","Sofa = sillón."]},
   {"text":"My cat Mishi is very lazy. She sleeps on the sofa all day. In the evening she eats her food and then she sits next to the window and watches the birds.","q":"What does she watch?","o":["TV","The birds","The dogs","The rain"],"a":1,"h":["Buscá \"watches\".","Leé el final.","Birds = pájaros."]},
   {"text":"Our school has a science fair in October. Every class presents a project. My class is making a volcano. It's going to be red and orange, and it's going to erupt!","q":"When is the science fair?","o":["In March","In October","In December","It doesn't say"],"a":1,"h":["Buscá \"fair\".","Leé la primera oración.","October = octubre."]},
   {"text":"Our school has a science fair in October. Every class presents a project. My class is making a volcano. It's going to be red and orange, and it's going to erupt!","q":"What is the class making?","o":["A robot","A volcano","A plane","A garden"],"a":1,"h":["Buscá \"making\".","Leé la tercera oración.","Volcano = volcán."]},
   {text:'Hi Lola! I\'m at my grandparents\' farm. There are three horses, a lot of chickens and a big dog called Rocky. Every morning I help my grandma with the eggs. See you soon! Pablo',q:'Where is Pablo?',o:['At school','At his grandparents\' farm','At the beach','At home'],a:1,h:['Buscá "I\'m at".','Leé la segunda oración.','Farm = granja.']},
   {text:'Hi Lola! I\'m at my grandparents\' farm. There are three horses, a lot of chickens and a big dog called Rocky. Every morning I help my grandma with the eggs. See you soon! Pablo',q:'What does Pablo do every morning?',o:['He rides a horse','He helps his grandma with the eggs','He plays with Rocky','He sleeps'],a:1,h:['Buscá "every morning".','Leé esa oración completa.','Help = ayudar.']},
   {text:'My name is Kenji. I live in Tokyo, in Japan. I get up at six o\'clock and I go to school by train. My favourite food is sushi. I don\'t like milk.',q:'How does Kenji go to school?',o:['By bus','By train','On foot','By bike'],a:1,h:['Buscá "go to school".','By = en (medio de transporte).','Train = tren.']},
   {text:'This is my bedroom. There is a bed next to the window and there are posters on the wall. My computer is on the desk. My cat sleeps under the bed!',q:'Where does the cat sleep?',o:['On the desk','Under the bed','Next to the window','On the wall'],a:1,h:['Buscá "cat".','Leé la última oración.','Under = debajo de.']},
   {text:'Dear Sam, my school starts on the first of March. My classes are from Monday to Friday. On Wednesdays we have P.E. — it\'s my favourite subject! Write soon, Emma',q:'What is Emma\'s favourite subject?',o:['Maths','Art','P.E.','English'],a:2,h:['Buscá "favourite".','Mirá la oración de los miércoles.','P.E. = Educación Física.']}]},
 expl:{
  '5-ING-01':['El presente simple cuenta rutinas. Con he, she, it el verbo lleva -s.','I play football. She plays tennis. He watches TV.'],
  '5-ING-02':['Para preguntar: Do/Does + sujeto + verbo. Para negar: don\'t/doesn\'t + verbo (sin -s).','Does she like pizza? No, she doesn\'t like pizza.'],
  '5-ING-03':['There is = hay (uno). There are = hay (varios).','There is a dog. There are two cats.'],
  '5-ING-04':['Las preposiciones dicen dónde está algo: in, on, under, next to, behind, between.','The ball is under the chair.'],
  '5-ING-05':['Food: bread, cheese, eggs, fish… Para gustos: I like / she likes.','I like rice. My brother likes carrots.'],
  '5-ING-06':['Days: Monday… Sunday. Months: January… December. Ordinals: first, second, third, fourth…','My birthday is on the second of May.'],
  '5-ING-07':['Leé primero la pregunta y buscá la palabra clave en el texto.','"Where…?" pide un lugar; "When…?" un momento; "Who…?" una persona.']},
 chk:{}
}});
