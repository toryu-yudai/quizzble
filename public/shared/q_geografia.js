// Geografia: dif|grupo|descrição|país|variantes(;)
var GEOGRAFIA_TXT = `
1|amsul|Maior país da América do Sul, cortado pela Linha do Equador e pelo Trópico de Capricórnio; abriga a maior parte da Floresta Amazônica.|Brasil|
1|amsul|Segundo maior país da América do Sul, com os Pampas, a Patagônia e o Aconcágua, ponto mais alto das Américas.|Argentina|
1|amsul|Faixa de terra longa e estreita entre a Cordilheira dos Andes e o Oceano Pacífico; abriga o Deserto do Atacama.|Chile|
1|amsul|País andino banhado pelo Pacífico, onde fica Machu Picchu; divide o Lago Titicaca com a Bolívia.|Peru|
1|amsul|País sem saída para o mar, com o Salar de Uyuni, a maior planície de sal do mundo.|Bolívia|Bolivia
2|amsul|País sem saída para o mar entre Brasil, Argentina e Bolívia, dividido ao meio pelo rio de mesmo nome; divide a usina de Itaipu com o Brasil.|Paraguai|
2|amsul|Pequeno país entre o Brasil e a Argentina, banhado pelo Rio da Prata e pelo Atlântico, de relevo suave com coxilhas.|Uruguai|
2|amsul|Único país da América do Sul com litoral tanto no Oceano Pacífico quanto no Mar do Caribe.|Colômbia|Colombia
2|amsul|Abriga o Salto Ángel, a cachoeira mais alta do mundo, e a foz do rio Orinoco.|Venezuela|
1|amsul|Cortado pela linha que lhe dá nome, tem o vulcão Chimborazo e as Ilhas Galápagos.|Equador|
3|amsul|Único país da América do Sul com o inglês como língua oficial; fica entre a Venezuela e o Suriname.|Guiana|Guyana
3|amsul|Menor país independente da América do Sul, antiga colônia holandesa, entre a Guiana e a Guiana Francesa.|Suriname|
1|amnorte|Faz fronteira ao norte com os Estados Unidos; tem a Península de Yucatán e a Baixa Califórnia.|México|Mexico
1|amnorte|País da América do Norte com o Grand Canyon e os Grandes Lagos; um de seus estados, o Alasca, fica separado do território principal.|Estados Unidos|EUA;Estados Unidos da América;USA
1|amnorte|Segundo maior país do mundo em área, com a maior extensão de litoral do planeta.|Canadá|Canada
1|amnorte|Maior ilha do Caribe, a cerca de 150 km da Flórida.|Cuba|
2|amnorte|Ilha caribenha ao sul de Cuba, famosa pelas Montanhas Azuis.|Jamaica|
2|amnorte|Ocupa o terço ocidental da ilha de Hispaniola, no Caribe.|Haiti|
2|amnorte|Ocupa a parte leste da ilha de Hispaniola e tem o Pico Duarte, o mais alto do Caribe.|República Dominicana|Republica Dominicana
1|amnorte|Istmo que liga a América Central à América do Sul, cortado por um canal entre o Atlântico e o Pacífico.|Panamá|Panama
2|amnorte|País centro-americano entre a Nicarágua e o Panamá, com florestas e vulcões, que aboliu o exército em 1948.|Costa Rica|
3|amnorte|Maior país da América Central, com os grandes lagos Manágua e de mesmo nome do país.|Nicarágua|Nicaragua
3|amnorte|País centro-americano com longo litoral no Caribe e uma pequena saída para o Pacífico pelo Golfo de Fonseca.|Honduras|
2|amnorte|Menor país da América Central e o único da região sem litoral no Caribe.|El Salvador|Salvador
3|amnorte|País centro-americano que faz fronteira com o México e Belize, com as ruínas maias de Tikal e o lago Atitlán.|Guatemala|
3|amnorte|Único país da América Central com o inglês como língua oficial; tem uma das maiores barreiras de corais do mundo.|Belize|
3|amnorte|Arquipélago com cerca de 700 ilhas no Atlântico, a sudeste da Flórida.|Bahamas|
3|amnorte|País formado por duas ilhas caribenhas muito próximas da costa da Venezuela.|Trinidad e Tobago|Trinidad
3|amnorte|Ilha mais oriental do Caribe, nas Pequenas Antilhas.|Barbados|
1|europa|Maior país do mundo, estende-se pela Europa e pela Ásia e tem 11 fusos horários.|Rússia|Russia
1|europa|País de formato quase hexagonal, entre os Alpes, os Pireneus, o Atlântico e o Mediterrâneo.|França|Franca
1|europa|Península em forma de bota no Mediterrâneo, com os vulcões Etna e Vesúvio.|Itália|Italia
1|europa|Ocupa a maior parte da Península Ibérica e inclui as Ilhas Baleares e as Canárias.|Espanha|
1|europa|Faixa ocidental da Península Ibérica, com os arquipélagos dos Açores e da Madeira.|Portugal|
1|europa|Ocupa a ilha da Grã-Bretanha e o nordeste da ilha da Irlanda.|Reino Unido|Grã-Bretanha
2|europa|Ocupa a maior parte de uma ilha a oeste da Grã-Bretanha, apelidada de "Ilha Esmeralda".|Irlanda|
1|europa|País da Europa Central cortado pelos rios Reno e Elba, com litoral no Mar do Norte e no Báltico.|Alemanha|
1|europa|Grande parte do território fica abaixo do nível do mar e é protegida por diques.|Países Baixos|Holanda;Paises Baixos
2|europa|Pequeno país entre França, Países Baixos, Alemanha e Luxemburgo, com litoral curto no Mar do Norte.|Bélgica|Belgica
2|europa|Pequeno grão-ducado sem litoral entre a Bélgica, a França e a Alemanha.|Luxemburgo|
1|europa|País alpino sem saída para o mar, com quatro línguas nacionais e o monte Matterhorn.|Suíça|Suica
2|europa|País alpino sem litoral, cortado pelo Danúbio, entre a Alemanha, a Itália e a Hungria.|Áustria|Austria
1|europa|Litoral muito recortado por fiordes, no oeste da Península Escandinava.|Noruega|
2|europa|Maior país da Escandinávia, entre a Noruega e a Finlândia, banhado pelo Báltico.|Suécia|Suecia
2|europa|A "terra dos mil lagos" (tem cerca de 188 mil), entre a Suécia e a Rússia.|Finlândia|Finlandia
2|europa|Ocupa a Península da Jutlândia e várias ilhas; a Groenlândia faz parte do seu reino.|Dinamarca|
1|europa|Ilha vulcânica no Atlântico Norte, junto ao Círculo Polar Ártico, com gêiseres e geleiras.|Islândia|Islandia
1|europa|Península no sudeste da Europa com milhares de ilhas nos mares Egeu e Jônico; tem o Monte Olimpo.|Grécia|Grecia
2|europa|Grande planície da Europa Central cortada pelo rio Vístula, com litoral no Báltico.|Polônia|Polonia
2|europa|Maior país totalmente europeu, de terras férteis (terra negra) e litoral no Mar Negro.|Ucrânia|Ucrania
2|europa|País sem litoral na Bacia dos Cárpatos, cortado pelo Danúbio, com o lago Balaton.|Hungria|
3|europa|País sem litoral da Europa Central formado pelas regiões históricas da Boêmia e da Morávia.|República Tcheca|Tchéquia;Chéquia;Republica Checa
3|europa|País sem litoral com os montes Tatras, separado pacificamente de seu vizinho em 1993.|Eslováquia|Eslovaquia
2|europa|Cortado pelos Cárpatos, tem a região da Transilvânia e o delta do Danúbio no Mar Negro.|Romênia|Romenia;Roménia
3|europa|País balcânico com litoral no Mar Negro, cuja fronteira norte é em grande parte o Danúbio.|Bulgária|Bulgaria
2|europa|Litoral longo em forma de meia-lua no Adriático, com mais de mil ilhas.|Croácia|Croacia
3|europa|País balcânico sem litoral, cortado pelo Danúbio; sua capital fica na confluência com o rio Sava.|Sérvia|Servia
3|europa|País balcânico com apenas cerca de 20 km de litoral no Adriático, em Neum.|Bósnia e Herzegovina|Bosnia;Bósnia
3|europa|País balcânico entre Montenegro e Grécia, banhado pelos mares Adriático e Jônico.|Albânia|Albania
3|europa|Pequeno país balcânico famoso pela Baía de Kotor, no Adriático.|Montenegro|
3|europa|País balcânico sem litoral que divide os lagos Ohrid e Prespa com a Albânia.|Macedônia do Norte|Macedonia;Macedônia
3|europa|Pequeno país entre os Alpes e o Adriático, com cerca de 47 km de litoral e o lago Bled.|Eslovênia|Eslovenia
3|europa|O mais setentrional dos países bálticos, com mais de 2 mil ilhas.|Estônia|Estonia
3|europa|País báltico do meio, entre a Estônia e a Lituânia.|Letônia|Letonia
3|europa|O mais meridional dos países bálticos; divide o Istmo da Curlândia com a Rússia.|Lituânia|Lituania
3|europa|País sem litoral entre a Polônia e a Rússia, coberto de florestas e pântanos.|Belarus|Bielorrússia;Bielorrussia
3|europa|Pequeno país sem litoral entre a Romênia e a Ucrânia.|Moldávia|Moldavia;Moldova
2|europa|Arquipélago no centro do Mediterrâneo, ao sul da Sicília.|Malta|
2|europa|Terceira maior ilha do Mediterrâneo, no extremo leste, ao sul da Turquia.|Chipre|
2|europa|Segundo menor país do mundo, encravado na Riviera Francesa.|Mônaco|Monaco
1|europa|Menor país do mundo, encravado dentro da cidade de Roma.|Vaticano|Cidade do Vaticano;Santa Sé
3|europa|Pequeno país montanhoso cercado pela Itália, no Monte Titano.|San Marino|São Marinho
3|europa|Pequeno país nos Pireneus, entre a França e a Espanha.|Andorra|
3|europa|Pequeno principado alpino entre a Suíça e a Áustria, duplamente sem saída para o mar.|Liechtenstein|
1|asia|País do Leste Asiático cortado pelos rios Yangtzé e Amarelo, com o Deserto de Gobi ao norte e o Himalaia ao sudoeste.|China|
1|asia|Subcontinente limitado ao norte pelo Himalaia e cercado pelo Oceano Índico, cortado pelo rio Ganges.|Índia|India
1|asia|Arquipélago no Pacífico formado por Honshu, Hokkaido, Kyushu e Shikoku, com o Monte Fuji.|Japão|Japao
1|asia|País peninsular do Leste Asiático ao sul do paralelo 38, entre o Mar Amarelo e o Mar do Japão, com a ilha vulcânica de Jeju.|Coreia do Sul|Coréia do Sul
2|asia|País do Leste Asiático ao norte do paralelo 38, separado da China pelos rios Yalu e Tumen e com um pequeno trecho de fronteira com a Rússia.|Coreia do Norte|Coréia do Norte
1|asia|País sem saída para o mar entre a Rússia e a China, com estepes e o Deserto de Gobi.|Mongólia|Mongolia
1|asia|País sem litoral no Himalaia, entre a Índia e a China, onde fica o Monte Everest (na fronteira).|Nepal|
3|asia|Pequeno reino no leste do Himalaia, entre a China e a Índia.|Butão|Butao
2|asia|País no delta dos rios Ganges e Brahmaputra, quase todo cercado pela Índia.|Bangladesh|
2|asia|Cortado pelo rio Indo, abriga o K2, o segundo pico mais alto do mundo (na fronteira com a China).|Paquistão|Paquistao
2|asia|País montanhoso sem litoral, atravessado pela cordilheira Hindu Kush.|Afeganistão|Afeganistao
2|asia|País do Oriente Médio entre o Mar Cáspio e o Golfo Pérsico, com os montes Zagros.|Irã|Ira;Irão
1|asia|Terra entre os rios Tigre e Eufrates, a antiga Mesopotâmia.|Iraque|
1|asia|Ocupa a maior parte da Península Arábica, com o deserto Rub al-Khali.|Arábia Saudita|Arabia Saudita
1|asia|País dividido entre a Europa e a Ásia pelo Estreito de Bósforo, com a península da Anatólia.|Turquia|
2|asia|País do Levante com litoral no Mediterrâneo, o deserto do Negev e margem no Mar Morto.|Israel|
2|asia|Quase sem litoral, tem só uma pequena saída no Golfo de Aqaba e margem no Mar Morto; abriga Petra.|Jordânia|Jordania
3|asia|Pequeno país mediterrâneo do Levante, com o vale do Bekaa e o cedro como símbolo.|Líbano|Libano
3|asia|País do Levante cortado pelo Eufrates, entre a Turquia, o Iraque e o Líbano.|Síria|Siria
3|asia|Sul da Península Arábica, junto ao estreito de Bab el-Mandeb; inclui a ilha de Socotorá.|Iêmen|Iemen;Yemen
3|asia|Extremo sudeste da Península Arábica, com um exclave (Musandam) no Estreito de Ormuz.|Omã|Oma;Omã
2|asia|Federação de sete emirados no Golfo Pérsico.|Emirados Árabes Unidos|Emirados Arabes;EAU
2|asia|Pequena península que avança sobre o Golfo Pérsico e faz fronteira apenas com a Arábia Saudita.|Catar|Qatar
3|asia|Pequeno país no extremo noroeste do Golfo Pérsico, entre o Iraque e a Arábia Saudita.|Kuwait|Kuait
3|asia|Arquipélago no Golfo Pérsico ligado à Arábia Saudita por uma ponte.|Bahrein|Barein;Bahrain
2|asia|Antigo Sião, no Sudeste Asiático, com um golfo de mesmo nome e parte da Península Malaia.|Tailândia|Tailandia
2|asia|Faixa longa em forma de "S" no Sudeste Asiático, com os deltas dos rios Vermelho e Mekong.|Vietnã|Vietna;Vietname
3|asia|País do Sudeste Asiático com o lago Tonlé Sap e o rio Mekong; abriga Angkor.|Camboja|
2|asia|Único país sem litoral do Sudeste Asiático.|Laos|
3|asia|Maior país do Sudeste Asiático continental, cortado pelo rio Irrawaddy.|Mianmar|Myanmar;Birmânia
2|asia|País dividido em duas partes pelo Mar da China Meridional: uma na península, outra no norte de Bornéu.|Malásia|Malasia
1|asia|Cidade-Estado insular na ponta sul da Península Malaia.|Singapura|Cingapura
1|asia|Maior arquipélago do mundo, com mais de 17 mil ilhas, entre elas Java e Sumatra.|Indonésia|Indonesia
1|asia|Arquipélago com mais de 7 mil ilhas no Pacífico ocidental, incluindo Luzon e Mindanao.|Filipinas|
2|asia|Ilha em forma de gota ao sul da Índia, antigo Ceilão.|Sri Lanka|Ceilão
2|asia|País mais baixo do mundo, formado por atóis no Oceano Índico.|Maldivas|
2|asia|Maior país sem saída para o mar do mundo, na Ásia Central.|Cazaquistão|Cazaquistao
3|asia|Um dos dois únicos países duplamente sem saída para o mar, na Ásia Central.|Uzbequistão|Uzbequistao
3|asia|País da Ásia Central quase todo coberto pelo Deserto de Karakum, à beira do Mar Cáspio.|Turcomenistão|Turcomenistao
3|asia|País montanhoso da Ásia Central com o grande lago Issyk-Kul.|Quirguistão|Quirguistao
3|asia|País da Ásia Central com mais de 90% do território montanhoso, nas montanhas Pamir.|Tajiquistão|Tadjiquistão;Tajiquistao
3|asia|País do Cáucaso com litoral no Mar Negro, entre a Rússia e a Turquia.|Geórgia|Georgia
3|asia|País sem litoral no Cáucaso Menor, com o lago Sevan, de onde se avista o Monte Ararat.|Armênia|Armenia
3|asia|País do Cáucaso banhado pelo Mar Cáspio, conhecido como "terra do fogo".|Azerbaijão|Azerbaijao
2|asia|Ocupa a metade oriental de uma ilha do Sudeste Asiático e tem o português como língua oficial.|Timor-Leste|Timor Leste;Timor
3|asia|Pequeno sultanato no norte de Bornéu, dividido em duas partes pela Malásia.|Brunei|
1|africa|Cortado pelo rio Nilo, ocupa o nordeste da África e a Península do Sinai.|Egito|Egipto
1|africa|Noroeste da África, separado da Espanha pelo Estreito de Gibraltar, com a cordilheira do Atlas.|Marrocos|
2|africa|Maior país da África em área, com grande parte coberta pelo Saara.|Argélia|Argelia
3|africa|País mais setentrional da África, entre a Argélia e a Líbia.|Tunísia|Tunisia
2|africa|País do norte da África quase todo desértico, entre o Egito e a Tunísia.|Líbia|Libia
3|africa|País onde os Nilos Azul e Branco se encontram, ao sul do Egito.|Sudão|Sudao
3|africa|País mais jovem da África (2011), sem litoral, com o grande pântano do Sudd.|Sudão do Sul|Sudao do Sul
2|africa|País sem litoral mais populoso do mundo, no Chifre da África, onde nasce o Nilo Azul (lago Tana).|Etiópia|Etiopia
3|africa|Tem o litoral mais extenso da África continental, no Chifre da África.|Somália|Somalia
2|africa|Cortado pela Linha do Equador, tem o Vale do Rift e um monte com o mesmo nome do país.|Quênia|Quenia
1|africa|Abriga o Kilimanjaro, ponto mais alto da África, e a ilha de Zanzibar.|Tanzânia|Tanzania
3|africa|País sem litoral às margens do Lago Vitória, onde o Nilo Branco começa seu curso.|Uganda|
3|africa|O "país das mil colinas", pequeno e sem litoral na África Central.|Ruanda|Rwanda
3|africa|Pequeno país sem litoral às margens do lago Tanganica, ao sul de Ruanda.|Burundi|
2|africa|Segundo maior país da África, cortado pelo rio Congo, com uma estreita saída para o Atlântico.|República Democrática do Congo|RDC;Congo-Kinshasa;RD Congo
3|africa|País na margem oeste do rio Congo, cuja capital fica de frente para Kinshasa.|República do Congo|Congo;Congo-Brazzaville
1|africa|País lusófono do sudoeste da África, com o exclave de Cabinda.|Angola|
1|africa|País lusófono na costa leste da África, separado de Madagascar por um canal com seu nome.|Moçambique|Mocambique
1|africa|Extremo sul do continente, com o Cabo da Boa Esperança; cerca completamente outro país.|África do Sul|Africa do Sul
3|africa|País inteiramente cercado pela África do Sul, todo acima de 1.000 m de altitude.|Lesoto|Lesotho
3|africa|Pequeno reino sem litoral entre a África do Sul e Moçambique.|Essuatíni|Suazilândia;Eswatini;Essuatini
2|africa|País do sudoeste da África com o Deserto do Namibe e a Costa dos Esqueletos.|Namíbia|Namibia
3|africa|País sem litoral com o Deserto do Kalahari e o delta do Okavango.|Botsuana|Botswana
3|africa|País sem litoral que divide as Cataratas Vitória com a Zâmbia.|Zimbábue|Zimbabue;Zimbabwe
3|africa|País sem litoral onde nasce o rio Zambeze.|Zâmbia|Zambia
3|africa|País estreito e sem litoral, que se estende ao longo de um grande lago com seu nome.|Malawi|Malaui;Malavi
1|africa|Quarta maior ilha do mundo, no Oceano Índico, lar dos lêmures.|Madagascar|Madagáscar
2|africa|País mais populoso da África, cortado pelo rio Níger.|Nigéria|Nigeria
3|africa|País da costa ocidental africana com o lago Volta, um dos maiores reservatórios artificiais do mundo.|Gana|Ghana
2|africa|Tem o ponto mais ocidental da África continental e quase cerca um país vizinho.|Senegal|
2|africa|Menor país da África continental, uma faixa ao longo de um rio, cercada pelo Senegal.|Gâmbia|Gambia
3|africa|País sem litoral do Sahel cortado pelo rio Níger, onde fica Tombuctu.|Mali|
3|africa|País sem litoral do Saara, com os montes Aïr, a leste do Mali.|Níger|Niger
3|africa|País sem litoral com um lago de mesmo nome que encolheu muito nas últimas décadas.|Chade|Chad
3|africa|País do noroeste da África onde fica o "Olho do Saara" (Estrutura de Richat).|Mauritânia|Mauritania
3|africa|Chamado de "África em miniatura", tem um monte vulcânico com o mesmo nome do país.|Camarões|Camaroes
2|africa|País lusófono da África Ocidental com o arquipélago dos Bijagós.|Guiné-Bissau|Guine-Bissau;Guine Bissau
1|africa|Arquipélago lusófono e vulcânico no Atlântico, a oeste do Senegal.|Cabo Verde|
2|africa|Pequeno arquipélago lusófono no Golfo da Guiné, cortado pela Linha do Equador.|São Tomé e Príncipe|Sao Tome e Principe
3|africa|Único país africano com o espanhol como língua oficial; inclui a ilha de Bioko.|Guiné Equatorial|Guine Equatorial
3|africa|País às margens do Mar Vermelho que se separou da Etiópia em 1993.|Eritreia|
3|africa|Pequeno país do Chifre da África com o lago Assal, ponto mais baixo da África.|Djibuti|Djibouti
2|africa|País da África Ocidental, maior produtor mundial de cacau.|Costa do Marfim|
3|africa|País da África Ocidental fundado por ex-escravizados vindos dos Estados Unidos.|Libéria|Liberia
3|africa|Ilha do Oceano Índico, a leste de Madagascar, onde viveu o dodô.|Maurício|Ilhas Maurício;Mauricio
3|africa|Arquipélago de 115 ilhas no Índico, a nordeste de Madagascar; a menor população da África.|Seicheles|Seychelles
1|oceania|País-continente com a Grande Barreira de Corais e o monólito Uluru.|Austrália|Australia
1|oceania|Formado por duas ilhas principais (Norte e Sul) no Pacífico Sul, com os Alpes do Sul.|Nova Zelândia|Nova Zelandia
2|oceania|Ocupa a metade oriental da ilha da Nova Guiné.|Papua-Nova Guiné|Papua Nova Guine
3|oceania|Arquipélago com mais de 300 ilhas no Pacífico Sul, cortado pelo meridiano de 180°.|Fiji|Fiji
3|oceania|Menor república insular do mundo, uma ilha de fosfato no Pacífico.|Nauru|
3|oceania|Único país com território nos quatro hemisférios.|Kiribati|Quiribati
`;

