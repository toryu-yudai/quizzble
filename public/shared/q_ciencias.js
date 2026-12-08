// Ciências: dif|área|pergunta|resposta|variantes(;)|alternativas erradas(;)
var CIENCIAS_TXT = `
1|eco|Como se chama o conjunto de seres vivos de uma mesma espécie que vivem numa mesma área ao mesmo tempo?|População||Comunidade;Ecossistema;Bioma;Biosfera;Nicho ecológico
1|eco|Como se chama o conjunto de populações de espécies diferentes que vivem e interagem numa mesma área?|Comunidade|Biocenose|População;Ecossistema;Habitat;Bioma;Biosfera
1|eco|Como se chama o conjunto formado pela comunidade de seres vivos e pelo ambiente físico com que ela interage?|Ecossistema||Bioma;Comunidade;População;Habitat;Biosfera
2|eco|Como se chama o papel ou "modo de vida" de uma espécie no ecossistema (o que come, quando age, como se relaciona)?|Nicho ecológico|Nicho|Habitat;Biótopo;Bioma;Ecótono;Território
2|eco|Como se chama o lugar físico onde uma espécie vive (seu "endereço")?|Habitat|Hábitat|Nicho ecológico;Bioma;Ecótono;Biosfera;Comunidade
1|eco|Como se chamam os organismos que produzem o próprio alimento, como as plantas?|Produtores|Autótrofos;Autotróficos;Produtor|Consumidores primários;Decompositores;Heterótrofos;Consumidores secundários;Detritívoros
1|eco|Como se chamam os seres, como fungos e bactérias, que degradam a matéria orgânica morta e devolvem nutrientes ao ambiente?|Decompositores|Decompositor|Produtores;Consumidores primários;Parasitas;Predadores;Autótrofos
1|eco|Como se chamam os animais que se alimentam diretamente dos produtores (os herbívoros)?|Consumidores primários|Consumidor primário|Consumidores secundários;Consumidores terciários;Decompositores;Produtores;Predadores de topo
2|eco|Qual relação ecológica beneficia as duas espécies e é obrigatória, como nos liquens (fungo + alga)?|Mutualismo||Comensalismo;Inquilinismo;Protocooperação;Parasitismo;Amensalismo
2|eco|Qual relação ecológica beneficia uma espécie sem prejudicar nem beneficiar a outra, como a rêmora e o tubarão?|Comensalismo||Mutualismo;Parasitismo;Protocooperação;Amensalismo;Predatismo
2|eco|Qual relação ecológica beneficia as duas espécies, mas não é obrigatória, como o pássaro-palito e o crocodilo?|Protocooperação|Cooperação|Mutualismo;Comensalismo;Inquilinismo;Simbiose obrigatória;Parasitismo
1|eco|Qual relação ecológica ocorre quando um organismo vive à custa de outro, prejudicando-o, geralmente sem matá-lo de imediato?|Parasitismo||Predatismo;Comensalismo;Mutualismo;Competição;Amensalismo
2|eco|Como se chama a substituição gradual e ordenada de comunidades num local até se formar uma comunidade estável?|Sucessão ecológica|Sucessão|Seleção natural;Especiação;Eutrofização;Deriva genética;Biomagnificação
3|eco|Como se chama a comunidade estável e final de uma sucessão ecológica?|Comunidade clímax|Clímax;Climax|Comunidade pioneira;Ecese;Sere;Ecótono;Biocenose
2|eco|Como se chamam os primeiros organismos a colonizar uma rocha nua numa sucessão primária, como os liquens?|Espécies pioneiras|Pioneiras;Comunidade pioneira;Pioneiros|Espécies clímax;Decompositores;Espécies exóticas;Espécies endêmicas;Consumidores primários
2|eco|Como se chama o acúmulo progressivo de substâncias tóxicas (como mercúrio ou DDT) ao longo da cadeia alimentar?|Biomagnificação|Magnificação trófica;Bioacumulação|Eutrofização;Biorremediação;Lixiviação;Sucessão ecológica;Fixação biológica
2|eco|Como se chama o excesso de nutrientes na água que provoca proliferação de algas e falta de oxigênio?|Eutrofização||Biomagnificação;Assoreamento;Lixiviação;Salinização;Desertificação
2|eco|Qual processo, feito por bactérias como as do gênero Rhizobium, transforma o N₂ do ar em compostos aproveitáveis pelas plantas?|Fixação biológica do nitrogênio|Fixação do nitrogênio;Fixação de nitrogênio;Fixação biológica|Desnitrificação;Nitrificação;Amonificação;Fotossíntese;Respiração celular
3|eco|Qual etapa do ciclo do nitrogênio devolve N₂ à atmosfera, feita por bactérias em solos pobres em oxigênio?|Desnitrificação||Nitrificação;Amonificação;Fixação biológica;Nitratação;Mineralização
3|eco|Como se chama a conversão de amônia em nitrito e depois em nitrato por bactérias do solo?|Nitrificação||Desnitrificação;Amonificação;Fixação biológica;Assimilação;Mineralização
2|eco|Como se chama a zona de transição entre dois ecossistemas ou biomas, geralmente rica em espécies?|Ecótono|Ecotono|Habitat;Nicho;Bioma;Biótopo;Biosfera
1|eco|Como se chama a camada da Terra onde existe vida, abrangendo partes do solo, da água e do ar?|Biosfera||Litosfera;Hidrosfera;Atmosfera;Troposfera;Mesosfera
1|eco|Qual bioma brasileiro, de savana, ocupa o Planalto Central e tem árvores de troncos retorcidos?|Cerrado||Caatinga;Pampa;Mata Atlântica;Pantanal;Amazônia
1|eco|Qual bioma exclusivamente brasileiro, do semiárido nordestino, tem plantas que perdem as folhas na seca?|Caatinga||Cerrado;Pampa;Pantanal;Mata Atlântica;Restinga
1|eco|Qual bioma brasileiro é a maior planície alagável do mundo?|Pantanal||Amazônia;Cerrado;Pampa;Caatinga;Mata Atlântica
2|eco|Qual bioma brasileiro, de campos com gramíneas, ocorre no Rio Grande do Sul?|Pampa|Campos Sulinos|Cerrado;Caatinga;Pantanal;Mata de Araucárias;Restinga
2|eco|Qual bioma frio, de florestas de coníferas, cobre o norte do Canadá e da Rússia?|Taiga|Floresta boreal|Tundra;Estepe;Savana;Floresta temperada;Pradaria
2|eco|Qual bioma das altas latitudes tem solo permanentemente congelado (permafrost), musgos e liquens?|Tundra||Taiga;Estepe;Deserto;Savana;Floresta boreal
2|eco|Qual bioma africano tem gramíneas com árvores esparsas e grandes manadas de herbívoros?|Savana||Estepe;Tundra;Taiga;Pradaria;Floresta tropical
3|eco|Qual ecossistema costeiro, de água salobra e solo lodoso, tem árvores com raízes-escora?|Manguezal|Mangue|Restinga;Recife de coral;Dunas;Várzea;Igapó
3|eco|Qual princípio diz que duas espécies com exatamente o mesmo nicho não coexistem indefinidamente?|Princípio da exclusão competitiva|Exclusão competitiva;Princípio de Gause|Princípio de Hardy-Weinberg;Lei do mínimo;Princípio de Allee;Regra de Bergmann;Lei da tolerância
3|eco|Qual lei diz que o crescimento é limitado pelo recurso mais escasso, e não pelo total de recursos?|Lei do mínimo|Lei de Liebig;Lei do mínimo de Liebig|Lei da tolerância de Shelford;Princípio da exclusão competitiva;Regra de Bergmann;Regra de Allen;Lei de Hardy-Weinberg
2|eco|Aproximadamente quanto da energia de um nível trófico passa para o nível seguinte?|Cerca de 10%|10%;10 por cento;dez por cento|Cerca de 50%;Cerca de 90%;Cerca de 1%;Cerca de 25%;Cerca de 75%
1|cel|Qual organela é responsável pela respiração celular e pela maior parte da produção de ATP?|Mitocôndria|Mitocondria;Mitocôndrias|Cloroplasto;Ribossomo;Complexo de Golgi;Lisossomo;Retículo endoplasmático
1|cel|Qual organela das células vegetais realiza a fotossíntese?|Cloroplasto|Cloroplastos|Mitocôndria;Vacúolo;Ribossomo;Complexo de Golgi;Peroxissomo
1|cel|Qual estrutura celular realiza a síntese de proteínas?|Ribossomo|Ribossomos|Lisossomo;Mitocôndria;Complexo de Golgi;Centríolo;Peroxissomo
2|cel|Qual organela modifica, empacota e distribui proteínas, formando vesículas de secreção?|Complexo de Golgi|Golgi;Aparelho de Golgi|Retículo endoplasmático rugoso;Lisossomo;Mitocôndria;Ribossomo;Peroxissomo
2|cel|Qual organela contém enzimas digestivas e realiza a digestão intracelular?|Lisossomo|Lisossomos|Peroxissomo;Ribossomo;Vacúolo;Complexo de Golgi;Centríolo
2|cel|Qual organela, coberta de ribossomos, participa da síntese de proteínas que serão exportadas?|Retículo endoplasmático rugoso|RER;Retículo endoplasmático granular;Retículo granular|Retículo endoplasmático liso;Complexo de Golgi;Lisossomo;Peroxissomo;Mitocôndria
3|cel|Qual organela, sem ribossomos, sintetiza lipídios e ajuda a desintoxicar as células do fígado?|Retículo endoplasmático liso|REL;Retículo agranular|Retículo endoplasmático rugoso;Complexo de Golgi;Peroxissomo;Lisossomo;Ribossomo
3|cel|Qual organela decompõe peróxido de hidrogênio usando a enzima catalase?|Peroxissomo|Peroxissomos|Lisossomo;Mitocôndria;Centríolo;Vacúolo;Ribossomo
1|cel|Qual estrutura envolve a célula e controla a entrada e a saída de substâncias?|Membrana plasmática|Membrana celular;Plasmalema|Parede celular;Citoplasma;Núcleo;Carioteca;Glicocálix
1|cel|Qual estrutura rígida, feita de celulose, envolve a célula vegetal por fora da membrana?|Parede celular|Parede celulósica|Membrana plasmática;Cápsula;Glicocálix;Carioteca;Citoesqueleto
1|cel|Como se chamam as células sem núcleo delimitado por membrana, como as bactérias?|Procariontes|Procarióticas;Procarionte;Procariotas;Procariotos|Eucariontes;Protozoários;Fungos;Vírus;Protistas
1|cel|Como se chama a divisão celular que gera duas células-filhas geneticamente idênticas à célula-mãe?|Mitose||Meiose;Brotamento;Fecundação;Citocinese;Crossing-over
1|cel|Como se chama a divisão celular que reduz o número de cromossomos pela metade e forma gametas?|Meiose||Mitose;Clonagem;Fecundação;Citocinese;Fissão binária
2|cel|Em qual fase da mitose os cromossomos se alinham no centro (equador) da célula?|Metáfase|Metafase|Prófase;Anáfase;Telófase;Interfase;Prometáfase
2|cel|Em qual fase da mitose as cromátides-irmãs se separam e migram para polos opostos?|Anáfase|Anafase|Metáfase;Prófase;Telófase;Interfase;Citocinese
3|cel|Em qual fase da meiose ocorre o crossing-over (permutação) entre cromossomos homólogos?|Prófase I|Profase I;Prófase 1|Metáfase I;Anáfase I;Telófase I;Prófase II;Metáfase II
2|cel|Como se chama a passagem de água por uma membrana semipermeável, do meio menos concentrado para o mais concentrado?|Osmose||Difusão simples;Difusão facilitada;Transporte ativo;Fagocitose;Pinocitose
2|cel|Qual transporte pela membrana gasta ATP e move substâncias contra o gradiente de concentração?|Transporte ativo||Difusão simples;Difusão facilitada;Osmose;Transporte passivo;Filtração
3|cel|Qual proteína de membrana bombeia 3 Na⁺ para fora e 2 K⁺ para dentro da célula, gastando ATP?|Bomba de sódio e potássio|Bomba de sódio-potássio;Na+/K+ ATPase;Bomba de Na/K|Canal de cálcio;Aquaporina;Bomba de prótons;Transportador de glicose;Canal de cloreto
2|cel|Como se chama a ingestão de partículas grandes pela célula por meio de pseudópodes?|Fagocitose||Pinocitose;Exocitose;Osmose;Clasmocitose;Difusão
1|cel|Qual estrutura guarda os cromossomos nas células eucariontes?|Núcleo|Nucleo|Nucléolo;Ribossomo;Citoplasma;Lisossomo;Centríolo
2|cel|Qual estrutura dentro do núcleo produz os RNAs ribossômicos?|Nucléolo|Nucleolo|Cromatina;Centríolo;Carioteca;Centrômero;Cariolinfa
3|cel|Como se chama a região do cromossomo onde as cromátides-irmãs ficam unidas?|Centrômero|Centromero|Telômero;Centríolo;Nucleossomo;Cromômero;Satélite
3|cel|Como se chamam as extremidades dos cromossomos, que encurtam a cada divisão celular?|Telômeros|Telômero;Telomeros|Centrômeros;Centríolos;Nucleossomos;Cinetócoros;Cromômeros
2|cel|Qual estrutura das células animais organiza o fuso mitótico e origina cílios e flagelos?|Centríolo|Centríolos;Centriolos;Centrossomo|Ribossomo;Lisossomo;Peroxissomo;Complexo de Golgi;Vacúolo
2|cel|Qual teoria afirma que mitocôndrias e cloroplastos se originaram de bactérias englobadas por outras células?|Teoria endossimbiótica|Endossimbiose;Teoria da endossimbiose|Teoria celular;Abiogênese;Panspermia;Teoria heterotrófica;Teoria autotrófica
1|cel|Qual teoria diz que todos os seres vivos são formados por células e que toda célula vem de outra célula?|Teoria celular||Teoria endossimbiótica;Teoria da evolução;Abiogênese;Teoria cromossômica da herança;Panspermia
2|cel|Qual molécula é a principal "moeda de energia" da célula?|ATP|Adenosina trifosfato;Trifosfato de adenosina|ADP;NADH;Glicose;Glicogênio;FADH2
2|cel|Em que local da célula ocorre a glicólise?|Citoplasma|Citosol|Matriz mitocondrial;Cristas mitocondriais;Núcleo;Cloroplasto;Complexo de Golgi
3|cel|Em que parte da mitocôndria ocorre o ciclo de Krebs?|Matriz mitocondrial|Matriz|Cristas mitocondriais;Membrana externa;Espaço intermembranas;Citoplasma;Estroma
3|cel|Em que parte do cloroplasto ocorre o ciclo de Calvin (fase química da fotossíntese)?|Estroma||Tilacoide;Grana;Membrana externa;Lúmen do tilacoide;Matriz
3|cel|Em que estruturas do cloroplasto ocorre a fase clara (fotoquímica) da fotossíntese?|Tilacoides|Tilacoide;Membrana dos tilacoides;Grana;Granum|Estroma;Matriz;Cristas;Membrana externa;Ribossomos
2|cel|Qual gás é liberado na fotossíntese, a partir da quebra da água?|Oxigênio|O2;Oxigenio;Gás oxigênio|Gás carbônico;Nitrogênio;Hidrogênio;Metano;Vapor d'água
3|cel|Como se chama a fermentação feita pelas leveduras, que produz etanol e CO₂?|Fermentação alcoólica|Alcoólica|Fermentação lática;Fermentação acética;Respiração aeróbica;Glicólise;Quimiossíntese
3|cel|Qual tipo de fermentação ocorre nos músculos humanos quando falta oxigênio?|Fermentação lática|Fermentação láctica;Lática|Fermentação alcoólica;Fermentação acética;Fermentação butírica;Respiração aeróbica;Quimiossíntese
1|mol|Qual molécula guarda a informação genética da maioria dos seres vivos, em forma de dupla hélice?|DNA|ADN;Ácido desoxirribonucleico|RNA;ATP;Proteína;Ribossomo;Glicogênio
1|mol|Quais cientistas propuseram o modelo de dupla hélice do DNA em 1953?|Watson e Crick|James Watson e Francis Crick;Crick e Watson|Mendel e Darwin;Pasteur e Koch;Avery e MacLeod;Hershey e Chase;Meselson e Stahl
1|mol|Qual base nitrogenada pareia com a adenina no DNA?|Timina||Citosina;Guanina;Uracila;Inosina;Tiamina
1|mol|Qual base nitrogenada pareia com a guanina?|Citosina||Timina;Adenina;Uracila;Inosina;Tiamina
2|mol|Qual base nitrogenada substitui a timina no RNA?|Uracila|Uracilo|Citosina;Adenina;Guanina;Inosina;Tiamina
2|mol|Como se chama a síntese de RNA a partir de um molde de DNA?|Transcrição|Transcricao|Tradução;Replicação;Transdução;Transformação;Splicing
2|mol|Como se chama a síntese de proteínas a partir do RNA mensageiro?|Tradução|Traducao|Transcrição;Replicação;Transcrição reversa;Splicing;Transdução
2|mol|Como se chama a duplicação do DNA antes da divisão celular?|Replicação|Replicação do DNA;Duplicação|Transcrição;Tradução;Recombinação;Mutação;Transposição
3|mol|Como se classifica a replicação do DNA, em que cada nova molécula conserva uma fita antiga?|Semiconservativa|Replicação semiconservativa;Semiconservativo|Conservativa;Dispersiva;Fragmentada;Contínua;Aleatória
2|mol|Qual enzima é a principal responsável por adicionar nucleotídeos na replicação do DNA?|DNA polimerase|DNA-polimerase|RNA polimerase;Helicase;Ligase;Primase;Transcriptase reversa
3|mol|Qual enzima abre a dupla hélice do DNA, separando as duas fitas?|Helicase||DNA polimerase;Ligase;Primase;Topoisomerase;RNA polimerase
3|mol|Qual enzima, presente em retrovírus como o HIV, sintetiza DNA a partir de RNA?|Transcriptase reversa|Transcriptase inversa;Retrotranscriptase|RNA polimerase;DNA polimerase;Integrase;Protease;Helicase
2|mol|Como se chama a sequência de três nucleotídeos do RNA mensageiro que codifica um aminoácido?|Códon|Codon;Códão|Anticódon;Gene;Íntron;Éxon;Nucleossomo
3|mol|Qual tipo de RNA leva os aminoácidos até o ribossomo?|RNA transportador|RNAt;tRNA;RNA de transferência|RNA mensageiro;RNA ribossômico;microRNA;RNA nuclear pequeno;RNA guia
3|mol|Como se chamam as regiões de um gene que são removidas do RNA antes da tradução?|Íntrons|Intron;Íntron;Introns|Éxons;Códons;Promotores;Telômeros;Operons
3|mol|Como se chama a remoção dos íntrons e a união dos éxons no RNA?|Splicing|Processamento do RNA|Tradução;Transcrição;Replicação;Crossing-over;Transposição
2|mol|Qual é a unidade básica do DNA, formada por açúcar, fosfato e base nitrogenada?|Nucleotídeo|Nucleotideo;Nucleótido|Aminoácido;Nucleossomo;Códon;Monossacarídeo;Ácido graxo
2|mol|Qual açúcar faz parte do DNA?|Desoxirribose||Ribose;Glicose;Frutose;Sacarose;Galactose
1|mol|Como se chama uma alteração na sequência de bases do DNA?|Mutação|Mutacao|Replicação;Transcrição;Recombinação;Tradução;Clonagem
1|mol|Como se chamam as moléculas formadas por cadeias de aminoácidos?|Proteínas|Proteína;Proteinas|Carboidratos;Lipídios;Ácidos nucleicos;Vitaminas;Nucleotídeos
2|mol|Como se chamam as proteínas que aceleram reações químicas nos seres vivos?|Enzimas|Enzima|Hormônios;Anticorpos;Vitaminas;Coenzimas;Neurotransmissores
2|mol|Qual ferramenta de edição genética, derivada de um sistema de defesa das bactérias, rendeu o Nobel de Química de 2020?|CRISPR-Cas9|CRISPR;Crispr cas9|PCR;Eletroforese;Sequenciamento de Sanger;Transferência nuclear;Anticorpos monoclonais
2|mol|Qual técnica produz milhões de cópias de um trecho de DNA em laboratório?|PCR|Reação em cadeia da polimerase|Eletroforese;CRISPR;Western blot;Cromatografia;ELISA
3|mol|Qual técnica separa fragmentos de DNA por tamanho usando um gel e corrente elétrica?|Eletroforese|Eletroforese em gel|PCR;Centrifugação;Cromatografia;Espectrometria de massa;Sequenciamento
2|mol|Qual monge é considerado o pai da genética, por seus experimentos com ervilhas?|Gregor Mendel|Mendel|Charles Darwin;Jean-Baptiste Lamarck;Thomas Morgan;Hugo de Vries;August Weismann
2|mol|Qual foi o primeiro mamífero clonado a partir de uma célula adulta (1996)?|Ovelha Dolly|Dolly|Gata CC;Camundongo Cumulina;Cão Snuppy;Vaca Vitória;Macaca Zhong Zhong
2|mol|Qual cientista apresentou a evolução por seleção natural em "A Origem das Espécies" (1859)?|Charles Darwin|Darwin|Jean-Baptiste Lamarck;Gregor Mendel;Georges Cuvier;Thomas Malthus;Carl Lineu
3|mol|Qual naturalista defendia a herança dos caracteres adquiridos pelo uso e desuso?|Lamarck|Jean-Baptiste Lamarck|Charles Darwin;Gregor Mendel;Georges Cuvier;August Weismann;Hugo de Vries
1|clima|Qual clima predomina na Amazônia, quente e úmido o ano todo?|Equatorial|Clima equatorial|Tropical;Semiárido;Subtropical;Temperado;Mediterrâneo
1|clima|Qual clima, com verão chuvoso e inverno seco, predomina no Brasil Central?|Tropical|Clima tropical;Tropical típico|Equatorial;Semiárido;Subtropical;Temperado;Desértico
1|clima|Qual clima do sertão nordestino tem chuvas escassas e irregulares?|Semiárido|Semiarido;Tropical semiárido|Equatorial;Tropical;Subtropical;Mediterrâneo;Tropical de altitude
2|clima|Qual clima predomina no Sul do Brasil, com estações bem definidas e chuvas bem distribuídas?|Subtropical|Clima subtropical|Tropical;Temperado oceânico;Semiárido;Equatorial;Mediterrâneo
2|clima|Qual clima tem verões quentes e secos e invernos amenos e chuvosos, como no sul da Europa?|Mediterrâneo|Mediterraneo;Clima mediterrâneo|Temperado oceânico;Subtropical úmido;Continental;Semiárido;Tropical
2|clima|Qual sistema de ventos sazonais traz chuvas intensas ao sul da Ásia no verão?|Monções|Moncoes;Monção|Alísios;El Niño;Ventos de oeste;Brisa marítima;Furacões
2|clima|Como se chama o aquecimento anormal das águas do Pacífico equatorial que altera o clima de várias regiões do mundo?|El Niño|El Nino|La Niña;Monções;Corrente de Humboldt;Zona de Convergência Intertropical;Oscilação do Atlântico Norte
2|clima|Como se chama o resfriamento anormal das águas do Pacífico equatorial, oposto ao El Niño?|La Niña|La Nina|El Niño;Corrente de Humboldt;Monção;Corrente do Golfo;Oscilação do Atlântico Norte
1|clima|Como se chama o fenômeno natural em que certos gases retêm parte do calor na atmosfera, mantendo a Terra aquecida?|Efeito estufa|Efeito de estufa|Inversão térmica;Ilha de calor;Camada de ozônio;Chuva ácida;Albedo
2|clima|Qual camada da atmosfera, onde ocorre a maior parte dos fenômenos do tempo, fica junto à superfície?|Troposfera||Estratosfera;Mesosfera;Termosfera;Exosfera;Ionosfera
2|clima|Em qual camada da atmosfera fica a maior concentração de ozônio?|Estratosfera||Troposfera;Mesosfera;Termosfera;Exosfera;Ionosfera
3|clima|Como se chama o fenômeno em que uma camada de ar quente fica sobre ar frio, retendo poluentes perto do solo?|Inversão térmica|Inversao termica|Efeito estufa;Ilha de calor;Chuva ácida;Smog fotoquímico;Frente fria
2|clima|Como se chama o aumento de temperatura das áreas urbanas em relação ao entorno rural?|Ilha de calor|Ilha de calor urbana|Inversão térmica;Efeito estufa;Albedo;Frente quente;Microclima de altitude
2|clima|Quais ventos constantes sopram das altas pressões subtropicais em direção ao Equador?|Ventos alísios|Alísios;Alisios|Ventos de oeste;Monções;Ventos polares de leste;Brisas;Corrente de jato
3|clima|Qual corrente oceânica quente leva calor do Golfo do México ao noroeste da Europa?|Corrente do Golfo|Gulf Stream|Corrente de Humboldt;Corrente das Canárias;Corrente do Brasil;Corrente de Benguela;Corrente do Labrador
3|clima|Qual corrente marítima fria, na costa do Peru e do Chile, contribui para a aridez do Atacama?|Corrente de Humboldt|Corrente do Peru;Humboldt|Corrente do Golfo;Corrente de Benguela;Corrente do Brasil;Corrente das Malvinas;Corrente da Califórnia
3|clima|Como se chama a chuva que ocorre quando o ar úmido sobe uma montanha, esfria e condensa?|Chuva orográfica|Chuva de relevo;Orográfica|Chuva convectiva;Chuva frontal;Chuva ácida;Garoa;Chuva de monção
3|clima|Como se chama a chuva causada pelo aquecimento do ar, que sobe rapidamente, típica das tardes de verão?|Chuva convectiva|Chuva de convecção;Convectiva|Chuva orográfica;Chuva frontal;Chuva ácida;Garoa;Chuva de monção
2|clima|Como se chama a zona de encontro em que uma massa de ar frio avança sobre uma quente, trazendo chuva e queda de temperatura?|Frente fria||Frente quente;Frente estacionária;Anticiclone;Inversão térmica;Ciclone tropical
2|clima|Como se chama a fração da radiação solar refletida por uma superfície (alta no gelo, baixa no asfalto)?|Albedo||Insolação;Emissividade;Radiação difusa;Efeito estufa;Irradiância
2|clima|Qual tipo de clima, muito frio e com solo congelado, ocorre nas regiões junto ao oceano Ártico e na Antártida?|Polar|Clima polar|Temperado continental;Frio de montanha;Mediterrâneo;Subtropical;Desértico
3|clima|Qual é o sistema de classificação climática mais usado no mundo, criado por um climatologista russo-alemão?|Classificação de Köppen|Köppen;Koppen;Köppen-Geiger|Classificação de Strahler;Escala Saffir-Simpson;Escala Fujita;Escala Beaufort;Classificação de Thornthwaite
2|clima|Qual escala classifica os furacões em categorias de 1 a 5?|Escala Saffir-Simpson|Saffir-Simpson|Escala Fujita;Escala Richter;Escala Beaufort;Escala Mercalli;Classificação de Köppen
2|clima|Qual escala classifica a intensidade dos tornados pelos danos causados?|Escala Fujita|Fujita;Escala Fujita aprimorada|Escala Saffir-Simpson;Escala Richter;Escala Beaufort;Escala Mercalli;Escala Douglas
3|clima|Qual escala estima a força do vento, de 0 a 12, pelo efeito sobre o mar e a terra?|Escala Beaufort|Beaufort|Escala Fujita;Escala Saffir-Simpson;Escala Douglas;Escala Richter;Escala Mercalli
2|clima|Como se chama a faixa de baixa pressão perto do Equador onde os alísios se encontram, com muita chuva?|Zona de Convergência Intertropical|ZCIT;Convergência intertropical|Zona de Convergência do Atlântico Sul;Cinturão de altas pressões subtropicais;Frente polar;Corrente de jato;Célula de Ferrel
1|clima|Como se chama o estado da atmosfera num momento e lugar, diferente do padrão de longo prazo (o clima)?|Tempo|Tempo atmosférico|Microclima;Estação;Previsão;Bioma;Umidade
1|astro|Qual é o maior planeta do Sistema Solar?|Júpiter|Jupiter|Saturno;Netuno;Urano;Terra;Marte
1|astro|Qual é o planeta mais próximo do Sol?|Mercúrio|Mercurio|Vênus;Marte;Terra;Plutão;Júpiter
1|astro|Qual é o planeta mais quente do Sistema Solar, por causa do forte efeito estufa?|Vênus|Venus|Mercúrio;Marte;Júpiter;Terra;Saturno
1|astro|Qual planeta é conhecido como "planeta vermelho"?|Marte||Vênus;Júpiter;Mercúrio;Saturno;Urano
1|astro|Qual planeta tem o sistema de anéis mais visível e famoso?|Saturno||Júpiter;Urano;Netuno;Marte;Vênus
2|astro|Qual planeta gira praticamente "deitado", com o eixo inclinado cerca de 98°?|Urano||Netuno;Saturno;Vênus;Júpiter;Marte
2|astro|Qual é o planeta mais distante do Sol?|Netuno||Urano;Saturno;Júpiter;Plutão;Éris
2|astro|Desde 2006, como Plutão é classificado?|Planeta anão|Planeta-anão|Planeta;Asteroide;Satélite natural;Cometa;Estrela anã
2|astro|Qual é o maior satélite natural do Sistema Solar, que orbita Júpiter?|Ganimedes||Titã;Europa;Io;Calisto;Lua
3|astro|Qual lua de Saturno tem atmosfera espessa e lagos de metano?|Titã|Tita;Titan|Encélado;Ganimedes;Europa;Io;Tritão
3|astro|Qual lua de Júpiter é o corpo com mais vulcões ativos do Sistema Solar?|Io||Europa;Ganimedes;Calisto;Titã;Encélado
3|astro|Qual é a menor das quatro luas galileanas de Júpiter, com superfície de gelo lisa e riscada?|Europa||Io;Ganimedes;Calisto;Titã;Tritão
1|astro|Qual é a estrela mais próxima da Terra?|Sol|O Sol|Proxima Centauri;Sirius;Alfa Centauri A;Betelgeuse;Estrela Polar
2|astro|Depois do Sol, qual é a estrela mais próxima da Terra?|Proxima Centauri|Próxima Centauri;Próxima do Centauro|Sirius;Alfa Centauri A;Estrela de Barnard;Betelgeuse;Vega
2|astro|Qual é a estrela mais brilhante do céu noturno?|Sirius|Sírius;Sirio|Canopus;Vega;Betelgeuse;Rigel;Arcturus
1|astro|Como se chama a galáxia onde está o Sistema Solar?|Via Láctea|Via Lactea|Andrômeda;Galáxia do Triângulo;Grande Nuvem de Magalhães;Galáxia do Sombreiro;Galáxia do Redemoinho
2|astro|Qual é a grande galáxia espiral mais próxima da Via Láctea?|Andrômeda|Andromeda;M31|Galáxia do Triângulo;Grande Nuvem de Magalhães;Galáxia do Sombreiro;Galáxia do Redemoinho;Centaurus A
1|astro|Qual teoria diz que o Universo começou há cerca de 13,8 bilhões de anos a partir de um estado muito quente e denso?|Big Bang|Teoria do Big Bang|Estado estacionário;Big Crunch;Teoria das cordas;Universo oscilante;Panspermia
2|astro|Como se chama a região do espaço-tempo de onde nem a luz consegue escapar?|Buraco negro|Buraco-negro|Estrela de nêutrons;Anã branca;Quasar;Pulsar;Nebulosa
3|astro|Como se chama o limite de um buraco negro a partir do qual nada escapa?|Horizonte de eventos|Horizonte de acontecimentos|Singularidade;Disco de acreção;Esfera de fótons;Ergosfera;Limite de Roche
2|astro|Em que se transforma uma estrela como o Sol ao fim da vida, depois de expelir suas camadas externas?|Anã branca|Ana branca|Buraco negro;Estrela de nêutrons;Supergigante vermelha;Pulsar;Anã marrom
3|astro|Como se chama a estrela de nêutrons que gira muito rápido e emite feixes regulares de radiação?|Pulsar||Quasar;Supernova;Anã branca;Blazar;Gigante vermelha
3|astro|Como se chama a explosão violenta de uma estrela muito massiva no fim da vida?|Supernova||Nova;Quasar;Pulsar;Nebulosa planetária;Kilonova
2|astro|Qual processo gera a energia das estrelas, unindo núcleos de hidrogênio em hélio?|Fusão nuclear|Fusao nuclear;Fusão|Fissão nuclear;Combustão;Decaimento radioativo;Contração gravitacional;Fotossíntese
1|astro|Como se chama o fenômeno em que a Lua passa entre o Sol e a Terra, encobrindo o Sol?|Eclipse solar|Eclipse do Sol|Eclipse lunar;Trânsito planetário;Ocultação estelar;Conjunção;Equinócio
1|astro|Como se chama o fenômeno em que a Terra fica entre o Sol e a Lua, projetando sua sombra sobre ela?|Eclipse lunar|Eclipse da Lua|Eclipse solar;Trânsito planetário;Solstício;Equinócio;Ocultação
2|astro|Como se chamam as duas datas do ano em que o dia e a noite têm quase a mesma duração em todo o planeta?|Equinócios|Equinócio;Equinocio|Solstícios;Afélios;Periélios;Eclipses;Conjunções
2|astro|Como se chama a data do dia mais longo (ou mais curto) do ano?|Solstício|Solsticio;Solstícios|Equinócio;Afélio;Periélio;Apogeu;Zênite
1|astro|Qual é a principal causa das estações do ano na Terra?|Inclinação do eixo da Terra|Inclinação do eixo terrestre;Inclinação do eixo;Eixo inclinado|Distância variável ao Sol;Rotação da Terra;Atividade solar;Fases da Lua;Correntes marítimas
3|astro|Como se chama o ponto da órbita da Terra mais próximo do Sol?|Periélio|Perielio|Afélio;Perigeu;Apogeu;Zênite;Nadir
3|astro|Como se chama o ponto da órbita da Lua mais distante da Terra?|Apogeu||Perigeu;Afélio;Periélio;Zênite;Nadir
2|astro|Qual astrônomo publicou o modelo heliocêntrico em 1543?|Nicolau Copérnico|Copérnico;Copernico|Ptolomeu;Galileu Galilei;Johannes Kepler;Tycho Brahe;Isaac Newton
2|astro|Quem formulou as três leis do movimento planetário, com órbitas elípticas?|Johannes Kepler|Kepler|Isaac Newton;Galileu Galilei;Nicolau Copérnico;Tycho Brahe;Edmond Halley
2|astro|Quem descobriu as quatro maiores luas de Júpiter em 1610, usando uma luneta?|Galileu Galilei|Galileu;Galileo|Johannes Kepler;Nicolau Copérnico;Tycho Brahe;Christiaan Huygens;Isaac Newton
3|astro|Qual astrônomo mostrou, em 1929, que as galáxias se afastam e o Universo está em expansão?|Edwin Hubble|Hubble|Albert Einstein;Carl Sagan;Arthur Eddington;Harlow Shapley;Fred Hoyle
2|astro|Qual cometa famoso volta a ser visível da Terra a cada cerca de 76 anos?|Cometa Halley|Halley|Hale-Bopp;Encke;Shoemaker-Levy 9;Hyakutake;NEOWISE
2|astro|Entre quais planetas fica o cinturão principal de asteroides?|Marte e Júpiter|Entre Marte e Júpiter;Júpiter e Marte|Terra e Marte;Júpiter e Saturno;Vênus e Terra;Saturno e Urano;Urano e Netuno
3|astro|Como se chama a região de corpos gelados além de Netuno, onde fica Plutão?|Cinturão de Kuiper|Kuiper;Cinturão de Edgeworth-Kuiper|Nuvem de Oort;Cinturão de asteroides;Cinturões de Van Allen;Heliopausa;Troianos de Júpiter
3|astro|Como se chamam as faixas de partículas carregadas presas pelo campo magnético da Terra?|Cinturões de Van Allen|Cinturão de Van Allen;Van Allen|Cinturão de Kuiper;Nuvem de Oort;Ionosfera;Magnetopausa;Heliopausa
2|astro|Qual fenômeno luminoso ocorre perto dos polos quando partículas do vento solar atingem a atmosfera?|Aurora polar|Aurora;Aurora boreal;Aurora austral|Halo solar;Arco-íris;Raio verde;Luz zodiacal;Fogo de santelmo
1|astro|Quanto tempo a Terra leva para dar uma volta completa em torno do Sol?|Cerca de 365 dias|365 dias;Um ano;1 ano|24 horas;Cerca de 30 dias;Cerca de 27 dias;Cerca de 687 dias;Cerca de 12 anos
1|astro|Como se chama o giro da Terra em torno do próprio eixo, que gera o dia e a noite?|Rotação|Rotacao|Translação;Precessão;Nutação;Revolução;Libração
3|astro|Por que vemos sempre a mesma face da Lua?|Rotação sincronizada|Rotação síncrona;Acoplamento de maré;Travamento de maré;Bloqueio de maré|A Lua não gira;Inclinação da órbita;Forma achatada da Lua;Atração do Sol;Efeito Doppler
2|astro|Qual unidade equivale à distância média entre a Terra e o Sol (cerca de 150 milhões de km)?|Unidade astronômica|UA;Unidade astronomica|Ano-luz;Parsec;Quilômetro-luz;Megaparsec;Minuto-luz
2|astro|O que mede um ano-luz?|Distância|Uma distância;Distancia|Tempo;Velocidade;Brilho;Massa;Energia
3|astro|Qual sonda espacial, lançada em 1977, foi a primeira a chegar ao espaço interestelar?|Voyager 1|Voyager|Pioneer 10;Voyager 2;New Horizons;Cassini;Galileo
2|astro|Qual telescópio espacial, lançado em 2021, observa principalmente no infravermelho?|James Webb|Telescópio James Webb;JWST|Hubble;Kepler;Chandra;Gaia;TESS
1|fis|Qual lei de Newton diz que um corpo fica em repouso ou em movimento retilíneo uniforme se nenhuma força resultante agir sobre ele?|Primeira lei de Newton|Lei da inércia;Inércia;1ª lei de Newton|Segunda lei de Newton;Terceira lei de Newton;Lei da gravitação universal;Lei de Hooke;Princípio de Arquimedes
1|fis|Qual lei de Newton afirma que a toda ação corresponde uma reação de mesma intensidade e sentido oposto?|Terceira lei de Newton|Ação e reação;Lei da ação e reação;3ª lei de Newton|Primeira lei de Newton;Segunda lei de Newton;Lei da inércia;Lei de Hooke;Lei de Coulomb
2|fis|Qual lei de Newton relaciona força, massa e aceleração?|Segunda lei de Newton|Princípio fundamental da dinâmica;2ª lei de Newton|Primeira lei de Newton;Terceira lei de Newton;Lei de Hooke;Lei da gravitação universal;Lei de Ohm
2|fis|Qual princípio diz que um corpo imerso num fluido sofre um empuxo igual ao peso do fluido deslocado?|Princípio de Arquimedes|Arquimedes;Empuxo|Princípio de Pascal;Princípio de Bernoulli;Lei de Stevin;Lei de Boyle;Princípio de Torricelli
3|fis|Qual princípio diz que uma pressão aplicada a um líquido em equilíbrio se transmite integralmente a todos os seus pontos, base da prensa hidráulica?|Princípio de Pascal|Pascal;Lei de Pascal|Princípio de Arquimedes;Princípio de Bernoulli;Lei de Stevin;Lei de Boyle;Lei de Hooke
3|fis|Qual princípio relaciona o aumento da velocidade de um fluido com a diminuição de sua pressão?|Princípio de Bernoulli|Bernoulli;Efeito Bernoulli|Princípio de Pascal;Princípio de Arquimedes;Efeito Doppler;Lei de Stevin;Efeito Coriolis
1|fis|Qual princípio diz que a energia não pode ser criada nem destruída, apenas transformada?|Conservação da energia|Lei da conservação da energia;Princípio da conservação da energia;Primeira lei da termodinâmica|Segunda lei da termodinâmica;Lei da inércia;Lei de Ohm;Lei de Lavoisier;Lei da entropia
2|fis|Qual lei da termodinâmica afirma que a entropia de um sistema isolado tende a aumentar?|Segunda lei da termodinâmica|2ª lei da termodinâmica|Primeira lei da termodinâmica;Terceira lei da termodinâmica;Lei zero da termodinâmica;Lei de Boyle;Lei de Charles
3|fis|Qual lei da termodinâmica trata do equilíbrio térmico e justifica o uso de termômetros?|Lei zero da termodinâmica|Lei zero|Primeira lei da termodinâmica;Segunda lei da termodinâmica;Terceira lei da termodinâmica;Lei de Fourier;Lei de Stefan-Boltzmann
3|fis|Qual é a menor temperatura teoricamente possível?|Zero absoluto|0 K;Zero kelvin|Zero grau Celsius;Ponto de orvalho;Temperatura de Curie;Ponto triplo da água;Zero Fahrenheit
1|fis|Como se chama a força que atrai os corpos com massa uns para os outros?|Gravidade|Força gravitacional;Gravitação|Magnetismo;Força elétrica;Atrito;Força nuclear forte;Empuxo
2|fis|As quatro forças fundamentais são a gravitacional, a eletromagnética, a nuclear forte e qual outra?|Nuclear fraca|Força nuclear fraca;Interação fraca|Força centrípeta;Atrito;Força normal;Força elástica;Força magnética
3|fis|Qual força fundamental mantém prótons e nêutrons unidos no núcleo atômico?|Nuclear forte|Força nuclear forte;Interação forte|Nuclear fraca;Eletromagnética;Gravitacional;Força de Van der Waals;Força centrípeta
2|fis|Qual cientista formulou as teorias da relatividade restrita e geral?|Albert Einstein|Einstein|Isaac Newton;Max Planck;Niels Bohr;Stephen Hawking;Galileu Galilei
2|fis|Segundo a relatividade restrita, qual velocidade é a mesma para todos os observadores e não pode ser alcançada por objetos com massa?|Velocidade da luz|Velocidade da luz no vácuo|Velocidade do som;Velocidade de escape;Velocidade orbital;Velocidade da Terra;Velocidade do elétron
3|fis|Como se chama o efeito relativístico em que o tempo passa mais devagar para quem se move muito rápido?|Dilatação do tempo|Dilatação temporal;Dilatacao do tempo|Contração do comprimento;Efeito Doppler;Desvio para o vermelho;Efeito fotoelétrico;Paradoxo de Fermi
3|fis|Como a relatividade geral descreve a gravidade?|Curvatura do espaço-tempo|Curvatura do espaço tempo;Deformação do espaço-tempo|Força instantânea à distância;Pressão do éter;Campo magnético da massa;Radiação de fundo;Repulsão do vácuo
3|fis|Qual princípio afirma que não se pode conhecer com precisão absoluta, ao mesmo tempo, a posição e o momento de uma partícula?|Princípio da incerteza|Princípio da incerteza de Heisenberg;Incerteza de Heisenberg;Heisenberg|Princípio da exclusão de Pauli;Princípio da complementaridade;Princípio da equivalência;Princípio de Huygens;Princípio de Fermat
3|fis|Qual princípio diz que dois elétrons de um mesmo átomo não podem ter o mesmo conjunto de números quânticos?|Princípio da exclusão de Pauli|Exclusão de Pauli;Princípio de Pauli|Princípio da incerteza;Regra de Hund;Princípio de Aufbau;Princípio da equivalência;Princípio da complementaridade
3|fis|Qual experimento mental, com um gato numa caixa, ilustra a superposição quântica?|Gato de Schrödinger|Gato de Schrodinger;Schrödinger|Demônio de Maxwell;Paradoxo dos gêmeos;Experimento de Michelson-Morley;Quarto chinês;Paradoxo EPR
2|fis|Qual fenômeno, explicado por Einstein em 1905, mostra que a luz arranca elétrons de metais em "pacotes" de energia?|Efeito fotoelétrico|Efeito fotoeletrico|Efeito Doppler;Efeito Compton;Efeito estufa;Efeito Joule;Efeito túnel
2|fis|Como se chama a mudança aparente na frequência de uma onda quando a fonte se aproxima ou se afasta do observador?|Efeito Doppler|Doppler|Efeito fotoelétrico;Refração;Difração;Interferência;Ressonância
2|fis|Como se chama o desvio da luz ao passar de um meio para outro em que tem velocidade diferente?|Refração|Refracao|Reflexão;Difração;Dispersão;Interferência;Polarização
3|fis|Como se chama o fenômeno em que uma onda contorna obstáculos ou se espalha ao passar por fendas?|Difração|Difracao|Refração;Reflexão;Polarização;Interferência;Dispersão
3|fis|Como se chama a separação da luz branca nas cores do arco-íris por um prisma?|Dispersão|Dispersão da luz;Dispersao|Difração;Polarização;Reflexão total;Interferência;Absorção
1|fis|O som pode se propagar no vácuo?|Não|Nao;Não, precisa de um meio|Sim;Só em baixa frequência;Só se for ultrassom;Sim, mais rápido que no ar;Só em linha reta
1|fis|Qual partícula subatômica tem carga elétrica negativa?|Elétron|Eletron;Elétrons|Próton;Nêutron;Fóton;Neutrino;Pósitron
1|fis|Qual partícula do núcleo atômico não tem carga elétrica?|Nêutron|Neutron;Nêutrons|Próton;Elétron;Pósitron;Múon;Quark up
2|fis|Como se chama a partícula da luz?|Fóton|Foton;Fótons|Elétron;Glúon;Bóson de Higgs;Neutrino;Gráviton
3|fis|Qual partícula, detectada no CERN em 2012, está ligada ao mecanismo que dá massa às partículas?|Bóson de Higgs|Boson de Higgs;Higgs|Gráviton;Glúon;Neutrino;Quark top;Bóson W
3|fis|Quais partículas elementares formam prótons e nêutrons?|Quarks|Quark|Léptons;Bósons;Elétrons;Neutrinos;Múons
2|fis|Qual modelo atômico comparou o átomo a um "pudim de passas"?|Modelo de Thomson|Thomson|Modelo de Rutherford;Modelo de Bohr;Modelo de Dalton;Modelo de Schrödinger;Modelo de Sommerfeld
2|fis|Qual modelo atômico surgiu do experimento da folha de ouro e propôs um núcleo pequeno e denso?|Modelo de Rutherford|Rutherford|Modelo de Thomson;Modelo de Bohr;Modelo de Dalton;Modelo de Schrödinger;Modelo de Demócrito
3|fis|Qual modelo atômico (1913) propôs elétrons em órbitas com níveis de energia definidos?|Modelo de Bohr|Bohr;Modelo de Rutherford-Bohr|Modelo de Thomson;Modelo de Rutherford;Modelo de Dalton;Modelo de Schrödinger;Modelo de Sommerfeld
1|fis|Como se chama a força que se opõe ao deslizamento entre duas superfícies em contato?|Atrito|Força de atrito|Empuxo;Tração;Força normal;Inércia;Peso
1|fis|Como se chama a tendência de um corpo de resistir a mudanças no seu estado de movimento?|Inércia|Inercia|Atrito;Momento;Impulso;Energia cinética;Empuxo
1|fis|Como se chama a energia associada ao movimento de um corpo?|Energia cinética|Cinética;Energia cinetica|Energia potencial;Energia térmica;Energia elástica;Energia química;Energia nuclear
2|fis|Que tipo de energia um corpo tem por estar a uma certa altura do chão?|Energia potencial gravitacional|Potencial gravitacional;Energia potencial|Energia cinética;Energia elástica;Energia térmica;Energia química;Energia sonora
2|fis|Como se chama a transmissão de calor por ondas eletromagnéticas, que funciona até no vácuo?|Irradiação|Radiação;Radiação térmica;Irradiacao|Condução;Convecção;Evaporação;Indução;Advecção
2|fis|Como se chama a transmissão de calor pelo movimento de massas de fluido, como na água fervendo?|Convecção|Conveccao|Condução;Irradiação;Indução;Difusão;Advecção
2|fis|Como se chama a transmissão de calor de partícula a partícula, como numa colher de metal dentro da panela?|Condução|Conducao|Convecção;Irradiação;Indução;Advecção;Evaporação
2|fis|Qual cientista unificou a eletricidade e o magnetismo num conjunto de equações (1865)?|James Clerk Maxwell|Maxwell|André-Marie Ampère;Nikola Tesla;Alessandro Volta;Thomas Edison;Hans Christian Ørsted
2|fis|Qual fenômeno, descoberto por Faraday, gera corrente elétrica num circuito pela variação de um campo magnético?|Indução eletromagnética|Indução;Inducao eletromagnetica|Efeito Joule;Efeito fotoelétrico;Supercondutividade;Efeito Hall;Eletrólise
3|fis|Como se chama o fenômeno em que certos materiais conduzem eletricidade sem nenhuma resistência a temperaturas muito baixas?|Supercondutividade|Supercondução|Semicondução;Superfluidez;Efeito Joule;Piezoeletricidade;Ferromagnetismo
3|fis|Qual grandeza física mede o grau de desordem de um sistema?|Entropia||Entalpia;Energia interna;Temperatura;Calor específico;Momento linear
2|fis|Quem propôs, em 1900, que a energia é emitida em pacotes (quanta), dando início à física quântica?|Max Planck|Planck|Albert Einstein;Niels Bohr;Werner Heisenberg;Erwin Schrödinger;Ernest Rutherford
2|fis|Qual obra de Isaac Newton, de 1687, apresentou a lei da gravitação universal?|Principia|Philosophiae Naturalis Principia Mathematica;Princípios Matemáticos da Filosofia Natural|Diálogo sobre os Dois Máximos Sistemas;A Origem das Espécies;Almagesto;Óptica;Das Revoluções das Esferas Celestes
`;

