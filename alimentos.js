// Valores aproximados por 100 g: kcal|proteína|carbohidratos|grasas. Después, medidas caseras en gramos.
const ALIM=`Arroz blanco cocido|130|2.7|28|.3|taza:160,plato:220
Arroz integral cocido|112|2.6|24|.9|taza:160,plato:220
Fideos cocidos|158|5.8|31|.9|plato:220,taza:140
Ñoquis de papa cocidos|150|4|31|1|plato:250
Ravioles cocidos|190|8|28|5|plato:250
Polenta cocida|72|1.6|15|.3|plato:250
Papa hervida|80|1.8|18|.1|unidad:150
Papas fritas|312|3.4|41|15|porción:130
Puré de papas|105|2|16|4|porción:200
Batata al horno|90|2|21|.2|unidad:180
Choclo hervido|96|3.4|21|1.5|unidad:120
Pan francés|275|9|55|2|rebanada:25,miñón:50
Pan lactal blanco|265|8|49|3.3|rebanada:25
Pan integral|250|9|43|4|rebanada:28
Galletitas de agua|430|10|72|11|unidad:6
Galletitas dulces|470|6|68|19|unidad:10
Galletita rellena|480|5|69|21|unidad:13
Medialuna de manteca|390|7|45|20|unidad:40
Medialuna de grasa|400|8|46|20|unidad:35
Factura rellena|380|6|50|17|unidad:60
Tostada de arroz|385|8|81|3|unidad:9
Avena en hojuelas|380|13|66|7|cucharada:10,taza:80
Granola|450|10|60|18|puñado:30,taza:100
Copos de maíz|375|7|84|1|taza:30
Lentejas cocidas|116|9|20|.4|taza:200
Garbanzos cocidos|164|8.9|27|2.6|taza:165
Porotos cocidos|127|8.7|23|.5|taza:175
Arvejas|81|5.4|14|.4|taza:150
Pechuga de pollo cocida|165|31|0|3.6|filet:120
Pata y muslo de pollo sin piel|190|25|0|10|pieza:150
Milanesa de pollo al horno|210|21|14|8|unidad:150
Milanesa de pollo frita|270|19|16|14|unidad:150
Milanesa de carne al horno|220|21|14|9|unidad:150
Milanesa de carne frita|285|19|16|17|unidad:150
Bife de chorizo cocido|250|27|0|15|unidad:250
Nalga o cuadrada cocida|180|30|0|6|bife:130
Asado de tira cocido|330|23|0|26|porción:200
Vacío cocido|245|26|0|15|porción:200
Carne picada magra cocida|215|26|0|12|porción:130
Hamburguesa casera cocida|230|24|2|14|unidad:120
Chorizo parrillero|320|16|2|28|unidad:110
Morcilla|330|14|3|29|unidad:110
Salchicha de Viena|280|11|3|25|unidad:40
Carré de cerdo cocido|210|28|0|10|porción:150
Jamón cocido|120|18|2|4|feta:20
Jamón crudo|240|28|0|14|feta:15
Salame|420|23|1|36|feta:8
Merluza cocida|95|20|0|1.3|filet:130
Salmón cocido|206|22|0|12|porción:130
Atún al natural escurrido|115|26|0|1|lata:120
Huevo entero|145|12.5|.8|10|unidad:55
Clara de huevo|50|11|.7|.2|unidad:33
Empanada de carne al horno|260|11|26|12|unidad:90
Empanada de carne frita|310|10|26|18|unidad:90
Empanada de jamón y queso|290|11|27|15|unidad:85
Pizza de muzzarella|270|12|32|10|porción:110
Tarta de verdura|200|7|17|12|porción:180
Tortilla de papa|180|6|14|11|porción:180
Sándwich de miga jamón y queso|260|11|28|11|unidad:50
Tostado jamón y queso|280|14|28|12|unidad:140
Sándwich de milanesa completo|260|13|24|12|unidad:350
Choripán|300|12|24|17|unidad:200
Pancho|270|9|25|15|unidad:130
Locro|130|7|13|5.5|plato:350
Guiso de lentejas|115|6.5|14|3.5|plato:350
Pastel de papa|140|8|13|6.5|porción:300
Leche entera|61|3.2|4.8|3.3|vaso:200,chorrito:30
Leche descremada|35|3.4|5|.1|vaso:200,chorrito:30
Yogur natural entero|62|3.5|4.7|3.3|pote:190
Yogur descremado|42|4|6|.2|pote:190
Yogur griego|110|7|5|7|pote:150
Queso cremoso|300|20|2|24|feta:30
Queso muzzarella|290|22|2|22|feta:30
Queso de rallar|400|33|3|28|cucharada:8
Queso untable|200|7|5|18|cucharada:15
Queso untable light|105|9|6|5|cucharada:15
Ricota|160|10|4|12|cucharada:25
Manteca|740|.7|.6|82|cucharadita:5
Dulce de leche|315|6|56|7|cucharada:20
Crema de leche|340|2|3|36|cucharada:15
Banana|89|1.1|23|.3|unidad:120
Manzana|52|.3|14|.2|unidad:150
Naranja|47|.9|12|.1|unidad:150
Mandarina|53|.8|13|.3|unidad:90
Pera|57|.4|15|.1|unidad:160
Frutillas|32|.7|7.7|.3|taza:150
Uvas|69|.7|18|.2|racimo chico:120
Durazno|39|.9|9.5|.3|unidad:140
Sandía|30|.6|7.6|.2|tajada:250
Melón|34|.8|8|.2|tajada:200
Ananá|50|.5|13|.1|rodaja:90
Kiwi|61|1.1|15|.5|unidad:75
Palta|160|2|9|15|media unidad:75
Lechuga|15|1.3|2.9|.2|plato:60
Tomate|18|.9|3.9|.2|unidad:120
Zanahoria|41|.9|10|.2|unidad:80
Cebolla|40|1.1|9|.1|unidad:100
Morrón|28|1|6|.3|unidad:130
Zapallo o calabaza cocida|35|1|8|.1|porción:200
Zapallitos cocidos|20|1.2|3.5|.3|porción:200
Brócoli cocido|35|2.4|7|.4|taza:150
Espinaca o acelga cocida|23|3|3.7|.3|taza:180
Pepino|15|.7|3.6|.1|unidad:200
Remolacha cocida|44|1.7|10|.2|unidad:100
Ensalada mixta sin aceite|20|1|4|.2|plato:200
Aceite de oliva o girasol|900|0|0|100|cucharada:13,cucharadita:5
Mayonesa|680|1|2|75|cucharada:14
Mayonesa light|290|1|8|28|cucharada:14
Ketchup|110|1.2|26|.2|cucharada:15
Salsa de tomate|45|1.5|8|1|cucharón:80
Maní|567|26|16|49|puñado:30
Pasta de maní|590|25|20|50|cucharada:16
Nueces|654|15|14|65|puñado:30
Almendras|579|21|22|50|puñado:30
Mix de frutos secos|550|17|30|42|puñado:30
Azúcar|390|0|98|0|cucharadita:5,sobre:6
Miel|305|.3|82|0|cucharada:20
Mermelada|250|.4|62|.1|cucharada:20
Chocolate con leche|535|7|59|30|barrita:25
Chocolate amargo 70%|580|8|46|42|barrita:25
Alfajor de chocolate|420|5|62|17|unidad:55
Alfajor de maicena|430|4|64|18|unidad:50
Helado de crema|210|3.8|25|11|bocha:60,cuarto:250
Flan casero|145|5|22|4.5|porción:120
Pan dulce|360|7|54|13|porción:80
Turrón de maní|400|10|67|10|unidad:25
Budín|390|6|52|18|rebanada:60
Papas fritas de paquete|536|6|53|34|puñado:25
Barrita de cereal|390|6|70|10|unidad:23
Proteína de suero en polvo|390|78|8|6|medida:30
Gaseosa común|42|0|10.6|0|vaso:200,lata:354
Gaseosa sin azúcar|0|0|0|0|vaso:200
Jugo de naranja exprimido|45|.7|10|.2|vaso:200
Café con leche y azúcar|48|1.6|7|1.5|taza:240
Mate amargo|1|0|.1|0|termo:1000
Mate dulce|20|0|5|0|termo:1000
Cerveza|43|.5|3.6|0|vaso:330,litro:1000
Vino tinto|85|.1|2.6|0|copa:150
Fernet con cola|85|0|10|0|vaso:300
Agua|0|0|0|0|vaso:200`.split('\n').map((l,i)=>{const[n,k,p,c,f,u]=l.split('|');return{id:'a'+i,n,k:+k,p:+p,c:+c,f:+f,u:u.split(',').map(x=>{const[a,b]=x.split(':');return[a,+b]})}});