// Países: dif|continente|"de/do/da" + nome|capital(/variantes)|cidades-armadilha(;)|moeda(/variantes; "!" = perguntar mesmo sendo Euro)|línguas oficiais (; separa línguas, / separa variantes; "-" = não perguntar)
var PAISES_TXT = `
1|amsul|do Brasil|Brasília|Rio de Janeiro;São Paulo;Salvador|Real|Português
1|amsul|da Argentina|Buenos Aires|Córdoba;Rosário;Mendoza|Peso argentino|Espanhol/Castelhano
1|amsul|do Chile|Santiago|Valparaíso;Viña del Mar;Concepción|Peso chileno|Espanhol/Castelhano
1|amsul|do Peru|Lima|Cusco;Arequipa;Trujillo|Sol/Novo sol|Espanhol/Castelhano;Quéchua;Aimará
2|amsul|da Bolívia|Sucre/La Paz|Santa Cruz de la Sierra;Cochabamba;Potosí|Boliviano|Espanhol/Castelhano;Quéchua;Aimará;Guarani
1|amsul|do Uruguai|Montevidéu|Punta del Este;Colonia del Sacramento;Salto|Peso uruguaio|Espanhol/Castelhano
2|amsul|do Paraguai|Assunção|Ciudad del Este;Encarnación;Concepción|Guarani|Espanhol/Castelhano;Guarani
2|amsul|da Colômbia|Bogotá|Medellín;Cali;Cartagena|Peso colombiano|Espanhol/Castelhano
2|amsul|da Venezuela|Caracas|Maracaibo;Valência;Mérida|Bolívar|Espanhol/Castelhano
2|amsul|do Equador|Quito|Guayaquil;Cuenca;Manta|Dólar americano/Dólar|Espanhol/Castelhano
3|amsul|da Guiana|Georgetown|Linden;New Amsterdam;Bartica|Dólar guianense|Inglês
3|amsul|do Suriname|Paramaribo|Nieuw Nickerie;Moengo;Albina|Dólar surinamês|Holandês/Neerlandês
1|amnorte|dos Estados Unidos|Washington, D.C./Washington;Washington DC|Nova York;Los Angeles;Chicago|Dólar americano/Dólar|Inglês
1|amnorte|do Canadá|Ottawa|Toronto;Montreal;Vancouver|Dólar canadense|Inglês;Francês
1|amnorte|do México|Cidade do México/Mexico City|Guadalajara;Monterrey;Cancún|Peso mexicano|Espanhol/Castelhano
2|amnorte|de Cuba|Havana|Santiago de Cuba;Varadero;Camagüey|Peso cubano|Espanhol/Castelhano
3|amnorte|da Jamaica|Kingston|Montego Bay;Spanish Town;Ocho Rios|Dólar jamaicano|Inglês
3|amnorte|do Haiti|Porto Príncipe/Port-au-Prince|Cap-Haïtien;Gonaïves;Les Cayes|Gourde|Francês;Crioulo haitiano
2|amnorte|do Panamá|Cidade do Panamá/Panamá|Colón;David;Santiago de Veraguas|Balboa/Dólar americano;Dólar|Espanhol/Castelhano
3|amnorte|da Costa Rica|San José|Limón;Alajuela;Puntarenas|Colón costarriquenho/Colón|Espanhol/Castelhano
3|amnorte|da Guatemala|Cidade da Guatemala/Guatemala|Antigua Guatemala;Quetzaltenango;Flores|Quetzal|Espanhol/Castelhano
3|amnorte|de Honduras|Tegucigalpa|San Pedro Sula;La Ceiba;Choluteca|Lempira|Espanhol/Castelhano
3|amnorte|da Nicarágua|Manágua|León;Granada;Masaya|Córdoba|Espanhol/Castelhano
3|amnorte|da República Dominicana|Santo Domingo/São Domingos|Punta Cana;Santiago de los Caballeros;Puerto Plata|Peso dominicano|Espanhol/Castelhano
1|europa|de Portugal|Lisboa|Porto;Coimbra;Braga|Euro!|Português
1|europa|da Espanha|Madri/Madrid|Barcelona;Sevilha;Valência|Euro|Espanhol/Castelhano
1|europa|da França|Paris|Marselha;Lyon;Nice|Euro!|Francês
1|europa|da Itália|Roma|Milão;Veneza;Nápoles|Euro|Italiano
1|europa|da Alemanha|Berlim|Munique;Frankfurt;Hamburgo|Euro!|Alemão
1|europa|do Reino Unido|Londres|Manchester;Liverpool;Edimburgo|Libra esterlina/Libra|Inglês
2|europa|da Irlanda|Dublin|Cork;Galway;Belfast|Euro|Inglês;Irlandês/Gaélico irlandês
2|europa|dos Países Baixos|Amsterdã/Amsterdam|Roterdã;Haia;Utrecht|Euro|Holandês/Neerlandês
2|europa|da Bélgica|Bruxelas|Antuérpia;Bruges;Gante|Euro|Francês;Holandês/Neerlandês;Alemão
2|europa|da Suíça|Berna|Zurique;Genebra;Basileia|Franco suíço|Alemão;Francês;Italiano;Romanche
2|europa|da Áustria|Viena|Salzburgo;Innsbruck;Graz|Euro|Alemão
2|europa|da Grécia|Atenas|Tessalônica;Patras;Heraclião|Euro|Grego
2|europa|da Rússia|Moscou|São Petersburgo;Novosibirsk;Kazan|Rublo|Russo
2|europa|da Ucrânia|Kiev/Kyiv;Kiiv|Lviv;Odessa;Kharkiv|Grívnia/Hryvnia|Ucraniano
2|europa|da Polônia|Varsóvia|Cracóvia;Gdańsk;Wrocław|Zlóti/Złoty;Zloty|Polonês
2|europa|da Suécia|Estocolmo|Gotemburgo;Malmö;Uppsala|Coroa sueca|Sueco
2|europa|da Noruega|Oslo|Bergen;Trondheim;Stavanger|Coroa norueguesa|Norueguês
2|europa|da Dinamarca|Copenhague|Aarhus;Odense;Aalborg|Coroa dinamarquesa|Dinamarquês
2|europa|da Finlândia|Helsinque|Turku;Tampere;Rovaniemi|Euro|Finlandês;Sueco
3|europa|da Islândia|Reykjavík/Reykjavik|Akureyri;Húsavík;Keflavík|Coroa islandesa|Islandês
3|europa|da Hungria|Budapeste|Debrecen;Szeged;Pécs|Florim húngaro/Florim;Forint|Húngaro
3|europa|da Tchéquia|Praga|Brno;Ostrava;Plzeň|Coroa tcheca|Tcheco
3|europa|da Romênia|Bucareste|Cluj-Napoca;Timișoara;Constança|Leu romeno/Leu|Romeno
3|europa|da Bulgária|Sófia|Plovdiv;Varna;Burgas|Euro!|Búlgaro
3|europa|da Croácia|Zagreb|Split;Dubrovnik;Rijeka|Euro!|Croata
3|europa|da Sérvia|Belgrado|Novi Sad;Niš;Kragujevac|Dinar sérvio/Dinar|Sérvio
2|europa|da Turquia|Ancara|Istambul;Izmir;Antália|Lira turca|Turco
1|asia|da China|Pequim/Beijing|Xangai;Hong Kong;Cantão|Yuan/Renminbi;Iuane|Mandarim/Chinês;Chinês mandarim
1|asia|do Japão|Tóquio|Osaka;Kyoto;Hiroshima|Iene|Japonês
1|asia|da Índia|Nova Délhi/Nova Deli;Délhi|Mumbai;Calcutá;Bangalore|Rupia indiana/Rupia|-
2|asia|da Coreia do Sul|Seul|Busan;Incheon;Daegu|Won sul-coreano/Won|Coreano
3|asia|da Coreia do Norte|Pyongyang|Kaesong;Hamhung;Wonsan|Won norte-coreano|Coreano
2|asia|da Tailândia|Bangkok/Banguecoque|Phuket;Chiang Mai;Pattaya|Baht|Tailandês
2|asia|do Vietnã|Hanói|Ho Chi Minh;Da Nang;Hue|Dong|Vietnamita
2|asia|da Indonésia|Jacarta|Surabaya;Bandung;Medan|Rupia indonésia|Indonésio
2|asia|das Filipinas|Manila|Cebu;Davao;Quezon City|Peso filipino|Filipino/Tagalo;Inglês
3|asia|da Malásia|Kuala Lumpur|Putrajaya;Penang;Malaca|Ringgit|Malaio
2|asia|do Paquistão|Islamabad|Karachi;Lahore;Peshawar|Rupia paquistanesa|Urdu;Inglês
3|asia|de Bangladesh|Daca|Chittagong;Khulna;Sylhet|Taka|Bengali
2|asia|da Arábia Saudita|Riad|Jidá;Meca;Medina|Rial saudita/Riyal saudita|Árabe
2|asia|do Irã|Teerã|Isfahan;Shiraz;Mashhad|Rial iraniano|Persa/Farsi
2|asia|do Iraque|Bagdá|Basra;Mossul;Erbil|Dinar iraquiano|Árabe;Curdo
2|asia|de Israel|-||Novo shekel/Shekel;Novo shekel israelense|Hebraico;Árabe
3|asia|dos Emirados Árabes Unidos|Abu Dhabi|Dubai;Sharjah;Al Ain|Dirham dos Emirados/Dirham|Árabe
3|asia|do Catar|Doha|Al Rayyan;Al Wakrah;Lusail|Rial catariano|Árabe
3|asia|do Afeganistão|Cabul|Kandahar;Herat;Mazar-e-Sharif|Afegane|Pashto/Pachto;Dari/Persa
3|asia|do Cazaquistão|Astana|Almaty;Shymkent;Karaganda|Tenge|Cazaque;Russo
3|asia|da Mongólia|Ulan Bator/Ulaanbaatar|Erdenet;Darkhan;Choibalsan|Tugrik|Mongol
3|asia|do Nepal|Katmandu|Pokhara;Lalitpur;Bharatpur|Rupia nepalesa|Nepalês
3|asia|do Camboja|Phnom Penh|Siem Reap;Battambang;Sihanoukville|Riel|Khmer/Cambojano
1|africa|do Egito|Cairo/O Cairo|Alexandria;Luxor;Gizé|Libra egípcia|Árabe
2|africa|da África do Sul|Pretória/Cidade do Cabo;Bloemfontein|Joanesburgo;Durban;Port Elizabeth|Rand|-
2|africa|da Nigéria|Abuja|Lagos;Kano;Ibadan|Naira|Inglês
2|africa|do Quênia|Nairóbi|Mombaça;Kisumu;Nakuru|Xelim queniano|Suaíli;Inglês
2|africa|de Marrocos|Rabat|Casablanca;Marrakech;Fez|Dirham marroquino|Árabe;Berbere/Amazigh;Tamazight
2|africa|de Angola|Luanda|Benguela;Huambo;Lobito|Kwanza|Português
2|africa|de Moçambique|Maputo|Beira;Nampula;Quelimane|Metical|Português
3|africa|da Etiópia|Adis Abeba|Dire Dawa;Gondar;Mekele|Birr|Amárico
3|africa|de Gana|Acra|Kumasi;Tamale;Takoradi|Cedi|Inglês
3|africa|da Argélia|Argel|Orã;Constantina;Annaba|Dinar argelino|Árabe;Berbere/Amazigh;Tamazight
3|africa|da Tunísia|Túnis|Sfax;Sousse;Cartago|Dinar tunisiano|Árabe
3|africa|do Senegal|Dacar|Saint-Louis;Touba;Thiès|Franco CFA|Francês
3|africa|da Tanzânia|Dodoma|Dar es Salaam;Zanzibar;Arusha|Xelim tanzaniano|Suaíli;Inglês
3|africa|da Costa do Marfim|Yamoussoukro|Abidjan;Bouaké;San-Pédro|Franco CFA|Francês
3|africa|de Cabo Verde|Praia|Mindelo;Santa Maria;Assomada|Escudo cabo-verdiano|Português
3|africa|da Líbia|Trípoli|Benghazi;Misrata;Tobruk|Dinar líbio|Árabe
1|oceania|da Austrália|Camberra/Canberra|Sydney;Melbourne;Brisbane|Dólar australiano|Inglês
2|oceania|da Nova Zelândia|Wellington|Auckland;Christchurch;Queenstown|Dólar neozelandês|Inglês;Maori
3|oceania|de Fiji|Suva|Nadi;Lautoka;Labasa|Dólar fijiano|Inglês;Fijiano;Hindi fijiano
`;