// Histologia (Ciências difícil): dif|área|pergunta|resposta|variantes(;)|erradas(;)
var HISTO_TXT = `
3|histo|Qual tecido reveste a superfície do corpo e as cavidades internas dos órgãos?|Tecido epitelial|Epitelial;Epitélio|Tecido conjuntivo;Tecido muscular;Tecido nervoso;Tecido adiposo;Tecido cartilaginoso
3|histo|Que tipo de epitélio forma a epiderme da pele?|Estratificado pavimentoso queratinizado|Epitélio estratificado pavimentoso queratinizado;Estratificado pavimentoso|Simples cúbico;Pseudoestratificado ciliado;Simples prismático;De transição;Simples pavimentoso
3|histo|Que epitélio reveste a traqueia, com cílios e células caliciformes?|Pseudoestratificado prismático ciliado|Pseudoestratificado ciliado;Pseudoestratificado|Estratificado pavimentoso;Simples cúbico;De transição;Simples pavimentoso;Estratificado cúbico
3|histo|Que epitélio reveste a bexiga urinária e consegue se distender?|Epitélio de transição|Urotélio;De transição;Transicional|Simples pavimentoso;Pseudoestratificado ciliado;Simples cúbico;Estratificado pavimentoso queratinizado;Simples prismático
3|histo|Que epitélio forma as paredes dos alvéolos pulmonares e o endotélio dos vasos?|Simples pavimentoso|Epitélio simples pavimentoso|Estratificado pavimentoso;Simples cúbico;Pseudoestratificado ciliado;De transição;Simples prismático
3|histo|Qual célula do tecido conjuntivo produz as fibras colágenas?|Fibroblasto|Fibroblastos|Macrófago;Mastócito;Plasmócito;Adipócito;Condrócito
3|histo|Qual célula do tecido conjuntivo libera histamina e heparina?|Mastócito|Mastócitos|Fibroblasto;Plasmócito;Macrófago;Osteoclasto;Adipócito
3|histo|Qual célula do tecido conjuntivo, derivada do linfócito B, produz anticorpos?|Plasmócito|Plasmócitos|Mastócito;Fibroblasto;Macrófago;Neutrófilo;Eosinófilo
3|histo|Qual célula forma a matriz óssea?|Osteoblasto|Osteoblastos|Osteoclasto;Osteócito;Condroblasto;Fibroblasto;Megacariócito
3|histo|Qual célula reabsorve (degrada) a matriz óssea?|Osteoclasto|Osteoclastos|Osteoblasto;Osteócito;Condrócito;Fibroblasto;Mastócito
3|histo|Como se chama a célula óssea madura, presa em lacunas da matriz?|Osteócito|Osteócitos|Osteoblasto;Osteoclasto;Condrócito;Condroblasto;Adipócito
3|histo|Que tipo de cartilagem forma o pavilhão da orelha e a epiglote?|Cartilagem elástica|Elástica|Cartilagem hialina;Fibrocartilagem;Tecido ósseo compacto;Tecido conjuntivo denso;Tecido adiposo
3|histo|Que tipo de cartilagem forma os discos intervertebrais e os meniscos?|Fibrocartilagem|Cartilagem fibrosa|Cartilagem hialina;Cartilagem elástica;Tecido ósseo esponjoso;Tecido adiposo;Tecido conjuntivo frouxo
3|histo|Qual é a cartilagem mais comum, presente na traqueia e nas superfícies articulares?|Cartilagem hialina|Hialina|Cartilagem elástica;Fibrocartilagem;Tecido ósseo compacto;Tecido conjuntivo denso;Tecido mucoso
3|histo|A cartilagem não tem vasos sanguíneos. Como ela recebe nutrientes?|Por difusão a partir do pericôndrio|Difusão;Pelo pericôndrio|Por vasos sanguíneos próprios;Pela medula óssea;Pelos canais de Havers;Por vasos linfáticos internos;Pelas terminações nervosas
3|histo|Quais canais percorrem o osso compacto no sentido do comprimento e levam vasos sanguíneos?|Canais de Havers|Canal de Havers;Canais haversianos|Canais de Volkmann;Canalículos;Túbulos T;Canais semicirculares;Canais de Schlemm
3|histo|Qual tecido muscular é estriado e tem contração voluntária?|Estriado esquelético|Músculo estriado esquelético;Esquelético|Estriado cardíaco;Liso;Liso multiunitário;Mioepitelial;Cardíaco
3|histo|Qual tecido muscular tem contração involuntária e forma a parede do intestino e dos vasos?|Músculo liso|Liso;Tecido muscular liso|Estriado esquelético;Estriado cardíaco;Mioepitelial;Conjuntivo denso;Esquelético
3|histo|Que estruturas unem as células do músculo cardíaco e permitem contração sincronizada?|Discos intercalares|Disco intercalar|Linhas Z;Túbulos T;Placas motoras;Sarcolema;Bainhas de mielina
3|histo|Qual é a unidade contrátil da fibra muscular estriada?|Sarcômero|Sarcômeros|Miofibrila;Miosina;Sarcolema;Retículo sarcoplasmático;Placa motora
3|histo|Qual íon, liberado pelo retículo sarcoplasmático, desencadeia a contração muscular?|Cálcio|Ca2+;Íon cálcio|Sódio;Potássio;Magnésio;Cloreto;Ferro
3|histo|Quais células da glia formam a bainha de mielina no sistema nervoso central?|Oligodendrócitos|Oligodendrócito|Células de Schwann;Astrócitos;Micróglia;Células ependimárias;Células satélites
3|histo|Quais células formam a bainha de mielina no sistema nervoso periférico?|Células de Schwann|Célula de Schwann;Schwann|Oligodendrócitos;Astrócitos;Micróglia;Células ependimárias;Fibroblastos
3|histo|Qual célula da glia faz a defesa (fagocitose) no sistema nervoso central?|Micróglia|Micróglias;Células da micróglia|Astrócitos;Oligodendrócitos;Células de Schwann;Células ependimárias;Plasmócitos
3|histo|Como se chamam os intervalos da bainha de mielina onde ocorre a condução saltatória?|Nódulos de Ranvier|Nódulo de Ranvier;Nós de Ranvier|Sinapses;Botões terminais;Corpúsculos de Nissl;Dendritos;Fendas sinápticas
3|histo|Qual é a principal função do tecido adiposo multilocular (gordura marrom)?|Produzir calor|Termogênese;Gerar calor|Armazenar cálcio;Produzir anticorpos;Conduzir impulsos nervosos;Produzir hemácias;Sustentar órgãos
3|histo|O sangue é classificado como que tipo de tecido?|Tecido conjuntivo|Conjuntivo;Conjuntivo especializado|Tecido epitelial;Tecido muscular;Tecido nervoso;Tecido glandular;Tecido meristemático
3|histo|Qual tecido vegetal conduz a seiva bruta (água e sais minerais)?|Xilema|Lenho|Floema;Parênquima;Colênquima;Esclerênquima;Epiderme
3|histo|Qual tecido vegetal conduz a seiva elaborada (açúcares)?|Floema|Líber|Xilema;Parênquima;Colênquima;Esclerênquima;Meristema
3|histo|Qual tecido vegetal é formado por células que se dividem e geram o crescimento da planta?|Meristema|Meristemas;Tecido meristemático|Parênquima;Xilema;Floema;Colênquima;Súber
3|histo|Como se chamam as glândulas que lançam sua secreção diretamente no sangue?|Endócrinas|Glândulas endócrinas|Exócrinas;Sudoríparas;Sebáceas;Apócrinas;Holócrinas
3|histo|Que tecido conjuntivo forma os tendões, ligando músculos aos ossos?|Conjuntivo denso modelado|Denso modelado;Tecido conjuntivo denso|Conjuntivo frouxo;Tecido adiposo;Cartilagem hialina;Tecido reticular;Tecido mucoso
3|histo|Qual camada da pele fica abaixo da epiderme e contém vasos, nervos e glândulas?|Derme||Hipoderme;Estrato córneo;Estrato basal;Endoderme;Mesoderme
3|histo|Qual estrato da epiderme tem células em divisão constante, que renovam a pele?|Estrato basal|Camada basal;Estrato germinativo|Estrato córneo;Estrato lúcido;Estrato granuloso;Estrato espinhoso;Derme papilar
`;
