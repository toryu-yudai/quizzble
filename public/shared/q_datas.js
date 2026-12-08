// Datas: dif|tipo(g=guerra,r=revolta/revolução,p=período,e=evento)|data|local|resposta|variantes(;)
var DATAS_TXT = `
1|p|476–1453|Europa|Idade Média|Idade Media;Medieval;Período Medieval
1|p|Séculos XIV–XVI|Itália e Europa|Renascimento|Renascença;Renascimento Cultural
2|p|1453–1789|Europa|Idade Moderna|Moderna
2|p|c. 4000 a.C.–476 d.C.|Mediterrâneo e Oriente Próximo|Idade Antiga|Antiguidade;Antiguidade Clássica
2|p|1789–hoje|Mundo|Idade Contemporânea|Contemporânea
2|p|1500–1822|Brasil|Brasil Colônia|Período Colonial;Colônia;Brasil Colonial
1|p|1822–1889|Brasil|Brasil Império|Império do Brasil;Império;Período Imperial
1|p|1889–1930|Brasil|República Velha|Primeira República;Republica Velha
1|p|1930–1945|Brasil|Era Vargas|Era Getulio;Período Vargas
1|p|1937–1945|Brasil|Estado Novo|Estado Novo de Vargas
1|p|1964–1985|Brasil|Ditadura Militar|Regime Militar;Ditadura Militar Brasileira
2|p|1831–1840|Brasil|Período Regencial|Regência;Regencias
3|p|1946–1964|Brasil|República Populista|Quarta República;Período Democrático;Republica Liberal
2|p|1985–hoje|Brasil|Nova República|Sexta República
2|p|c. 1600–1750|Europa (artes)|Barroco|Arte Barroca
1|p|Século XVIII|Europa (pensamento)|Iluminismo|Século das Luzes;Esclarecimento
1|p|1947–1991|Mundo (EUA × URSS)|Guerra Fria|
2|p|1919–1933|Alemanha|República de Weimar|Weimar
2|p|1933–1945|Alemanha|Terceiro Reich|Alemanha Nazista;Nazismo;III Reich
2|p|1837–1901|Reino Unido|Era Vitoriana|Período Vitoriano
3|p|1920–1933|Estados Unidos|Lei Seca|Proibição;Proibicionismo
2|p|1929–1939|Estados Unidos e mundo|Grande Depressão|Crise de 1929;Depressão
3|p|1603–1868|Japão|Período Edo|Xogunato Tokugawa;Era Edo;Período Tokugawa
3|p|1871–1914|Europa (sobretudo França)|Belle Époque|Belle Epoque;Bela Época
3|p|1793–1794|França|Período do Terror|Terror;O Terror;Grande Terror
2|p|1799–1815|França e Europa|Era Napoleônica|Período Napoleônico;Napoleonica
2|p|793–1066|Escandinávia e norte da Europa|Era Viking|Vikings;Era dos Vikings
2|p|Séculos XV–XVI|Portugal e Espanha|Grandes Navegações|Era dos Descobrimentos;Expansão Marítima;Descobrimentos
1|p|1580–1640|Portugal e Espanha|União Ibérica|Domínio Filipino;Dinastia Filipina
1|p|1948–1994|África do Sul|Apartheid|
2|p|1630–1654|Pernambuco, Brasil|Brasil Holandês|Invasões Holandesas;Domínio Holandês;Nova Holanda
2|p|c. 1605–1694|Serra da Barriga, Alagoas|Quilombo dos Palmares|Palmares
1|e|1347–1351|Europa|Peste Negra|Peste Bubônica;Grande Peste
1|e|1096–1291|Terra Santa (Oriente Médio)|Cruzadas|As Cruzadas
2|e|718–1492|Península Ibérica|Reconquista|Reconquista Cristã
1|e|1517|Wittenberg, Alemanha|Reforma Protestante|Reforma;Reforma Luterana
2|e|1545–1563|Trento, Itália|Concílio de Trento|Contrarreforma;Contra-Reforma
1|e|1492|Caribe, América|Chegada de Colombo à América|Descobrimento da América;Descoberta da América;Chegada de Colombo
1|e|1500|Porto Seguro, Bahia|Descobrimento do Brasil|Chegada de Cabral;Descoberta do Brasil;Chegada dos portugueses
2|e|1498|Calicute, Índia|Chegada de Vasco da Gama à Índia|Chegada de Vasco da Gama;Caminho marítimo para as Índias;Viagem de Vasco da Gama
2|e|1519–1522|Volta ao mundo|Primeira circum-navegação|Viagem de Fernão de Magalhães;Expedição de Magalhães;Circum-navegação
1|e|1494|Tordesilhas, Espanha|Tratado de Tordesilhas|Tordesilhas
1|e|4 de julho de 1776|Filadélfia, EUA|Independência dos Estados Unidos|Declaração de Independência;Independência dos EUA;Independência americana
1|r|14 de julho de 1789|Paris, França|Revolução Francesa|Queda da Bastilha;Tomada da Bastilha
1|e|7 de setembro de 1822|São Paulo, Brasil|Independência do Brasil|Grito do Ipiranga;Independência
1|e|15 de novembro de 1889|Rio de Janeiro|Proclamação da República|República;Proclamação da República do Brasil
1|e|13 de maio de 1888|Rio de Janeiro, Brasil|Abolição da Escravatura|Lei Áurea;Abolição;Fim da escravidão
1|e|1808|Salvador e Rio de Janeiro|Chegada da Família Real Portuguesa|Chegada da Família Real;Vinda da Família Real;Chegada da Corte Portuguesa;Vinda da Corte
1|r|1789|Vila Rica, Minas Gerais|Inconfidência Mineira|Conjuração Mineira
3|r|1798|Salvador, Bahia|Conjuração Baiana|Revolta dos Alfaiates;Inconfidência Baiana
1|r|1835–1845|Rio Grande do Sul|Revolução Farroupilha|Guerra dos Farrapos;Farroupilha
3|r|1835|Salvador, Bahia|Revolta dos Malês|Malês
3|r|1837–1838|Salvador, Bahia|Sabinada|
3|r|1838–1841|Maranhão|Balaiada|
2|r|1835–1840|Grão-Pará|Cabanagem|
1|g|1864–1870|Bacia do Prata (Paraguai)|Guerra do Paraguai|Guerra da Tríplice Aliança;Guerra Grande
1|g|1896–1897|Sertão da Bahia|Guerra de Canudos|Canudos
2|g|1912–1916|Paraná e Santa Catarina|Guerra do Contestado|Contestado
2|r|1904|Rio de Janeiro|Revolta da Vacina|
2|r|1910|Rio de Janeiro (Marinha)|Revolta da Chibata|
2|e|Fevereiro de 1922|São Paulo|Semana de Arte Moderna|Semana de 22;Semana de Arte Moderna de 1922
2|r|1932|São Paulo|Revolução Constitucionalista|Revolução de 1932;Revolução Constitucionalista de 1932
2|r|1930|Brasil|Revolução de 1930|
1|e|31 de março / 1º de abril de 1964|Brasil|Golpe Militar de 1964|Golpe de 1964;Golpe Militar
2|e|13 de dezembro de 1968|Brasil|AI-5|Ato Institucional nº 5;Ato Institucional Número 5;AI5
1|e|1983–1984|Brasil|Diretas Já|Diretas Ja
2|e|5 de outubro de 1988|Brasília|Promulgação da Constituição de 1988|Constituição de 1988;Constituição Cidadã
2|e|1992|Brasil|Impeachment de Collor|Caras-pintadas;Impeachment de Fernando Collor
2|e|1994|Brasil|Plano Real|Real
3|r|1645–1654|Pernambuco|Insurreição Pernambucana|Guerra da Luz Divina
3|r|1817|Pernambuco|Revolução Pernambucana|Revolução dos Padres
3|r|1824|Pernambuco e Nordeste|Confederação do Equador|
3|r|1720|Vila Rica, Minas Gerais|Revolta de Filipe dos Santos|Revolta de Vila Rica
3|g|1707–1709|Minas Gerais|Guerra dos Emboabas|Emboabas
3|g|1710–1711|Pernambuco|Guerra dos Mascates|Mascates
1|g|1914–1918|Europa e mundo|Primeira Guerra Mundial|Grande Guerra;1ª Guerra Mundial;I Guerra Mundial
1|g|1939–1945|Mundo|Segunda Guerra Mundial|2ª Guerra Mundial;II Guerra Mundial
1|g|1950–1953|Península Coreana|Guerra da Coreia|
1|g|1955–1975|Sudeste Asiático|Guerra do Vietnã|Guerra do Vietna
1|g|1337–1453|França e Inglaterra|Guerra dos Cem Anos|Cem Anos
2|g|1618–1648|Sacro Império (Europa Central)|Guerra dos Trinta Anos|Trinta Anos
2|g|1756–1763|Europa e colônias|Guerra dos Sete Anos|Sete Anos
1|g|1861–1865|Estados Unidos|Guerra de Secessão|Guerra Civil Americana;Secessão
1|g|1936–1939|Espanha|Guerra Civil Espanhola|
1|r|Outubro de 1917|Petrogrado, Rússia|Revolução Russa|Revolução de Outubro;Revolução Bolchevique
2|r|1949|China|Revolução Chinesa|Revolução Comunista Chinesa
1|r|1959|Cuba|Revolução Cubana|
2|r|1979|Irã|Revolução Iraniana|Revolução Islâmica
2|r|1910–1920|México|Revolução Mexicana|
2|r|1688|Inglaterra|Revolução Gloriosa|
2|g|1642–1651|Inglaterra|Guerra Civil Inglesa|Revolução Puritana;Revolução Inglesa
3|r|1848|Europa|Primavera dos Povos|Revoluções de 1848
3|r|1871|Paris|Comuna de Paris|
2|g|1455–1487|Inglaterra|Guerra das Duas Rosas|Guerra das Rosas
2|g|264–146 a.C.|Roma e Cartago|Guerras Púnicas|Guerra Púnica
2|g|499–449 a.C.|Grécia e Pérsia|Guerras Médicas|Guerras Greco-Persas;Guerras Persas
2|g|431–404 a.C.|Grécia (Atenas × Esparta)|Guerra do Peloponeso|Peloponeso
2|g|c. 1200 a.C. (tradição)|Ílion, Anatólia|Guerra de Troia|Troia
2|g|1803–1815|Europa|Guerras Napoleônicas|Guerras Napoleonicas
1|e|18 de junho de 1815|Bélgica|Batalha de Waterloo|Waterloo
2|g|1853–1856|Península da Crimeia|Guerra da Crimeia|Crimeia
2|g|1870–1871|França e Prússia|Guerra Franco-Prussiana|Franco-Prussiana
2|g|1839–1842|China|Primeira Guerra do Ópio|Guerra do Ópio
3|g|1899–1902|África do Sul|Segunda Guerra dos Bôeres|Guerra dos Bôeres;Guerra Anglo-Bôer
3|g|1904–1905|Manchúria e Coreia|Guerra Russo-Japonesa|
3|g|1879–1884|Chile, Peru e Bolívia|Guerra do Pacífico|Guerra do Salitre
3|g|1932–1935|Bolívia e Paraguai|Guerra do Chaco|Chaco
1|g|1982|Atlântico Sul|Guerra das Malvinas|Guerra das Falklands;Malvinas
2|g|1980–1988|Irã e Iraque|Guerra Irã-Iraque|Guerra Irã Iraque
1|g|1990–1991|Kuwait e Iraque|Guerra do Golfo|Primeira Guerra do Golfo
3|g|1979–1989|Afeganistão|Guerra Soviético-Afegã|Guerra do Afeganistão;Invasão soviética do Afeganistão
2|g|Junho de 1967|Israel e vizinhos árabes|Guerra dos Seis Dias|Seis Dias
2|g|Outubro de 1973|Israel, Egito e Síria|Guerra do Yom Kipur|Yom Kippur;Guerra do Yom Kippur
3|g|1954–1962|Argélia|Guerra da Argélia|Guerra de Independência da Argélia
3|g|1991–2001|Bálcãs (Iugoslávia)|Guerras Iugoslavas|Guerras dos Bálcãs;Guerra da Iugoslávia
2|e|1994|Ruanda|Genocídio de Ruanda|Genocídio ruandês
2|g|1775–1783|Treze Colônias (América do Norte)|Guerra de Independência dos EUA|Revolução Americana;Guerra da Independência Americana
3|g|1846–1848|México e Estados Unidos|Guerra Mexicano-Americana|Guerra México-Estados Unidos
3|g|1898|Cuba e Filipinas|Guerra Hispano-Americana|
1|e|Outubro de 1962|Cuba|Crise dos Mísseis|Crise dos Misseis de Cuba
2|e|Agosto de 1961|Berlim|Construção do Muro de Berlim|Muro de Berlim
1|e|9 de novembro de 1989|Berlim|Queda do Muro de Berlim|Queda do Muro
1|e|Dezembro de 1991|Moscou|Fim da União Soviética|Dissolução da URSS;Fim da URSS;Dissolução da União Soviética
1|e|6 e 9 de agosto de 1945|Japão|Bombas de Hiroshima e Nagasaki|Bombardeio de Hiroshima e Nagasaki;Hiroshima e Nagasaki;Bombas atômicas
1|e|7 de dezembro de 1941|Havaí|Ataque a Pearl Harbor|Pearl Harbor
1|e|6 de junho de 1944|Normandia, França|Dia D|Desembarque na Normandia
2|e|1942–1943|Margem do Volga, URSS|Batalha de Stalingrado|Stalingrado
3|e|Julho–outubro de 1940|Céus do Reino Unido|Batalha da Inglaterra|Batalha da Grã-Bretanha
2|e|28 de junho de 1914|Sarajevo|Assassinato de Francisco Ferdinando|Atentado de Sarajevo;Assassinato do arquiduque
1|e|1919|Versalhes, França|Tratado de Versalhes|Versalhes
1|e|Outubro de 1929|Nova York|Quebra da Bolsa de Nova York|Crash de 1929;Crise de 1929;Quebra da Bolsa
1|e|20 de julho de 1969|Lua|Chegada do homem à Lua|Apollo 11;Pouso na Lua;Homem na Lua
2|e|Outubro de 1957|Baikonur, Cazaquistão (URSS)|Lançamento do Sputnik|Sputnik
1|e|11 de setembro de 2001|Nova York e Washington|Atentados de 11 de Setembro|11 de setembro;Ataque às Torres Gêmeas
1|e|1453|Constantinopla|Queda de Constantinopla|Tomada de Constantinopla
1|e|476|Roma|Queda do Império Romano do Ocidente|Queda de Roma;Queda do Império Romano
2|e|Natal do ano 800|Roma|Coroação de Carlos Magno|
2|e|1215|Inglaterra|Magna Carta|Assinatura da Magna Carta
2|e|1054|Roma e Constantinopla|Cisma do Oriente|Grande Cisma;Cisma do Oriente e Ocidente
2|e|622|De Meca a Medina|Hégira|Hegira
2|e|c. 1440|Mainz, Alemanha|Invenção da prensa de Gutenberg|Prensa de Gutenberg;Invenção da imprensa;Imprensa
2|e|1814–1815|Viena|Congresso de Viena|
2|e|1884–1885|Berlim|Conferência de Berlim|Partilha da África
3|e|Fevereiro de 1945|Yalta, Crimeia|Conferência de Yalta|Yalta;Ialta
2|e|1945|São Francisco, EUA|Fundação da ONU|Criação da ONU;ONU
2|e|1948|Palestina|Criação do Estado de Israel|Fundação de Israel;Independência de Israel
2|e|1947|Subcontinente indiano|Independência da Índia|Partição da Índia
3|e|1955|Bandung, Indonésia|Conferência de Bandung|Bandung
2|e|1966–1976|China|Revolução Cultural|Grande Revolução Cultural Proletária
3|e|1958–1962|China|Grande Salto Adiante|Grande Salto para a Frente
3|e|1934–1935|China|Longa Marcha|
2|e|Junho de 1989|Pequim|Massacre da Praça da Paz Celestial|Tiananmen;Praça Tiananmen;Massacre da Paz Celestial
2|e|1868|Japão|Restauração Meiji|Era Meiji;Revolução Meiji
1|e|1986|Pripyat, Ucrânia (URSS)|Acidente de Chernobyl|Chernobyl;Tchernobil
1|e|79 d.C.|Pompeia, Itália|Erupção do Vesúvio|Vesúvio;Destruição de Pompeia
2|e|1º de novembro de 1755|Lisboa|Terremoto de Lisboa|Sismo de Lisboa;Grande Terremoto de Lisboa
3|e|1666|Londres|Grande Incêndio de Londres|Incêndio de Londres
1|e|Abril de 1912|Atlântico Norte|Naufrágio do Titanic|Titanic
1|e|1918–1920|Mundo|Gripe Espanhola|Pandemia de gripe de 1918
2|e|1994|África do Sul|Fim do Apartheid|Primeiras eleições multirraciais;Eleição de Mandela
2|e|1954–1968|Estados Unidos|Movimento pelos Direitos Civis|Direitos Civis;Movimento dos Direitos Civis
3|e|1992|Maastricht, Países Baixos|Tratado de Maastricht|Maastricht;Criação da União Europeia
2|e|2008|Estados Unidos e mundo|Crise financeira de 2008|Crise do subprime;Crise de 2008
2|r|2010–2012|Norte da África e Oriente Médio|Primavera Árabe|
1|e|2020–2023|Mundo|Pandemia de Covid-19|Covid;Covid-19;Pandemia de Covid;Pandemia do coronavírus
3|r|1381|Inglaterra|Revolta dos Camponeses|Revolta Camponesa de 1381
3|r|1358|Norte da França|Jacquerie|Jacqueries
3|e|24 de agosto de 1572|Paris|Massacre da Noite de São Bartolomeu|Noite de São Bartolomeu;São Bartolomeu
2|e|1588|Canal da Mancha|Derrota da Invencível Armada|Invencível Armada;Armada Invencível
3|e|1º de dezembro de 1640|Lisboa|Restauração da Independência de Portugal|Restauração;Restauração Portuguesa
3|e|1385|Portugal|Batalha de Aljubarrota|Aljubarrota
1|r|25 de abril de 1974|Lisboa|Revolução dos Cravos|Cravos
3|g|1961–1974|Angola, Moçambique e Guiné|Guerra Colonial Portuguesa|Guerra do Ultramar;Guerra Colonial
3|e|1532–1533|Cajamarca e Cusco, Peru|Conquista do Império Inca|Conquista do Peru;Queda do Império Inca
2|e|1519–1521|Tenochtitlán, México|Conquista do Império Asteca|Conquista do México;Queda do Império Asteca
2|r|1791–1804|São Domingos (Caribe)|Revolução Haitiana|Independência do Haiti
3|g|1810–1825|América espanhola|Guerras de independência hispano-americanas|Independência da América Espanhola;Guerras de independência da América Espanhola
3|e|Agosto de 1914|Istmo do Panamá|Inauguração do Canal do Panamá|Canal do Panamá
3|e|1869|Egito|Inauguração do Canal de Suez|Canal de Suez
3|e|1956|Canal de Suez, Egito|Crise de Suez|Crise do Canal de Suez
3|r|1956|Hungria|Revolução Húngara|Revolta Húngara;Levante Húngaro
2|e|1968|Tchecoslováquia|Primavera de Praga|
2|r|Maio de 1968|Paris|Maio de 68|Maio de 1968
3|r|Novembro de 1989|Tchecoslováquia|Revolução de Veludo|
2|e|c. 2560 a.C.|Gizé, Egito|Construção da Grande Pirâmide|Pirâmide de Quéops;Grande Pirâmide de Gizé;Construção da Pirâmide de Quéops
3|e|c. 1000|Terra Nova, Canadá|Chegada dos vikings à América|Viagem de Leif Erikson;Vikings na América
3|e|c. 10000 a.C.|Crescente Fértil|Revolução Neolítica|Revolução Agrícola;Neolítico
3|e|c. 3200 a.C.|Mesopotâmia|Invenção da escrita|Escrita cuneiforme;Surgimento da escrita
1|e|1760–1840|Inglaterra|Revolução Industrial|Primeira Revolução Industrial
2|e|1066|Hastings, Inglaterra|Conquista Normanda|Batalha de Hastings;Invasão normanda
3|e|1948–1952|Europa Ocidental|Plano Marshall|
2|e|1949|Washington|Criação da OTAN|Fundação da OTAN;OTAN;NATO
3|e|1955|Varsóvia|Pacto de Varsóvia|
3|e|1948–1949|Berlim|Bloqueio de Berlim|
3|e|Agosto de 1963|Washington|Marcha sobre Washington|Eu tenho um sonho
3|e|1865|Estados Unidos|Abolição da escravidão nos EUA|13ª Emenda;Décima Terceira Emenda
1|e|3 de outubro de 1990|Alemanha|Reunificação da Alemanha|Reunificação Alemã
2|e|1871|Versalhes|Unificação da Alemanha|Unificação Alemã;Proclamação do Império Alemão
2|e|1859–1871|Península Itálica|Unificação Italiana|Risorgimento;Unificação da Itália
3|e|8 de maio de 1945|Europa|Dia da Vitória na Europa|Dia da Vitória;Fim da Segunda Guerra na Europa;Dia V
2|e|11 de novembro de 1918|Compiègne, França|Armistício da Primeira Guerra|Armistício de Compiègne;Fim da Primeira Guerra;Armistício
3|e|Fevereiro–dezembro de 1916|Verdun, França|Batalha de Verdun|Verdun
3|e|Junho de 1942|Oceano Pacífico|Batalha de Midway|Midway
3|e|Fevereiro de 1933|Berlim|Incêndio do Reichstag|
3|e|Novembro de 1938|Alemanha e Áustria|Noite dos Cristais|Kristallnacht
1|e|1933–1945|Europa sob domínio nazista|Holocausto|Shoá;Shoah
`;
