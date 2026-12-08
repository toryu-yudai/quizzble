// Conhecimentos gerais: dif|área|pergunta|resposta|variantes(;)|erradas(;)
var GERAIS_TXT = `
1|cs|No Counter-Strike, qual time tenta plantar a bomba?|Terroristas|TR;Terrorista|Contraterroristas;Os reféns;Os espectadores;Os VIPs;Nenhum, a bomba já começa plantada
1|cs|Qual empresa desenvolve o Counter-Strike?|Valve||Blizzard;Riot Games;Epic Games;Ubisoft;Electronic Arts
1|cs|Quantos jogadores tem cada time numa partida competitiva de CS?|5|Cinco|4;6;3;7;8
1|cs|Qual granada cria uma cortina de fumaça no CS?|Smoke|Granada de fumaça;Fumaça|Flashbang;HE;Molotov;Decoy;Incendiária
1|cs|Qual granada cega temporariamente os adversários no CS?|Flashbang|Flash;Granada de luz;Granada cegante|Smoke;HE;Molotov;Decoy;Incendiária
1|cs|Qual sniper do CS é famosa por matar com um tiro no corpo?|AWP||SSG 08;G3SG1;SCAR-20;AUG;SG 553
2|cs|Qual rifle é exclusivo dos Terroristas no CS?|AK-47|AK;AK47|M4A4;M4A1-S;FAMAS;AUG;SCAR-20
2|cs|Qual é a pistola inicial padrão dos Terroristas no CS?|Glock-18|Glock|USP-S;P2000;Desert Eagle;P250;Five-SeveN
2|cs|O Counter-Strike nasceu como modificação (mod) de qual jogo?|Half-Life|Half Life|Quake;Doom;Unreal Tournament;Team Fortress;Duke Nukem 3D
2|cs|Qual mapa do CS se passa numa usina nuclear?|Nuke|de_nuke|Vertigo;Train;Ancient;Anubis;Cache
2|cs|Qual mapa do CS se passa num arranha-céu em construção?|Vertigo|de_vertigo|Nuke;Overpass;Office;Cache;Inferno
2|cs|Qual mapa clássico do CS, no Oriente Médio, tem o famoso "Long A"?|Dust2|Dust 2;de_dust2|Inferno;Mirage;Nuke;Train;Overpass
2|cs|No CS, o que é uma rodada "eco"?|Rodada economizando dinheiro, sem comprar armas caras|Economizar dinheiro|Rodada em que todos usam só faca;Rodada de pistola;Rodada de prorrogação;Rodada com granadas infinitas;Rodada em que a bomba não pode ser plantada
2|cs|Qual é o apelido de Gabriel Toledo, capitão brasileiro bicampeão de Majors de CS:GO?|FalleN|Fallen|fer;coldzera;TACO;fnx;KSCERATO
2|cs|Qual pistola do CS, de alto dano, é chamada de "Deagle"?|Desert Eagle|Deagle|R8 Revolver;Tec-9;CZ75-Auto;Dual Berettas;P250
3|cs|Quantos segundos a bomba (C4) leva para explodir depois de plantada no competitivo do CS?|40|40 segundos|35;45;30;60;50
3|cs|Qual time brasileiro venceu o Major MLG Columbus 2016 de CS:GO?|Luminosity Gaming|Luminosity;LG|FURIA;MIBR;Imperial;paiN Gaming;Keyd Stars
3|cs|Qual brasileiro foi eleito o melhor jogador de CS:GO do mundo pela HLTV em 2016 e 2017?|coldzera|Coldzera;Marcelo David|FalleN;fer;TACO;s1mple;KSCERATO
3|cs|Qual organização brasileira de CS, fundada em 2017, revelou KSCERATO e yuurih?|FURIA|Furia|MIBR;Imperial;paiN Gaming;Sharks;Liberty
3|cs|Quantas rodadas um time precisa vencer para ganhar uma partida competitiva padrão do CS2 (MR12)?|13|Treze|16;12;15;10;9
3|cs|Em que ano foi lançado o Counter-Strike 2?|2023||2020;2021;2022;2024;2019
3|cs|O que o kit de desarme faz no CS?|Diminui o tempo para desarmar a bomba|Desarma mais rápido|Dá vida extra;Mostra a bomba no radar;Aumenta a velocidade de corrida;Protege contra granadas;Recarrega mais rápido
2|ingles|O que significa a palavra inglesa "pretend"?|Fingir||Pretender;Apresentar;Prender;Prever;Perder
1|ingles|O que significa a palavra inglesa "library"?|Biblioteca||Livraria;Libreto;Liberdade;Livreiro;Libra
1|ingles|O que significa a palavra inglesa "parents"?|Pais||Parentes;Padrinhos;Avós;Parceiros;Patronos
1|ingles|O que significa a palavra inglesa "push"?|Empurrar||Puxar;Pular;Pousar;Pescar;Passar
1|ingles|O que significa a palavra inglesa "exit"?|Saída||Êxito;Exibição;Exílio;Excesso;Existência
2|ingles|O que significa a palavra inglesa "actually"?|Na verdade|De fato|Atualmente;Ativamente;Exatamente;Hoje em dia;Atuante
2|ingles|O que significa a palavra inglesa "eventually"?|Por fim|Finalmente;Mais cedo ou mais tarde|Eventualmente;Às vezes;Ocasionalmente;De repente;Evidentemente
2|ingles|O que significa a palavra inglesa "sensible"?|Sensato|Ajuizado|Sensível;Sentimental;Sensorial;Sensual;Suscetível
2|ingles|O que significa a palavra inglesa "fabric"?|Tecido||Fábrica;Fabricação;Fábula;Fibra;Fachada
2|ingles|O que significa a palavra inglesa "prejudice"?|Preconceito||Prejuízo;Prejudicar;Privilégio;Precedente;Presságio
2|ingles|O que significa a palavra inglesa "realize"?|Perceber|Dar-se conta|Realizar;Relaxar;Reativar;Revelar;Reler
2|ingles|O que significa a palavra inglesa "attend"?|Comparecer|Frequentar;Assistir|Atender;Entender;Atentar;Tender;Estender
2|ingles|O que significa a palavra inglesa "college"?|Faculdade|Universidade|Colégio;Coleguismo;Colega;Coleta;Colagem
2|ingles|O que significa a palavra inglesa "costume"?|Fantasia|Traje|Costume;Costura;Custo;Costumeiro;Hábito
2|ingles|O que significa a palavra inglesa "mayor"?|Prefeito||Maior;Major;Mais velho;Meirinho;Maioral
2|ingles|O que significa a palavra inglesa "data"?|Dados||Data;Datação;Dádiva;Calendário;Dita
2|ingles|O que significa a palavra inglesa "lecture"?|Palestra|Aula expositiva|Leitura;Letreiro;Legenda;Licitação;Lacuna
2|ingles|O que significa a palavra inglesa "intend"?|Pretender|Ter a intenção|Entender;Intimidar;Estender;Interditar;Atender
3|ingles|O que significa a palavra inglesa "exquisite"?|Requintado|Refinado;Primoroso|Esquisito;Estranho;Excêntrico;Exigente;Exausto
3|ingles|O que significa a palavra inglesa "comprehensive"?|Abrangente|Completo;Amplo|Compreensivo;Compreensível;Comprimido;Complacente;Competente
3|ingles|O que significa a palavra inglesa "ubiquitous"?|Onipresente|Ubíquo|Único;Obsoleto;Inequívoco;Oblíquo;Ambíguo
3|ingles|O que significa a palavra inglesa "ephemeral"?|Efêmero|Passageiro;Transitório|Eufórico;Enfermo;Eremita;Hemisférico;Efervescente
3|ingles|O que significa a palavra inglesa "conspicuous"?|Chamativo|Evidente;Conspícuo;Notável|Conspirador;Suspeito;Cúmplice;Consciente;Discreto
3|ingles|O que significa a palavra inglesa "deceive"?|Enganar|Iludir|Decepcionar;Desapontar;Descer;Receber;Decidir
3|ingles|O que significa a palavra inglesa "tenacious"?|Tenaz|Persistente;Obstinado|Tenso;Tenro;Tímido;Tedioso;Tenebroso
3|ingles|O que significa a palavra inglesa "magnanimous"?|Generoso|Magnânimo;Nobre|Magnífico;Magnata;Unânime;Magoado;Minucioso
3|ingles|O que significa a palavra inglesa "obsequious"?|Servil|Bajulador|Obsceno;Obsoleto;Obstinado;Obscuro;Oblíquo
3|ingles|O que significa a palavra inglesa "gregarious"?|Sociável|Gregário|Gregoriano;Grego;Agressivo;Gracioso;Grosseiro
3|ingles|O que significa a palavra inglesa "pernicious"?|Nocivo|Pernicioso;Prejudicial|Perspicaz;Pertinente;Persistente;Perene;Precioso
3|ingles|O que significa a palavra inglesa "diligent"?|Aplicado|Diligente;Esforçado|Dirigente;Delinquente;Indigente;Inteligente;Displicente
3|ingles|O que significa a palavra inglesa "fastidious"?|Meticuloso|Minucioso;Exigente|Fastidioso;Faustoso;Festivo;Veloz;Faminto
3|ingles|O que significa a palavra inglesa "sanguine"?|Otimista|Confiante|Sanguinário;Sangrento;Sanguíneo;Sagaz;Sereno
3|ingles|O que significa a palavra inglesa "ingenuity"?|Engenhosidade|Criatividade;Inventividade|Ingenuidade;Ingratidão;Inocência;Indigência;Integridade
3|ingles|O que significa a palavra inglesa "terrific"?|Excelente|Incrível;Ótimo;Fantástico|Terrível;Aterrorizante;Território;Terroso;Teimoso
3|ingles|O que significa a palavra inglesa "candid"?|Franco|Sincero|Cândido;Candidato;Candente;Tímido;Cauteloso
3|ingles|O que significa a palavra inglesa "querulous"?|Queixoso|Lamuriento;Rabugento|Querido;Curioso;Quieto;Cruel;Certeiro
3|ingles|O que significa o verbo inglês "resume"?|Retomar|Recomeçar|Resumir;Resultar;Assumir;Resgatar;Restringir
1|traduzir|Como se diz "biblioteca" em inglês?|Library||Bookstore;Bibliography;Libretto;Bookshop;Librarian
1|traduzir|Como se diz "livraria" em inglês?|Bookstore|Bookshop|Library;Librarian;Bookshelf;Bookcase;Liberty
1|traduzir|Como se diz "empurrar" em inglês?|Push|To push|Pull;Pursue;Post;Punch;Pass
1|traduzir|Como se diz "puxar" em inglês?|Pull|To pull|Push;Pool;Poll;Put;Pulse
1|traduzir|Como se diz "lanche" em inglês?|Snack||Lunch;Launch;Snake;Sneak;Snag
1|traduzir|Como se diz "cobra" (o animal) em inglês?|Snake||Snack;Sneak;Snail;Shake;Stake
2|traduzir|Como se diz "parentes" em inglês?|Relatives|Relations|Parents;Relativity;Relatable;Parent;Parenting
2|traduzir|Como se diz "fábrica" em inglês?|Factory||Fabric;Fabricate;Facility;Faculty;Fact
2|traduzir|Como se diz "tecido" (pano) em inglês?|Fabric|Cloth;Textile|Factory;Texture;Fabricate;Feature;Fiber
2|traduzir|Como se diz "atualmente" em inglês?|Currently|Nowadays|Actually;Actively;Actual;Accurately;Eventually
2|traduzir|Como se diz "na verdade" em inglês?|Actually|In fact|Currently;Nowadays;Eventually;Accurately;Actively
2|traduzir|Como se diz "faculdade" (instituição de ensino) em inglês?|College|University|Faculty;Collage;Colleague;Collar;Facility
2|traduzir|Como se diz "colega de trabalho" em inglês?|Colleague|Coworker|College;Collage;Collar;Collect;League
2|traduzir|Como se diz "esquisito" em inglês?|Weird|Strange;Odd|Exquisite;Squeamish;Squishy;Wired;Weary
2|traduzir|Como se diz "fingir" em inglês?|Pretend|To pretend|Intend;Attend;Finger;Prevent;Present
2|traduzir|Como se diz "pretender" (ter a intenção) em inglês?|Intend|To intend|Pretend;Attend;Tend;Extend;Contend
2|traduzir|Como se diz "êxito" em inglês?|Success||Exit;Excite;Exist;Succession;Successor
3|traduzir|Como se diz "pasta" (de arquivos) em inglês?|Folder||Paste;Pasta;Past;Fold;Holder
3|traduzir|Como se diz "prejuízo" em inglês?|Loss|Damage|Prejudice;Prejudge;Lost;Lease;Lose
3|traduzir|Como se diz "romance" (livro de ficção) em inglês?|Novel||Soap opera;Navel;Novelty;Noble;Nobel
3|traduzir|Como se diz "novela" (de TV) em inglês?|Soap opera|Soap|Novel;Novelty;Soap box;Sitcom;Newsreel
3|traduzir|Como se diz "preservativo" (camisinha) em inglês?|Condom||Preservative;Preserver;Conserve;Condone;Condominium
3|traduzir|Como se diz "perceber" (notar) em inglês?|Realize|Notice;Perceive;Realise|Receive;Release;Relieve;Rely;Reply
3|traduzir|Como se diz "advertência" (aviso) em inglês?|Warning||Advertisement;Advert;Adversity;Wording;Warming
3|traduzir|Como se diz "propaganda" (anúncio comercial) em inglês?|Advertisement|Ad;Advert;Commercial|Warning;Adventure;Advent;Adversary;Admonition
3|traduzir|Como se diz "compreensivo" (que compreende os outros) em inglês?|Understanding||Comprehensive;Comprehensible;Compressive;Understood;Undertaking
3|traduzir|Como se diz "costume" (hábito) em inglês?|Habit|Custom|Costume;Customer;Cost;Inhabit;Habitat
3|traduzir|Como se diz "mergulhar" em inglês?|Dive|To dive|Drive;Dime;Give;Dine;Drip
1|espanhol|Em espanhol, o que significa "exquisito"?|Delicioso|Gostoso;Saboroso|Esquisito;Estranho;Exótico;Excessivo;Escasso
1|espanhol|Em espanhol, o que significa "embarazada"?|Grávida||Embaraçada;Envergonhada;Confusa;Embalada;Embarcada
2|espanhol|Em espanhol, o que significa "oficina"?|Escritório||Oficina mecânica;Ofício;Oficial;Ateliê;Loja de ferramentas
2|espanhol|Em espanhol, o que significa "polvo"?|Pó|Poeira|Polvo (molusco);Pólvora;Pulga;Povo;Ovo
2|espanhol|Em espanhol, o que significa "borracha" (adjetivo)?|Bêbada|Embriagada|Borracha de apagar;Borrachudo;Bolacha;Barraca;Burra
2|espanhol|Em espanhol, o que significa "aceite"?|Azeite|Óleo|Aceitação;Açúcar;Aceno;Ácido;Vinagre
2|espanhol|Em espanhol, o que significa "apellido"?|Sobrenome||Apelido;Aplicativo;Apelo;Nome próprio;Pseudônimo
2|espanhol|Em espanhol, o que significa "largo"?|Comprido|Longo|Largo (amplo);Largado;Lago;Lerdo;Leve
2|espanhol|Em espanhol, o que significa "taza"?|Xícara||Taça;Tacha;Taxa;Tesoura;Prato
2|espanhol|Em espanhol, o que significa "zurdo"?|Canhoto||Surdo;Mudo;Cego;Destro;Zangado
3|espanhol|Em espanhol, o que significa "rato" (como em "un rato")?|Momento|Instante;Pouco tempo|Rato (roedor);Ratoeira;Rápido;Atraso;Ratazana
3|espanhol|Em espanhol, o que significa "cena"?|Jantar||Cena de filme;Cenoura;Centena;Cela;Palco
3|espanhol|Em espanhol, o que significa "cachorro"?|Filhote|Filhote de animal|Cão adulto;Cachimbo;Cachaça;Gato;Cocheiro
3|espanhol|Em espanhol, o que significa "sitio"?|Lugar|Local|Sítio (chácara);Situação;Sinal;Silêncio;Sino
3|espanhol|Em espanhol, o que significa "salsa"?|Molho||Salsinha;Salsicha;Sal;Salada;Cebolinha
3|espanhol|Em espanhol, o que significa "brincar"?|Pular|Saltar|Brincar (divertir-se);Brindar;Brigar;Bocejar;Correr
2|espanhol2|Como se diz "escritório" em espanhol?|Oficina|Despacho|Escritorio;Escritura;Taller;Escrito;Ofrenda
2|espanhol2|Como se diz "azeite" em espanhol?|Aceite||Azote;Acero;Aceituna;Acento;Asiento
2|espanhol2|Como se diz "sobrenome" em espanhol?|Apellido||Sobrenombre;Apodo;Nombre;Sobrenome;Pellido
2|espanhol2|Como se diz "apelido" em espanhol?|Apodo|Sobrenombre;Mote|Apellido;Apelación;Apuesto;Apoyo;Apero
2|espanhol2|Como se diz "cadeira" em espanhol?|Silla||Cadera;Cadena;Mesa;Sello;Sella
2|espanhol2|Como se diz "polvo" (o animal) em espanhol?|Pulpo||Polvo;Pólvora;Palo;Pollo;Pulga
2|espanhol2|Como se diz "rua" em espanhol?|Calle||Ruta;Rueda;Callo;Cayo;Caja
3|espanhol2|Como se diz "vassoura" em espanhol?|Escoba||Basura;Vasija;Escalera;Escopeta;Basurero
3|espanhol2|Como se diz "lixo" em espanhol?|Basura||Escoba;Lija;Lirio;Basílica;Lejía
3|espanhol2|Como se diz "borracha" (de apagar) em espanhol?|Goma de borrar|Goma;Borrador|Borracha;Borrachera;Gomina;Borrego;Barraca
3|espanhol2|Como se diz "ninguém" em espanhol?|Nadie||Nada;Nunca;Nido;Nieve;Alguien
3|espanhol2|Como se diz "pular" em espanhol?|Saltar|Brincar|Pular;Pulsar;Jugar;Bailar;Pulir
3|espanhol2|Como se diz "brincar" (divertir-se) em espanhol?|Jugar||Brincar;Bromear;Brindar;Burlar;Juzgar
1|gramatica|Qual é a classe gramatical de "rapidamente"?|Advérbio||Adjetivo;Substantivo;Verbo;Preposição;Conjunção
1|gramatica|Em "Pedro e Ana", qual é a classe gramatical de "e"?|Conjunção|Conjunção aditiva|Preposição;Artigo;Interjeição;Advérbio;Pronome
1|gramatica|Qual destas palavras é uma interjeição?|Ufa!|Ufa|Mesa;Correr;Bonito;Sobre;Talvez
1|gramatica|Qual é o coletivo de lobos?|Alcateia||Matilha;Cardume;Manada;Vara;Récua
1|gramatica|Qual é o coletivo de peixes?|Cardume||Alcateia;Enxame;Manada;Bando;Plêiade
1|gramatica|Qual destas palavras é proparoxítona?|Lâmpada||Café;Mesa;Caráter;Útil;Ruim
1|gramatica|Qual destas palavras está escrita corretamente?|Exceção||Excessão;Esceção;Exseção;Execeção;Eceção
2|gramatica|Em "Ela é muito bonita", qual é a classe gramatical de "muito"?|Advérbio|Advérbio de intensidade|Adjetivo;Pronome;Substantivo;Artigo;Numeral
2|gramatica|Em "Comprei muitos livros", qual é a classe gramatical de "muitos"?|Pronome indefinido|Pronome|Advérbio;Adjetivo;Numeral;Artigo;Substantivo
2|gramatica|Qual destas palavras é uma preposição?|Desde||Embora;Porque;Talvez;Ontem;Cujo
2|gramatica|O que é mesóclise?|Pronome oblíquo no meio do verbo||Pronome oblíquo antes do verbo;Pronome oblíquo depois do verbo;Repetição de palavras no meio da frase;Supressão de uma palavra;Inversão entre sujeito e verbo
2|gramatica|Qual frase usa mesóclise?|Dar-te-ei um presente.||Te darei um presente.;Eu te darei um presente.;Dou-te um presente.;Não te darei um presente.;Darei um presente a ti.
2|gramatica|Em "Não me diga isso", como se chama a colocação do pronome "me"?|Próclise||Ênclise;Mesóclise;Elipse;Hipérbato;Anástrofe
2|gramatica|Em que tempo verbal está "eu cantava"?|Pretérito imperfeito do indicativo|Pretérito imperfeito;Imperfeito do indicativo|Pretérito perfeito do indicativo;Pretérito mais-que-perfeito do indicativo;Futuro do pretérito do indicativo;Pretérito imperfeito do subjuntivo;Presente do indicativo
2|gramatica|Em que tempo verbal está "eu cantaria"?|Futuro do pretérito do indicativo|Futuro do pretérito|Futuro do presente do indicativo;Pretérito imperfeito do subjuntivo;Pretérito mais-que-perfeito do indicativo;Pretérito imperfeito do indicativo;Futuro do subjuntivo
2|gramatica|Que figura de linguagem há em "Ela é uma flor"?|Metáfora||Comparação;Metonímia;Hipérbole;Eufemismo;Ironia
2|gramatica|Que figura de linguagem há em "Ele partiu desta para melhor"?|Eufemismo||Hipérbole;Ironia;Metonímia;Pleonasmo;Prosopopeia
2|gramatica|"Subir para cima" é exemplo de qual vício de linguagem?|Pleonasmo|Pleonasmo vicioso;Redundância|Hipérbole;Eufemismo;Antítese;Elipse;Anáfora
2|gramatica|Qual é a forma correta?|Há dez anos||A dez anos;Há dez anos atrás;À dez anos;Ah dez anos;A dez anos atrás
2|gramatica|Qual frase usa a crase corretamente?|Vou à praia.||Vou à pé.;Refiro-me à você.;Começou à chover.;Fiz à prova.;Vou à Roma.
2|gramatica|Qual é o plural de "cidadão"?|Cidadãos||Cidadões;Cidadães;Cidadãoses;Cidadans;Cidadãns
2|gramatica|Em "Choveu muito ontem", qual é o tipo de sujeito?|Oração sem sujeito|Sujeito inexistente;Sem sujeito|Sujeito oculto;Sujeito indeterminado;Sujeito simples;Sujeito composto;Sujeito desinencial
3|gramatica|Em que tempos verbais a mesóclise pode ocorrer?|Futuro do presente e futuro do pretérito||Presente e pretérito perfeito;Pretérito imperfeito e mais-que-perfeito;Imperativo e subjuntivo;Infinitivo e gerúndio;Somente no particípio
3|gramatica|Em "Espero que você venha", como se classifica a oração "que você venha"?|Subordinada substantiva objetiva direta|Objetiva direta|Subordinada adjetiva restritiva;Subordinada adverbial final;Coordenada sindética explicativa;Subordinada substantiva subjetiva;Coordenada assindética
3|gramatica|Em "O livro que comprei é ótimo", como se classifica a oração "que comprei"?|Subordinada adjetiva restritiva|Adjetiva restritiva|Subordinada adjetiva explicativa;Subordinada substantiva objetiva direta;Subordinada adverbial causal;Coordenada aditiva;Subordinada substantiva predicativa
3|gramatica|Em "Como estava cansado, saí cedo", como se classifica a oração "Como estava cansado"?|Subordinada adverbial causal|Adverbial causal|Subordinada adverbial comparativa;Subordinada adverbial conformativa;Coordenada explicativa;Subordinada adverbial concessiva;Subordinada adjetiva explicativa
3|gramatica|Em "Estudou muito, mas não passou", como se classifica a oração "mas não passou"?|Coordenada sindética adversativa|Adversativa;Coordenada adversativa|Coordenada sindética aditiva;Coordenada sindética conclusiva;Coordenada sindética explicativa;Coordenada sindética alternativa;Subordinada adverbial concessiva
3|gramatica|Em "Embora chovesse, saímos", como se classifica a oração "Embora chovesse"?|Subordinada adverbial concessiva|Adverbial concessiva;Concessiva|Subordinada adverbial causal;Subordinada adverbial condicional;Subordinada adverbial temporal;Coordenada sindética adversativa;Subordinada adverbial final
3|gramatica|Em "Se estudar, passará", como se classifica a oração "Se estudar"?|Subordinada adverbial condicional|Adverbial condicional;Condicional|Subordinada adverbial concessiva;Subordinada adverbial causal;Subordinada adverbial temporal;Subordinada adverbial final;Subordinada adverbial consecutiva
3|gramatica|Em "Falou tanto que ficou rouco", como se classifica a oração "que ficou rouco"?|Subordinada adverbial consecutiva|Adverbial consecutiva;Consecutiva|Subordinada adverbial comparativa;Subordinada adverbial causal;Subordinada adverbial final;Subordinada adverbial conformativa;Subordinada adverbial concessiva
3|gramatica|Em "É importante que todos participem", como se classifica a oração "que todos participem"?|Subordinada substantiva subjetiva|Substantiva subjetiva;Subjetiva|Subordinada substantiva objetiva direta;Subordinada substantiva predicativa;Subordinada substantiva completiva nominal;Subordinada substantiva apositiva;Subordinada adjetiva restritiva
3|gramatica|Em que tempo verbal está "eu cantara"?|Pretérito mais-que-perfeito do indicativo|Mais-que-perfeito;Pretérito mais-que-perfeito|Pretérito perfeito do indicativo;Pretérito imperfeito do indicativo;Futuro do pretérito do indicativo;Pretérito imperfeito do subjuntivo;Presente do subjuntivo
3|gramatica|Em que tempo verbal está "se eu cantasse"?|Pretérito imperfeito do subjuntivo|Imperfeito do subjuntivo|Futuro do subjuntivo;Pretérito mais-que-perfeito do indicativo;Futuro do pretérito do indicativo;Presente do subjuntivo;Pretérito imperfeito do indicativo
3|gramatica|Em que tempo verbal está "quando eu cantar"?|Futuro do subjuntivo||Futuro do presente do indicativo;Infinitivo impessoal;Presente do subjuntivo;Pretérito imperfeito do subjuntivo;Futuro do pretérito do indicativo
3|gramatica|Em "Precisa-se de funcionários", qual é o tipo de sujeito?|Sujeito indeterminado|Indeterminado|Sujeito simples;Sujeito oculto;Oração sem sujeito;Sujeito composto;Agente da passiva
3|gramatica|Em "Vendem-se casas", qual é a função sintática de "casas"?|Sujeito|Sujeito paciente;Sujeito simples|Objeto direto;Objeto indireto;Adjunto adverbial;Predicativo do sujeito;Agente da passiva
3|gramatica|Que figura de linguagem há em "Li Machado de Assis"?|Metonímia||Metáfora;Hipérbole;Catacrese;Eufemismo;Antítese
3|gramatica|Qual destas palavras é oxítona?|Ruim||Rubrica;Gratuito;Pudico;Ibero;Avaro
1|ufc|Em que ano aconteceu o primeiro evento do UFC?|1993||1989;1991;1995;1997;2000
1|ufc|Quantos minutos dura cada round no UFC?|5|Cinco|3;4;6;10;2
1|ufc|Qual lutador irlandês tem o apelido "The Notorious"?|Conor McGregor|McGregor|Nate Diaz;Dustin Poirier;Michael Bisping;Jon Jones;Khabib Nurmagomedov
2|ufc|Quantos rounds tem uma luta de cinturão no UFC?|5|Cinco|3;4;6;7;12
2|ufc|Quem é o presidente do UFC desde 2001?|Dana White|Dana|Vince McMahon;Joe Rogan;Bruce Buffer;Don King;Scott Coker
2|ufc|Qual brasileiro foi campeão peso-médio do UFC e defendeu o cinturão 10 vezes seguidas?|Anderson Silva|Anderson Spider;Spider|Vitor Belfort;José Aldo;Lyoto Machida;Wanderlei Silva;Rodrigo Minotauro
2|ufc|Qual brasileira foi campeã do UFC ao mesmo tempo nas categorias galo e pena?|Amanda Nunes|Amanda Leoa|Cris Cyborg;Jéssica Andrade;Mackenzie Dern;Taila Santos;Bethe Correia
2|ufc|Qual lutador russo se aposentou invicto, com cartel de 29 vitórias e nenhuma derrota?|Khabib Nurmagomedov|Khabib|Islam Makhachev;Fedor Emelianenko;Petr Yan;Alexander Volkov;Zabit Magomedsharipov
2|ufc|Qual brasileiro, apelidado de "do Bronx", foi campeão peso-leve do UFC?|Charles Oliveira|Charles do Bronx;Do Bronx|José Aldo;Renato Moicano;Gilbert Burns;Thiago Alves;Edson Barboza
3|ufc|Quem venceu o UFC 1, em 1993?|Royce Gracie||Rickson Gracie;Ken Shamrock;Royler Gracie;Hélio Gracie;Dan Severn
3|ufc|Qual brasileiro foi o primeiro campeão peso-pena da história do UFC?|José Aldo|Aldo|Charles Oliveira;Renan Barão;Lyoto Machida;Anderson Silva;Rafael dos Anjos
3|ufc|Qual brasileiro conquistou o cinturão peso-pesado do UFC finalizando Cain Velasquez em 2015?|Fabrício Werdum|Werdum|Júnior Cigano;Rodrigo Minotauro;Antônio Pezão;Vitor Belfort;Alex Pereira
3|ufc|Qual brasileiro, apelidado de "Poatan", foi campeão do UFC nos médios e nos meio-pesados?|Alex Pereira|Poatan|Glover Teixeira;Lyoto Machida;Anderson Silva;Maurício Shogun;Paulo Borrachinha
1|futebol|Quantas Copas do Mundo a seleção brasileira masculina ganhou até 2022?|5|Cinco|4;6;3;7;2
1|futebol|Quantos jogadores cada time tem em campo numa partida de futebol?|11|Onze|10;12;9;7;8
1|futebol|Qual jogador brasileiro era conhecido como "Fenômeno"?|Ronaldo|Ronaldo Nazário|Romário;Ronaldinho;Rivaldo;Adriano;Kaká
1|futebol|Qual seleção venceu a Copa do Mundo de 2022, no Catar?|Argentina||França;Croácia;Brasil;Marrocos;Inglaterra
1|futebol|Qual foi o placar de Brasil x Alemanha na semifinal da Copa de 2014?|1 a 7|7 a 1;1x7;7x1|0 a 7;1 a 6;2 a 7;0 a 5;1 a 5
2|futebol|Em que ano o Brasil ganhou sua primeira Copa do Mundo?|1958||1950;1962;1954;1970;1938
2|futebol|Qual seleção venceu a Copa do Mundo de 2014?|Alemanha||Argentina;Brasil;Holanda;Espanha;França
2|futebol|Qual jogador ganhou mais Bolas de Ouro na história?|Lionel Messi|Messi|Cristiano Ronaldo;Michel Platini;Johan Cruyff;Ronaldo;Zinedine Zidane
2|futebol|Qual clube tem mais títulos da Liga dos Campeões da UEFA?|Real Madrid||Milan;Bayern de Munique;Liverpool;Barcelona;Ajax
2|futebol|Em que país foi disputada a primeira Copa do Mundo, em 1930?|Uruguai||Itália;Brasil;Argentina;França;Inglaterra
2|futebol|O "Maracanaço", em 1950, foi a derrota do Brasil para qual seleção?|Uruguai||Argentina;Itália;Suécia;Alemanha;Hungria
2|futebol|Quem foi o técnico do Brasil no pentacampeonato, em 2002?|Luiz Felipe Scolari|Felipão;Scolari|Carlos Alberto Parreira;Zagallo;Tite;Vanderlei Luxemburgo;Dunga
2|futebol|Qual brasileiro foi eleito o melhor jogador do mundo pela FIFA em 2007?|Kaká||Ronaldinho;Ronaldo;Rivaldo;Romário;Neymar
2|futebol|Qual clube brasileiro venceu a Libertadores de 2019 com virada sobre o River Plate?|Flamengo||Palmeiras;Grêmio;Athletico Paranaense;Santos;Atlético Mineiro
3|futebol|Quem é o maior artilheiro da história das Copas do Mundo?|Miroslav Klose|Klose|Ronaldo;Gerd Müller;Just Fontaine;Pelé;Lionel Messi
3|futebol|Qual clube brasileiro venceu o primeiro Mundial de Clubes da FIFA, em 2000?|Corinthians||Vasco;Palmeiras;São Paulo;Flamengo;Santos
3|futebol|Qual seleção venceu a Eurocopa de 2024?|Espanha||Inglaterra;França;Alemanha;Itália;Portugal
3|futebol|Quantos gols Pelé marcou em Copas do Mundo?|12|Doze|8;10;15;16;14
3|futebol|Qual seleção o Brasil venceu na final da Copa de 2002?|Alemanha||Turquia;Itália;França;Argentina;Holanda
1|nba|Quantos pontos vale uma cesta feita de fora do arco no basquete?|3|Três|2;4;1;5;6
1|nba|Quantos jogadores de cada time ficam em quadra no basquete?|5|Cinco|6;4;7;11;3
2|nba|Quantos títulos da NBA Michael Jordan conquistou?|6|Seis|5;4;7;8;3
2|nba|Por qual franquia Kobe Bryant jogou a carreira inteira?|Los Angeles Lakers|Lakers|Boston Celtics;Chicago Bulls;Miami Heat;New York Knicks;Golden State Warriors
2|nba|Qual jogador grego é conhecido como "The Greek Freak"?|Giannis Antetokounmpo|Giannis|Nikola Jokić;Luka Dončić;Kristaps Porziņģis;Dirk Nowitzki;Tony Parker
2|nba|Qual jogador é o maior cestinha da história da NBA?|LeBron James|LeBron|Kareem Abdul-Jabbar;Michael Jordan;Karl Malone;Kobe Bryant;Kevin Durant
2|nba|Qual jogador é o líder histórico de cestas de 3 pontos na NBA?|Stephen Curry|Curry;Steph Curry|Ray Allen;Reggie Miller;Klay Thompson;James Harden;Damian Lillard
3|nba|Qual jogador marcou 100 pontos em uma única partida da NBA, em 1962?|Wilt Chamberlain|Chamberlain|Kobe Bryant;Michael Jordan;Elgin Baylor;Bill Russell;Kareem Abdul-Jabbar
3|nba|Qual brasileiro foi campeão da NBA com o San Antonio Spurs em 2014?|Tiago Splitter|Splitter|Anderson Varejão;Nenê Hilário;Leandro Barbosa;Raulzinho;Cristiano Felício
3|nba|Qual brasileiro foi campeão da NBA com o Golden State Warriors em 2015?|Leandro Barbosa|Leandrinho|Tiago Splitter;Anderson Varejão;Nenê Hilário;Bruno Caboclo;Lucas Bebê
3|nba|Qual jogador ganhou 11 títulos da NBA, o recorde da liga?|Bill Russell|Russell|Sam Jones;Michael Jordan;Kareem Abdul-Jabbar;Robert Horry;Tim Duncan
3|nba|Qual jogador sérvio foi eleito MVP da NBA em 2021, 2022 e 2024?|Nikola Jokić|Jokić;Jokic|Luka Dončić;Giannis Antetokounmpo;Joel Embiid;Bogdan Bogdanović;Vlade Divac
3|nba|Qual franquia somou 18 títulos da NBA até 2024, a maior marca da liga?|Boston Celtics|Celtics|Los Angeles Lakers;Chicago Bulls;Golden State Warriors;San Antonio Spurs;Miami Heat
1|musica|Qual banda britânica tinha John Lennon e Paul McCartney?|The Beatles|Beatles|The Rolling Stones;Queen;The Who;Pink Floyd;Led Zeppelin
1|musica|Quem foi o vocalista do Queen?|Freddie Mercury|Mercury|Brian May;Mick Jagger;Robert Plant;Roger Taylor;David Bowie
1|musica|Quem ficou conhecido como "Rei do Pop"?|Michael Jackson||Elvis Presley;Prince;Stevie Wonder;Justin Timberlake;James Brown
1|musica|Qual cantor brasileiro é chamado de "Rei"?|Roberto Carlos||Erasmo Carlos;Tim Maia;Ronnie Von;Jerry Adriani;Agnaldo Timóteo
2|musica|Qual compositor alemão ficou surdo e compôs a Nona Sinfonia?|Ludwig van Beethoven|Beethoven|Wolfgang Amadeus Mozart;Johann Sebastian Bach;Johannes Brahms;Richard Wagner;Joseph Haydn
2|musica|Qual gênero musical surgiu no Brasil no fim dos anos 1950 com João Gilberto e Tom Jobim?|Bossa nova||Samba-canção;Tropicália;Choro;Jovem Guarda;Axé
2|musica|Quem compôs "Garota de Ipanema" com Vinicius de Moraes?|Tom Jobim|Antônio Carlos Jobim|João Gilberto;Chico Buarque;Caetano Veloso;Toquinho;Baden Powell
2|musica|Qual movimento musical de 1967-68 teve Caetano Veloso e Gilberto Gil à frente?|Tropicália|Tropicalismo|Bossa nova;Jovem Guarda;Clube da Esquina;Manguebeat;Vanguarda Paulista
2|musica|Quem compôs "As Quatro Estações"?|Antonio Vivaldi|Vivaldi|Johann Sebastian Bach;Wolfgang Amadeus Mozart;Georg Friedrich Händel;Frédéric Chopin;Piotr Tchaikovsky
2|musica|Qual banda lançou o álbum "The Dark Side of the Moon", em 1973?|Pink Floyd||Led Zeppelin;The Beatles;Queen;Genesis;Deep Purple
2|musica|Quantas notas tem a escala musical de dó a si?|7|Sete|8;5;12;6;10
3|musica|Qual movimento musical de Recife, nos anos 1990, teve Chico Science & Nação Zumbi?|Manguebeat|Mangue beat;Movimento mangue|Tropicália;Axé music;Clube da Esquina;Lambada;Brega-funk
3|musica|Qual cantora brasileira tinha o apelido de "Pimentinha"?|Elis Regina|Elis|Gal Costa;Maria Bethânia;Rita Lee;Clara Nunes;Nara Leão
3|musica|Qual banda brasileira de metal lançou o álbum "Roots", em 1996?|Sepultura||Angra;Krisiun;Ratos de Porão;Viper;Shaman
3|musica|Qual instrumento Jimi Hendrix tocava?|Guitarra||Bateria;Baixo;Piano;Saxofone;Violino
3|musica|Qual compositor brasileiro escreveu as "Bachianas Brasileiras"?|Heitor Villa-Lobos|Villa-Lobos|Carlos Gomes;Ernesto Nazareth;Chiquinha Gonzaga;Pixinguinha;Camargo Guarnieri
1|economia|O que é inflação?|Aumento geral e contínuo dos preços|Alta dos preços|Queda geral dos preços;Aumento do desemprego;Crescimento do PIB;Valorização da moeda;Aumento das exportações
1|economia|Qual plano econômico criou a moeda Real, em 1994?|Plano Real||Plano Cruzado;Plano Collor;Plano Verão;Plano Bresser;Plano Brady
2|economia|Qual é a taxa básica de juros da economia brasileira?|Selic|Taxa Selic|IPCA;CDI;TJLP;IGP-M;TR
2|economia|Qual índice mede a inflação oficial do Brasil?|IPCA||IGP-M;Selic;CDI;PIB;Ibovespa
2|economia|O que o PIB mede?|A soma dos bens e serviços finais produzidos num período|Produção total de bens e serviços|O total de impostos arrecadados;A dívida pública;O saldo da balança comercial;A riqueza acumulada das famílias;As reservas internacionais
2|economia|Qual é o principal índice da bolsa de valores brasileira?|Ibovespa||IPCA;Dow Jones;Nasdaq;S&P 500;Selic
2|economia|O que é deflação?|Queda geral dos preços||Aumento geral dos preços;Queda do PIB;Aumento do desemprego;Desvalorização da moeda;Alta dos juros
2|economia|Quem escreveu "A Riqueza das Nações" (1776)?|Adam Smith|Smith|Karl Marx;John Maynard Keynes;David Ricardo;Milton Friedman;Thomas Malthus
2|economia|Quem escreveu "O Capital"?|Karl Marx|Marx|Adam Smith;John Maynard Keynes;Max Weber;Pierre-Joseph Proudhon;Georg Hegel
2|economia|Pela lei da oferta e da procura, se a procura sobe e a oferta não muda, o preço tende a:|Subir|Aumentar|Cair;Permanecer igual;Ser tabelado;Desaparecer;Zerar
3|economia|Qual comitê do Banco Central define a taxa Selic?|Copom|Comitê de Política Monetária|Conselho Monetário Nacional;Ministério da Fazenda;CVM;Receita Federal;Tesouro Nacional
3|economia|O que é estagflação?|Inflação alta com economia estagnada|Inflação com estagnação|Crescimento rápido sem inflação;Queda de preços com crescimento;Juros zerados por muito tempo;Desemprego baixo com deflação;Moeda forte com exportações altas
3|economia|Qual era a moeda do Brasil logo antes do Real?|Cruzeiro real||Cruzado;Cruzeiro;Cruzado novo;Réis;Mil-réis
3|economia|Qual economista defendeu, em 1936, a ação do Estado para combater crises e desemprego?|John Maynard Keynes|Keynes|Friedrich Hayek;Milton Friedman;Adam Smith;Ludwig von Mises;David Ricardo
3|economia|O que é superávit primário?|Receitas do governo maiores que as despesas, sem contar os juros|Receitas maiores que despesas sem juros|Despesas maiores que as receitas;Exportações maiores que importações;Lucro das estatais;PIB crescendo acima de 3%;Reservas em dólar maiores que a dívida
3|economia|O que é o PIX?|Sistema de pagamentos instantâneos do Banco Central|Pagamento instantâneo|Imposto sobre transações;Cartão de crédito do governo;Moeda digital privada;Título do Tesouro;Programa de crédito rural
1|direito|Em que ano foi promulgada a atual Constituição brasileira?|1988||1946;1967;1985;1989;1991
1|direito|Qual é a maioridade penal no Brasil?|18 anos|18|16 anos;21 anos;17 anos;14 anos;12 anos
1|direito|Qual lei protege as mulheres contra a violência doméstica?|Lei Maria da Penha|Maria da Penha|Lei Carolina Dieckmann;Lei Seca;Lei do Ventre Livre;Lei Rouanet;Lei da Ficha Limpa
1|direito|Quais são os três Poderes da República?|Executivo, Legislativo e Judiciário||Executivo, Legislativo e Militar;Federal, Estadual e Municipal;Executivo, Judiciário e Moderador;Legislativo, Judiciário e Ministério Público;Presidência, Senado e Câmara
2|direito|Qual é a mais alta corte do Brasil, guardiã da Constituição?|STF|Supremo Tribunal Federal;Supremo|STJ;TSE;TST;STM;TCU
2|direito|Quantos ministros compõem o STF?|11|Onze|9;13;15;7;33
2|direito|A partir de que idade o voto é obrigatório no Brasil?|18 anos|18|16 anos;17 anos;21 anos;20 anos;15 anos
2|direito|A partir de que idade o jovem já pode votar (voto facultativo)?|16 anos|16|15 anos;17 anos;14 anos;18 anos;12 anos
2|direito|Qual código reúne os direitos de quem compra produtos e serviços?|Código de Defesa do Consumidor|CDC|Código Civil;Código Penal;CLT;ECA;Código Comercial
2|direito|Qual lei reúne as regras do trabalho com carteira assinada?|CLT|Consolidação das Leis do Trabalho|CDC;ECA;Código Civil;Lei Maria da Penha;Código Penal
2|direito|O ECA é o estatuto que protege quem?|Crianças e adolescentes||Idosos;Pessoas com deficiência;Estrangeiros;Indígenas;Torcedores
2|direito|Qual lei impede a candidatura de políticos condenados por órgão colegiado?|Lei da Ficha Limpa|Ficha Limpa|Lei Seca;Lei de Responsabilidade Fiscal;Lei Maria da Penha;Lei Rouanet;Lei Áurea
2|direito|Qual lei pune quem dirige depois de beber álcool, com tolerância zero?|Lei Seca||Lei da Ficha Limpa;Lei Maria da Penha;Lei Carolina Dieckmann;Lei Rouanet;Lei Pelé
2|direito|Quantos anos dura o mandato de um senador?|8 anos|8;Oito anos|4 anos;6 anos;5 anos;10 anos;2 anos
2|direito|Quantos senadores cada estado elege?|3|Três|2;4;5;1;6
2|direito|Qual é a idade mínima para se candidatar a Presidente da República?|35 anos|35|30 anos;21 anos;18 anos;40 anos;25 anos
2|direito|A Lei Rouanet trata de:|Incentivo à cultura|Cultura|Proteção de dados;Direitos do consumidor;Trânsito;Meio ambiente;Licitações públicas
3|direito|O que é a LGPD?|Lei Geral de Proteção de Dados||Lei Geral da Previdência Digital;Lei de Gestão Pública Descentralizada;Lei Geral de Patentes e Direitos;Lei de Garantia Plena do Devedor;Lei Geral de Preços e Descontos
3|direito|Qual lei de 2012 tipificou a invasão de dispositivos informáticos?|Lei Carolina Dieckmann||Lei Maria da Penha;LGPD;Lei Seca;Lei Rouanet;Lei Pelé
3|direito|Em que ano a CLT foi criada, no governo Vargas?|1943||1930;1937;1945;1950;1934
3|direito|Pelo CDC, em quantos dias se pode desistir de uma compra feita pela internet?|7 dias|7;Sete dias|15 dias;30 dias;3 dias;10 dias;90 dias
3|direito|Qual remédio constitucional protege a liberdade de locomoção?|Habeas corpus||Habeas data;Mandado de segurança;Mandado de injunção;Ação popular;Ação civil pública
3|direito|Qual remédio constitucional garante acesso a informações pessoais em bancos de dados públicos?|Habeas data||Habeas corpus;Mandado de segurança;Mandado de injunção;Ação popular;Ação civil pública
3|direito|Quantos deputados federais compõem a Câmara dos Deputados?|513||81;500;594;450;600
3|direito|Qual destes itens é cláusula pétrea da Constituição de 1988?|O voto direto, secreto, universal e periódico|Voto direto, secreto, universal e periódico|O voto obrigatório;O número de ministros do STF;O sistema presidencialista;A duração do mandato presidencial;O número de estados
3|direito|Qual lei de responsabilidade limita os gastos com pessoal dos governos?|Lei de Responsabilidade Fiscal|LRF|Lei da Ficha Limpa;Lei de Licitações;Lei Rouanet;LGPD;Lei Seca
1|politica|Onde fica a sede da ONU?|Nova York|Nova Iorque;New York|Genebra;Washington;Paris;Bruxelas;Haia
1|politica|Qual país saiu da União Europeia no Brexit?|Reino Unido||Noruega;Suíça;Grécia;Dinamarca;Irlanda
2|politica|Quantos membros permanentes tem o Conselho de Segurança da ONU?|5|Cinco|10;15;7;3;6
2|politica|Qual destes países NÃO é membro permanente do Conselho de Segurança da ONU?|Alemanha||Estados Unidos;Rússia;China;França;Reino Unido
2|politica|Onde fica a sede da OTAN?|Bruxelas||Washington;Londres;Paris;Genebra;Berlim
2|politica|Em que cidade fica o Tribunal Penal Internacional?|Haia||Genebra;Nova York;Bruxelas;Estrasburgo;Viena
2|politica|Qual país invadiu a Ucrânia em larga escala em fevereiro de 2022?|Rússia||Belarus;Polônia;China;Turquia;Hungria
2|politica|Qual país passou a ter a maior população do mundo em 2023?|Índia||China;Estados Unidos;Indonésia;Paquistão;Nigéria
2|politica|O Acordo de Paris, de 2015, trata de quê?|Mudanças climáticas|Clima;Aquecimento global|Comércio internacional;Armas nucleares;Refugiados;Direitos humanos;Pesca nos oceanos
2|politica|Qual cidade brasileira sediou a COP30, em 2025?|Belém||Manaus;Rio de Janeiro;Brasília;São Paulo;Recife
3|politica|Qual organização regula o comércio internacional e tem sede em Genebra?|OMC|Organização Mundial do Comércio|FMI;Banco Mundial;OCDE;OMS;OIT
3|politica|Qual português assumiu o cargo de Secretário-Geral da ONU em 2017?|António Guterres|Guterres|José Manuel Barroso;Mário Soares;Ban Ki-moon;Kofi Annan;Javier Solana
3|politica|Qual país presidiu o G20 em 2024, com a cúpula no Rio de Janeiro?|Brasil||Índia;África do Sul;Itália;Indonésia;Arábia Saudita
3|politica|Em que cidade fica a sede da Comissão Europeia?|Bruxelas||Estrasburgo;Luxemburgo;Frankfurt;Paris;Berlim
3|politica|Qual é o principal órgão judicial da ONU, sediado em Haia?|Corte Internacional de Justiça|CIJ|Tribunal Penal Internacional;Tribunal Europeu de Direitos Humanos;Corte Interamericana de Direitos Humanos;Conselho de Segurança;Tribunal de Nuremberg
3|politica|Qual aliança militar foi criada em 1949, liderada pelos EUA?|OTAN|NATO|Pacto de Varsóvia;ONU;OEA;ASEAN;Liga Árabe
3|politica|Qual aliança militar, liderada pela URSS, foi criada em 1955?|Pacto de Varsóvia||OTAN;Comecon;Liga Árabe;OEA;SEATO
`;

// Capitais dos estados brasileiros (sem alternativas, o jogador digita): dif|"de/do/da" + estado|capital(/variantes)
var CAPITAIS_BR = `
1|de São Paulo|São Paulo|SP
1|do Rio de Janeiro|Rio de Janeiro|Rio
1|de Minas Gerais|Belo Horizonte|BH
1|da Bahia|Salvador
1|de Pernambuco|Recife
1|do Rio Grande do Sul|Porto Alegre
1|do Paraná|Curitiba
1|do Ceará|Fortaleza
1|do Amazonas|Manaus
2|de Santa Catarina|Florianópolis|Floripa
2|do Pará|Belém
2|de Goiás|Goiânia
2|do Espírito Santo|Vitória
2|do Maranhão|São Luís
2|da Paraíba|João Pessoa
2|do Rio Grande do Norte|Natal
2|de Alagoas|Maceió
2|de Mato Grosso|Cuiabá
2|de Mato Grosso do Sul|Campo Grande
3|do Piauí|Teresina
3|de Sergipe|Aracaju
3|do Tocantins|Palmas
3|de Rondônia|Porto Velho
3|de Roraima|Boa Vista
3|do Amapá|Macapá
3|do Acre|Rio Branco
`;
