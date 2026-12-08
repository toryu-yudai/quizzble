# dif|iso|País|continente
BANDEIRAS = """
1|br|Brasil|amsul
1|ar|Argentina|amsul
1|cl|Chile|amsul
1|uy|Uruguai|amsul
2|bo|Bolívia|amsul
2|pe|Peru|amsul
2|co|Colômbia|amsul
2|ve|Venezuela|amsul
2|ec|Equador|amsul
3|gy|Guiana|amsul
3|sr|Suriname|amsul
1|us|Estados Unidos|amnorte
1|ca|Canadá|amnorte
1|mx|México|amnorte
2|cu|Cuba|amnorte
2|jm|Jamaica|amnorte
3|pa|Panamá|amnorte
3|cr|Costa Rica|amnorte
3|hn|Honduras|amnorte
3|bs|Bahamas|amnorte
3|tt|Trinidad e Tobago|amnorte
3|bb|Barbados|amnorte
1|pt|Portugal|europa
1|es|Espanha|europa
1|fr|França|europa
1|it|Itália|europa
1|de|Alemanha|europa
1|gb|Reino Unido|europa
2|ie|Irlanda|europa
2|nl|Países Baixos|europa
2|be|Bélgica|europa
2|ch|Suíça|europa
2|at|Áustria|europa
2|se|Suécia|europa
2|no|Noruega|europa
2|dk|Dinamarca|europa
2|fi|Finlândia|europa
2|gr|Grécia|europa
2|pl|Polônia|europa
1|ru|Rússia|europa
2|ua|Ucrânia|europa
2|is|Islândia|europa
3|cz|Tchéquia|europa
3|sk|Eslováquia|europa
3|hu|Hungria|europa
3|ro|Romênia|europa
3|bg|Bulgária|europa
3|rs|Sérvia|europa
3|hr|Croácia|europa
3|si|Eslovênia|europa
3|ba|Bósnia e Herzegovina|europa
3|al|Albânia|europa
3|mk|Macedônia do Norte|europa
3|me|Montenegro|europa
3|ee|Estônia|europa
3|lv|Letônia|europa
3|lt|Lituânia|europa
3|by|Belarus|europa
3|md|Moldávia|europa
3|lu|Luxemburgo|europa
3|mt|Malta|europa
3|mc|Mônaco|europa
3|cy|Chipre|europa
2|tr|Turquia|asia
1|cn|China|asia
1|jp|Japão|asia
2|kr|Coreia do Sul|asia
3|kp|Coreia do Norte|asia
1|in|Índia|asia
3|pk|Paquistão|asia
3|bd|Bangladesh|asia
3|np|Nepal|asia
3|lk|Sri Lanka|asia
2|th|Tailândia|asia
2|vn|Vietnã|asia
3|kh|Camboja|asia
3|la|Laos|asia
3|mm|Mianmar|asia
3|my|Malásia|asia
2|sg|Singapura|asia
2|id|Indonésia|asia
2|ph|Filipinas|asia
3|mn|Mongólia|asia
3|kz|Cazaquistão|asia
3|uz|Uzbequistão|asia
3|af|Afeganistão|asia
2|ir|Irã|asia
3|iq|Iraque|asia
2|sa|Arábia Saudita|asia
3|ae|Emirados Árabes Unidos|asia
3|qa|Catar|asia
2|il|Israel|asia
3|jo|Jordânia|asia
3|lb|Líbano|asia
3|sy|Síria|asia
3|ge|Geórgia|asia
3|am|Armênia|asia
1|za|África do Sul|africa
2|eg|Egito|africa
2|ma|Marrocos|africa
3|dz|Argélia|africa
3|tn|Tunísia|africa
3|ly|Líbia|africa
2|ng|Nigéria|africa
3|gh|Gana|africa
2|sn|Senegal|africa
3|ci|Costa do Marfim|africa
3|cm|Camarões|africa
2|ao|Angola|africa
2|mz|Moçambique|africa
3|cv|Cabo Verde|africa
3|gw|Guiné-Bissau|africa
3|st|São Tomé e Príncipe|africa
2|ke|Quênia|africa
3|et|Etiópia|africa
3|tz|Tanzânia|africa
3|ug|Uganda|africa
3|rw|Ruanda|africa
3|cd|República Democrática do Congo|africa
3|mg|Madagascar|africa
3|zw|Zimbábue|africa
3|na|Namíbia|africa
3|ml|Mali|africa
1|au|Austrália|oceania
2|nz|Nova Zelândia|oceania
3|fj|Fiji|oceania
3|pg|Papua-Nova Guiné|oceania
3|ws|Samoa|oceania
3|to|Tonga|oceania
"""

