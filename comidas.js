// Valores aproximados por 100 g (crudo). g = gramos por unidad de compra. tipo c = carbohidrato, se ajusta según objetivo.
const ING={
 avena:['Avena',380,13,'500 g',500,'Almacén','c'],banana:['Banana',89,1,'kg',1000,'Verdulería'],manzana:['Manzana',52,.3,'kg',1000,'Verdulería'],
 leche:['Leche',48,3.2,'litro',1000,'Lácteos'],yogur:['Yogur natural',62,4,'kg',1000,'Lácteos'],huevo:['Huevos',145,12.5,'docena',660,'Almacén'],
 pan:['Pan integral',250,9,'500 g',500,'Panadería','c'],ricota:['Ricota',160,10,'500 g',500,'Lácteos'],miel:['Miel',305,.3,'500 g',500,'Almacén'],
 mani:['Pasta de maní',590,25,'350 g',350,'Almacén'],cacao:['Cacao amargo',230,20,'150 g',150,'Almacén'],palta:['Palta',160,2,'kg',1000,'Verdulería'],
 queso:['Queso cremoso',300,20,'kg',1000,'Lácteos'],tomate:['Tomate',18,.9,'kg',1000,'Verdulería'],untable:['Queso untable',200,7,'300 g',300,'Lácteos'],
 atun:['Atún al natural',110,25,'lata',120,'Almacén'],pollo:['Pechuga de pollo',115,23,'kg',1000,'Carnicería'],picada:['Carne picada magra',170,20,'kg',1000,'Carnicería'],
 carne:['Carne magra (nalga o cuadrada)',135,22,'kg',1000,'Carnicería'],merluza:['Filet de merluza',80,17,'kg',1000,'Pescadería'],
 papa:['Papa',77,2,'kg',1000,'Verdulería','c'],batata:['Batata',86,1.6,'kg',1000,'Verdulería','c'],zapallo:['Zapallo o calabaza',35,1,'kg',1000,'Verdulería'],
 zapallito:['Zapallitos',20,1.2,'kg',1000,'Verdulería'],cebolla:['Cebolla',40,1.1,'kg',1000,'Verdulería'],morron:['Morrón',28,1,'kg',1000,'Verdulería'],
 zanahoria:['Zanahoria',41,.9,'kg',1000,'Verdulería'],lechuga:['Lechuga',15,1.3,'kg',1000,'Verdulería'],espinaca:['Espinaca o acelga',23,2.8,'kg',1000,'Verdulería'],
 arroz:['Arroz',355,7,'kg',1000,'Almacén','c'],fideos:['Fideos secos',355,12,'500 g',500,'Almacén','c'],polenta:['Polenta',355,8,'500 g',500,'Almacén','c'],
 lentejas:['Lentejas secas',340,24,'400 g',400,'Almacén','c'],garbanzos:['Garbanzos secos',360,19,'400 g',400,'Almacén','c'],pure:['Puré de tomate',35,1.5,'520 g',520,'Almacén'],
 pancito:['Pan rallado',380,11,'500 g',500,'Almacén','c'],aceite:['Aceite',900,0,'900 ml',830,'Almacén'],naranja:['Naranja',47,.9,'kg',1000,'Verdulería']};
