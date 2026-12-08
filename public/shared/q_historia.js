// História: dif|grupo|pergunta|resposta|variantes (;)
var HISTORIA_TXT = `
1|br|Quem foi o primeiro imperador do Brasil (1822–1831)?|Dom Pedro I|Pedro I;D. Pedro I
1|br|Quem foi o imperador do Brasil de 1840 a 1889?|Dom Pedro II|Pedro II;D. Pedro II
1|br|Quem foi o primeiro presidente do Brasil (1889–1891)?|Deodoro da Fonseca|Marechal Deodoro;Deodoro;Manuel Deodoro da Fonseca
2|br|Quem foi o presidente do Brasil de 1891 a 1894, chamado "Marechal de Ferro"?|Floriano Peixoto|Floriano;Marechal Floriano
2|br|Quem foi o primeiro presidente civil do Brasil (1894–1898)?|Prudente de Morais|Prudente de Moraes;Prudente
3|br|Quem presidiu o Brasil de 1898 a 1902 e criou a "política dos governadores"?|Campos Sales|Manuel Ferraz de Campos Sales;Campos Salles
3|br|Quem presidia o Brasil durante a Revolta da Vacina (1904)?|Rodrigues Alves|Francisco de Paula Rodrigues Alves
3|br|Quem foi o presidente do Brasil de 1906 a 1909, morto no cargo?|Afonso Pena|Affonso Penna;Afonso Augusto Moreira Pena
3|br|Quem presidia o Brasil durante a Revolta da Chibata (1910)?|Hermes da Fonseca|Marechal Hermes
2|br|Qual presidente do Brasil foi deposto pela Revolução de 1930?|Washington Luís|Washington Luiz
1|br|Quem governou o Brasil de 1930 a 1945, incluindo o Estado Novo?|Getúlio Vargas|Getulio;Vargas
3|br|Quem foi o presidente do Brasil de 1946 a 1951?|Eurico Gaspar Dutra|Dutra;Eurico Dutra
1|br|Qual presidente do Brasil construiu Brasília (governo 1956–1961)?|Juscelino Kubitschek|JK;Juscelino
2|br|Qual presidente do Brasil renunciou em 1961, após cerca de sete meses no cargo?|Jânio Quadros|Janio
2|br|Qual presidente do Brasil foi deposto pelo golpe de 1964?|João Goulart|Jango
2|br|Quem foi o primeiro presidente do regime militar brasileiro (1964–1967)?|Castelo Branco|Humberto de Alencar Castelo Branco;Humberto Castelo Branco
2|br|Qual presidente do Brasil decretou o AI-5 em 1968?|Costa e Silva|Artur da Costa e Silva
3|br|Quem presidiu o Brasil de 1969 a 1974, no período do "milagre econômico"?|Emílio Garrastazu Médici|Médici;Emilio Medici
3|br|Qual presidente do Brasil (1974–1979) prometeu uma abertura "lenta, gradual e segura"?|Ernesto Geisel|Geisel
2|br|Quem foi o último presidente do regime militar brasileiro (1979–1985)?|João Figueiredo|Figueiredo;João Baptista Figueiredo
2|br|Qual presidente foi eleito indiretamente em 1985, mas morreu antes de tomar posse?|Tancredo Neves|Tancredo
1|br|Quem assumiu a presidência do Brasil em 1985, após a morte de Tancredo Neves?|José Sarney|Sarney
1|br|Qual presidente do Brasil, eleito em 1989, sofreu impeachment em 1992?|Fernando Collor|Collor;Fernando Collor de Mello
2|br|Quem presidia o Brasil quando o Plano Real foi lançado, em 1994?|Itamar Franco|Itamar
1|br|Quem presidiu o Brasil de 1995 a 2002?|Fernando Henrique Cardoso|FHC;Fernando Henrique
1|br|Quem presidiu o Brasil de 2003 a 2010?|Luiz Inácio Lula da Silva|Lula;Luiz Inacio Lula
1|br|Quem foi a primeira mulher a presidir o Brasil (2011–2016)?|Dilma Rousseff|Dilma
1|br|Quem assumiu a presidência do Brasil em 2016, após o impeachment de Dilma?|Michel Temer|Temer
1|br|Quem presidiu o Brasil de 2019 a 2022?|Jair Bolsonaro|Bolsonaro
1|br|Qual princesa regente assinou a Lei Áurea em 1888?|Princesa Isabel|Isabel;Isabel de Bragança
1|br|Qual príncipe regente de Portugal trouxe a corte para o Brasil em 1808?|Dom João VI|João VI;D. João VI
2|europa|Quem foi o primeiro rei de Portugal (século XII)?|Dom Afonso Henriques|Afonso Henriques;Afonso I;D. Afonso Henriques
2|europa|Quem era o rei de Portugal quando Cabral chegou ao Brasil, em 1500?|Dom Manuel I|Manuel I;D. Manuel I;Manuel o Venturoso
2|europa|Qual rei de Portugal desapareceu na batalha de Alcácer-Quibir, em 1578?|Dom Sebastião|Sebastião;Sebastiao I;D. Sebastião
3|europa|Qual rei de Portugal assinou o Tratado de Tordesilhas (1494)?|Dom João II|João II;D. João II
3|europa|Quem reinava em Portugal no terremoto de Lisboa de 1755?|Dom José I|José I;D. José I
1|europa20|Quem governou Portugal como ditador do Estado Novo (1932–1968)?|António de Oliveira Salazar|Salazar;Antonio Salazar
3|europa|Qual rainha de Portugal, mãe de D. João VI, veio ao Brasil em 1808?|Dona Maria I|Maria I;D. Maria I
1|europa|Qual rei da França ficou conhecido como "Rei Sol" (1643–1715)?|Luís XIV|Luis XIV;Luís 14
2|europa|Quem foi o rei da França de 1715 a 1774?|Luís XV|Luis XV
1|europa|Qual rei da França foi guilhotinado em 1793?|Luís XVI|Luis XVI
1|europa|Qual rainha da França foi executada em 1793?|Maria Antonieta|Marie Antoinette
1|europa|Quem foi o imperador dos franceses de 1804 a 1814/1815?|Napoleão Bonaparte|Napoleão;Napoleão I;Napoleao
2|europa|Quem foi o imperador da França de 1852 a 1870?|Napoleão III|Luís Napoleão;Luis Napoleao Bonaparte
1|europa20|Quem foi o presidente da França de 1959 a 1969, fundador da Quinta República?|Charles de Gaulle|De Gaulle
1|europa|Qual rei dos francos foi coroado imperador no ano 800?|Carlos Magno|Carlos Magno;Charlemagne
2|europa|Quem foi o rei da França de 1589 a 1610, primeiro Bourbon e autor do Édito de Nantes?|Henrique IV|Henrique de Navarra
3|europa|Qual rei da França (1515–1547) acolheu Leonardo da Vinci em sua corte?|Francisco I|François I
3|europa|Quem foi o "rei dos franceses" na Monarquia de Julho (1830–1848)?|Luís Filipe I|Luís Filipe;Luis Felipe;Louis-Philippe
2|europa20|Quem foi o presidente da França de 1981 a 1995?|François Mitterrand|Mitterrand
2|europa20|Quem chefiou o regime de Vichy na França (1940–1944)?|Philippe Pétain|Pétain;Marechal Pétain
3|europa|Qual rei dos francos se converteu ao cristianismo por volta de 496?|Clóvis I|Clóvis;Clodoveu
1|europa|Quem foi a rainha da Inglaterra de 1558 a 1603?|Elizabeth I|Isabel I;Elisabeth I
1|europa|Quem foi a rainha do Reino Unido de 1837 a 1901?|Rainha Vitória|Vitória;Victoria
1|europa|Qual rei da Inglaterra (1509–1547) rompeu com a Igreja de Roma e teve seis esposas?|Henrique VIII|Henry VIII
1|europa20|Quem foi o primeiro-ministro britânico durante a Segunda Guerra (1940–1945)?|Winston Churchill|Churchill
1|europa20|Quem foi a primeira-ministra britânica de 1979 a 1990?|Margaret Thatcher|Thatcher
1|europa20|Quem foi a rainha do Reino Unido de 1952 a 2022?|Elizabeth II|Isabel II;Elisabeth II
1|europa20|Qual rei do Reino Unido foi coroado em 2023?|Carlos III|Charles III
2|europa|Quem governou a Inglaterra como Lorde Protetor (1653–1658)?|Oliver Cromwell|Cromwell
2|europa|Qual rei da Inglaterra assinou a Magna Carta em 1215?|João Sem-Terra|João sem Terra;João I;John
2|europa|Qual duque da Normandia conquistou a Inglaterra em 1066?|Guilherme, o Conquistador|Guilherme I;Guilherme o Conquistador
2|europa|Qual rei da Inglaterra foi executado em 1649?|Carlos I|Charles I
2|europa|Qual rei da Inglaterra (1189–1199) lutou na Terceira Cruzada?|Ricardo Coração de Leão|Ricardo I;Ricardo Coracao de Leao
2|europa20|Quem foi o rei do Reino Unido durante a Segunda Guerra (1936–1952)?|Jorge VI|George VI
3|europa20|Qual rei do Reino Unido abdicou em 1936?|Eduardo VIII|Edward VIII
3|europa20|Qual primeiro-ministro britânico assinou o Acordo de Munique (1938)?|Neville Chamberlain|Chamberlain
3|europa|Qual rainha da Inglaterra (1553–1558) ficou conhecida como "Maria Sanguinária"?|Maria I|Mary I;Maria Tudor
2|europa|Quem era o rei britânico durante a independência dos EUA (1760–1820)?|Jorge III|George III
3|europa|Qual rei anglo-saxão (871–899) resistiu aos vikings e ficou conhecido como "o Grande"?|Alfredo, o Grande|Alfredo;Alfredo o Grande
2|europa20|Quem foi o primeiro-ministro britânico de 1997 a 2007?|Tony Blair|Blair
1|eua|Quem foi o primeiro presidente dos EUA (1789–1797)?|George Washington|Washington
1|eua|Quem presidiu os EUA durante a Guerra Civil (1861–1865)?|Abraham Lincoln|Lincoln
1|eua|Quem presidiu os EUA de 1933 a 1945, durante o New Deal?|Franklin D. Roosevelt|Franklin Roosevelt;FDR;Roosevelt
1|eua|Qual presidente dos EUA foi assassinado em Dallas, em 1963?|John F. Kennedy|Kennedy;JFK;John Kennedy
1|eua|Qual presidente dos EUA renunciou após o escândalo Watergate (1974)?|Richard Nixon|Nixon
1|eua|Quem foi o primeiro presidente negro dos EUA (2009–2017)?|Barack Obama|Obama
2|eua|Qual presidente dos EUA (1801–1809) foi o principal autor da Declaração de Independência?|Thomas Jefferson|Jefferson
2|eua|Qual presidente dos EUA ordenou as bombas atômicas sobre o Japão (1945)?|Harry Truman|Truman
2|eua|Quem presidiu os EUA de 1981 a 1989, na reta final da Guerra Fria?|Ronald Reagan|Reagan
2|eua|Quem presidiu os EUA durante a Primeira Guerra Mundial (1913–1921)?|Woodrow Wilson|Wilson
2|eua|Qual presidente dos EUA (1901–1909) adotou a política do "Big Stick"?|Theodore Roosevelt|Teddy Roosevelt
2|eua|Qual general comandou o Dia D e depois presidiu os EUA (1953–1961)?|Dwight Eisenhower|Eisenhower
3|eua|Qual presidente dos EUA (1817–1825) lançou a doutrina "A América para os americanos"?|James Monroe|Monroe
3|eua|Qual presidente dos EUA (1963–1969) sancionou a Lei dos Direitos Civis de 1964?|Lyndon B. Johnson|Lyndon Johnson;LBJ
3|eua|Quem presidia os EUA no início da Grande Depressão (1929–1933)?|Herbert Hoover|Hoover
3|eua|Qual presidente dos EUA (1829–1837) assinou a Lei de Remoção dos Índios de 1830?|Andrew Jackson|Jackson
3|eua|Quem presidia os EUA durante a Guerra do Golfo (1991)?|George H. W. Bush|Bush pai;George Bush pai
2|eua|Quem presidia os EUA nos atentados de 11 de setembro de 2001?|George W. Bush|Bush filho;George Bush filho
1|eua|Quem presidiu os EUA de 2017 a 2021 e voltou ao cargo em 2025?|Donald Trump|Trump
1|europa20|Quem foi o Führer da Alemanha nazista (1934–1945)?|Adolf Hitler|Hitler
1|europa|Qual chanceler unificou a Alemanha em 1871?|Otto von Bismarck|Bismarck
3|europa|Quem foi o primeiro Kaiser do Império Alemão, proclamado em 1871?|Guilherme I|Wilhelm I
2|europa20|Quem era o Kaiser da Alemanha na Primeira Guerra Mundial?|Guilherme II|Wilhelm II
1|europa20|Quem foi a primeira mulher chanceler da Alemanha (2005–2021)?|Angela Merkel|Merkel
2|europa20|Quem era o chanceler da Alemanha na reunificação de 1990?|Helmut Kohl|Kohl
2|europa20|Quem foi o primeiro chanceler da Alemanha Ocidental (1949–1963)?|Konrad Adenauer|Adenauer
2|europa20|Qual presidente da República de Weimar nomeou Hitler chanceler em 1933?|Paul von Hindenburg|Hindenburg
2|europa|Qual rei da Prússia (1740–1786) ficou conhecido como "o Grande"?|Frederico II|Frederico, o Grande;Frederico o Grande
3|europa20|Qual chanceler da Alemanha Ocidental se ajoelhou em Varsóvia em 1970?|Willy Brandt|Brandt
1|europa|Qual czar fundou São Petersburgo e reinou de 1682 a 1725?|Pedro, o Grande|Pedro I;Pedro o Grande
1|europa|Quem foi a imperatriz da Rússia de 1762 a 1796?|Catarina, a Grande|Catarina II;Catarina a Grande
1|europa20|Quem foi o último czar da Rússia, deposto em 1917?|Nicolau II|Nicolau
1|europa20|Quem liderou a Revolução Bolchevique de 1917 e o primeiro governo soviético?|Vladimir Lenin|Lenin;Lênin
1|europa20|Quem governou a União Soviética de 1924 a 1953?|Josef Stálin|Stalin;Stálin;Joseph Stalin
1|europa20|Quem foi o último líder da União Soviética (1985–1991), autor da perestroika?|Mikhail Gorbachev|Gorbachev;Gorbatchov
2|europa|Qual governante foi o primeiro coroado czar da Rússia, em 1547?|Ivan, o Terrível|Ivan IV;Ivan o Terrivel
2|europa20|Quem liderava a União Soviética na Crise dos Mísseis de 1962?|Nikita Khrushchov|Khrushchev;Kruschev;Kruchev
3|europa20|Quem liderou a União Soviética de 1964 a 1982?|Leonid Brejnev|Brezhnev;Brejnev
2|europa20|Quem foi o primeiro presidente da Federação Russa (1991–1999)?|Boris Iéltsin|Yeltsin;Ieltsin
1|europa20|Quem é presidente da Rússia desde 2000 (com intervalo entre 2008 e 2012)?|Vladimir Putin|Putin
3|europa|Quem era o czar da Rússia na invasão de Napoleão, em 1812?|Alexandre I|Alexandre
3|europa|Qual czar aboliu a servidão na Rússia em 1861?|Alexandre II|Alexandre
2|europa|Qual rainha de Castela financiou a viagem de Colombo em 1492?|Isabel I de Castela|Isabel, a Católica;Isabel a Catolica;Isabel I
2|europa|Qual rei da Espanha (1556–1598) enviou a Invencível Armada e também reinou em Portugal?|Filipe II|Felipe II
1|europa20|Quem governou a Espanha como ditador de 1939 a 1975?|Francisco Franco|Franco
2|europa20|Qual rei da Espanha (1975–2014) conduziu a transição democrática?|Juan Carlos I|Juan Carlos;João Carlos I
2|europa|Qual imperador do Sacro Império (1519–1556) também foi rei da Espanha como Carlos I?|Carlos V|Carlos I;Carlos Quinto
1|europa20|Quem foi o ditador fascista da Itália (1922–1943)?|Benito Mussolini|Mussolini
2|europa|Quem foi o primeiro rei da Itália unificada, em 1861?|Vítor Emanuel II|Vitor Emanuel II;Vittorio Emanuele II
2|europa|Qual imperatriz governou a Áustria e seus domínios de 1740 a 1780?|Maria Teresa|Maria Theresa
2|europa|Quem foi o imperador da Áustria (e depois Áustria-Hungria) de 1848 a 1916?|Francisco José I|Francisco José;Franz Joseph
3|europa|Qual rei da Suécia (1611–1632) lutou na Guerra dos Trinta Anos?|Gustavo II Adolfo|Gustavo Adolfo
3|europa|Qual rei germânico foi coroado imperador do Sacro Império em 962?|Oto I|Otão I;Otto I;Oto, o Grande
2|europa|Qual rei belga foi dono pessoal do Estado Livre do Congo (1885–1908)?|Leopoldo II|Leopoldo
2|europa20|Quem governou a Iugoslávia de 1945 a 1980?|Josip Broz Tito|Tito;Marechal Tito
3|europa20|Qual ditador da Romênia foi executado em 1989?|Nicolae Ceaușescu|Ceausescu
3|europa20|Quem foi o primeiro presidente da Tchecoslováquia, em 1918?|Tomáš Masaryk|Masaryk;Tomas Masaryk
3|europa20|Qual líder do sindicato Solidariedade presidiu a Polônia de 1990 a 1995?|Lech Wałęsa|Lech Walesa;Walesa
1|antiguidade|Qual rei macedônio conquistou o Império Persa (336–323 a.C.)?|Alexandre, o Grande|Alexandre Magno;Alexandre o Grande;Alexandre III
1|antiguidade|Qual faraó egípcio teve a tumba encontrada quase intacta em 1922?|Tutancâmon|Tutankamon;Tutankhamon;Tutancamon
1|antiguidade|Quem foi a última rainha do Egito ptolomaico (51–30 a.C.)?|Cleópatra VII|Cleópatra;Cleopatra
2|antiguidade|Qual faraó egípcio reinou de 1279 a 1213 a.C. e ficou conhecido como "o Grande"?|Ramsés II|Ramses II;Ramsés
3|antiguidade|Qual faraó egípcio impôs o culto ao deus Aton?|Aquenáton|Akhenaton;Amenófis IV;Akhenaten
3|antiguidade|Qual rainha governou o Egito como faraó por volta de 1479–1458 a.C.?|Hatshepsut|Hatchepsut
2|antiguidade|Qual rei da Babilônia criou um famoso código de leis (c. 1754 a.C.)?|Hamurábi|Hamurabi;Hammurabi
2|antiguidade|Qual rei persa conquistou a Babilônia em 539 a.C. e libertou os judeus?|Ciro, o Grande|Ciro II;Ciro;Ciro o Grande
2|antiguidade|Qual rei persa foi derrotado pelos gregos em Salamina (480 a.C.)?|Xerxes I|Xerxes
3|antiguidade|Qual rei persa foi derrotado pelos gregos em Maratona (490 a.C.)?|Dario I|Dario;Dario, o Grande
2|antiguidade|Qual estadista liderou Atenas em seu "século de ouro" (c. 461–429 a.C.)?|Péricles|Pericles
1|antiguidade|Qual rei de Esparta comandou os gregos nas Termópilas (480 a.C.)?|Leônidas I|Leônidas;Leonidas
3|antiguidade|Qual rei da Macedônia (359–336 a.C.) foi pai de Alexandre, o Grande?|Filipe II|Filipe;Filipe da Macedonia
2|antiguidade|Qual rei de Israel construiu o Primeiro Templo de Jerusalém?|Salomão|Salomao;Rei Salomão
2|antiguidade|Qual rei de Israel conquistou Jerusalém por volta de 1000 a.C.?|Davi|Rei Davi;David
2|antiguidade|Qual rei da Babilônia destruiu Jerusalém em 587 a.C.?|Nabucodonosor II|Nabucodonosor
1|antiguidade|Quem foi o primeiro imperador romano (27 a.C.–14 d.C.)?|Augusto|Otaviano;Otávio Augusto;César Augusto
1|antiguidade|Qual ditador romano foi assassinado em 44 a.C.?|Júlio César|Julio Cesar;Caio Júlio César
1|antiguidade|Qual imperador romano legalizou o cristianismo com o Édito de Milão (313)?|Constantino|Constantino I;Constantino, o Grande
1|antiguidade|Qual imperador romano foi acusado do incêndio de Roma em 64 d.C.?|Nero|
2|antiguidade|Qual imperador romano mandou construir uma muralha na Britânia (122 d.C.)?|Adriano|Hadriano
2|antiguidade|Qual imperador romano (161–180) escreveu as "Meditações"?|Marco Aurélio|Marco Aurelio
2|antiguidade|Sob qual imperador (98–117) o Império Romano atingiu sua maior extensão?|Trajano|
3|antiguidade|Qual imperador romano tornou o cristianismo religião oficial em 380?|Teodósio I|Teodósio;Teodosio
3|antiguidade|Quem foi o último imperador romano do Ocidente, deposto em 476?|Rômulo Augusto|Romulo Augusto;Rômulo Augústulo;Romulo Augustulo
2|antiguidade|Qual imperador bizantino (527–565) mandou compilar o Código de Direito Civil?|Justiniano I|Justiniano
3|antiguidade|Qual imperador romano (284–305) criou a Tetrarquia?|Diocleciano|
2|antiguidade|Quem era o imperador romano na época da crucificação de Jesus (14–37 d.C.)?|Tibério|Tiberio
3|antiguidade|Qual imperador romano (41–54) iniciou a conquista da Britânia em 43 d.C.?|Cláudio|Claudio
3|antiguidade|Qual imperador romano (69–79) iniciou a construção do Coliseu?|Vespasiano|
2|antiguidade|Qual imperador romano (37–41) ficou famoso pela crueldade e extravagância?|Calígula|Caligula
1|antiguidade|Qual rei dos hunos (434–453) atacou o Império Romano?|Átila|Atila;Átila, o Huno
3|antiguidade|Qual rei visigodo saqueou Roma em 410?|Alarico I|Alarico
1|asia|Quem foi o primeiro imperador da China unificada (221 a.C.)?|Qin Shi Huang|Shi Huang;Qin Shihuang
1|asia|Quem fundou a República Popular da China em 1949?|Mao Tsé-Tung|Mao Zedong;Mao;Mao Tse Tung
2|asia|Quem foi o último imperador da China, que abdicou em 1912?|Puyi|Pu Yi
2|asia|Quem liderou as reformas econômicas da China de 1978 a 1989?|Deng Xiaoping|Deng
1|asia|Quem fundou o Império Mongol em 1206?|Gengis Khan|Genghis Khan;Temujin
2|asia|Qual imperador mongol da China recebeu Marco Polo?|Kublai Khan|Kublai Cã;Kublai
2|asia|Quem foi o presidente provisório da República da China em 1912?|Sun Yat-sen|Sun Yat Sen
2|asia|Qual líder do Kuomintang se refugiou em Taiwan em 1949?|Chiang Kai-shek|Chiang Kai Shek
1|asia|Quem é o presidente da China desde 2013?|Xi Jinping|Xi
3|asia|Qual imperatriz-viúva dominou a China da dinastia Qing de 1861 a 1908?|Cixi|Tseu-Hi;Imperatriz Cixi
1|asia|Quem foi o imperador do Japão durante a Segunda Guerra (1926–1989)?|Hirohito|Imperador Showa
2|asia|Qual imperador do Japão deu nome à restauração de 1868?|Meiji|Mutsuhito;Imperador Meiji
2|asia|Qual xogum fundou o xogunato de Edo em 1603?|Tokugawa Ieyasu|Ieyasu Tokugawa;Ieyasu
3|asia|Quem era o primeiro-ministro do Japão no ataque a Pearl Harbor (1941)?|Hideki Tojo|Tojo
2|asia|Quem foi o primeiro primeiro-ministro da Índia independente (1947–1964)?|Jawaharlal Nehru|Nehru
2|asia|Quem foi a primeira mulher primeira-ministra da Índia (1966–1977 e 1980–1984)?|Indira Gandhi|Indira
2|asia|Qual imperador mogol mandou construir o Taj Mahal?|Shah Jahan|Xá Jahan
3|asia|Qual imperador mogol (1556–1605) ficou conhecido pela tolerância religiosa?|Akbar|Akbar, o Grande
2|asia|Qual imperador máuria se converteu ao budismo após a guerra de Kalinga?|Ashoka|Asoka
2|asia|Quem governou a Coreia do Norte de 1948 a 1994?|Kim Il-sung|Kim Il Sung
2|asia|Quem proclamou a independência do Vietnã em 1945?|Ho Chi Minh|
2|asia|Quem liderou o Khmer Vermelho no Camboja (1975–1979)?|Pol Pot|
3|asia|Quem foi o fundador e primeiro governador-geral do Paquistão (1947)?|Muhammad Ali Jinnah|Jinnah
1|americas|Quem foi presidente da Grã-Colômbia (1819–1830) e libertador da Venezuela?|Simón Bolívar|Simon Bolivar;Bolívar
1|americas|Quem presidiu a Argentina de 1946 a 1955 e de 1973 a 1974?|Juan Domingo Perón|Perón;Peron;Juan Perón
1|americas|Quem governou Cuba de 1959 a 2008?|Fidel Castro|Fidel
2|americas|Qual presidente do Chile foi deposto em 1973?|Salvador Allende|Allende
1|americas|Quem governou o Chile como ditador de 1973 a 1990?|Augusto Pinochet|Pinochet
2|americas|Quem era o imperador asteca quando os espanhóis chegaram, em 1519?|Montezuma II|Montezuma;Moctezuma II;Moctezuma
2|americas|Qual imperador inca foi capturado por Pizarro em 1532?|Atahualpa|Atahualpa
2|americas|Quem presidia o Paraguai durante a Guerra do Paraguai (1864–1870)?|Francisco Solano López|Solano López;Solano Lopez
3|americas|Qual presidente do México foi deposto pela Revolução Mexicana em 1911?|Porfirio Díaz|Porfirio Diaz
3|americas|Quem foi o primeiro presidente indígena do México (governou entre 1858 e 1872)?|Benito Juárez|Benito Juarez;Juárez
3|americas|Qual imperador do México (1864–1867) foi fuzilado?|Maximiliano I|Maximiliano;Maximiliano de Habsburgo
1|americas|Quem presidiu a Venezuela de 1999 a 2013?|Hugo Chávez|Hugo Chavez;Chávez
3|americas|Qual general foi Protetor do Peru (1821–1822) e libertador da Argentina e do Chile?|José de San Martín|San Martín;San Martin
3|americas|Quem foi Diretor Supremo do Chile (1817–1823) e herói da independência?|Bernardo O'Higgins|O'Higgins;OHiggins
3|americas|Quem foi o primeiro primeiro-ministro do Canadá (1867)?|John A. Macdonald|John Macdonald;Macdonald
3|americas|Qual rei unificou as ilhas do Havaí em 1810?|Kamehameha I|Kamehameha
1|africa|Quem foi o primeiro presidente negro da África do Sul (1994–1999)?|Nelson Mandela|Mandela
2|africa|Qual presidente do Egito nacionalizou o Canal de Suez em 1956?|Gamal Abdel Nasser|Nasser
3|africa|Qual presidente do Egito assinou a paz com Israel em 1979?|Anwar Sadat|Sadat;Anwar al-Sadat
2|africa|Quem foi o imperador da Etiópia de 1930 a 1974?|Haile Selassie|Hailé Selassié;Haile Selassie I
2|africa|Quem foi o fundador e primeiro presidente da Turquia (1923–1938)?|Mustafa Kemal Atatürk|Ataturk;Atatürk;Mustafa Kemal
2|africa|Qual sultão otomano conquistou Constantinopla em 1453?|Maomé II|Mehmed II;Maomé, o Conquistador
2|africa|Qual sultão otomano (1520–1566) ficou conhecido como "o Magnífico"?|Solimão, o Magnífico|Solimão I;Suleiman;Solimao o Magnifico
2|africa|Quem liderou a Revolução Iraniana de 1979?|Aiatolá Khomeini|Khomeini;Ruhollah Khomeini
1|africa|Quem governou o Iraque de 1979 a 2003?|Saddam Hussein|Saddam
1|africa|Quem governou a Líbia de 1969 a 2011?|Muammar Kadafi|Kadafi;Gaddafi;Khadafi
2|africa|Quem foi o primeiro primeiro-ministro de Israel (1948)?|David Ben-Gurion|Ben-Gurion;Ben Gurion
3|africa|Qual primeiro-ministro de Israel foi assassinado em 1995?|Yitzhak Rabin|Rabin;Itzhak Rabin
3|africa|Qual rei fundou o reino Zulu (c. 1816–1828)?|Shaka|Shaka Zulu;Chaka
2|africa|Qual imperador do Mali ficou famoso por sua peregrinação a Meca em 1324?|Mansa Musa|Musa I;Kanku Musa
3|africa|Quem liderou a independência de Gana e foi seu primeiro governante (1957)?|Kwame Nkrumah|Nkrumah
3|africa|Qual rainha de Ndongo e Matamba (atual Angola) resistiu aos portugueses no século XVII?|Nzinga Mbandi|Nzinga;Rainha Ginga;Njinga
`;