# dif|grupo|Obra (PT)|Artista|artigo enwiki
OBRAS = """
1|renasc|Mona Lisa|Leonardo da Vinci|Mona Lisa
1|renasc|A Última Ceia|Leonardo da Vinci|The Last Supper (Leonardo)
1|renasc|O Nascimento de Vênus|Sandro Botticelli|The Birth of Venus
2|renasc|A Primavera|Sandro Botticelli|Primavera (Botticelli)
1|renasc|A Criação de Adão|Michelangelo|The Creation of Adam
2|renasc|A Escola de Atenas|Rafael|The School of Athens
3|renasc|O Casal Arnolfini|Jan van Eyck|Arnolfini Portrait
2|renasc|O Jardim das Delícias Terrenas|Hieronymus Bosch|The Garden of Earthly Delights
3|renasc|Caçadores na Neve|Pieter Bruegel|The Hunters in the Snow
3|renasc|A Torre de Babel|Pieter Bruegel|The Tower of Babel (Bruegel)
3|renasc|Vênus de Urbino|Ticiano|Venus of Urbino
2|barroco|Moça com Brinco de Pérola|Johannes Vermeer|Girl with a Pearl Earring
3|barroco|A Leiteira|Johannes Vermeer|The Milkmaid (Vermeer)
2|barroco|A Ronda Noturna|Rembrandt|The Night Watch
3|barroco|Lição de Anatomia do Dr. Tulp|Rembrandt|The Anatomy Lesson of Dr. Nicolaes Tulp
2|barroco|As Meninas|Diego Velázquez|Las Meninas
3|barroco|A Vocação de São Mateus|Caravaggio|The Calling of Saint Matthew
3|barroco|Judite e Holofernes|Caravaggio|Judith Beheading Holofernes (Caravaggio)
2|romant|A Liberdade Guiando o Povo|Eugène Delacroix|Liberty Leading the People
2|romant|O Três de Maio de 1808|Francisco de Goya|The Third of May 1808
3|romant|Saturno Devorando um Filho|Francisco de Goya|Saturn Devouring His Son
2|romant|O Viajante sobre o Mar de Névoa|Caspar David Friedrich|Wanderer above the Sea of Fog
3|romant|A Balsa da Medusa|Théodore Géricault|The Raft of the Medusa
3|romant|O Temerário|William Turner|The Fighting Temeraire
3|neoclas|Napoleão Cruzando os Alpes|Jacques-Louis David|Napoleon Crossing the Alps
1|impress|A Noite Estrelada|Vincent van Gogh|The Starry Night
2|impress|Os Girassóis|Vincent van Gogh|Sunflowers (Van Gogh series)
2|impress|Terraço do Café à Noite|Vincent van Gogh|Café Terrace at Night
3|impress|Os Comedores de Batata|Vincent van Gogh|The Potato Eaters
2|impress|Impressão, Nascer do Sol|Claude Monet|Impression, Sunrise
2|impress|Baile no Moulin de la Galette|Pierre-Auguste Renoir|Bal du moulin de la Galette
3|impress|Almoço na Relva|Édouard Manet|Le Déjeuner sur l'herbe
3|impress|Olympia|Édouard Manet|Olympia (Manet)
3|impress|Um Domingo na Ilha de Grande Jatte|Georges Seurat|A Sunday Afternoon on the Island of La Grande Jatte
3|impress|A Classe de Dança|Edgar Degas|The Dance Class (Degas)
3|impress|Os Jogadores de Cartas|Paul Cézanne|The Card Players
1|moderno|O Grito|Edvard Munch|The Scream
2|moderno|O Beijo|Gustav Klimt|The Kiss (Klimt)
3|moderno|Retrato de Adele Bloch-Bauer I|Gustav Klimt|Portrait of Adele Bloch-Bauer I
2|moderno|American Gothic|Grant Wood|American Gothic
3|moderno|O Pensador|Auguste Rodin|The Thinker
2|moderno|Abaporu|Tarsila do Amaral|Abaporu
3|moderno|Operários|Tarsila do Amaral|Operários
3|moderno|Independência ou Morte|Pedro Américo|Independence or Death (painting)
3|moderno|Composição VIII|Wassily Kandinsky|Composition VIII
2|antigo|Davi (escultura)|Michelangelo|David (Michelangelo)
3|antigo|Pietà|Michelangelo|Pietà (Michelangelo)
"""