// Geografia escrita à mão: dif|área|pergunta|resposta|variantes(;)|erradas(;)
var GEO2_TXT = `
1|turismo|Em que país fica o Taj Mahal?|Índia||Paquistão;Bangladesh;Irã;Nepal;Sri Lanka
1|turismo|Em que país fica Machu Picchu?|Peru||Bolívia;Equador;Chile;Colômbia;México
1|turismo|Em que país fica o Coliseu?|Itália||Grécia;Espanha;França;Turquia;Portugal
1|turismo|Em que país fica a Torre Eiffel?|França||Bélgica;Itália;Suíça;Alemanha;Espanha
1|turismo|Em que país fica o Cristo Redentor?|Brasil||Portugal;Argentina;Peru;México;Colômbia
1|turismo|Em que país ficam as Pirâmides de Gizé?|Egito||Sudão;Marrocos;Jordânia;Arábia Saudita;Líbia
1|turismo|Em que país fica a Estátua da Liberdade?|Estados Unidos|EUA|Canadá;França;Reino Unido;México;Austrália
1|turismo|Em que país fica a Grande Muralha?|China||Mongólia;Japão;Coreia do Sul;Vietnã;Índia
1|turismo|Em que país fica a Ópera de Sydney?|Austrália||Nova Zelândia;Reino Unido;Canadá;África do Sul;Estados Unidos
1|turismo|Em que país fica o Big Ben?|Reino Unido|Inglaterra|Irlanda;França;Estados Unidos;Austrália;Canadá
2|turismo|Em que país fica Petra, a cidade esculpida na rocha?|Jordânia||Egito;Israel;Síria;Líbano;Arábia Saudita
2|turismo|Em que país fica o templo de Angkor Wat?|Camboja||Tailândia;Vietnã;Laos;Mianmar;Indonésia
2|turismo|Em que país fica Chichén Itzá?|México||Guatemala;Peru;Honduras;Belize;Colômbia
2|turismo|Em que país fica a Acrópole?|Grécia||Itália;Turquia;Chipre;Egito;Macedônia do Norte
2|turismo|Em que país fica a Sagrada Família, de Gaudí?|Espanha||Portugal;Itália;França;México;Argentina
2|turismo|Em que país fica o Burj Khalifa, o prédio mais alto do mundo?|Emirados Árabes Unidos|Emirados;EAU|Catar;Arábia Saudita;Kuwait;Omã;Bahrein
2|turismo|Em que país fica o Monte Fuji?|Japão||China;Coreia do Sul;Taiwan;Filipinas;Indonésia
2|turismo|Em que país ficam os moais da Ilha de Páscoa?|Chile||Peru;Nova Zelândia;Equador;Fiji;Polinésia Francesa
2|turismo|Em que país fica a Alhambra?|Espanha||Marrocos;Portugal;Turquia;Itália;Tunísia
2|turismo|Em que país fica o Kremlin?|Rússia||Ucrânia;Polônia;Belarus;Cazaquistão;Romênia
2|turismo|Em que país fica a Hagia Sophia (Santa Sofia)?|Turquia||Grécia;Itália;Rússia;Bulgária;Egito
2|turismo|Em que país fica Stonehenge?|Reino Unido|Inglaterra|Irlanda;França;Noruega;Dinamarca;Islândia
2|turismo|Em que país fica a Torre de Pisa?|Itália||França;Espanha;Grécia;Portugal;Croácia
2|turismo|Em que país fica a Grande Barreira de Corais?|Austrália||Indonésia;Filipinas;Nova Zelândia;Fiji;Papua-Nova Guiné
2|turismo|Em que país fica o Portão de Brandemburgo?|Alemanha||Áustria;Polônia;Tchéquia;Países Baixos;Dinamarca
3|turismo|Em que país fica o templo de Borobudur?|Indonésia||Camboja;Tailândia;Índia;Malásia;Mianmar
3|turismo|Em que país fica o castelo de Neuschwanstein?|Alemanha||Áustria;Suíça;França;Hungria;Tchéquia
3|turismo|Em que país fica a Torre de Belém?|Portugal||Espanha;Brasil;Israel;Itália;Marrocos
3|turismo|Em que país fica a Mesquita Azul (Mesquita do Sultão Ahmed)?|Turquia||Irã;Egito;Marrocos;Arábia Saudita;Iraque
3|turismo|Em que país fica o Monte Kilimanjaro?|Tanzânia||Quênia;Uganda;Etiópia;Ruanda;Moçambique
3|turismo|Em que país fica Teotihuacán, com as Pirâmides do Sol e da Lua?|México||Peru;Guatemala;Bolívia;Honduras;Egito
3|turismo|Em que país ficam as Torres Petronas?|Malásia||Singapura;Indonésia;Tailândia;Filipinas;Vietnã
3|turismo|Em que país fica o Atomium?|Bélgica||Países Baixos;França;Luxemburgo;Alemanha;Suíça
3|turismo|Em que país fica a Cidade Proibida?|China||Japão;Coreia do Norte;Vietnã;Mongólia;Tailândia
3|turismo|Em que país fica o Mont Saint-Michel?|França||Bélgica;Reino Unido;Espanha;Itália;Irlanda
3|turismo|Em que país fica o Lago Baikal, o lago mais profundo do mundo?|Rússia||Mongólia;Cazaquistão;China;Canadá;Finlândia
1|clima|Qual é o clima predominante na maior parte da Amazônia?|Equatorial|Clima equatorial|Tropical;Semiárido;Subtropical;Temperado;Desértico
1|clima|Qual é o clima do Sertão nordestino?|Semiárido|Clima semiárido|Equatorial;Tropical úmido;Subtropical;Temperado;Polar
1|clima|Qual é o clima predominante no Saara?|Desértico|Árido;Clima desértico|Mediterrâneo;Semiárido;Tropical;Equatorial;Temperado
2|clima|Qual é o clima predominante na Região Sul do Brasil?|Subtropical|Clima subtropical|Equatorial;Semiárido;Tropical;Temperado oceânico;Polar
2|clima|Que clima tem verões quentes e secos e invernos amenos e chuvosos, como no sul da Itália e da Grécia?|Mediterrâneo|Clima mediterrâneo|Tropical;Subtropical;Temperado continental;Equatorial;Semiárido
2|clima|Qual é o clima da Groenlândia e da Antártida?|Polar|Clima polar;Glacial|Temperado;Frio de montanha;Desértico;Subártico;Mediterrâneo
2|clima|Que clima da Índia e do Sudeste Asiático é marcado por ventos que trazem chuvas fortes no verão?|Clima de monções|Monções;Tropical de monções|Mediterrâneo;Semiárido;Polar;Temperado oceânico;Equatorial
2|clima|Qual é o clima predominante no Brasil Central (Cerrado)?|Tropical|Tropical típico;Tropical semiúmido;Clima tropical|Equatorial;Semiárido;Subtropical;Temperado;Polar
3|clima|Que clima tem invernos amenos, verões frescos e chuva o ano todo, como no Reino Unido?|Temperado oceânico|Oceânico;Temperado marítimo|Mediterrâneo;Continental;Subtropical;Polar;Semiárido
3|clima|Qual é o clima predominante no litoral leste do Brasil, entre a Bahia e São Paulo?|Tropical litorâneo|Tropical úmido;Tropical atlântico|Equatorial;Semiárido;Subtropical;Temperado;Desértico
3|clima|Qual é o clima predominante na Sibéria?|Frio continental|Subártico;Temperado continental frio;Continental frio|Polar;Mediterrâneo;Temperado oceânico;Semiárido;Equatorial
3|clima|Qual clima ocorre em grandes altitudes, como nos Andes e no Himalaia?|Frio de montanha|Clima de montanha;Montanhoso;Clima de altitude|Polar;Temperado oceânico;Mediterrâneo;Subtropical;Semiárido
1|vegetacao|Qual é a vegetação típica do Sertão nordestino, com plantas adaptadas à seca?|Caatinga||Cerrado;Pampa;Mata Atlântica;Pantanal;Mata de Araucárias
1|vegetacao|Qual vegetação do Brasil Central tem árvores baixas e retorcidas e casca grossa?|Cerrado||Caatinga;Pampa;Mata Atlântica;Floresta Amazônica;Mangue
2|vegetacao|Que vegetação cobre a Sibéria e o norte do Canadá, com coníferas como pinheiros?|Taiga|Floresta boreal;Floresta de coníferas|Tundra;Savana;Estepe;Floresta tropical;Pradaria
2|vegetacao|Que vegetação rasteira, com musgos e liquens, cresce nas regiões árticas?|Tundra||Taiga;Estepe;Savana;Pradaria;Caatinga
2|vegetacao|Que vegetação de gramíneas com árvores esparsas domina o leste da África?|Savana||Tundra;Taiga;Floresta temperada;Maquis;Floresta equatorial
2|vegetacao|Que vegetação de campos domina o extremo sul do Brasil?|Pampa|Campos sulinos;Campanha gaúcha|Cerrado;Caatinga;Mata de Araucárias;Pantanal;Mangue
2|vegetacao|Que vegetação cresce em áreas alagadas na foz de rios, com raízes aéreas?|Manguezal|Mangue|Restinga;Caatinga;Cerrado;Pampa;Mata dos Cocais
3|vegetacao|Que vegetação de arbustos baixos é típica do clima mediterrâneo?|Maquis|Garrigue;Vegetação mediterrânea|Tundra;Taiga;Savana;Pradaria;Floresta equatorial
3|vegetacao|Que vegetação de gramíneas baixas, em clima semiárido, domina a Mongólia e o Cazaquistão?|Estepe|Estepes|Taiga;Tundra;Savana;Floresta temperada;Maquis
3|vegetacao|Que vegetação de gramíneas altas cobre o centro dos EUA e os Pampas argentinos?|Pradaria|Pradarias|Taiga;Tundra;Maquis;Floresta boreal;Caatinga
3|vegetacao|Qual vegetação do sul do Brasil tem como árvore símbolo o pinheiro-do-paraná?|Mata de Araucárias|Floresta de Araucárias;Mata dos Pinhais|Mata Atlântica;Pampa;Cerrado;Caatinga;Mata dos Cocais
3|vegetacao|Que vegetação de transição, entre Amazônia e Caatinga, tem babaçu e carnaúba?|Mata dos Cocais|Cocais|Mata de Araucárias;Pantanal;Restinga;Cerrado;Pampa
1|peninsula|Em qual península ficam Portugal e Espanha?|Península Ibérica|Ibérica|Península Itálica;Península Balcânica;Península Escandinava;Península da Anatólia;Península da Jutlândia
1|peninsula|Em qual península ficam Noruega e Suécia?|Península Escandinava|Escandinava;Escandinávia|Península Ibérica;Península da Jutlândia;Península Balcânica;Península de Kola;Península Itálica
2|peninsula|Qual península é dividida entre duas Coreias?|Península Coreana|Coreana|Península da Indochina;Península Malaia;Península de Kamchatka;Península Arábica;Península de Shandong
2|peninsula|Qual é a maior península do mundo, onde fica a Arábia Saudita?|Península Arábica|Arábica;Arábia|Península do Indostão;Península da Anatólia;Península do Sinai;Península Ibérica;Península de Kamchatka
2|peninsula|Em qual país fica a Península de Yucatán?|México||Guatemala;Cuba;Honduras;Belize;Colômbia
2|peninsula|Em qual península fica a maior parte da Dinamarca?|Península da Jutlândia|Jutlândia|Península Escandinava;Península Ibérica;Península de Kola;Península Balcânica;Península Itálica
2|peninsula|A Península da Flórida pertence a qual país?|Estados Unidos|EUA|México;Cuba;Bahamas;Canadá;Reino Unido
2|peninsula|Qual península é disputada por Rússia e Ucrânia desde 2014?|Crimeia|Península da Crimeia|Kamchatka;Kola;Jutlândia;Anatólia;Peloponeso
2|peninsula|Qual península forma quase toda a Turquia asiática?|Anatólia|Península da Anatólia;Ásia Menor|Península Arábica;Península Balcânica;Península do Sinai;Península Itálica;Crimeia
3|peninsula|Em qual península ficam Grécia, Bulgária, Sérvia e Albânia?|Península Balcânica|Bálcãs;Balcânica|Península Itálica;Península da Anatólia;Península Ibérica;Península do Peloponeso;Crimeia
3|peninsula|A península do Sinai pertence a qual país?|Egito||Israel;Jordânia;Arábia Saudita;Sudão;Líbia
3|peninsula|A Península de Kamchatka, cheia de vulcões, pertence a qual país?|Rússia||Japão;China;Canadá;Estados Unidos;Coreia do Norte
3|peninsula|Qual península reúne Vietnã, Laos, Camboja e Tailândia?|Península da Indochina|Indochina|Península Malaia;Península Coreana;Península do Indostão;Península Arábica;Península de Kamchatka
3|peninsula|A Península Valdés, famosa pelas baleias, fica em qual país?|Argentina||Chile;Uruguai;Brasil;Peru;África do Sul
3|peninsula|Em qual península fica a Grécia continental do sul, com Esparta e Corinto?|Península do Peloponeso|Peloponeso|Península Balcânica;Península da Anatólia;Península Itálica;Península Ibérica;Crimeia
1|fronteira|Qual destes países NÃO faz fronteira com o Brasil?|Chile||Argentina;Uruguai;Paraguai;Bolívia;Peru
1|fronteira|Qual destes países NÃO faz fronteira com o Brasil?|Equador||Colômbia;Venezuela;Guiana;Suriname;Peru
2|fronteira|Com qual país o Brasil tem a maior fronteira terrestre?|Bolívia||Peru;Argentina;Venezuela;Colômbia;Paraguai
2|fronteira|Quais são os únicos dois países da América do Sul que não fazem fronteira com o Brasil?|Chile e Equador||Chile e Argentina;Equador e Peru;Uruguai e Chile;Equador e Colômbia;Suriname e Chile
2|fronteira|Qual país faz fronteira com Portugal?|Espanha||França;Marrocos;Itália;Andorra;Brasil
2|fronteira|Qual país faz fronteira com os Estados Unidos ao sul?|México||Cuba;Guatemala;Canadá;Belize;Bahamas
2|fronteira|Qual destes países faz fronteira com a França?|Espanha||Portugal;Áustria;Países Baixos;Dinamarca;Polônia
2|fronteira|Qual destes países faz fronteira com a Rússia?|China||Índia;Turquia;Irã;Japão;Alemanha
3|fronteira|Qual destes países faz fronteira com Israel?|Jordânia||Iraque;Irã;Arábia Saudita;Turquia;Chipre
3|fronteira|Qual destes países NÃO faz fronteira com a Alemanha?|Itália||França;Polônia;Áustria;Suíça;Dinamarca
3|fronteira|Qual país é cercado totalmente pela África do Sul?|Lesoto||Essuatíni;Botsuana;Namíbia;Zimbábue;Moçambique
3|fronteira|Qual país é cercado totalmente pela Itália, além do Vaticano?|San Marino||Mônaco;Liechtenstein;Andorra;Malta;Luxemburgo
3|fronteira|Qual destes países faz fronteira com o Afeganistão?|Paquistão||Índia;Iraque;Turquia;Arábia Saudita;Cazaquistão
3|fronteira|Qual destes países NÃO faz fronteira com a China?|Tailândia||Vietnã;Laos;Mianmar;Índia;Mongólia
1|bloco|Qual destes países é membro pleno do Mercosul?|Paraguai||Chile;Colômbia;Peru;México;Equador
1|bloco|Qual bloco econômico reúne Brasil, Argentina, Paraguai e Uruguai?|Mercosul|Mercado Comum do Sul|União Europeia;Nafta;ASEAN;Comunidade Andina;APEC
2|bloco|Qual destes países NÃO faz parte do BRICS?|México||Brasil;Rússia;Índia;China;África do Sul
2|bloco|Qual destes países NÃO faz parte da União Europeia?|Noruega||França;Alemanha;Portugal;Suécia;Polônia
2|bloco|Qual destes países NÃO faz parte da União Europeia?|Suíça||Áustria;Itália;Espanha;Irlanda;Finlândia
2|bloco|Qual país saiu da União Europeia em 2020 (Brexit)?|Reino Unido||Noruega;Suíça;Grécia;Dinamarca;Irlanda
2|bloco|Qual acordo comercial reúne Estados Unidos, México e Canadá?|USMCA|T-MEC;Nafta;CUSMA|Mercosul;ASEAN;APEC;Comunidade Andina;União Europeia
2|bloco|Qual destes países faz parte da ASEAN?|Vietnã||Índia;China;Japão;Coreia do Sul;Austrália
3|bloco|Qual destes países NÃO faz parte da ASEAN?|Índia||Indonésia;Malásia;Tailândia;Filipinas;Singapura
3|bloco|Qual destes países NÃO faz parte do G7?|China||Japão;Canadá;Itália;Alemanha;França
3|bloco|Qual destes países faz parte da Comunidade Andina?|Equador||Chile;Venezuela;Argentina;Brasil;Uruguai
3|bloco|Qual organização reúne grandes países exportadores de petróleo?|OPEP|Opep|OMC;OCDE;ASEAN;Mercosul;Otan
3|bloco|Qual organização reúne os países de língua portuguesa?|CPLP|Comunidade dos Países de Língua Portuguesa|Mercosul;OEA;Commonwealth;Francofonia;União Latina
3|bloco|Qual destes países faz parte da União Europeia mas NÃO usa o euro?|Suécia||França;Itália;Espanha;Portugal;Croácia
1|oceano|Qual oceano banha o litoral do Brasil?|Atlântico|Oceano Atlântico|Pacífico;Índico;Ártico;Antártico;Mar do Caribe
1|oceano|Qual é o maior oceano do mundo?|Pacífico|Oceano Pacífico|Atlântico;Índico;Ártico;Antártico;Mar Mediterrâneo
2|oceano|Qual é o menor oceano do mundo?|Ártico|Oceano Ártico;Glacial Ártico|Índico;Antártico;Atlântico;Pacífico;Mar do Norte
2|oceano|Em qual oceano fica Madagascar?|Índico|Oceano Índico|Atlântico;Pacífico;Ártico;Antártico;Mar Vermelho
2|oceano|Em qual oceano fica o Havaí?|Pacífico|Oceano Pacífico|Atlântico;Índico;Ártico;Antártico;Mar do Caribe
2|oceano|Em qual oceano fica a Fossa das Marianas, o ponto mais profundo do planeta?|Pacífico|Oceano Pacífico|Atlântico;Índico;Ártico;Antártico;Mar das Filipinas
2|oceano|Quais oceanos o Canal do Panamá liga?|Atlântico e Pacífico|Pacífico e Atlântico|Atlântico e Índico;Pacífico e Índico;Ártico e Atlântico;Pacífico e Ártico;Índico e Antártico
2|oceano|Qual oceano banha a costa do Chile?|Pacífico|Oceano Pacífico|Atlântico;Índico;Antártico;Ártico;Mar do Caribe
2|oceano|Em qual oceano ficam as Maldivas?|Índico|Oceano Índico|Pacífico;Atlântico;Ártico;Antártico;Mar Arábico
3|oceano|Qual oceano circunda a Antártida?|Antártico|Oceano Antártico;Austral;Oceano Austral|Ártico;Pacífico;Índico;Atlântico;Mar de Weddell
3|oceano|O Estreito de Bering liga o Pacífico a qual oceano?|Ártico|Oceano Ártico|Atlântico;Índico;Antártico;Mar do Japão;Mar Mediterrâneo
3|oceano|O Estreito de Gibraltar liga o Atlântico a qual mar?|Mediterrâneo|Mar Mediterrâneo|Mar Vermelho;Mar Negro;Mar do Norte;Mar Báltico;Mar Cáspio
3|oceano|O Estreito de Magalhães liga quais oceanos?|Atlântico e Pacífico|Pacífico e Atlântico|Atlântico e Índico;Pacífico e Índico;Atlântico e Ártico;Índico e Antártico;Pacífico e Ártico
3|oceano|Qual oceano banha a costa oeste da Austrália?|Índico|Oceano Índico|Pacífico;Atlântico;Antártico;Ártico;Mar da Tasmânia
3|oceano|Qual oceano banha a costa da Somália?|Índico|Oceano Índico|Atlântico;Pacífico;Mediterrâneo;Ártico;Mar Cáspio
`;