// Guerras (início/fim) para perguntas de ano — História difícil. Formato: nome com artigo|ano de início|ano de fim (vazio = não perguntar)
var GUERRAS_TXT = `
a Primeira Guerra Mundial|1914|1918
a Segunda Guerra Mundial|1939|1945
a Guerra do Paraguai|1864|1870
a Guerra da Coreia|1950|1953
a Guerra do Vietnã||1975
a Guerra dos Cem Anos|1337|1453
a Guerra dos Trinta Anos|1618|1648
a Guerra dos Sete Anos|1756|1763
a Guerra de Secessão dos Estados Unidos|1861|1865
a Guerra Civil Espanhola|1936|1939
a Guerra da Crimeia|1853|1856
a Guerra Franco-Prussiana|1870|1871
a Guerra Russo-Japonesa|1904|1905
a Guerra do Chaco|1932|1935
a Guerra das Malvinas|1982|1982
a Guerra Irã-Iraque|1980|1988
a Guerra Soviético-Afegã|1979|1989
a Guerra dos Seis Dias|1967|1967
a Guerra do Yom Kipur|1973|1973
a Guerra da Argélia|1954|1962
a Guerra de Independência dos Estados Unidos|1775|1783
a Guerra Mexicano-Americana|1846|1848
a Guerra Hispano-Americana|1898|1898
a Guerra de Canudos|1896|1897
a Guerra do Contestado|1912|1916
a Revolução Farroupilha (Guerra dos Farrapos)|1835|1845
a Guerra Civil Inglesa|1642|1651
a Guerra das Duas Rosas|1455|
a Segunda Guerra dos Bôeres|1899|1902
a Primeira Guerra do Ópio|1839|1842
a Guerra da Bósnia|1992|1995
a Guerra do Kosovo|1998|1999
a Guerra do Afeganistão liderada pelos EUA|2001|2021
a Guerra do Iraque|2003|2011
a invasão russa em larga escala da Ucrânia|2022|
a Guerra Civil Síria|2011|
as Guerras Napoleônicas|1803|1815
a Guerra da Cisplatina|1825|1828
a Guerra dos Emboabas|1707|1709
a Guerra dos Mascates|1710|1711
a Guerra Fria|1947|1991
a Segunda Guerra Sino-Japonesa|1937|1945
a Guerra Civil Chinesa||1949
a Guerra de Inverno entre URSS e Finlândia|1939|1940
a Guerra Anglo-Zanzibari, a mais curta da história|1896|1896
a Guerra do Golfo|1990|1991
a Guerra Colonial Portuguesa|1961|1974
a Guerra de Independência de Angola|1961|
a Revolução Russa|1917|1917

`;