# dif|grupo|Nome|artigo enwiki
FIGURAS = """
1|cientista|Albert Einstein|Albert Einstein
1|cientista|Isaac Newton|Isaac Newton
2|cientista|Galileu Galilei|Galileo Galilei
2|cientista|Charles Darwin|Charles Darwin
2|cientista|Marie Curie|Marie Curie
3|cientista|Louis Pasteur|Louis Pasteur
3|cientista|Nicolau Copérnico|Nicolaus Copernicus
3|cientista|Johannes Kepler|Johannes Kepler
3|cientista|Gregor Mendel|Gregor Mendel
3|cientista|Dmitri Mendeleiev|Dmitri Mendeleev
2|cientista|Stephen Hawking|Stephen Hawking
3|cientista|Max Planck|Max Planck
3|cientista|Sigmund Freud|Sigmund Freud
2|inventor|Thomas Edison|Thomas Edison
2|inventor|Nikola Tesla|Nikola Tesla
3|inventor|Alexander Graham Bell|Alexander Graham Bell
2|inventor|Santos Dumont|Alberto Santos-Dumont
3|inventor|Benjamin Franklin|Benjamin Franklin
3|inventor|James Watt|James Watt
3|inventor|Johannes Gutenberg|Johannes Gutenberg
3|inventor|Guglielmo Marconi|Guglielmo Marconi
3|inventor|Alfred Nobel|Alfred Nobel
2|inventor|Henry Ford|Henry Ford
1|artista|Leonardo da Vinci|Leonardo da Vinci
2|artista|Michelangelo|Michelangelo
2|artista|Vincent van Gogh|Vincent van Gogh
3|artista|Pablo Picasso|Pablo Picasso
2|artista|Wolfgang Amadeus Mozart|Wolfgang Amadeus Mozart
2|artista|Ludwig van Beethoven|Ludwig van Beethoven
3|artista|Johann Sebastian Bach|Johann Sebastian Bach
3|artista|Frédéric Chopin|Frédéric Chopin
1|escritor|William Shakespeare|William Shakespeare
2|escritor|Machado de Assis|Machado de Assis
3|escritor|Miguel de Cervantes|Miguel de Cervantes
3|escritor|Victor Hugo|Victor Hugo
3|escritor|Liev Tolstói|Leo Tolstoy
3|escritor|Fiódor Dostoiévski|Fyodor Dostoevsky
3|escritor|Charles Dickens|Charles Dickens
3|escritor|Mark Twain|Mark Twain
3|escritor|Luís de Camões|Luís de Camões
3|escritor|Fernando Pessoa|Fernando Pessoa
3|escritor|Edgar Allan Poe|Edgar Allan Poe
2|escritor|Jane Austen|Jane Austen
3|escritor|Franz Kafka|Franz Kafka
3|escritor|Oscar Wilde|Oscar Wilde
2|filosofo|Sócrates|Socrates
2|filosofo|Platão|Plato
2|filosofo|Aristóteles|Aristotle
3|filosofo|Friedrich Nietzsche|Friedrich Nietzsche
3|filosofo|Karl Marx|Karl Marx
3|filosofo|René Descartes|René Descartes
3|filosofo|Confúcio|Confucius
1|imperador|Napoleão Bonaparte|Napoleon
1|imperador|Júlio César|Julius Caesar
2|imperador|Alexandre, o Grande|Alexander the Great
2|imperador|Dom Pedro II|Pedro II of Brazil
2|imperador|Dom Pedro I|Pedro I of Brazil
3|imperador|Augusto|Augustus
2|imperador|Rainha Vitória|Queen Victoria
2|imperador|Elizabeth I|Elizabeth I
3|imperador|Luís XIV|Louis XIV
3|imperador|Pedro, o Grande|Peter the Great
3|imperador|Catarina, a Grande|Catherine the Great
3|imperador|Henrique VIII|Henry VIII
3|imperador|Maria Antonieta|Marie Antoinette
2|imperador|Cleópatra|Cleopatra
1|presidente|Abraham Lincoln|Abraham Lincoln
1|presidente|George Washington|George Washington
2|presidente|John F. Kennedy|John F. Kennedy
2|presidente|Franklin D. Roosevelt|Franklin D. Roosevelt
3|presidente|Thomas Jefferson|Thomas Jefferson
2|presidente|Getúlio Vargas|Getúlio Vargas
2|presidente|Juscelino Kubitschek|Juscelino Kubitschek
3|presidente|Deodoro da Fonseca|Deodoro da Fonseca
2|presidente|Nelson Mandela|Nelson Mandela
2|presidente|Winston Churchill|Winston Churchill
3|presidente|Charles de Gaulle|Charles de Gaulle
2|presidente|Mahatma Gandhi|Mahatma Gandhi
2|presidente|Martin Luther King Jr.|Martin Luther King Jr.
3|presidente|Simón Bolívar|Simón Bolívar
3|presidente|Tiradentes|Tiradentes
"""