// Gentílicos (pegadinhas de moeda e língua): país|adjetivo|pegadinha de língua (quando o adjetivo já é a língua certa)
var GENTILICOS_TXT = `
Brasil|brasileiro
Argentina|argentino
Chile|chileno
Peru|peruano
Bolívia|boliviano|Boliviano
Uruguai|uruguaio
Paraguai|paraguaio
Colômbia|colombiano
Venezuela|venezuelano
Equador|equatoriano
Guiana|guianês
Suriname|surinamês
Estados Unidos|estadunidense|Americano
Canadá|canadense
México|mexicano
Cuba|cubano
Jamaica|jamaicano
Haiti|haitiano
Panamá|panamenho
Costa Rica|costarriquenho
Guatemala|guatemalteco
Honduras|hondurenho
Nicarágua|nicaraguense
República Dominicana|dominicano
Portugal|português|Lusitano
Espanha|espanhol|Hispânico
França|francês|Gaulês
Itália|italiano|Latino
Alemanha|alemão|Germânico
Reino Unido|britânico
Irlanda|irlandês|Celta
Países Baixos|neerlandês|Flamengo
Bélgica|belga
Suíça|suíço
Áustria|austríaco
Grécia|grego|Helênico
Rússia|russo|Eslavo
Ucrânia|ucraniano|Rutênio
Polônia|polonês|Polaco
Suécia|sueco|Escandinavo
Noruega|norueguês|Nórdico
Dinamarca|dinamarquês|Escandinavo
Finlândia|finlandês|Lapão
Islândia|islandês|Nórdico
Hungria|húngaro|Magiar-eslavo
Tchéquia|tcheco|Boêmio
Romênia|romeno|Moldávio
Bulgária|búlgaro|Macedônio
Croácia|croata|Dálmata
Sérvia|sérvio|Iugoslavo
Turquia|turco|Otomano
China|chinês|Pequinês
Japão|japonês|Nipônico
Índia|indiano
Coreia do Sul|sul-coreano
Coreia do Norte|norte-coreano
Tailândia|tailandês|Siamês
Vietnã|vietnamita|Anamita
Indonésia|indonésio|Javanês
Filipinas|filipino|Filipinês
Malásia|malaio|Malásio
Paquistão|paquistanês
Bangladesh|bangladês
Arábia Saudita|saudita
Irã|iraniano
Iraque|iraquiano
Israel|israelense
Emirados Árabes Unidos|emiradense
Catar|catariano
Afeganistão|afegão
Cazaquistão|cazaque|Cazaquistanês
Mongólia|mongol|Mongolês
Nepal|nepalês|Nepali-tibetano
Camboja|cambojano|Siamês
Egito|egípcio
África do Sul|sul-africano
Nigéria|nigeriano
Quênia|queniano
Marrocos|marroquino
Angola|angolano
Moçambique|moçambicano
Etiópia|etíope
Gana|ganês
Argélia|argelino
Tunísia|tunisiano
Senegal|senegalês
Tanzânia|tanzaniano
Costa do Marfim|marfinense
Cabo Verde|cabo-verdiano
Líbia|líbio
Austrália|australiano
Nova Zelândia|neozelandês
Fiji|fijiano|Fijiense
`;
