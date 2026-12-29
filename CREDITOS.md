# Fuentes y créditos

## Datos

| Qué | Fuente | Licencia |
|---|---|---|
| Planta, plantas y año de los edificios | Dirección General del Catastro, servicio INSPIRE (edificios de Sueca) | Uso libre citando la fuente |
| Altura de los edificios y cota del suelo | PNOA-LiDAR 2015 (www.scne.es), distribuido por el Institut Cartogràfic Valencià | CC BY 4.0, según dadesobertes.gva.es |
| Calles, carreteras, sentidos, nombres, río y negocios | © colaboradores de [OpenStreetMap](https://www.openstreetmap.org/copyright), datos del 23-12-2026 | [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) |
| Pasos de peatones de todo el pueblo | Localizados en la ortofoto PNOA, © Instituto Geográfico Nacional (www.scne.es) | CC BY 4.0 |
| Coches aparcados en las calles de Sueca | Localizados uno a uno en la ortofoto PNOA de junio de 2024, © Instituto Geográfico Nacional (www.scne.es), y contrastados con las de 2018 y 2021 y con las de 2017, 2019, 2020, 2022 y 2023, © Generalitat, Institut Cartogràfic Valencià, y con el PNOA-LiDAR de 2015 | CC BY 4.0 |
| Altura de la autovía, las rotondas y los puentes | PNOA-LiDAR 2015 (www.scne.es), distribuido por el Institut Cartogràfic Valencià | CC BY 4.0 |
| Trazado del pavimento de la plaza, de las calles y del parque | Ortofoto PNOA, © Instituto Geográfico Nacional | CC BY 4.0 |
| Revoco, ladrillo cara vista, ladrillo viejo, aplacado de piedra y asfalto | Fotos de [ambientCG](https://ambientcg.com): Plaster001, Bricks101, Bricks085, Tiles143 y Asphalt031 | CC0 1.0 |
| Motor | three.js 0.170 | MIT |
| Modelado del interior de Sant Pere | [Bob](https://github.com/Bndrwe/bob) 1.0.2, © 2026 Andrew. Solo se usa para fabricar las piezas; el programa no lo lleva dentro | MIT |

Las demás texturas (sillares, madera, hojas…) las generan `scripts/texturas.py`, `scripts/texturas_suelo.py`, `scripts/texturas_norte.py` y `scripts/texturas_parque.py`; no salen de ninguna foto. Las de foto las prepara `scripts/texturas_fotos.py`, que les deja el tono medio que ya tenían: el color de cada casa lo pone su ficha. No hay dentro ninguna imagen, textura ni geometría de Google Maps ni de Street View.

## Qué está basado en qué

- **Con fotos y medidas:** fachada este del Ayuntamiento, Casa Santa María, casa azul, edificio de los balcones en cuña, l'Agricultura, els Porxets (arcos y planta alta), torre, cúpula y portada de Sant Pere, INETEC/Santander (205), edificio de los miradores (124, 138, 143, 149), los dos bloques blancos del lado este (137) y sus bajos; Carrer València 6-8 y Vivenda Fayos (125 a 134, 155), Casa Abadia (129, 186).
- **Con fotos y medidas, Ateneo Sueco del Socorro (Carrer del Sequial, 1927):** la fachada, con las fotos de Commons 056, 058, 066, 067 y 069 resueltas a la vez y atadas al ancho del Catastro (unos 5 cm de error abajo y 15 arriba). La pintura es la de las fotos más recientes, blanca y gris; la anterior, crema y ocre, está preparada en el programa. Es supuesto lo que hay tras los cristales, la escalera de debajo del balcón y el detalle del escudo. Las fotos solo se miraron: no hay ninguna dentro.
- **Mirando ocho capturas de Street View (junio de 2025):** farmacia Torregrosa, bloque de Carpio y Marvimundo con sus soportales, edificio naranja de esquina, casa de bajo verde azulado y plantas salmón, sus dos vecinas de la Punta y de Cullera, y el cruce: jardineras, valla, señales, punto de recarga, papelera, terraza recogida, cables, bolardos y franjas del suelo. Se miraron a ojo para modelar encima del Catastro; las capturas no están en el programa ni en este repositorio. Medidas aproximadas, con unos 10 a 20 cm de error cerca y más en las fachadas en escorzo. Interiores de escaparate y antenas de la azotea, inventados. No se han copiado los carteles políticos ni las personas.
- **Solo planta y altura reales, fachada inventada:** todo lo que se tiñe de rosa con «Ver lo inventado» y, sin teñir, la fachada norte y oeste del Ayuntamiento, la cara sur y el reparto exacto de huecos de la casa de la esquina de les Rosanes, y las tiendas del interior de els Porxets. Las fachadas inventadas siguen doce tipos de casa sacados de las que sí se han descrito mirando la calle: cada una toma el tipo, los colores y el remate de una casa vista parecida en año, plantas y ancho, y los huecos se reparten por regla. Qué casa lleva qué sigue siendo inventado; las de una sola planta y las naves no se apoyan en ninguna casa vista.
- **Inventado sin foto:** lo que se ve dentro de los cristales, la suciedad de las paredes, casi todas las antenas y aires, y los huecos del lado oeste del Ayuntamiento.
- **Tipo real, sitio aproximado:** farolas, bancos, mesas, sombrillas, bolardos, árboles, palmeras.
- **Suelo:** la calzada junto a la plaza es adoquín, como en las fotos. Pasos de cebra, pasos elevados y bordillo amarillo, calcados de la ortofoto y las fotos. Reserva de taxis, aproximada. El Carrer de la Punta es de adoquín, como en las capturas. Los charcos, las tapas y los registros son inventados.
- **Sequial, la Punta y l'Estació, con datos:** planta, número de plantas, año y altura de los 331 edificios; sitio, altura y copa de los árboles grandes (LiDAR 2015); ejes de calle, plazas y paseos del parque y pasos de cebra (ortofoto).
- **Sequial, la Punta y l'Estació, con fotos:** pilares cerámicos de la entrada del parque y balaustrada (1920; detalle más abajo), templete, monumento a José Serrano, busto de Bernat i Baldoví, pórtico de las Escoles Carrasquer (1928), fachada y marquesina de la estación, adoquín y aceras del Sequial.
- **Carrer del Sequial, mirando la foto de cada casa (22-12-2026):** las 70 casas de las dos aceras están descritas una a una a la vista de la foto de fachada de la Dirección General del Catastro (casi todas de abril de 2017; una, posterior a 2022): color, material, plantas, huecos, balcones, cuerpos volados, bajos y remates. Se miraron para describirlas; no hay ninguna foto del Catastro en el programa ni en este repositorio. Las medidas de los huecos son a ojo, los laterales a otras calles son supuestos y los rótulos solo recuerdan el tipo de tienda. La calle puede haber cambiado desde 2017
- **La Punta y alrededor del parque, mirando la calle (22-12-2026):** unas cien casas descritas una a una a la vista de Street View, con vistas de 2012 a 2025: color, material, reparto de huecos, balcones, miradores, bajos, remates y solares con sus medianeras de espuma y su tapia. Se miró para describirlas y modelarlas encima del Catastro (planta y vuelos) y del LiDAR (altura); no se ha copiado ninguna imagen, textura ni medida de Google, y las capturas no están en el programa ni en este repositorio. Las medidas de los huecos son a ojo. Donde las vistas son de años distintos, la calle puede haber cambiado
- **Sant Pere y el centro histórico, mirando la calle (22-12-2026):** el lado de la iglesia que da al Carrer del Mercat (casa de ladrillo de la sacristía, contrafuerte, testero, nave y esquina curva), la cabecera, unas treinta y cinco casas del Carrer del Mercat, la plaça de Sant Pere, la placeta de la Fonda, el Santíssim Crist y Sant Cristòfol, y la tapia del mercado. Se describieron a la vista de Street View, con vistas de 2008 a 2025, y se modelaron encima del Catastro y del LiDAR; no se ha copiado ninguna imagen ni textura de Google, y las capturas no están en el programa ni en este repositorio. Medidas a ojo, con unos 30 cm de error; algunas casas solo se vieron en escorzo y su reparto de huecos es aproximado
- **Sant Pere por dentro, con fotos y medidas (23-12-2026):** nave, crucero con su cúpula, presbiterio, girola, capilla de la Comunión, coro con el órgano, retablos, bancos, confesionarios, suelo y puertas interiores, modelados mirando 32 fotos de Commons, 31 de 2015 y una de 2022. Las medidas salen de ajustar las cámaras de esas fotos entre sí y con el LiDAR de 2015 (alturas de bóvedas, cúpulas y muros). Error estimado: unos 10 a 20 cm en la nave y el crucero, más en la girola y en la capilla. La hondura de cada nave lateral puede fallar en torno a 1,5 m frente al LiDAR. La iglesia puede haber cambiado desde 2015; los andamios que salen en esas fotos no se han puesto. Las fotos solo se miraron: no hay ninguna dentro del programa
- **Sant Pere por dentro, pintado de nuevo y simplificado:** cuadros, vidrieras, evangelistas de las pechinas, imágenes de los retablos, relieves del viacrucis, tallas y dorados. Recuerdan la composición y los colores de los de verdad, pero están hechos aquí y no son copias fieles de las obras
- **Sant Pere por dentro, aproximado o inventado:** el vestíbulo entre la puerta de la calle y la interior, la cara de dentro de la puerta de la calle, los herrajes, tiradores y cerraduras, el fondo de las capillas y los rincones que no salen en ninguna foto, la bóveda del tramo de la capilla de la Comunión que queda detrás del altar mayor y el paso que lo cierra por el lado de la plaza, el dibujo de la alfombra, qué estación del viacrucis es cada una, los textos de las lápidas y la potencia de las luces. La sacristía, el coro y las tribunas no se pueden visitar
- **Suelo de Sant Pere y Sant Cristòfol:** la calzada acaba en una rampa al llegar a la plaza del Ayuntamiento, Sant Cristòfol es peatonal con una franja central de adoquín, y la acera de la iglesia es ancha: así se ve en la calle. El trazado sale de la ortofoto del PNOA y de mirar la calle. Los pasos de cebra, el aparcamiento azul y la línea amarilla están en su sitio aproximado
- **Sant Pere y el centro histórico, inventado:** el dibujo de los desconchones de la iglesia, qué persianas están bajadas, los modelos y colores de los coches, la especie de los árboles, el sitio exacto de bolardos, contenedores y veladores, y los rótulos, que recuerdan el tipo de tienda sin copiar logotipos
- **Aceras y coches de la Punta, mirando la calle (22-12-2026):** ancho de las aceras (1,1 a 1,3 m), calzada, lado en el que se aparca (el izquierdo yendo a la estación; los dos junto al parque), tramos con raya amarilla, pasos de cebra y contenedores de reciclaje, vistos en Street View (2023 a 2025) y en la ortofoto del PNOA. Los anchos se estimaron a ojo sobre el Catastro. Son reales el lado y los tramos; el modelo, el color y el sitio exacto de cada coche, inventados.
- **El resto del casco (23-12-2026):** 16.737 volúmenes de 4.920 edificios, hasta 1,7 km de la plaza. Son reales la planta, el número de plantas, el año y el uso (Catastro, edición de agosto de 2026) y la altura, medida con el LiDAR de 2015 en el 98 % de la superficie; en lo demás, sobre todo cuerpos de menos de 10 m², es la altura típica en Sueca para ese número de plantas. 1.222 tejados a dos aguas salen de ajustar el LiDAR; el resto se dejan planos aunque no lo sean. **Son inventados** los colores, las ventanas, puertas, balcones y pretiles, y el campo de alrededor (calles, árboles y comercios se explican más abajo). Los edificios posteriores a 2015 pueden tener mal la altura.
- **Pavelló Poliesportiu Cobert, Ronda del País Valencià, 23 (28-12-2026), con datos:** planta del Catastro (2526901YJ3422N, de 1982); alturas, curva de la cubierta, tarima de la plaza y escaleras, del LiDAR de 2015; chapas claras, ventiladores y marquesina de la cubierta, de la ortofoto PNOA (`web/src/pavello.js`).
- **Pavelló Poliesportiu Cobert, a ojo por fotos:** huecos, franjas, colores, porche curvo, galería, escaleras, rótulo «pavelló cobert», mural de los corredores (dibujado de nuevo, no copiado), pavimento y especie de los árboles de la plaza. Se han mirado la foto de fachada de la Dirección General del Catastro (2017) y la de la web del Ajuntament de Sueca; ninguna está aquí.
- **Pavelló Poliesportiu Cobert, inventado:** la fachada de levante entera, el reparto de huecos de la terraza y del testero sur, las medidas menudas, los bancos, papeleras y farolas uno a uno, la altura de los cinco árboles de la acera de la Ronda (el sitio es de la ortofoto) y lo que hay detrás de los cristales. No se puede entrar.
- **Alrededores de Sueca y N-332, con datos (28-12-2026):** los límites de los campos (parcelas del Catastro, edición de agosto de 2026); qué hay en cada uno (naranjos, tierra labrada, hierba, arroz o huerta), leído de la ortofoto PNOA de 25 cm; 114.147 árboles, uno a uno, con su sitio y el ancho de su copa, de la misma ortofoto; el color del suelo, de esa foto reducida a 2 m por píxel y sin las copas, que va dentro del programa (© Instituto Geográfico Nacional, www.scne.es, CC BY 4.0). Trazado de la N-332, acequias, torres y tendidos eléctricos: © colaboradores de OpenStreetMap (ODbL). Isletas pintadas, césped, solado, palmeras y plaza verde de las dos rotondas grandes: calcados de la ortofoto. Perfil de las montañas del horizonte: calculado con las alturas SRTM de la NASA (dominio público), leídas de Terrain Tiles. Programas: `scripts/alrededores*.py`.
- **Alrededores de Sueca y N-332, supuesto o inventado:** la lectura de la foto es automática y puede confundir un cultivo con otro o una sombra con un árbol. La altura de cada árbol sale de su ancho. Son inventadas las naranjas, la dirección de los surcos, las hierbas, las cañas y las hortalizas. El arroz está segado e inundado, como en invierno, sea cual sea el año de la foto. En la N-332 son supuestos el sitio de cada señal, farola e hito, el texto de los carteles (con destinos de verdad), el bloque blanco de la rotonda sur y la forma de torres, muretes y farolas. No se ha usado ninguna imagen de Google.
- **Árboles de las calles nuevas (23-12-2026):** 3.337 árboles. El sitio, la altura y el ancho de copa salen del LiDAR de 2015 (ICV/PNOA; vegetación por el infrarrojo): alguno puede haberse talado o plantado después, y los que caían en la calzada se han apartado o quitado. La **especie es una suposición** por la forma, igual que alcorques, isletas, medianas y matas; en 267 aceras estrechas la copa medida no cabía entre fachada y calzada y se ha puesto un árbol más pequeño. Hojas y cortezas están dibujadas por programa, sin fotos.
- **Comercios con su cartel de verdad (28-12-2026):** 171 negocios (`datos/negocios_reales.json`) tienen el nombre, el tipo y el sitio reales, y un rótulo redibujado a ojo mirando la calle: colores, segunda línea, franja, clase de cartel, toldo recogido y tamaño aproximado. La lista de partida es la de comercios adheridos del Ayuntamiento de Sueca (2022 y 2024); los portales, del Catastro. Las vistas de la calle solo se han mirado, no se ha copiado ni guardado ninguna imagen; la mayoría son de junio de 2025 y alguna más antigua (la fecha está en cada ficha), así que alguno puede haber cambiado o cerrado. **No son reales:** los logotipos (en su lugar hay una figura sencilla propia: una muela, unas gafas, un disco), el tipo de letra exacto, ni el escaparate, el interior y lo que hay en la puerta. Los nombres comerciales son de sus dueños, y salir aquí no quiere decir que tengan relación con esta maqueta.
- **Los demás comercios, toldos y terrazas de las calles nuevas:** de otros 25 negocios son reales el nombre, el tipo y el sitio aproximado, según OpenStreetMap (ODbL, consultado el 23-12-2026; muchos nodos son antiguos y pueden haber cerrado), y el rótulo es inventado. **Inventados:** los otros 694 bajos comerciales, con palabras genéricas, sus rótulos, escaparates, interiores, objetos de la puerta, toldos y terrazas.
- **El Mareny de Barraquetes, con datos (23-12-2026):** planta, plantas, año y uso de los edificios (Catastro, edición de agosto de 2026) y su altura (LiDAR de 2015 del Institut Cartogràfic Valencià, financiado por la GVA y el PNOA; donde no llega, la típica de su número de plantas); trazado, ancho aproximado y nombre de las calles, acequias y la Gola (© colaboradores de OpenStreetMap, ODbL); color del campo y de la arena, línea de la orilla, sitio de frutales y arbustos, trazado del paseo marítimo y de su muro, carril rojizo del camino a la playa, pasos de cebra y tres palmeras de la arena, sacados de la ortofoto del PNOA (© Instituto Geográfico Nacional, CC BY 4.0), que va dentro del programa reducida a 60 cm por píxel y retocada; sitio, altura y copa de los árboles grandes (LiDAR). Los árboles que el láser vio en 2015 y la foto ya no enseña se han quitado.
- **Platja del Rei, el paseo y la playa (24-12-2026):** dibujo y color del solado, azulejo del murete, farolas solares, bancos, bajadas de madera, lavapiés, plantas de la duna, arena y espuma, hechos a mano mirando fotos propias; no se ha copiado ninguna foto. Inventado: qué tapia tiene cada casa, sitio exacto de farolas, bancos, papeleras, paneles y lavapiés, orden de los colores del azulejo, forma de las dunas, sitio de las plantas, huellas y rodadas, ritmo y altura de las olas y su sonido.
- **El Mareny de Barraquetes, inventado:** fachadas, colores, ventanas, puertas y balcones, sitio y modelo de los coches, de los contenedores y de las farolas, altura del muro del paseo, bancos, dónde se abren las bajadas a la arena, relieve y hierba de las dunas, cañas de las acequias, especie de los árboles, pendiente de la playa, olas y rumor del mar. Del ayuntamiento solo está el volumen, sin su fachada; de la iglesia, el campanario y la cúpula, aproximados. No se han copiado imágenes de Google.
- **Calles del Mareny y de la playa (27-12-2026):** el recorrido de cada calle (OpenStreetMap) y el hueco entre las casas y las vallas de cada lado (Catastro) tienen base real. Cuánto de ese hueco es acera es una suposición hecha mirando las calles, no una medida. Son inventados las grietas, los parches, las tapas, los rebajes, los STOP y cada coche. El asfalto y las baldosas usan las fotos CC0 de la tabla «Fotos de asfalto, aceras y tapas». Para saber cómo son estas calles se han mirado vistas de Google Street View; no se ha copiado ninguna imagen, textura, medida ni geometría suya
- **Plaça de la Miraculosa (plaza de la Milagrosa) y horno Iborra, El Mareny (27-12-2026):** la planta y la altura de las casas son del Catastro y del LiDAR. Los colores, el sitio y el tamaño de puertas, ventanas, balcones y rótulos, el pavimento rojo, los bordillos, los pasos de peatones, la valla, los árboles, los bancos, las farolas, el quiosco y los semáforos se han puesto a ojo mirando vistas de la calle de 2025 (Google Street View), con un error de unos 30 cm; todo está modelado y dibujado de nuevo, sin copiar ninguna imagen ni textura. El horno está en la plaza Milagrosa, 4 ([Valencia Bonita](https://www.valenciabonita.es/) lo cuenta: abrió en 1974); el dibujo de su rótulo es una versión hecha a mano. **Inventado:** el interior del horno con sus panes, las fachadas que tapan los árboles, las traseras, la letra pequeña de los carteles y el estado de los semáforos. Los rótulos no llevan logotipos, y donde había el nombre de pila de una persona se ha puesto solo el oficio.
- **Carretera de Sueca al Mareny, con datos (23-12-2026):** trazado, nombres y rotonda de la avinguda del Mar, la CV-500 y el Camí del Mareny (OpenStreetMap, ODbL); ancho de la calzada, líneas pintadas, carriles, rotonda, cruce, acequia grande y acequias de riego, medidos a mano y con un programa en la ortofoto PNOA; alturas del terraplén, árboles y torres eléctricas (LiDAR de 2015); parcelas de arrozal y planta de las casetas (Catastro). La carretera baja unos tres metros en cinco kilómetros y aquí queda llana. Los datos del trazado son una base de datos derivada de OpenStreetMap y se ofrecen con la misma licencia, ODbL 1.0.
- **Carretera de Sueca al Mareny, aproximado o inventado:** alzado, puertas y colores de las casetas y de la nave, forma de las torres y de los cables, quitamiedos, barandillas, la silueta de los montes del fondo, las matas y cañas una a una, y qué campo está con rastrojo, limpio o embarrado: se ha puesto el arrozal inundado de invierno, que no es lo que se ve en la ortofoto.
- **Poliesportiu de les Cendroses, con datos:** contornos de recinto, campos, pistas y edificios, de OpenStreetMap y de la ortofoto PNOA; alturas de edificios, gradas, torres y palmeras, del LiDAR de 2015. El suelo está en llano, aunque el de verdad baja un metro entre el aparcamiento y la pista de atletismo. Los contornos y los caminos de les Cendroses y de la Fillola son una base de datos derivada de OpenStreetMap y se ofrecen con la misma licencia, ODbL 1.0.
- **Poliesportiu de les Cendroses, mirando fotos:** fachada de ladrillo, galería y torre de la Piscina Coberta Vicent Vera, aparcamiento y valla, piscina de verano con sus calles, vestuarios, bar y sombrillas, marquesina y rótulo de la entrada del estadio, grada azul con «Sueca», pista de atletismo y porterías de rugby. Son fotos publicadas por el Ajuntament de Sueca; sirvieron para mirar y no hay ninguna dentro. Las letras están vueltas a dibujar.
- **Poliesportiu de les Cendroses, supuesto o inventado:** las caras que no salen en ninguna foto (espaldas de los edificios, caseta y anexos del este, puertas del sur), lo que hay detrás de los cristales, los paneles de publicidad de las tapias, el reparto exacto de papeleras, bancos, mesas, tumbonas y farolas, las calvas del césped y las especies de los árboles. Los portones están abiertos para poder entrar corriendo.
- **Juntas de la carretera, inventado:** la compuerta de hormigón de la acequia a la entrada del Mareny, y el remate del asfalto y la linde en la avinguda del Mar.
- **Camí del Cavall, de Sueca a la Muntanyeta, con datos (24-12-2026):** el trazado, desde la avinguda del Mar (OpenStreetMap, ODbL; apartado un par de metros junto a un árbol). Es una base de datos derivada y se ofrece con la misma licencia, ODbL 1.0.
- **Camí del Cavall, inventado:** ancho, alturas, parches y grietas del firme, taludes, matas, el arroz de los lados y el dibujo de los bancales. Al sur están segados, como en la carretera, y al norte verdes, como en la Muntanyeta: el paso de una estación a otra a lo largo del camino no es real. Faltan los cruces y las acequias de ese tramo.
- **Coche que se conduce, inventado:** el modelo es el de los coches aparcados; aceleración, giro, límites (50 km/h en los pueblos, 90 fuera) y sonido están puestos a ojo.
- **La Muntanyeta dels Sants, con datos (23-12-2026):** relieve del monte, sitio, altura y ancho de copa de los árboles (LiDAR de 2015); color y dibujo de los campos y del monte (ortofoto PNOA, IGN); caminos, acequias, el ullal y los nombres (OpenStreetMap, ODbL); planta de las casas (Catastro). Los datos de caminos y acequias derivan de OpenStreetMap y se ofrecen con la misma licencia, ODbL 1.0.
- **Ermita dels Sants de la Pedra, con medidas:** planta, alturas, arcos, puerta, óculos, ventanas ovaladas y espadaña siguen las medidas del levantamiento de R. de Zárate (trabajo final de grado, Universitat Politècnica de València, 2014) y cuadran con el LiDAR. Sólo se han usado las medidas: no se ha copiado ningún plano.
- **Ermita, a ojo por fotos:** huecos de la casa, azulejos, reloj de sol, cruz, veleta, fuente, bancos, imágenes, cuadros, vidrieras, colores y dibujo del suelo. Son versiones propias y simplificadas, con la distribución que se ve en fotos de 2011 a 2014; ahora puede haber cambiado.
- **Muntanyeta, inventado:** especie de cada árbol (deducida del color y la altura), matas, hierba, arroz, cañas y rocas sueltas; fachadas de las casas del pie; perfil de las montañas del fondo entre las cumbres reales; algunos faroles y macetas; tema de dos azulejos y de dos ventanas; hojas de la puerta de la sacristía y del coro; pila de agua bendita y textos pequeños. La cueva es una boca simplificada, sin interior.
- **Fotos de la ermita y del monte consultadas** (Wikimedia Commons, CC BY-SA; sólo se han mirado, no hay ninguna en la web): Enrique Íñiguez Rodríguez (Qoan), Joanbanjo, Vicenç Salvador Torres Guerola, Carolina Latorre Canet, Pauet 05, Ximo Torres, Hector Gimeno y 19Tarrestnom65.
- **Puertas, contenedores, solar de la palmera y edificio de la esquina norte de la Punta, mirando la calle (22-12-2026):** los modelos de puerta y garaje, los contenedores y papeleras, el solar con tapia baja y palmera y el edificio de la esquina con el parque se modelaron a ojo a la vista de Street View, encima del Catastro y del LiDAR. No se ha copiado ninguna imagen, textura, rótulo ni medida de Google, y las capturas no están en el programa ni en este repositorio. Medidas aproximadas. Donde no se distinguía la puerta, el modelo se reparte solo y es inventado, como también el color exacto de los contenedores, los hierbajos del solar y la azotea del edificio
- **Coches y mapa:** los coches y las motos son modelos hechos a mano por sus autores (tabla «Coches y motos»); la matrícula, el modelo y el color exacto de cada uno son inventados. En las calles de Sueca el sitio es el de un coche que estaba aparcado ahí en la foto aérea de junio de 2024, y el tono (blanco, gris, negro, rojo o azul) también, si le daba el sol; los hay en batería donde se aparca en batería, y en los tramos en batería que en 2024 están en sombra o se ven mal se ha usado la foto de 2021 o 2022. Van arrimados al bordillo del 3D, que es una estimación y en algunas calles queda hasta 4 m más adentro que el de verdad, y faltan los que ahí no cabían (entre ellos unas cuantas filas en batería), los que pisaban una esquina o un paso de cebra y los que no se distinguen. Son inventadas las motos y cuáles son furgonetas. En la plaza, la Punta y el parque están puestos a mano, y en las otras zonas son inventados. Las marcas que se ven son de sus dueños y no tienen relación con esta web. El mapa pequeño y la vista desde arriba se dibujan con el propio 3D; la idea del mapa para saltar de sitio es de bikearoundnyc.com, sin copiar código ni recursos
- **La Punta y alrededor del parque, inventado:** los laterales a calles que no se miraron (llevan el color y el material de su casa, con huecos repartidos por igual), qué persianas están bajadas, el dibujo de puertas y rejas, y la correspondencia exacta de las casas del Carrer de les Escoles Carrasquer, que es aproximada. Los rótulos (Pastisseria, Forn, Clínica Dental, English, Immobiliària, Mobles) recuerdan el tipo de tienda que se ve en las vistas, sin copiar logotipos; pueden haber cambiado
- **Vías y estación, medidas y con fotos (23-12-2026):** eje, anchura y altura de las tres vías, andenes, marquesina, pasarela con sus rampas, valla y edificios del otro lado, con el LiDAR del IGN (2015), la ortofoto PNOA, el Catastro y OpenStreetMap; formas y colores, con las fotos de Commons de abajo y mirando la calle en Street View (sin copiar imágenes ni geometría). La fábrica de ladrillo («Magatzem Antic») sigue sus fotos y su planta; el número y el tamaño de sus huecos es aproximado
- **Vías y estación, aproximado o inventado:** el tren parado (genérico, sin marcas ni matrícula), los horarios de las pantallas, los textos de los carteles, el sitio exacto de bancos, papeleras, farolas, señales y postes, los coches aparcados, las hierbas, el letrero borrado de las naves y las fachadas de detrás. La valla color teja y la barandilla azul son las de hoy; en las fotos de 2015 la barandilla era blanca
- **Castillo infantil junto al campanario de Sant Pere (2024), mirando una foto municipal:** paneles, torres, princesa, caballero, plataforma de muelles y sitio, a ojo a partir de esa foto del montaje; no se ha copiado la imagen. Error de tamaño posible, un 5 %. Inventado: lo que da al muro de la iglesia y los apoyos que no se ven
- **Monumento a Joan Fuster, delante del castillo, mirando fotos de endrets.cat:** sitio, giro, medidas, losas, repisa, barras y rótulos salen de tres fotos a la vez; no se ha copiado ninguna imagen. El alto total (3,24 m) supone que el fotógrafo tenía el ojo a 1,58 m. Aproximado: la cabeza, modelada a ojo, y el tipo de letra. Inventado: la cara de atrás y el dibujo de las manchas
- **Zona infantil del parque de la Estación (2019), con foto y mirando la calle:** perímetro, valla, suelo, gorila, columpios, tren, balancín y demás juegos, a la vista de una foto aérea de Commons (2022), de Street View (junio de 2025), de una foto de visitante en Google Maps y de las imágenes del proyecto municipal; no se ha copiado ninguna. Sitios con un metro de error. Aproximado: el muelle azul, el oso panda, el panel del árbol y las manchas del suelo. Inventado: las traseras que no se ven
- **Parc de l'Estació, trazado sobre la ortofoto PNOA del IGN (la actual y las de 2006, 2015 y 2021) y el LiDAR de 2015 (23-12-2026):** paseo central, brazo del mapa, plaza del templete, parterres, camino curvo del palmeral con su claro redondo, camino y plaza de las escuelas, círculo de grava de Serrano. La altura de los árboles grandes es la del LiDAR; el sitio se ajustó a mano (`datos/parque_arboles.json`, que dice de cada árbol de dónde sale). Los plátanos del paseo van a paso regular, como en la foto 2 1.3.1, no uno a uno
- **Parc de l'Estació, mirando fotos de Commons:** las dos filas de plátanos y los adoquines lilas del paseo, el mapa en relieve de la península con su vaso, sus ocho pilares y su reja, los setos con bordillo de piedra, las vallitas de arcos, la grava blanca y las placas de Serrano (como en 2022; en 2021 era césped), el seto delante de Bernat i Baldoví, el busto dentro del seto redondo con su atril, el empedrado en abanicos, la verja ocre de las escuelas por el lado del paseo, los alcorques de la entrada, y las bolas de la puerta de la estación. Las medidas son a ojo. El dibujo del mapa está hecho de nuevo aquí y simplificado: recuerda al de verdad, no es una copia
- **Muro del Parc de l'Estació (1920), con fotos y ortofoto:** zócalo de ladrillo con sardinel, balaustres, pasamanos, machones con azulejo cada 3,14 m, remates de piña y copa, los seis pilares con sus ménsulas y el arco con el escudo de azulejos y su banco. Mirado en Paseo de la Estación de Sueca 01, 02 y 03, Paseo de la estación de Sueca 01, 03, 06, 12, 13, 15 y 18, Sueca - Passeig de l'Estació 01, 02 y 07, Sueca 56, Parc de l'estació 1 y 3, Parque de la Estación. Detalle y Paseo de la Estación, 56 edición. La escala sale del azulejo de 15,5 cm y la distancia entre machones de ajustar la cámara de una foto; las alturas pueden fallar un 5 o 10 %. Por la ortofoto y sus sombras se colocaron los pilares, y por las fotos y la ortofoto, el arco, que está junto a la entrada, en el lado noroeste. El ladrillo y los azulejos están dibujados aquí por programa y simplificados: recuerdan a los de verdad, no son copias ni llevan trozos de foto
- **Escalones de la entrada del parque, con fotos:** tres peldaños anchos con canto de rodeno, que dan la vuelta al pilar del norte y se pierden en una rampa frente al paso de cebra, y la plataforma de los pilares unos 30 cm por encima de la calle. Mirados en las mismas fotos de Commons que los pilares. Las medidas son a ojo, y por dentro el suelo baja hasta la cota del parque en una cuesta suave supuesta.
- **Muro del Parc de l'Estació, supuesto:** la mitad derecha del arco y su banco (la tapa un árbol; se hizo simétrica), la espalda del arco, la cara de la calle de los machones, los huecos y remates del tramo este, qué copas llevan flores y las manchas. El tramo entre el último pilar de la entrada y la casa de la esquina sale en las fotos y la ortofoto; cuántos balaustres lleva es supuesto
- **Parc de l'Estació, supuesto o inventado:** el punto exacto de cada planta suelta, banco, papelera y farola, los setos del parterre central por el lado del paseo, los troncos pequeños que se añadieron junto al paseo, la verja de las escuelas por el lado de la calle, el jardín de las escuelas lejos del camino, las hojas secas del suelo y la mayoría de las especies. El busto y el atril no llevan nombre porque no se lee en las fotos
- **Sequial, la Punta y l'Estació, inventado:** las fachadas de las bocacalles, las que quedan sin describir alrededor del parque, la especie de casi todos los árboles, los coches y el sitio de contenedores, bancos y farolas.
- **Platja del Rei, Carrer del Cap Blanc, mirando la calle (24-12-2026):** las 16 casas de las dos aceras (`mareny/src/rei/c09.js`), descritas una a una a la vista de Street View (junio de 2025 y mayo de 2012), sin copiar imágenes, texturas ni medidas. **Real:** la planta, la altura y el número de plantas (Catastro y LiDAR). **Mirado:** color, material, huecos, arcos, balcones, escaleras, tejados, chimeneas, vallas, celosías, puertas, setos y palmeras. **Aproximado:** la posición y el tamaño de cada hueco, las alturas de porches y terrazas, los tonos, el dibujo de las celosías, la línea de las vallas (hasta unos 30 cm dentro de la calzada del modelo en la acera norte) y la especie de cuatro árboles del LiDAR, corregida o quitada a la vista de la calle
- **Cap Blanc, vistas de 2012:** del cruce con Cap de l'Albir al mar solo hay vistas de mayo de 2012, y lo que se ve puede haber cambiado: pareados N5, N6 y N7, chalets N8 y S8, pareados S6 y S7, y el frente de S4 y S5 (en la ficha, `aviso`)
- **Cap Blanc, inventado:** las traseras, los laterales que no dan a la calle, los chalets vistos desde el paseo, el interior de los porches, qué persianas están bajadas y el fondo de los patios. Los adosados del jardín comunitario (S2) solo se ven de lejos, por encima de la valla
- **Platja del Rei, las otras nueve calles, mirando la calle (24-12-2026):** Cap de la Nau (`c01.js`), Avinguda del Mar (`c02.js`), Cap d'Irta (`c03.js`), Cap de l'Albir (`c04.js`), Cap de Cerver (`c05.js`), Cap de Canet (`c06.js`), Mallorca (`c07.js`), Pescadors (`c08.js`) y Cap Far de Cullera (`c10.js`), con el mismo método y las mismas reservas que Cap Blanc: lo real es la planta, la altura y las plantas; lo demás está mirado o es aproximado. Donde hay capturas de 2012 y de 2025, los colores son los de 2025
- **Platja del Rei, volúmenes retocados porque la foto no cuadra con Catastro y LiDAR:** en Pescadors, las alturas de las dos mitades de cinco adosados (E1275) intercambiadas y su forjado subido de 4,3 a 4,6 m, un anexo (1728) bajado de 4,3 a 2,85 m y un porche añadido (E1716); en Cap de la Nau, los cuerpos de terraza de E1115 y E1117 subidos al alero que se ve y tres volúmenes de E1192 rehechos para abrir terrazas, pasarelas y escalera; en Cap de Cerver, porches añadidos en E1059 y E1520 y la caseta 1516 bajada a 2,2 m; en Cap de l'Albir, la caseta 1579 bajada a 1,9 m; en la avenida, la galería 1580 a toda la altura; en Mallorca y Cap de Canet, porches añadidos en E1761, la mitad este de E1726 y la mitad blanca de E1765
- **Platja del Rei, vistas de 2012:** en Pescadors, los frentes de E1259, E1426, E1716, E1720, E1727, E1745 y E1752; en Cap de la Nau, E1234 y la fachada este de E1241, y la norte de E1192 en parte; en Cap de Cerver, E1495, E1520, la caseta 1516 y el frente de los quince adosados (E1543), salvo el color de los cinco primeros; en Cap Far de Cullera, los frentes de cerca de la fila de adosados; en Mallorca, E1547, E1761 y los frentes de E1432, E1558 y E1726; en Cap de Canet, E1498, E1506, E1566, E1765 y los frentes de E1508 y E1560; en Cap Blanc, además, la cara a Cap d'Irta de los adosados de la esquina (E1261) (en la ficha, `aviso`)
- **Platja del Rei, inventado:** las traseras, los patios, las fachadas al paseo y al Passatge Bonavista y los testeros que no salen en ninguna captura, hechos a juego con sus vecinas; entera, la casa E1231, que no se ve desde ninguna calle; casi todos los huecos de E1506, tapada por su jardín; y las vallas de fondo entre parcelas. No se han puesto rótulos, carteles, andamios ni nombres. Sin describir, por dudosas, cuatro casetas: volúmenes 1395, 1411, 1691 y 1738
- **Negocios de la primera zona** (`datos/negocios.json`): siguen con cartel inventado Farmàcia Torregrosa (comprobada en otra fuente), La Nova Clau y Frajuvier (solo consta en OpenStreetMap). El 28-12-2026 se quitaron los que ya no se ven en la calle (Flors Natura, Llibreria Sant Pere, Helados Artesanos Baldoví, Bazar Gran Europa, Fruteria Mortes, Mayordomo, Llibreria Tres i Quatre). No se ha copiado ningún logotipo.
- **Calles y carreteras de todo el pueblo, con datos:** trazado, sentidos, nombres, rotondas, cedas y stops, de OpenStreetMap, centrados entre las fachadas del Catastro; los pasos de peatones se han buscado con un programa en la ortofoto y alguno puede faltar o sobrar; las alturas de los tramos elevados son del LiDAR. El trazado que lleva dentro el programa es una base de datos derivada de OpenStreetMap y se ofrece con la misma licencia, ODbL 1.0.
- **Fachadas y calles del casco vistas de cerca, inventado (23-12-2026):** ninguna fachada de estas calles copia la de verdad. A partir del año, las plantas, el uso y el ancho reales de cada casa, el programa le reparte un tipo de fachada, materiales y colores, puertas y garajes, ventanas, persianas, rejas, balcones, miradores y toldos, números de portal, placas y contadores, cables, bajantes, aparatos de aire, manchas, desconchones y remiendos. También son inventados las baldosas y los bordillos, los vados, las tapas, grietas y parches del asfalto, y el sitio, el modelo, el color y la matrícula de los coches, motos y bicis.
- **Calles y carreteras, estimado o inventado:** cuánto se lleva la calzada y cuánto las aceras, el ancho de las carreteras (por su clase y sus carriles), la separación de los trazos pintados, petos, pilares, quitamiedos y taludes, los solares y los campos.
- **Pasos por debajo de la vía (avinguda de la Mar y ronda de Bernat Alinyó, 24-12-2026):** trazado, sentido y gálibos, © colaboradores de OpenStreetMap (ODbL). Cotas, rampas y anchuras, del LiDAR PNOA de 2015 y el MDT05 del IGN; planta completada con la ortofoto PNOA (CC BY 4.0, scne.es). Son estimaciones sin fuente los acabados, las luces, las barandillas, los peldaños y el sitio exacto de las señales, así como las cotas del paso peatonal de la ronda. La escalera sur de la avinguda de la Mar está desplazada 1 m hacia la calle.
- **Puentes sobre la vía (ronda de Joan Fuster y camino del norte) y prolongación de la vía (24-12-2026):** trazado de OpenStreetMap (© colaboradores de OpenStreetMap, ODbL); anchos medidos sobre la ortofoto PNOA y alturas del modelo digital de superficies MDS05, © Instituto Geográfico Nacional (CC BY 4.0). Son estimación propia, sin datos: la forma de los tableros, pilas y estribos (también las pilas del puente de la CV-500), las barandillas, mallas y biondas, la pintura, el reparto de la pendiente de las rampas peatonales, la catenaria y la valla de la vía. El puente del camino está unos 40 cm más alto de lo medido para dejar sitio a la catenaria. Al oeste de la estación la vía va unos 9,5 m al sur de la real y se empalma con una curva inventada
- **Sonido y palomas:** inventados; no hay grabaciones.
- **Ideas de técnica:** «Afterlight», demo de OpenAI. No se ha copiado código ni recursos.

## Fotos consultadas (Wikimedia Commons)

Sirvieron para mirar y medir; ninguna está dentro del visor.

| Archivo | Autor | Licencia |
|---|---|---|
| Interior de Sant Pere: 17 fotos de la categoría «Interior of the Església de Sant Pere (Sueca)», mayo de 2015 | 19Tarrestnom65 | CC BY-SA 4.0 |
| Interior de Sant Pere: 14 fotos de la misma categoría, 14 de septiembre de 2015 | Joanbanjo | CC BY-SA 4.0 |
| [Església de Sant Pere (Sueca) 02.jpg](https://commons.wikimedia.org/wiki/File:Esgl%C3%A9sia_de_Sant_Pere_(Sueca)_02.jpg), la cúpula | Millars | CC BY-SA 4.0 |
| [Ajuntament de Sueca.jpg](https://commons.wikimedia.org/wiki/File:Ajuntament_de_Sueca.jpg) | Dorieo | CC BY-SA 3.0 |
| [Ajuntament i porxets, Sueca, País Valencià.jpg](https://commons.wikimedia.org/wiki/File:Ajuntament_i_porxets,_Sueca,_Pa%C3%ADs_Valenci%C3%A0.jpg) | Joanbanjo | CC BY-SA 4.0 |
| [Arcades dels porxets de Sueca.JPG](https://commons.wikimedia.org/wiki/File:Arcades_dels_porxets_de_Sueca.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [AytoSueca.JPG](https://commons.wikimedia.org/wiki/File:AytoSueca.JPG) | User:Pelayo2 | CC BY-SA 3.0 |
| [Capitells i cornisa de la casa de la vila de Sueca.JPG](https://commons.wikimedia.org/wiki/File:Capitells_i_cornisa_de_la_casa_de_la_vila_de_Sueca.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Carcanyol dels porxets de Sueca.JPG](https://commons.wikimedia.org/wiki/File:Carcanyol_dels_porxets_de_Sueca.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Casa de la Vila de Sueca 01.jpg](https://commons.wikimedia.org/wiki/File:Casa_de_la_Vila_de_Sueca_01.jpg) | Millars | CC BY-SA 4.0 |
| [Els Porxets (Sueca) 01.jpg](https://commons.wikimedia.org/wiki/File:Els_Porxets_(Sueca)_01.jpg) | Millars | CC BY-SA 4.0 |
| [Els Porxets (Sueca) 02.jpg](https://commons.wikimedia.org/wiki/File:Els_Porxets_(Sueca)_02.jpg) | Millars | CC BY-SA 4.0 |
| [Els Porxets (Sueca) 03.jpg](https://commons.wikimedia.org/wiki/File:Els_Porxets_(Sueca)_03.jpg) | Millars | CC BY-SA 4.0 |
| [Escut de Sueca a la pota de l'ajuntament.JPG](https://commons.wikimedia.org/wiki/File:Escut_de_Sueca_a_la_pota_de_l%27ajuntament.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Fanal a la façana de l'ajuntament, Sueca.JPG](https://commons.wikimedia.org/wiki/File:Fanal_a_la_fa%C3%A7ana_de_l%27ajuntament,_Sueca.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Façana de la casa de la vila de Sueca.JPG](https://commons.wikimedia.org/wiki/File:Fa%C3%A7ana_de_la_casa_de_la_vila_de_Sueca.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Llinda amb escut, casa de la vila de Sueca.JPG](https://commons.wikimedia.org/wiki/File:Llinda_amb_escut,_casa_de_la_vila_de_Sueca.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Panell informatiu de la casa de la vila, Sueca.JPG](https://commons.wikimedia.org/wiki/File:Panell_informatiu_de_la_casa_de_la_vila,_Sueca.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Placa i cornisa de la casa de la vila, Sueca.JPG](https://commons.wikimedia.org/wiki/File:Placa_i_cornisa_de_la_casa_de_la_vila,_Sueca.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Plànol Ajuntament de Sueca. Vicent Gascó 1756.jpg](https://commons.wikimedia.org/wiki/File:Pl%C3%A0nol_Ajuntament_de_Sueca._Vicent_Gasc%C3%B3_1756.jpg) | Enralca | CC BY-SA 4.0 |
| [Sueca - Plaça de Sant Pere, Ayuntamiento 1.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Pla%C3%A7a_de_Sant_Pere,_Ayuntamiento_1.jpg) | Zarateman | CC0 |
| [Sueca - Plaça de Sant Pere, Ayuntamiento 2.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Pla%C3%A7a_de_Sant_Pere,_Ayuntamiento_2.jpg) | Zarateman | CC0 |
| [Sueca - Plaça de Sant Pere, Ayuntamiento 3.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Pla%C3%A7a_de_Sant_Pere,_Ayuntamiento_3.jpg) | Zarateman | CC0 |
| [Sueca - Plaça de Sant Pere, Ayuntamiento 4.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Pla%C3%A7a_de_Sant_Pere,_Ayuntamiento_4.jpg) | Zarateman | CC0 |
| [Sueca Q17.JPG](https://commons.wikimedia.org/wiki/File:Sueca_Q17.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca Q20.JPG](https://commons.wikimedia.org/wiki/File:Sueca_Q20.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca Q26.JPG](https://commons.wikimedia.org/wiki/File:Sueca_Q26.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca Q27.JPG](https://commons.wikimedia.org/wiki/File:Sueca_Q27.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Ateneo Suecano dels Socors 21.jpg](https://commons.wikimedia.org/wiki/File:Ateneo_Suecano_dels_Socors_21.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Els Porxets.jpg](https://commons.wikimedia.org/wiki/File:Els_Porxets.jpg) | Ximo Torres | CC0 |
| [Els Porxets (Sueca).JPG](https://commons.wikimedia.org/wiki/File:Els_Porxets_(Sueca).JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Els Porxets (Sueca, País Valencià).jpg](https://commons.wikimedia.org/wiki/File:Els_Porxets_(Sueca,_Pa%C3%ADs_Valenci%C3%A0).jpg) | Vicenç Salvador Torres Guerola | CC BY-SA 3.0 |
| [Els Porxets Sueca.jpg](https://commons.wikimedia.org/wiki/File:Els_Porxets_Sueca.jpg) | Enralca | CC BY-SA 3.0 |
| [Els porxets de Sueca.JPG](https://commons.wikimedia.org/wiki/File:Els_porxets_de_Sueca.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Fanal i arc dels porxets, Sueca.JPG](https://commons.wikimedia.org/wiki/File:Fanal_i_arc_dels_porxets,_Sueca.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Galeria dels porxets de Sueca.JPG](https://commons.wikimedia.org/wiki/File:Galeria_dels_porxets_de_Sueca.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Imágenes de Sueca del Wiki Takes 02.jpg](https://commons.wikimedia.org/wiki/File:Im%C3%A1genes_de_Sueca_del_Wiki_Takes_02.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Imágenes de Sueca del Wiki Takes 14.jpg](https://commons.wikimedia.org/wiki/File:Im%C3%A1genes_de_Sueca_del_Wiki_Takes_14.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Panell informatiu dels porxets de Sueca.JPG](https://commons.wikimedia.org/wiki/File:Panell_informatiu_dels_porxets_de_Sueca.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Placa del carrer de València i del cantó de l'argolla, porxets de Sueca.JPG](https://commons.wikimedia.org/wiki/File:Placa_del_carrer_de_Val%C3%A8ncia_i_del_cant%C3%B3_de_l%27argolla,_porxets_de_Sueca.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Porxets.jpg](https://commons.wikimedia.org/wiki/File:Porxets.jpg) | Hector Gimeno | CC BY-SA 4.0 |
| [Porxets de Sueca, arc i pilars.JPG](https://commons.wikimedia.org/wiki/File:Porxets_de_Sueca,_arc_i_pilars.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Sueca, els porxets.JPG](https://commons.wikimedia.org/wiki/File:Sueca,_els_porxets.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Sueca, galeria dels porxets.JPG](https://commons.wikimedia.org/wiki/File:Sueca,_galeria_dels_porxets.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Sueca - Els Porxets 1.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Els_Porxets_1.jpg) | Zarateman | CC0 |
| [Sueca - Els Porxets 2.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Els_Porxets_2.jpg) | Zarateman | CC0 |
| [Sueca - Els Porxets 3.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Els_Porxets_3.jpg) | Zarateman | CC0 |
| [Sueca Q15.JPG](https://commons.wikimedia.org/wiki/File:Sueca_Q15.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca Q16.JPG](https://commons.wikimedia.org/wiki/File:Sueca_Q16.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca Q 29.JPG](https://commons.wikimedia.org/wiki/File:Sueca_Q_29.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca Q 30.JPG](https://commons.wikimedia.org/wiki/File:Sueca_Q_30.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca Q 33.JPG](https://commons.wikimedia.org/wiki/File:Sueca_Q_33.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca Q 40.JPG](https://commons.wikimedia.org/wiki/File:Sueca_Q_40.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [AteneoSueca02.jpg](https://commons.wikimedia.org/wiki/File:AteneoSueca02.jpg) | No machine-readable author provided. Pelayo2 assumed (based  | CC BY-SA 3.0 |
| [Ateneu Suecà del Socors.jpg](https://commons.wikimedia.org/wiki/File:Ateneu_Suec%C3%A0_del_Socors.jpg) | Ximo Torres | CC BY-SA 2.0 |
| [Ateneu Suecà del Socors 01.jpg](https://commons.wikimedia.org/wiki/File:Ateneu_Suec%C3%A0_del_Socors_01.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Ateneu Suecà del Socors 02.jpg](https://commons.wikimedia.org/wiki/File:Ateneu_Suec%C3%A0_del_Socors_02.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Ateneu Suecà del Socors 03.jpg](https://commons.wikimedia.org/wiki/File:Ateneu_Suec%C3%A0_del_Socors_03.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Ateneu Suecà del Socors 24.jpg](https://commons.wikimedia.org/wiki/File:Ateneu_Suec%C3%A0_del_Socors_24.jpg) | Millars | CC BY-SA 4.0 |
| [Ateneu Suecà del Socors 25.jpg](https://commons.wikimedia.org/wiki/File:Ateneu_Suec%C3%A0_del_Socors_25.jpg) | Millars | CC BY-SA 4.0 |
| [Ateneu Suecà del socors1.jpg](https://commons.wikimedia.org/wiki/File:Ateneu_Suec%C3%A0_del_socors1.jpg) | Hector Gimeno | CC BY-SA 4.0 |
| [Ateneu suecà dels socors2.jpg](https://commons.wikimedia.org/wiki/File:Ateneu_suec%C3%A0_dels_socors2.jpg) | Hector Gimeno | CC BY-SA 4.0 |
| [Capitell de la façana de l'ateneu Suecà del Socors.JPG](https://commons.wikimedia.org/wiki/File:Capitell_de_la_fa%C3%A7ana_de_l%27ateneu_Suec%C3%A0_del_Socors.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Cartel en la fachada de La Agricultura, Sueca.jpg](https://commons.wikimedia.org/wiki/File:Cartel_en_la_fachada_de_La_Agricultura,_Sueca.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Detall de la façana de l'Ateneu Suecà del Socors.jpg](https://commons.wikimedia.org/wiki/File:Detall_de_la_fa%C3%A7ana_de_l%27Ateneu_Suec%C3%A0_del_Socors.jpg) | Joanbanjo | CC BY-SA 4.0 |
| [Edificios del Wiki takes Sueca 26.jpg](https://commons.wikimedia.org/wiki/File:Edificios_del_Wiki_takes_Sueca_26.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Edificios del Wiki takes Sueca 27.jpg](https://commons.wikimedia.org/wiki/File:Edificios_del_Wiki_takes_Sueca_27.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Edificios del Wiki takes Sueca 30.jpg](https://commons.wikimedia.org/wiki/File:Edificios_del_Wiki_takes_Sueca_30.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Façana de l'Ateneu Suecà del Socors.jpg](https://commons.wikimedia.org/wiki/File:Fa%C3%A7ana_de_l%27Ateneu_Suec%C3%A0_del_Socors.jpg) | Joanbanjo | CC BY-SA 4.0 |
| [Sueca, Ateneu Suecà del Socors.jpg](https://commons.wikimedia.org/wiki/File:Sueca,_Ateneu_Suec%C3%A0_del_Socors.jpg) | Joanbanjo | CC BY-SA 4.0 |
| [Sueca - Ateneu Suecà del Socors 01.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Ateneu_Suec%C3%A0_del_Socors_01.jpg) | Zarateman | CC0 |
| [Sueca - Ateneu Suecà del Socors 02.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Ateneu_Suec%C3%A0_del_Socors_02.jpg) | Zarateman | CC0 |
| [Sueca - Ateneu Suecà del Socors 03.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Ateneu_Suec%C3%A0_del_Socors_03.jpg) | Zarateman | CC0 |
| [Sueca - Ateneu Suecà del Socors 04.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Ateneu_Suec%C3%A0_del_Socors_04.jpg) | Zarateman | CC0 |
| [Sueca Q 36.JPG](https://commons.wikimedia.org/wiki/File:Sueca_Q_36.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca Q 38.JPG](https://commons.wikimedia.org/wiki/File:Sueca_Q_38.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca Q 41.JPG](https://commons.wikimedia.org/wiki/File:Sueca_Q_41.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca Q 47.JPG](https://commons.wikimedia.org/wiki/File:Sueca_Q_47.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Campanar de l'església de sant Pere de Sueca.JPG](https://commons.wikimedia.org/wiki/File:Campanar_de_l%27esgl%C3%A9sia_de_sant_Pere_de_Sueca.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Campanar i cúpules, església de sant Pere de Sueca.JPG](https://commons.wikimedia.org/wiki/File:Campanar_i_c%C3%BApules,_esgl%C3%A9sia_de_sant_Pere_de_Sueca.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Columnes de la portalada de l'església de sant Pere, Sueca.JPG](https://commons.wikimedia.org/wiki/File:Columnes_de_la_portalada_de_l%27esgl%C3%A9sia_de_sant_Pere,_Sueca.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Esglesia de Sant Pere1.jpg](https://commons.wikimedia.org/wiki/File:Esglesia_de_Sant_Pere1.jpg) | Hector Gimeno | CC BY-SA 4.0 |
| [Esglesia de Sant Pere2.jpg](https://commons.wikimedia.org/wiki/File:Esglesia_de_Sant_Pere2.jpg) | Hector Gimeno | CC BY-SA 4.0 |
| [Esglesia de Sant Pere3.jpg](https://commons.wikimedia.org/wiki/File:Esglesia_de_Sant_Pere3.jpg) | Hector Gimeno | CC BY-SA 4.0 |
| [Interior de la Societat Recreativa l'Agricultura, Sueca.JPG](https://commons.wikimedia.org/wiki/File:Interior_de_la_Societat_Recreativa_l%27Agricultura,_Sueca.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Panell informatiu de la seu de la Societat Recreativa l'Agricultura, Sueca.JPG](https://commons.wikimedia.org/wiki/File:Panell_informatiu_de_la_seu_de_la_Societat_Recreativa_l%27Agricultura,_Sueca.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Sede de la Sociedad Recreativa la Agricultura 01.jpg](https://commons.wikimedia.org/wiki/File:Sede_de_la_Sociedad_Recreativa_la_Agricultura_01.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sede de la Sociedad Recreativa la Agricultura 02.jpg](https://commons.wikimedia.org/wiki/File:Sede_de_la_Sociedad_Recreativa_la_Agricultura_02.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Seu de la Sociedad Recreativa la Agricultura 01.jpg](https://commons.wikimedia.org/wiki/File:Seu_de_la_Sociedad_Recreativa_la_Agricultura_01.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Seu de la Sociedad Recreativa la Agricultura 02.jpg](https://commons.wikimedia.org/wiki/File:Seu_de_la_Sociedad_Recreativa_la_Agricultura_02.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Seu de la Sociedad Recreativa la Agricultura 03.jpg](https://commons.wikimedia.org/wiki/File:Seu_de_la_Sociedad_Recreativa_la_Agricultura_03.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Seu de la Sociedad Recreativa la Agricultura 04.jpg](https://commons.wikimedia.org/wiki/File:Seu_de_la_Sociedad_Recreativa_la_Agricultura_04.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Seu de la Societat Recreativa l'Agricultura.jpg](https://commons.wikimedia.org/wiki/File:Seu_de_la_Societat_Recreativa_l%27Agricultura.jpg) | Millars | CC BY-SA 4.0 |
| [Seu de la Societat Recreativa l'Agricultura de Sueca, lateral.JPG](https://commons.wikimedia.org/wiki/File:Seu_de_la_Societat_Recreativa_l%27Agricultura_de_Sueca,_lateral.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Seu de la Societat Recreativa l'Agricultura de Sueca, pilar.JPG](https://commons.wikimedia.org/wiki/File:Seu_de_la_Societat_Recreativa_l%27Agricultura_de_Sueca,_pilar.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Seu de la Societat Recreativa l'Agricultura de sueca, interior.JPG](https://commons.wikimedia.org/wiki/File:Seu_de_la_Societat_Recreativa_l%27Agricultura_de_sueca,_interior.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Sostre de la seu de la societat recreativa l'Agricultura, Sueca.JPG](https://commons.wikimedia.org/wiki/File:Sostre_de_la_seu_de_la_societat_recreativa_l%27Agricultura,_Sueca.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Sueca, interior de la societat recreativa l'Agricultura.JPG](https://commons.wikimedia.org/wiki/File:Sueca,_interior_de_la_societat_recreativa_l%27Agricultura.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Sueca - Societat Recreativa l'Agricultura.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Societat_Recreativa_l%27Agricultura.jpg) | Zarateman | CC0 |
| [Sueca Q11.JPG](https://commons.wikimedia.org/wiki/File:Sueca_Q11.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca Q19.JPG](https://commons.wikimedia.org/wiki/File:Sueca_Q19.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca Q25.JPG](https://commons.wikimedia.org/wiki/File:Sueca_Q25.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca Q28.JPG](https://commons.wikimedia.org/wiki/File:Sueca_Q28.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Església de Sant Pere, Sueca 01.jpg](https://commons.wikimedia.org/wiki/File:Esgl%C3%A9sia_de_Sant_Pere,_Sueca_01.jpg) | Dorieo | CC BY-SA 3.0 |
| [Església de Sant Pere (Sueca) 01.jpg](https://commons.wikimedia.org/wiki/File:Esgl%C3%A9sia_de_Sant_Pere_(Sueca)_01.jpg) | Millars | CC BY-SA 4.0 |
| [Església de Sant Pere (Sueca) 03.jpg](https://commons.wikimedia.org/wiki/File:Esgl%C3%A9sia_de_Sant_Pere_(Sueca)_03.jpg) | Millars | CC BY-SA 4.0 |
| [Església de Sant Pere (Sueca) 04.jpg](https://commons.wikimedia.org/wiki/File:Esgl%C3%A9sia_de_Sant_Pere_(Sueca)_04.jpg) | Millars | CC BY-SA 4.0 |
| [Església de sant Pere de Sueca, capitells i entaulament de la façana.JPG](https://commons.wikimedia.org/wiki/File:Esgl%C3%A9sia_de_sant_Pere_de_Sueca,_capitells_i_entaulament_de_la_fa%C3%A7ana.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Façana de l'església de sant Pere de Sueca.jpg](https://commons.wikimedia.org/wiki/File:Fa%C3%A7ana_de_l%27esgl%C3%A9sia_de_sant_Pere_de_Sueca.jpg) | Joanbanjo | CC BY-SA 4.0 |
| [IglSanPedro01.jpg](https://commons.wikimedia.org/wiki/File:IglSanPedro01.jpg) | No machine-readable author provided. Pelayo2 assumed (based  | CC BY-SA 3.0 |
| [IglSanPedro02.JPG](https://commons.wikimedia.org/wiki/File:IglSanPedro02.JPG) | ? | CC BY-SA 3.0 |
| [Iglesia de Sant Pere de Sueca.jpg](https://commons.wikimedia.org/wiki/File:Iglesia_de_Sant_Pere_de_Sueca.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca - Iglesia de Sant Pere Apòstol 01.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Iglesia_de_Sant_Pere_Ap%C3%B2stol_01.jpg) | Zarateman | CC0 |
| [Sueca - Iglesia de Sant Pere Apòstol 02.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Iglesia_de_Sant_Pere_Ap%C3%B2stol_02.jpg) | Zarateman | CC0 |
| [Sueca - Iglesia de Sant Pere Apòstol 03.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Iglesia_de_Sant_Pere_Ap%C3%B2stol_03.jpg) | Zarateman | CC0 |
| [Sueca - Iglesia de Sant Pere Apòstol 04.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Iglesia_de_Sant_Pere_Ap%C3%B2stol_04.jpg) | Zarateman | CC0 |
| [Sueca - Iglesia de Sant Pere Apòstol 05.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Iglesia_de_Sant_Pere_Ap%C3%B2stol_05.jpg) | Zarateman | CC0 |
| [Sueca - Iglesia de Sant Pere Apòstol 06.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Iglesia_de_Sant_Pere_Ap%C3%B2stol_06.jpg) | Zarateman | CC0 |
| [Sueca - Iglesia de Sant Pere Apòstol 07.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Iglesia_de_Sant_Pere_Ap%C3%B2stol_07.jpg) | Zarateman | CC0 |
| [Sueca - Iglesia de Sant Pere Apòstol 08.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Iglesia_de_Sant_Pere_Ap%C3%B2stol_08.jpg) | Zarateman | CC0 |
| [Sueca - Iglesia de Sant Pere Apòstol 09.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Iglesia_de_Sant_Pere_Ap%C3%B2stol_09.jpg) | Zarateman | CC0 |
| [Sueca 25.JPG](https://commons.wikimedia.org/wiki/File:Sueca_25.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca 26.JPG](https://commons.wikimedia.org/wiki/File:Sueca_26.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca 27.JPG](https://commons.wikimedia.org/wiki/File:Sueca_27.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca 30.JPG](https://commons.wikimedia.org/wiki/File:Sueca_30.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca Q13.JPG](https://commons.wikimedia.org/wiki/File:Sueca_Q13.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca Q18.JPG](https://commons.wikimedia.org/wiki/File:Sueca_Q18.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca Q23.JPG](https://commons.wikimedia.org/wiki/File:Sueca_Q23.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Calle Valencia 6-8 Sueca.11JPG 01.jpg](https://commons.wikimedia.org/wiki/File:Calle_Valencia_6-8_Sueca.11JPG_01.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Calle Valencia 6-8 Sueca.11JPG 02.jpg](https://commons.wikimedia.org/wiki/File:Calle_Valencia_6-8_Sueca.11JPG_02.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Calle Valencia 6-8 Sueca.11JPG 03.jpg](https://commons.wikimedia.org/wiki/File:Calle_Valencia_6-8_Sueca.11JPG_03.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Carrer Valencia nº6.jpg](https://commons.wikimedia.org/wiki/File:Carrer_Valencia_n%C2%BA6.jpg) | Hector Gimeno | CC BY-SA 4.0 |
| [Casa abadía.jpg](https://commons.wikimedia.org/wiki/File:Casa_abad%C3%ADa.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Casa de la Plaza de la Fonda.jpg](https://commons.wikimedia.org/wiki/File:Casa_de_la_Plaza_de_la_Fonda.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Casas de la Plaza de la Fonda.jpg](https://commons.wikimedia.org/wiki/File:Casas_de_la_Plaza_de_la_Fonda.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Imágenes de Sueca del Wiki Takes 09.jpg](https://commons.wikimedia.org/wiki/File:Im%C3%A1genes_de_Sueca_del_Wiki_Takes_09.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Imágenes de Sueca del Wiki Takes 10.jpg](https://commons.wikimedia.org/wiki/File:Im%C3%A1genes_de_Sueca_del_Wiki_Takes_10.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Imágenes de Sueca del Wiki Takes 11.jpg](https://commons.wikimedia.org/wiki/File:Im%C3%A1genes_de_Sueca_del_Wiki_Takes_11.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca, campanar de l'església de sant Pere.JPG](https://commons.wikimedia.org/wiki/File:Sueca,_campanar_de_l%27esgl%C3%A9sia_de_sant_Pere.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Sueca, campanar i cúpules de l'església de sant Pere des del carrer del Mercat.JPG](https://commons.wikimedia.org/wiki/File:Sueca,_campanar_i_c%C3%BApules_de_l%27esgl%C3%A9sia_de_sant_Pere_des_del_carrer_del_Mercat.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Sueca - Plaça de Sant Pere 1.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Pla%C3%A7a_de_Sant_Pere_1.jpg) | Zarateman | CC0 |
| [Sueca - Plaça de Sant Pere 2.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Pla%C3%A7a_de_Sant_Pere_2.jpg) | Zarateman | CC0 |
| [Sueca - Plaça de Sant Pere 3.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Pla%C3%A7a_de_Sant_Pere_3.jpg) | Zarateman | CC0 |
| [Sueca - Plaça de Sant Pere 4.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Pla%C3%A7a_de_Sant_Pere_4.jpg) | Zarateman | CC0 |
| [Sueca - Plaça de Sant Pere 5.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Pla%C3%A7a_de_Sant_Pere_5.jpg) | Zarateman | CC0 |
| [Sueca 33.JPG](https://commons.wikimedia.org/wiki/File:Sueca_33.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca 76.jpg](https://commons.wikimedia.org/wiki/File:Sueca_76.jpg) | Millars | CC BY-SA 4.0 |
| [Sueca Q24.JPG](https://commons.wikimedia.org/wiki/File:Sueca_Q24.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca Q3.JPG](https://commons.wikimedia.org/wiki/File:Sueca_Q3.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca Q6.JPG](https://commons.wikimedia.org/wiki/File:Sueca_Q6.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca Q8.JPG](https://commons.wikimedia.org/wiki/File:Sueca_Q8.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Torre de la façana de l'església de sant Pere, Sueca.JPG](https://commons.wikimedia.org/wiki/File:Torre_de_la_fa%C3%A7ana_de_l%27esgl%C3%A9sia_de_sant_Pere,_Sueca.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Travessera dels Cebolles, Sueca 01.jpg](https://commons.wikimedia.org/wiki/File:Travessera_dels_Cebolles,_Sueca_01.jpg) | Dorieo | CC BY-SA 3.0 |
| [Agraïment per la participació al WikinTakes Sueca, Any Fuster.png](https://commons.wikimedia.org/wiki/File:Agra%C3%AFment_per_la_participaci%C3%B3_al_WikinTakes_Sueca,_Any_Fuster.png) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Data al passatge Vallés de Sueca.JPG](https://commons.wikimedia.org/wiki/File:Data_al_passatge_Vall%C3%A9s_de_Sueca.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Edifici del passatge Vallés, Sueca.JPG](https://commons.wikimedia.org/wiki/File:Edifici_del_passatge_Vall%C3%A9s,_Sueca.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Edificio del Ayuntamiento Sueca.jpg](https://commons.wikimedia.org/wiki/File:Edificio_del_Ayuntamiento_Sueca.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Entrada al passatge Vallés de Sueca.JPG](https://commons.wikimedia.org/wiki/File:Entrada_al_passatge_Vall%C3%A9s_de_Sueca.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Imágenes de Sueca del Wiki Takes 08.jpg](https://commons.wikimedia.org/wiki/File:Im%C3%A1genes_de_Sueca_del_Wiki_Takes_08.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Objectius WTSueca 2022 Ciutat.png](https://commons.wikimedia.org/wiki/File:Objectius_WTSueca_2022_Ciutat.png) | B25es | CC BY-SA 4.0 |
| [Objectius de WTSueca 2022.png](https://commons.wikimedia.org/wiki/File:Objectius_de_WTSueca_2022.png) | B25es | CC BY-SA 4.0 |
| [Objectius de WTSueca 2022 Costa i marjal.png](https://commons.wikimedia.org/wiki/File:Objectius_de_WTSueca_2022_Costa_i_marjal.png) | B25es | CC BY-SA 4.0 |
| [Pasaje Vallés 01.jpg](https://commons.wikimedia.org/wiki/File:Pasaje_Vall%C3%A9s_01.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Pasaje Vallés 02.jpg](https://commons.wikimedia.org/wiki/File:Pasaje_Vall%C3%A9s_02.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [PassatgeValles01.jpg](https://commons.wikimedia.org/wiki/File:PassatgeValles01.jpg) | Bfuster | CC BY-SA 4.0 |
| [PassatgeValles02.jpg](https://commons.wikimedia.org/wiki/File:PassatgeValles02.jpg) | Bfuster | CC BY-SA 4.0 |
| [Passatge Vallés de Sueca, interior.JPG](https://commons.wikimedia.org/wiki/File:Passatge_Vall%C3%A9s_de_Sueca,_interior.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Passatge Vallés de Sueca.JPG](https://commons.wikimedia.org/wiki/File:Passatge_Vall%C3%A9s_de_Sueca.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [PlazaAytoSueca.jpg](https://commons.wikimedia.org/wiki/File:PlazaAytoSueca.jpg) | No machine-readable author provided. Pelayo2 assumed (based  | CC BY-SA 3.0 |
| [Plaça del Ajuntament Sueca.jpg](https://commons.wikimedia.org/wiki/File:Pla%C3%A7a_del_Ajuntament_Sueca.jpg) | Sueca Turisme | CC BY-SA 4.0 |
| [Sueca, aparador d'una joieria al passatge Vallés.JPG](https://commons.wikimedia.org/wiki/File:Sueca,_aparador_d%27una_joieria_al_passatge_Vall%C3%A9s.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Sueca, passatge Vallés.JPG](https://commons.wikimedia.org/wiki/File:Sueca,_passatge_Vall%C3%A9s.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [Sueca 50.JPG](https://commons.wikimedia.org/wiki/File:Sueca_50.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca 51.JPG](https://commons.wikimedia.org/wiki/File:Sueca_51.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca Q 37.JPG](https://commons.wikimedia.org/wiki/File:Sueca_Q_37.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca Q 46.JPG](https://commons.wikimedia.org/wiki/File:Sueca_Q_46.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca Q 48.JPG](https://commons.wikimedia.org/wiki/File:Sueca_Q_48.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [WikiTakesSueca20221126 14.jpg](https://commons.wikimedia.org/wiki/File:WikiTakesSueca20221126_14.jpg) | Bfuster | CC BY-SA 4.0 |
| [Adoquines en Sueca.jpg](https://commons.wikimedia.org/wiki/File:Adoquines_en_Sueca.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Café Granell.jpg](https://commons.wikimedia.org/wiki/File:Caf%C3%A9_Granell.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Carrer de Sueca.jpg](https://commons.wikimedia.org/wiki/File:Carrer_de_Sueca.jpg) | Francesc Fort | CC BY-SA 4.0 |
| [Diversas fotos de Sueca 01.jpg](https://commons.wikimedia.org/wiki/File:Diversas_fotos_de_Sueca_01.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Edificio de Sueca.jpg](https://commons.wikimedia.org/wiki/File:Edificio_de_Sueca.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Francesc de P. Burguera.jpg](https://commons.wikimedia.org/wiki/File:Francesc_de_P._Burguera.jpg) | Llapissera | CC BY-SA 4.0 |
| [Interior d'una farmàcia a Sueca.JPG](https://commons.wikimedia.org/wiki/File:Interior_d%27una_farm%C3%A0cia_a_Sueca.JPG) | Joanbanjo | CC BY-SA 4.0 |
| [MIM Sueca .jpg](https://commons.wikimedia.org/wiki/File:MIM_Sueca_.jpg) | Xavier Roig López | CC BY-SA 4.0 |
| [MIM Sueca 2018.jpg](https://commons.wikimedia.org/wiki/File:MIM_Sueca_2018.jpg) | Xavier Roig López | CC BY-SA 4.0 |
| [Masclets a punt d'esclatar.jpg](https://commons.wikimedia.org/wiki/File:Masclets_a_punt_d%27esclatar.jpg) | Acci0n from Sueca | CC BY 2.0 |
| [Merceria la Moda a Sueca.jpg](https://commons.wikimedia.org/wiki/File:Merceria_la_Moda_a_Sueca.jpg) | Millars | CC BY-SA 4.0 |
| [Plaça de Sant Pere, 6 - Sueca.jpg](https://commons.wikimedia.org/wiki/File:Pla%C3%A7a_de_Sant_Pere,_6_-_Sueca.jpg) | Millars | CC BY-SA 4.0 |
| [Ruta del Modernisme de Sueca.jpg](https://commons.wikimedia.org/wiki/File:Ruta_del_Modernisme_de_Sueca.jpg) | Millars | CC BY-SA 4.0 |
| [Sant Cristòfol al carrer Sant Cristòfol, Sueca.jpg](https://commons.wikimedia.org/wiki/File:Sant_Crist%C3%B2fol_al_carrer_Sant_Crist%C3%B2fol,_Sueca.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sant Cristòfol al carrer Sant Cristòfol, Sueca 896.jpg](https://commons.wikimedia.org/wiki/File:Sant_Crist%C3%B2fol_al_carrer_Sant_Crist%C3%B2fol,_Sueca_896.jpg) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Sueca 01b.jpg](https://commons.wikimedia.org/wiki/File:Sueca_01b.jpg) | Zarateman | CC0 |
| [Sueca 04b.jpg](https://commons.wikimedia.org/wiki/File:Sueca_04b.jpg) | Zarateman | CC0 |
| [Sueca 54.jpg](https://commons.wikimedia.org/wiki/File:Sueca_54.jpg) | Millars | CC BY-SA 4.0 |
| [Sueca 55.jpg](https://commons.wikimedia.org/wiki/File:Sueca_55.jpg) | Millars | CC BY-SA 4.0 |
| [Sueca 61.jpg](https://commons.wikimedia.org/wiki/File:Sueca_61.jpg) | Millars | CC BY-SA 4.0 |
| [Sueca 63.jpg](https://commons.wikimedia.org/wiki/File:Sueca_63.jpg) | Millars | CC BY-SA 4.0 |
| [Sueca 64.jpg](https://commons.wikimedia.org/wiki/File:Sueca_64.jpg) | Millars | CC BY-SA 4.0 |
| [Sueca MMXXVI.jpg](https://commons.wikimedia.org/wiki/File:Sueca_MMXXVI.jpg) | Francesc Fort | CC BY-SA 4.0 |
| [Sueca Q14.JPG](https://commons.wikimedia.org/wiki/File:Sueca_Q14.JPG) | 19Tarrestnom65 | CC BY-SA 4.0 |
| [Volta a peu - Sueca.jpg](https://commons.wikimedia.org/wiki/File:Volta_a_peu_-_Sueca.jpg) | Millars | CC BY-SA 4.0 |
| [Sueca 66.jpg](https://commons.wikimedia.org/wiki/File:Sueca_66.jpg) | Millars | CC BY-SA 4.0 |
| [Sueca 67.jpg](https://commons.wikimedia.org/wiki/File:Sueca_67.jpg) | Millars | CC BY-SA 4.0 |
| [Sueca 68.jpg](https://commons.wikimedia.org/wiki/File:Sueca_68.jpg) | Millars | CC BY-SA 4.0 |
| [Sueca 71.jpg](https://commons.wikimedia.org/wiki/File:Sueca_71.jpg) | Millars | CC BY-SA 4.0 |
| [Sueca 72.jpg](https://commons.wikimedia.org/wiki/File:Sueca_72.jpg) | Millars | CC BY-SA 4.0 |
| [Sueca 74.jpg](https://commons.wikimedia.org/wiki/File:Sueca_74.jpg) | Millars | CC BY-SA 4.0 |
| [Sueca 75.jpg](https://commons.wikimedia.org/wiki/File:Sueca_75.jpg) | Millars | CC BY-SA 4.0 |

### Sequial, la Punta y l'Estació

El autor de cada una figura en su ficha de Commons.

| Archivo | Licencia |
|---|---|
| [Bust of Bernat i Baldoví at Passeig de l'Estació, Sueca.jpg](https://commons.wikimedia.org/wiki/File:Bust_of_Bernat_i_Baldov%C3%AD_at_Passeig_de_l%27Estaci%C3%B3,_Sueca.jpg) | CC BY-SA 4.0 |
| [Parque de la Estación, Sueca 03.jpg](https://commons.wikimedia.org/wiki/File:Parque_de_la_Estaci%C3%B3n,_Sueca_03.jpg) | CC BY-SA 4.0 |
| [Parque de la Estación, Sueca 04.jpg](https://commons.wikimedia.org/wiki/File:Parque_de_la_Estaci%C3%B3n,_Sueca_04.jpg) | CC BY-SA 4.0 |
| [Parque de la Estación, Sueca 05.jpg](https://commons.wikimedia.org/wiki/File:Parque_de_la_Estaci%C3%B3n,_Sueca_05.jpg) | CC BY-SA 4.0 |
| [Paseo de la estación de Sueca 11.jpg](https://commons.wikimedia.org/wiki/File:Paseo_de_la_estaci%C3%B3n_de_Sueca_11.jpg) | CC BY-SA 4.0 |
| [Paseo de la estación de Sueca 15.jpg](https://commons.wikimedia.org/wiki/File:Paseo_de_la_estaci%C3%B3n_de_Sueca_15.jpg) | CC BY-SA 4.0 |
| [Paseo de la estación de Sueca 17.jpg](https://commons.wikimedia.org/wiki/File:Paseo_de_la_estaci%C3%B3n_de_Sueca_17.jpg) | CC BY-SA 4.0 |
| [Paseo de la estación de Sueca 19.jpg](https://commons.wikimedia.org/wiki/File:Paseo_de_la_estaci%C3%B3n_de_Sueca_19.jpg) | CC BY-SA 4.0 |
| [Passeig de l'Estació, Sueca 01.jpg](https://commons.wikimedia.org/wiki/File:Passeig_de_l%27Estaci%C3%B3,_Sueca_01.jpg) | CC BY-SA 3.0 |
| [Senyals al passeig de l'Estació de Sueca.jpg](https://commons.wikimedia.org/wiki/File:Senyals_al_passeig_de_l%27Estaci%C3%B3_de_Sueca.jpg) | CC BY-SA 4.0 |
| [Sueca - Passeig de l'Estació 01.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Passeig_de_l%27Estaci%C3%B3_01.jpg) | CC0 |
| [Sueca - Passeig de l'Estació 02.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Passeig_de_l%27Estaci%C3%B3_02.jpg) | CC0 |
| [Sueca - Passeig de l'Estació 03.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Passeig_de_l%27Estaci%C3%B3_03.jpg) | CC0 |
| [Sueca - Passeig de l'Estació 04.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Passeig_de_l%27Estaci%C3%B3_04.jpg) | CC0 |
| [Sueca - Passeig de l'Estació 05.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Passeig_de_l%27Estaci%C3%B3_05.jpg) | CC0 |
| [Sueca - Passeig de l'Estació 06.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Passeig_de_l%27Estaci%C3%B3_06.jpg) | CC0 |
| [Sueca - Passeig de l'Estació 07.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Passeig_de_l%27Estaci%C3%B3_07.jpg) | CC0 |
| [Sueca - Passeig de l'Estació 08.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Passeig_de_l%27Estaci%C3%B3_08.jpg) | CC0 |
| [Templet del Passeig de l'Estació de Sueca 01.jpg](https://commons.wikimedia.org/wiki/File:Templet_del_Passeig_de_l%27Estaci%C3%B3_de_Sueca_01.jpg) | CC BY-SA 4.0 |
| [Templet del Passeig de l'Estació de Sueca 02.jpg](https://commons.wikimedia.org/wiki/File:Templet_del_Passeig_de_l%27Estaci%C3%B3_de_Sueca_02.jpg) | CC BY-SA 4.0 |
| [Templet del Passeig de l'Estació de Sueca 03.jpg](https://commons.wikimedia.org/wiki/File:Templet_del_Passeig_de_l%27Estaci%C3%B3_de_Sueca_03.jpg) | CC BY-SA 4.0 |
| [Templet del Passeig de l'Estació de Sueca 04.jpg](https://commons.wikimedia.org/wiki/File:Templet_del_Passeig_de_l%27Estaci%C3%B3_de_Sueca_04.jpg) | CC BY-SA 4.0 |
| [Vista del templet del passeig de l'Estació, Sueca.jpg](https://commons.wikimedia.org/wiki/File:Vista_del_templet_del_passeig_de_l%27Estaci%C3%B3,_Sueca.jpg) | CC BY-SA 4.0 |
| [Bust de Bernat i Baldoví.jpg](https://commons.wikimedia.org/wiki/File:Bust_de_Bernat_i_Baldov%C3%AD.jpg) | CC BY-SA 4.0 |
| [Busto de Bernat i Baldoví 01.jpg](https://commons.wikimedia.org/wiki/File:Busto_de_Bernat_i_Baldov%C3%AD_01.jpg) | CC BY-SA 3.0 |
| [Busto de Bernat i Baldoví 02.jpg](https://commons.wikimedia.org/wiki/File:Busto_de_Bernat_i_Baldov%C3%AD_02.jpg) | CC BY-SA 3.0 |
| [Estació de Sueca, andanes i vies.jpg](https://commons.wikimedia.org/wiki/File:Estaci%C3%B3_de_Sueca,_andanes_i_vies.jpg) | CC BY-SA 4.0 |
| [Estació de Sueca, bancs.JPG](https://commons.wikimedia.org/wiki/File:Estaci%C3%B3_de_Sueca,_bancs.JPG) | CC BY-SA 4.0 |
| [Estació de Sueca, exterior.JPG](https://commons.wikimedia.org/wiki/File:Estaci%C3%B3_de_Sueca,_exterior.JPG) | CC BY-SA 4.0 |
| [Estació de Sueca, vista.JPG](https://commons.wikimedia.org/wiki/File:Estaci%C3%B3_de_Sueca,_vista.JPG) | CC BY-SA 4.0 |
| [Estació de tren de Sueca.JPG](https://commons.wikimedia.org/wiki/File:Estaci%C3%B3_de_tren_de_Sueca.JPG) | CC BY-SA 4.0 |
| [Estación de tren de Sueca 01.jpg](https://commons.wikimedia.org/wiki/File:Estaci%C3%B3n_de_tren_de_Sueca_01.jpg) | CC BY-SA 4.0 |
| [Andana de l'estació de Sueca.JPG](https://commons.wikimedia.org/wiki/File:Andana_de_l%27estaci%C3%B3_de_Sueca.JPG) | CC BY-SA 4.0 |
| [Magatzem Antic, vora el Fc. València-Gandia 01.jpg](https://commons.wikimedia.org/wiki/File:Magatzem_Antic,_vora_el_Fc._Val%C3%A8ncia-Gandia_01.jpg) | CC BY-SA 4.0 |
| [Magatzem Antic, vora el Fc. València-Gandia 02.jpg](https://commons.wikimedia.org/wiki/File:Magatzem_Antic,_vora_el_Fc._Val%C3%A8ncia-Gandia_02.jpg) | CC BY-SA 4.0 |
| [Magatzem Antic, vora el Fc. València-Gandia 03.jpg](https://commons.wikimedia.org/wiki/File:Magatzem_Antic,_vora_el_Fc._Val%C3%A8ncia-Gandia_03.jpg) | CC BY-SA 4.0 |
| [Magatzem Antic, vora el Fc. València-Gandia 04.jpg](https://commons.wikimedia.org/wiki/File:Magatzem_Antic,_vora_el_Fc._Val%C3%A8ncia-Gandia_04.jpg) | CC BY-SA 4.0 |
| [Sostre de l'estació de Sueca.JPG](https://commons.wikimedia.org/wiki/File:Sostre_de_l%27estaci%C3%B3_de_Sueca.JPG) | CC BY-SA 4.0 |
| [Sueca - Estación 01.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Estaci%C3%B3n_01.jpg) | CC0 |
| [Sueca - Estación 02.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Estaci%C3%B3n_02.jpg) | CC0 |
| [Sueca - Estación 03.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Estaci%C3%B3n_03.jpg) | CC0 |
| [Sueca - Estación 04.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Estaci%C3%B3n_04.jpg) | CC0 |
| [Sueca - Estación 05.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Estaci%C3%B3n_05.jpg) | CC0 |
| [Tren en la estación de tren de Sueca.jpg](https://commons.wikimedia.org/wiki/File:Tren_en_la_estaci%C3%B3n_de_tren_de_Sueca.jpg) | CC BY-SA 4.0 |
| [Vies de l'estació de Sueca.JPG](https://commons.wikimedia.org/wiki/File:Vies_de_l%27estaci%C3%B3_de_Sueca.JPG) | CC BY-SA 4.0 |
| [Paseo de la Estación, 56 edición concurso internacional paellas.jpg](https://commons.wikimedia.org/wiki/File:Paseo_de_la_Estaci%C3%B3n,_56_edici%C3%B3n_concurso_internacional_paellas.jpg) | CC BY-SA 3.0 |
| [Paseo de la estación de Sueca 01.jpg](https://commons.wikimedia.org/wiki/File:Paseo_de_la_estaci%C3%B3n_de_Sueca_01.jpg) | CC BY-SA 4.0 |
| [Paseo de la estación de Sueca 03.jpg](https://commons.wikimedia.org/wiki/File:Paseo_de_la_estaci%C3%B3n_de_Sueca_03.jpg) | CC BY-SA 4.0 |
| [Paseo de la estación de Sueca 05.jpg](https://commons.wikimedia.org/wiki/File:Paseo_de_la_estaci%C3%B3n_de_Sueca_05.jpg) | CC BY-SA 4.0 |
| [Paseo de la estación de Sueca 06.jpg](https://commons.wikimedia.org/wiki/File:Paseo_de_la_estaci%C3%B3n_de_Sueca_06.jpg) | CC BY-SA 4.0 |
| [Paseo de la estación de Sueca 07.jpg](https://commons.wikimedia.org/wiki/File:Paseo_de_la_estaci%C3%B3n_de_Sueca_07.jpg) | CC BY-SA 4.0 |
| [Paseo de la estación de Sueca 12.jpg](https://commons.wikimedia.org/wiki/File:Paseo_de_la_estaci%C3%B3n_de_Sueca_12.jpg) | CC BY-SA 4.0 |
| [Paseo de la estación de Sueca 13.jpg](https://commons.wikimedia.org/wiki/File:Paseo_de_la_estaci%C3%B3n_de_Sueca_13.jpg) | CC BY-SA 4.0 |
| [Paseo de la estación de Sueca 14.jpg](https://commons.wikimedia.org/wiki/File:Paseo_de_la_estaci%C3%B3n_de_Sueca_14.jpg) | CC BY-SA 4.0 |
| [Paseo de la estación de Sueca 16.jpg](https://commons.wikimedia.org/wiki/File:Paseo_de_la_estaci%C3%B3n_de_Sueca_16.jpg) | CC BY-SA 4.0 |
| [Paseo de la estación de Sueca 18.jpg](https://commons.wikimedia.org/wiki/File:Paseo_de_la_estaci%C3%B3n_de_Sueca_18.jpg) | CC BY-SA 4.0 |
| [Sueca, estació de tren.JPG](https://commons.wikimedia.org/wiki/File:Sueca,_estaci%C3%B3_de_tren.JPG) | CC BY-SA 4.0 |
| [Sueca - Passeig de l'Estació, Monumento a José Serrano Simeón 1.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Passeig_de_l%27Estaci%C3%B3,_Monumento_a_Jos%C3%A9_Serrano_Sime%C3%B3n_1.jpg) | CC0 |
| [Sueca - Passeig de l'Estació, Monumento a José Serrano Simeón 2.jpg](https://commons.wikimedia.org/wiki/File:Sueca_-_Passeig_de_l%27Estaci%C3%B3,_Monumento_a_Jos%C3%A9_Serrano_Sime%C3%B3n_2.jpg) | CC0 |
| [Arbres Parc.jpg](https://commons.wikimedia.org/wiki/File:Arbres_Parc.jpg) | CC BY-SA 4.0 |
| [Detalle farola Parque de la Estación.jpg](https://commons.wikimedia.org/wiki/File:Detalle_farola_Parque_de_la_Estaci%C3%B3n.jpg) | CC BY-SA 4.0 |
| [Jardín del Paseo de la Estación.jpg](https://commons.wikimedia.org/wiki/File:Jard%C3%ADn_del_Paseo_de_la_Estaci%C3%B3n.jpg) | CC BY-SA 4.0 |
| [Parc de l'estació 0jpg 2.6.1.jpg](https://commons.wikimedia.org/wiki/File:Parc_de_l%27estaci%C3%B3_0jpg_2.6.1.jpg) | CC BY-SA 4.0 |
| [Parc de l'estació 3 1.4.1.jpg](https://commons.wikimedia.org/wiki/File:Parc_de_l%27estaci%C3%B3_3_1.4.1.jpg) | CC BY-SA 4.0 |
| [Parc de l'estació 5 1.7.1.jpg](https://commons.wikimedia.org/wiki/File:Parc_de_l%27estaci%C3%B3_5_1.7.1.jpg) | CC BY-SA 4.0 |
| [Parc de l'estació 6 1.9.2.jpg](https://commons.wikimedia.org/wiki/File:Parc_de_l%27estaci%C3%B3_6_1.9.2.jpg) | CC BY-SA 4.0 |
| [Parc de l'estació 7 1.14.1.jpg](https://commons.wikimedia.org/wiki/File:Parc_de_l%27estaci%C3%B3_7_1.14.1.jpg) | CC BY-SA 4.0 |
| [Parc de l'estació1 1.1.1.jpg](https://commons.wikimedia.org/wiki/File:Parc_de_l%27estaci%C3%B31_1.1.1.jpg) | CC BY-SA 4.0 |
| [Parc de l'estació2 1.3.1.jpg](https://commons.wikimedia.org/wiki/File:Parc_de_l%27estaci%C3%B32_1.3.1.jpg) | CC BY-SA 4.0 |
| [Parc de l'estació4 1.5.1.jpg](https://commons.wikimedia.org/wiki/File:Parc_de_l%27estaci%C3%B34_1.5.1.jpg) | CC BY-SA 4.0 |
| [Parque de la Estación, Sueca 01.jpg](https://commons.wikimedia.org/wiki/File:Parque_de_la_Estaci%C3%B3n,_Sueca_01.jpg) | CC BY-SA 4.0 |
| [Parque de la Estación, Sueca 02.jpg](https://commons.wikimedia.org/wiki/File:Parque_de_la_Estaci%C3%B3n,_Sueca_02.jpg) | CC BY-SA 4.0 |
| [Parque de la Estación. Detalle.jpg](https://commons.wikimedia.org/wiki/File:Parque_de_la_Estaci%C3%B3n._Detalle.jpg) | CC BY-SA 4.0 |
| [Paseo de la Estación de Sueca 01.jpg](https://commons.wikimedia.org/wiki/File:Paseo_de_la_Estaci%C3%B3n_de_Sueca_01.jpg) | CC BY-SA 4.0 |
| [Paseo de la Estación de Sueca 02.jpg](https://commons.wikimedia.org/wiki/File:Paseo_de_la_Estaci%C3%B3n_de_Sueca_02.jpg) | CC BY-SA 4.0 |
| [Paseo de la Estación de Sueca 03.jpg](https://commons.wikimedia.org/wiki/File:Paseo_de_la_Estaci%C3%B3n_de_Sueca_03.jpg) | CC BY-SA 4.0 |
| [Quiosco del Jardín del paseo de la Estación.jpg](https://commons.wikimedia.org/wiki/File:Quiosco_del_Jard%C3%ADn_del_paseo_de_la_Estaci%C3%B3n.jpg) | CC BY-SA 4.0 |
| [Templet del Passeig de l'Estació 01.jpg](https://commons.wikimedia.org/wiki/File:Templet_del_Passeig_de_l%27Estaci%C3%B3_01.jpg) | CC BY-SA 4.0 |
| [Templet del Passeig de l'Estació 02.jpg](https://commons.wikimedia.org/wiki/File:Templet_del_Passeig_de_l%27Estaci%C3%B3_02.jpg) | CC BY-SA 4.0 |
| [Sueca 56.jpg](https://commons.wikimedia.org/wiki/File:Sueca_56.jpg) | CC BY-SA 4.0 |
| [Sueca 57.jpg](https://commons.wikimedia.org/wiki/File:Sueca_57.jpg) | CC BY-SA 4.0 |
| [Carrer del Sequial, Sueca 01.jpg](https://commons.wikimedia.org/wiki/File:Carrer_del_Sequial,_Sueca_01.jpg) | CC BY-SA 3.0 |
| [Carrer del Sequial, Sueca 02.jpg](https://commons.wikimedia.org/wiki/File:Carrer_del_Sequial,_Sueca_02.jpg) | CC BY-SA 3.0 |
| [Edifici al Carrer del Sequial, Sueca 01.jpg](https://commons.wikimedia.org/wiki/File:Edifici_al_Carrer_del_Sequial,_Sueca_01.jpg) | CC BY-SA 4.0 |
| [Edifici al Carrer del Sequial, Sueca 02.jpg](https://commons.wikimedia.org/wiki/File:Edifici_al_Carrer_del_Sequial,_Sueca_02.jpg) | CC BY-SA 4.0 |
| [Porta de edifici al Carrer del Sequial, Sueca 01.jpg](https://commons.wikimedia.org/wiki/File:Porta_de_edifici_al_Carrer_del_Sequial,_Sueca_01.jpg) | CC BY-SA 4.0 |
| [Porta modernista al carrer del Sequial, Sueca.JPG](https://commons.wikimedia.org/wiki/File:Porta_modernista_al_carrer_del_Sequial,_Sueca.JPG) | CC BY-SA 4.0 |
| [Sueca, carrer del Sequial.JPG](https://commons.wikimedia.org/wiki/File:Sueca,_carrer_del_Sequial.JPG) | CC BY-SA 4.0 |
| [Sueca 02b.jpg](https://commons.wikimedia.org/wiki/File:Sueca_02b.jpg) | CC0 |
| [Carrer de la Punta, Sueca.jpg](https://commons.wikimedia.org/wiki/File:Carrer_de_la_Punta,_Sueca.jpg) | CC BY-SA 3.0 |
| [Carrer del Sequial de Sueca.jpg](https://commons.wikimedia.org/wiki/File:Carrer_del_Sequial_de_Sueca.jpg) | CC BY-SA 4.0 |
| [Carrer del Sequial de Sueca amb el campanar al fons.JPG](https://commons.wikimedia.org/wiki/File:Carrer_del_Sequial_de_Sueca_amb_el_campanar_al_fons.JPG) | CC BY-SA 4.0 |
| [Diversas fotos de Sueca 36.jpg](https://commons.wikimedia.org/wiki/File:Diversas_fotos_de_Sueca_36.jpg) | CC BY-SA 4.0 |
| [Diversas fotos de Sueca 37.jpg](https://commons.wikimedia.org/wiki/File:Diversas_fotos_de_Sueca_37.jpg) | CC BY-SA 4.0 |
| [Edifici al carrer de la Punta 27, Sueca 01.jpg](https://commons.wikimedia.org/wiki/File:Edifici_al_carrer_de_la_Punta_27,_Sueca_01.jpg) | CC BY-SA 3.0 |
| [Edifici al carrer de la Punta 27, Sueca 02.jpg](https://commons.wikimedia.org/wiki/File:Edifici_al_carrer_de_la_Punta_27,_Sueca_02.jpg) | CC BY-SA 3.0 |
| [Edificio singular en Sueca.jpg](https://commons.wikimedia.org/wiki/File:Edificio_singular_en_Sueca.jpg) | CC BY-SA 4.0 |
| [Sueca 06b.jpg](https://commons.wikimedia.org/wiki/File:Sueca_06b.jpg) | CC0 |
| [Sueca 69.jpg](https://commons.wikimedia.org/wiki/File:Sueca_69.jpg) | CC BY-SA 4.0 |
| [Parc de l'estació 7 1.14.1.jpg](https://commons.wikimedia.org/wiki/File:Parc_de_l%27estaci%C3%B3_7_1.14.1.jpg) | CC BY-SA 4.0 |

## Coches y motos

Modelos de Sketchfab con licencia [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Están modificados: menos triángulos, sólo lo que se ve desde la calle, otros materiales y colores, y matrículas inventadas (`scripts/coches/`).

| Modelo | Autor | Título original |
|---|---|---|
| Fiat Punto GT (1995) | Karol Miklas | [(FREE) 1995 Fiat Punto GT](https://sketchfab.com/3d-models/48db6facb4b64e99b60f36b8c01185e1) |
| Renault/Dacia Logan (2004) | Denis Petrushin | [Renault Logan 2004](https://sketchfab.com/3d-models/e4f9463f6e004b90bb977d12f6375b9c) |
| Fiat Ducato furgón (2014) | razor24 | [2014 Fiat Ducato](https://sketchfab.com/3d-models/8a651ad182414bb0a8b6c6d8d5bd7c01) |
| Hyundai Tucson (2015) | razor24 | [2015 Hyundai Tucson](https://sketchfab.com/3d-models/7674a3bd168a451daf73fc0a33d39589) |
| Dacia Duster (2011) | razor24 | [2011 Dacia (Renault) Duster](https://sketchfab.com/3d-models/30bc2e09de66426bb67be72c95fa2476) |
| Peugeot 405 GLX (1994) | Mehrdad995 | [1994 Peugeot 405 GLX (facelift version)](https://sketchfab.com/3d-models/b9b69099434c45bdb3265417dd720752) |
| Nissan Micra K14 (2017) | Nissan France | [- NISSAN MICRA -](https://sketchfab.com/3d-models/66aa00a8fd2c44498d1541c399df3673) |
| Audi A4 Avant B5 (1999) | Tomaso | [Audi A4 B5.5 Avant](https://sketchfab.com/3d-models/2f6aea1435bd4ad093146c019c8e0fb6) |
| Volkswagen Golf IV R32 (2002) | Nick Broad | [Golf R32](https://sketchfab.com/3d-models/8171332b39be45e896a7fdf3c3e66354) |
| Nissan Micra K11 (años 90) | Atlas | [Nissan Micra](https://sketchfab.com/3d-models/7b23a6f6c4494647ae613963d21da89f) |
| Nissan Juke (2011) | AlaPasta | [Nissan Juke 2011](https://sketchfab.com/3d-models/d0649b08bdaf4348a8dffcfb8e27bab5) |
| Fiat Uno, versión de 2001 | B.M.A | [Fiat Uno 2001](https://sketchfab.com/3d-models/cf685e42e7b54f348f6d5c145f1175dc) |
| Mazda 323F BG (primeros 90) | solo.grafika | [Mazda 323F BG](https://sketchfab.com/3d-models/d13337221e2348c796270385e18cff6c) |
| Skoda Felicia (1998) | SimonStrikesBack | [Skoda Felicia (1998 Facelift)](https://sketchfab.com/3d-models/346c9d3fcbaf4e84a8b443041239b3ad) |
| Volkswagen Passat B5.5 berlina (2004) | I3D | [Volkswagen Passat](https://sketchfab.com/3d-models/480c0793f02b43d78b0d0c4a0eb6acb6) |
| Mercedes Sprinter de pasajeros (2006-2013) | kuwalol93 | [Mercedes Sprinter Passenger](https://sketchfab.com/3d-models/d3029b62317c4956bd0a28140ffef83d) |
| Vespa 50 Special azul | AlessioPassera | [Vespa 50 Special scooter](https://sketchfab.com/3d-models/dcaddcc9fdb54ebe88785c425069044e) |
| Vespa 50 Special roja | danilo2222255 | [Vespa 50 Special](https://sketchfab.com/3d-models/8707749514974d7b931744a4a740a200) |

## Fotos de asfalto, aceras y tapas

Materiales con licencia [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Los prepara `scripts/texturas_calle.py` para las calles del pueblo y `scripts/texturas_suelos_fotos.py` para la plaza y las calles hechas a mano, que conservan su despiece dibujado. Dónde hay cada grieta, parche o tapa, y qué baldosa lleva cada acera, es inventado.

| Foto | Web | Autor |
|---|---|---|
| [asphalt_04](https://polyhaven.com/a/asphalt_04) | Poly Haven | Jenelle van Heerden, Sergej Majboroda |
| [Asphalt031](https://ambientcg.com/view?id=Asphalt031) | ambientCG | ambientCG (Lennart Demes) |
| [Asphalt023L](https://ambientcg.com/view?id=Asphalt023L) | ambientCG | ambientCG (Lennart Demes) |
| [asphalt_02](https://polyhaven.com/a/asphalt_02) | Poly Haven | Rob Tuytel |
| [Asphalt022](https://ambientcg.com/view?id=Asphalt022) | ambientCG | ambientCG (Lennart Demes) |
| [aerial_asphalt_01](https://polyhaven.com/a/aerial_asphalt_01) | Poly Haven | Rob Tuytel |
| [AsphaltDamageSet001](https://ambientcg.com/view?id=AsphaltDamageSet001) | ambientCG | ambientCG (Lennart Demes) |
| [AsphaltDamage001](https://ambientcg.com/view?id=AsphaltDamage001) | ambientCG | ambientCG (Lennart Demes) |
| [ManholeCover009](https://ambientcg.com/view?id=ManholeCover009) | ambientCG | ambientCG (Lennart Demes) |
| [ManholeCover011](https://ambientcg.com/view?id=ManholeCover011) | ambientCG | ambientCG (Lennart Demes) |
| [concrete_floor_03](https://polyhaven.com/a/concrete_floor_03) | Poly Haven | Rob Tuytel, Matterfield |
| [gravel_concrete](https://polyhaven.com/a/gravel_concrete) | Poly Haven | Dario Barresi, Charlotte Baglioni |
| [concrete_floor_worn_02](https://polyhaven.com/a/concrete_floor_worn_02) | Poly Haven | Dimitrios Savva |
| [square_tiles](https://polyhaven.com/a/square_tiles) | Poly Haven | Charlotte Baglioni |
| [concrete_pavement_02](https://polyhaven.com/a/concrete_pavement_02) | Poly Haven | Charlotte Baglioni |
| [concrete_pavement](https://polyhaven.com/a/concrete_pavement) | Poly Haven | Charlotte Baglioni |
| [square_concrete_pavers](https://polyhaven.com/a/square_concrete_pavers) | Poly Haven | Amal Kumar |

## Bazooka

- Motor de física: [Box3D](https://github.com/erincatto/box3d), de Erin Catto, licencia MIT, por medio de [box3d.js](https://github.com/isaac-mason/box3d.js), de Isaac Mason, licencia MIT.
- La fachada que se rompe es la misma que ya estaba. Lo que aparece al romperla (forjados, tabiques, ladrillo del canto, suelo del solar y medianeras) es **inventado**: no representa el interior real de ninguna casa.
- El arma, el polvo, el fuego y el sonido están hechos con código; no hay nada grabado ni descargado.
- Los coches que explotan son los mismos que ya estaban aparcados, cortados en piezas (carrocería, ruedas, capó, portón y puertas) con código. Las abolladuras, el hollín y lo que se ve por dentro son **inventados**. Que un coche salte así por los aires es de película, no real.
- Se pueden romper casas y coches en Sueca, en El Mareny con su playa y en la Muntanyeta. El interior de naves y silos también es inventado. No se rompen la iglesia de Sant Pere, la ermita dels Sants (tienen interior propio) ni el Pavelló Cobert. En la carretera entre Sueca y El Mareny se puede disparar, pero no hay nada que romper.

## La persona asomada al mirador

- En la fachada que da a las vías del edificio de la esquina norte de la Punta hay una persona apoyada en la barandilla. Es un personaje **inventado**: cuerpo, cara y ropa salen de la [Microsoft Rocketbox Avatar Library](https://github.com/microsoft/Microsoft-Rocketbox), de Microsoft, licencia MIT (Copyright (c) Microsoft Corporation), con la ropa teñida, el pelo cambiado y la postura hecha con código.
- Los miradores de esa fachada, con sus ventanas correderas, su barandilla de vidrio y su ladrillo, se han repasado mirando una foto hecha desde las vías, que no está en el código. Las macetas y qué persianas están bajadas son aproximados; la habitación que se ve por la ventana abierta es **inventada**.