# dif|grupo|Livro|Autor|erradas(;)
LIVROS = """
1|br|Dom Casmurro|Machado de Assis|
2|br|Memórias Póstumas de Brás Cubas|Machado de Assis|
2|br|Quincas Borba|Machado de Assis|
1|br|O Cortiço|Aluísio Azevedo|
2|br|O Guarani|José de Alencar|
2|br|Iracema|José de Alencar|
3|br|Senhora|José de Alencar|
2|br|Vidas Secas|Graciliano Ramos|
3|br|São Bernardo|Graciliano Ramos|
2|br|Grande Sertão: Veredas|João Guimarães Rosa|
2|br|Macunaíma|Mário de Andrade|
3|br|Os Sertões|Euclides da Cunha|
2|br|Capitães da Areia|Jorge Amado|
2|br|Gabriela, Cravo e Canela|Jorge Amado|
3|br|Dona Flor e Seus Dois Maridos|Jorge Amado|
2|br|A Hora da Estrela|Clarice Lispector|
3|br|A Paixão Segundo G.H.|Clarice Lispector|
1|br|O Alquimista|Paulo Coelho|
2|br|O Auto da Compadecida|Ariano Suassuna|
3|br|O Quinze|Rachel de Queiroz|
2|br|Triste Fim de Policarpo Quaresma|Lima Barreto|
1|br|O Sítio do Picapau Amarelo|Monteiro Lobato|
3|br|Morte e Vida Severina|João Cabral de Melo Neto|
3|br|Memórias de um Sargento de Milícias|Manuel Antônio de Almeida|
3|br|A Moreninha|Joaquim Manuel de Macedo|
3|br|Menino do Engenho|José Lins do Rego|
2|mundo|O Pequeno Príncipe|Antoine de Saint-Exupéry|
1|mundo|Dom Quixote|Miguel de Cervantes|
1|mundo|Romeu e Julieta|William Shakespeare|
2|mundo|Hamlet|William Shakespeare|
2|mundo|Macbeth|William Shakespeare|
2|mundo|Os Lusíadas|Luís de Camões|
3|mundo|Mensagem|Fernando Pessoa|
2|mundo|Os Miseráveis|Victor Hugo|
3|mundo|O Corcunda de Notre-Dame|Victor Hugo|
2|mundo|Guerra e Paz|Liev Tolstói|
3|mundo|Anna Kariênina|Liev Tolstói|
2|mundo|Crime e Castigo|Fiódor Dostoiévski|
3|mundo|Os Irmãos Karamázov|Fiódor Dostoiévski|
2|mundo|1984|George Orwell|
2|mundo|A Revolução dos Bichos|George Orwell|
3|mundo|Admirável Mundo Novo|Aldous Huxley|
3|mundo|Fahrenheit 451|Ray Bradbury|
2|mundo|O Senhor dos Anéis|J. R. R. Tolkien|
2|mundo|O Hobbit|J. R. R. Tolkien|
1|mundo|Harry Potter e a Pedra Filosofal|J. K. Rowling|
2|mundo|As Crônicas de Nárnia|C. S. Lewis|
2|mundo|Orgulho e Preconceito|Jane Austen|
3|mundo|Razão e Sensibilidade|Jane Austen|
3|mundo|O Morro dos Ventos Uivantes|Emily Brontë|
3|mundo|Jane Eyre|Charlotte Brontë|
2|mundo|Frankenstein|Mary Shelley|
2|mundo|Drácula|Bram Stoker|
3|mundo|O Retrato de Dorian Gray|Oscar Wilde|
2|mundo|A Metamorfose|Franz Kafka|
3|mundo|O Processo|Franz Kafka|
2|mundo|Cem Anos de Solidão|Gabriel García Márquez|
3|mundo|O Amor nos Tempos do Cólera|Gabriel García Márquez|
2|mundo|O Diário de Anne Frank|Anne Frank|
2|mundo|A Divina Comédia|Dante Alighieri|
3|mundo|Odisseia|Homero|
3|mundo|Ilíada|Homero|
2|mundo|O Príncipe|Nicolau Maquiavel|
3|mundo|A República|Platão|
2|mundo|Moby Dick|Herman Melville|
2|mundo|As Aventuras de Tom Sawyer|Mark Twain|
2|mundo|Oliver Twist|Charles Dickens|
3|mundo|Um Conto de Duas Cidades|Charles Dickens|
2|mundo|Alice no País das Maravilhas|Lewis Carroll|
2|mundo|Vinte Mil Léguas Submarinas|Júlio Verne|
2|mundo|A Volta ao Mundo em 80 Dias|Júlio Verne|
3|mundo|O Conde de Monte Cristo|Alexandre Dumas|
2|mundo|Os Três Mosqueteiros|Alexandre Dumas|
3|mundo|Madame Bovary|Gustave Flaubert|
3|mundo|Em Busca do Tempo Perdido|Marcel Proust|
3|mundo|Ulisses|James Joyce|
3|mundo|O Velho e o Mar|Ernest Hemingway|
3|mundo|O Grande Gatsby|F. Scott Fitzgerald|
3|mundo|O Apanhador no Campo de Centeio|J. D. Salinger|
2|mundo|O Código Da Vinci|Dan Brown|
3|mundo|O Nome da Rosa|Umberto Eco|
3|mundo|Ensaio sobre a Cegueira|José Saramago|
2|mundo|A Origem das Espécies|Charles Darwin|
3|mundo|O Capital|Karl Marx|
3|mundo|Assim Falou Zaratustra|Friedrich Nietzsche|
2|mundo|O Médico e o Monstro|Robert Louis Stevenson|
2|mundo|A Ilha do Tesouro|Robert Louis Stevenson|
3|mundo|O Estrangeiro|Albert Camus|
"""