// m: d = desayuno o merienda, c = almuerzo o cena. s: dulce o salado. v = sin carne. Cantidades por persona, en gramos.
const REC=[
['avena','Avena con banana y maní','🥣','d','dulce',1,8,'avena:50 leche:200 banana:120 mani:15',['Calentá la leche con la avena 5 minutos, revolviendo.','Pisá media banana y mezclala.','Arriba, el resto de la banana y la pasta de maní.']],
['panqueque','Panqueques de avena y banana','🥞','d','dulce',1,12,'avena:45 huevo:110 banana:120 miel:10',['Licuá avena, huevos y banana.','Cociná de a cucharones en sartén antiadherente, 2 minutos por lado.','Un hilo de miel arriba.']],
['yogur','Yogur con avena tostada y manzana','🍎','d','dulce',1,8,'yogur:220 avena:40 manzana:120 miel:8',['Tostá la avena en sartén seca 4 minutos.','Cortá la manzana en cubitos.','Serví el yogur con todo arriba.']],
['ricota','Tostadas con ricota, miel y banana','🍯','d','dulce',1,6,'pan:75 ricota:90 miel:12 banana:100',['Tostá el pan.','Untá la ricota.','Banana en rodajas y miel.']],
['licuado','Licuado de banana, avena y maní','🥤','d','dulce',1,5,'leche:300 banana:120 avena:35 mani:15',['Poné todo en la licuadora con hielo.','Licuá un minuto y tomalo en el momento.']],
['taza','Budín de taza de cacao y banana','🧁','d','dulce',1,6,'huevo:55 banana:120 avena:40 cacao:8 leche:40',['Pisá la banana en una taza grande.','Mezclá el resto.','Microondas 2 minutos. Dejalo reposar uno.']],
['revuelto','Tostadas con huevo revuelto','🍳','d','salado',1,8,'pan:75 huevo:110 tomate:100 aceite:4',['Revolvé los huevos a fuego bajo.','Tostá el pan.','Serví con tomate y pimienta.']],
['palta','Tostada con palta y huevo','🥑','d','salado',1,10,'pan:75 palta:60 huevo:55 tomate:80',['Herví el huevo 9 minutos.','Pisá la palta con limón y sal.','Armá la tostada con el huevo en rodajas.']],
['omelette','Omelette de queso y espinaca','🧀','d','salado',1,10,'huevo:110 queso:30 espinaca:80 pan:40 aceite:4',['Salteá la espinaca un minuto.','Sumá los huevos batidos.','Queso, doblá y serví con pan.']],
['avena-salada','Tortita salada de avena y queso','🫓','d','salado',1,12,'avena:45 huevo:55 queso:30 leche:60 tomate:80',['Mezclá avena, huevo y leche. Esperá 5 minutos.','Cociná en sartén, 3 minutos por lado.','Rellená con queso y tomate.']],
['sand-atun','Sándwich de atún y tomate','🥪','d','salado',0,6,'pan:80 atun:60 untable:20 tomate:80 lechuga:20',['Mezclá atún y queso untable.','Armá con tomate y lechuga.']],
['untable','Tostadas con queso untable y huevo duro','🍞','d','salado',1,10,'pan:70 untable:35 huevo:55 tomate:80',['Herví el huevo.','Untá las tostadas.','Huevo y tomate en rodajas.']],
['pollo-papas','Pollo al horno con papas y calabaza','🍗','c','salado',0,50,'pollo:170 papa:220 zapallo:200 cebolla:60 aceite:10',['Horno fuerte. Verduras en cubos con aceite, 25 minutos.','Sumá el pollo condimentado.','Otros 20 minutos, hasta que el centro quede blanco.']],
['milanesa','Milanesa de pollo al horno con puré','🍽️','c','salado',0,35,'pollo:150 huevo:30 pancito:35 zapallo:220 papa:150 leche:40 aceite:8',['Pasá el pollo por huevo y pan rallado.','Horno fuerte, 12 minutos por lado.','Herví y pisá las verduras con leche.']],
['lentejas','Guiso de lentejas','🍲','c','salado',1,45,'lentejas:85 papa:120 zanahoria:80 cebolla:60 morron:50 pure:100 aceite:8',['Remojá las lentejas unas horas.','Rehogá cebolla, morrón y zanahoria.','Sumá el resto, cubrí con agua y cociná 35 minutos.']],
['bolognesa','Fideos con boloñesa','🍝','c','salado',0,30,'fideos:85 picada:130 pure:130 cebolla:60 zanahoria:60 aceite:6',['Dorá la carne con cebolla y zanahoria.','Puré de tomate y 15 minutos a fuego bajo.','Mezclá con los fideos al dente.']],
['arroz-pollo','Arroz con pollo','🍛','c','salado',0,35,'arroz:75 pollo:150 morron:70 cebolla:60 zanahoria:60 pure:60 aceite:8',['Dorá el pollo en cubos.','Verduras y arroz, revolvé un minuto.','Cubrí con el doble de agua y cociná 18 minutos.']],
['tortilla','Tortilla de papa al horno con ensalada','🥔','c','salado',1,40,'huevo:165 papa:200 cebolla:60 lechuga:60 tomate:120 aceite:8',['Papa y cebolla en rodajas finas al horno, 20 minutos.','Mezclá con los huevos batidos.','Horno otros 15 minutos. Ensalada al lado.']],
['merluza','Merluza al horno con puré','🐟','c','salado',0,30,'merluza:200 papa:230 leche:40 tomate:120 aceite:10',['Filet con limón, tomate y aceite.','Horno medio, 15 minutos.','Papa hervida y pisada con leche.']],
['hamburguesa','Hamburguesas caseras con ensalada','🍔','c','salado',0,20,'picada:150 cebolla:30 pan:75 lechuga:50 tomate:120 aceite:5',['Mezclá carne, cebolla picada y condimentos.','Cociná hasta que el centro no quede rosado.','Con pan y ensalada.']],
['garbanzos','Ensalada tibia de garbanzos y huevo','🥗','c','salado',1,20,'garbanzos:75 huevo:110 tomate:150 cebolla:40 morron:60 aceite:10',['Garbanzos remojados de un día para el otro y hervidos hasta que estén tiernos.','Mezclá con las verduras.','Huevo duro arriba.']],
['arroz-atun','Ensalada de arroz y atún','🍚','c','salado',0,20,'arroz:75 atun:120 tomate:120 zanahoria:80 huevo:55 aceite:8',['Herví el arroz y enfrialo rápido.','Sumá el resto.','Guardala en la heladera y comela en el día.']],
['zapallitos','Revuelto de zapallitos con queso','🥘','c','salado',1,20,'zapallito:300 huevo:165 cebolla:60 queso:40 pan:60 aceite:6',['Salteá cebolla y zapallitos.','Huevos batidos, revolvé.','Queso arriba y pan al lado.']],
['polenta','Polenta con tuco de carne','🌽','c','salado',0,25,'polenta:75 picada:120 pure:130 cebolla:60 queso:20 aceite:5',['Tuco: carne, cebolla y tomate, 15 minutos.','Polenta con agua hirviendo, revolviendo.','Queso para terminar.']],
['bife','Carne a la plancha con papas y ensalada','🥩','c','salado',0,30,'carne:170 papa:230 lechuga:50 tomate:120 aceite:10',['Papas al horno 25 minutos.','Carne a la plancha bien caliente.','Ensalada fresca al lado.']],
['pollo-manzana','Pollo con manzana y batata','🍠','c','dulce',0,40,'pollo:160 manzana:130 batata:220 cebolla:60 aceite:8',['Batata al horno 20 minutos.','Sumá pollo, manzana y cebolla.','Otros 20 minutos.']],
['wok-dulce','Wok agridulce de carne','🥡','c','dulce',0,20,'carne:140 morron:80 zanahoria:80 cebolla:60 naranja:120 miel:10 arroz:65 aceite:8',['Salteá la carne y reservala.','Verduras a fuego fuerte.','Jugo de naranja y miel hasta que espese. Con arroz.']],
['pollo-miel','Pollo a la miel con zapallo','🍯','c','dulce',0,40,'pollo:165 miel:12 zapallo:280 arroz:50 aceite:8',['Pincelá el pollo con miel y limón.','Al horno con el zapallo, 35 minutos.','Con arroz blanco.']],
['lentejas-batata','Lentejas con batata y naranja','🍊','c','dulce',1,40,'lentejas:80 batata:200 cebolla:60 zanahoria:70 naranja:80 aceite:8',['Remojá y herví las lentejas.','Rehogá cebolla, zanahoria y batata.','Juntá todo con jugo de naranja.']],
['tortilla-batata','Tortilla de batata y ricota','🥧','c','dulce',1,35,'huevo:165 batata:220 ricota:70 lechuga:50 aceite:8',['Batata al horno en rodajas.','Mezclá con huevo y ricota.','Horno 15 minutos. Con hojas verdes.']]
].map(([id,n,e,m,s,v,min,g,pasos])=>({id,n,e,m,s,v,min,ing:g.split(' ').map(x=>{const[k,q]=x.split(':');return[k,+q]}),pasos}));
const RID=Object.fromEntries(REC.map(r=>[r.id,r]));
const OBJ={bajar:{n:'Bajar grasa',e:'📉',c:.85,d:'Más verdura y proteína, un poco menos de pan, arroz y pastas.'},mantener:{n:'Mantenerme',e:'⚖️',c:1,d:'Porciones parejas para sostener el entrenamiento.'},volumen:{n:'Ganar músculo',e:'📈',c:1.6,d:'Más avena, arroz, papa y legumbres para tener combustible.'}};
const qty=(k,g,o)=>ING[k][6]==='c'?g*OBJ[o].c:(o==='volumen'&&['pollo','carne','picada','merluza','huevo','leche','yogur'].includes(k)?g*1.2:g);
// carbohidratos y grasas por 100 g, para el diario de calorías
const CF={avena:[66,7],banana:[23,.3],manzana:[14,.2],leche:[4.8,1.6],yogur:[5,3.2],huevo:[.8,10],pan:[43,4],ricota:[4,12],miel:[82,0],mani:[20,50],cacao:[58,14],palta:[9,15],queso:[2,24],tomate:[3.9,.2],untable:[5,18],atun:[0,1],pollo:[0,2.5],picada:[0,10],carne:[0,5],merluza:[0,1],papa:[17,.1],batata:[20,.1],zapallo:[8,.1],zapallito:[3.5,.2],cebolla:[9,.1],morron:[6,.3],zanahoria:[10,.2],lechuga:[2.9,.2],espinaca:[3.6,.4],arroz:[79,.7],fideos:[72,1.5],polenta:[77,1.5],lentejas:[60,1.1],garbanzos:[61,6],pure:[7,.2],pancito:[72,5],aceite:[0,100],naranja:[12,.1]};
const macros=(r,o)=>r.ing.reduce((a,[k,g])=>{const q=qty(k,g,o)/100;return[a[0]+ING[k][1]*q,a[1]+ING[k][2]*q,a[2]+CF[k][0]*q,a[3]+CF[k][1]*q]},[0,0,0,0]);
const nutri=(r,o)=>r.ing.reduce((a,[k,g])=>{const q=qty(k,g,o)/100;return[a[0]+ING[k][1]*q,a[1]+ING[k][2]*q]},[0,0]);
