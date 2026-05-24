export interface Planta {
  id: number;
  slug: string;
  nomePopular: string;
  nomeCientifico: string;
  familia: string;
  categoria: string;
  imagem: string;
  descricao: string;
  propriedades: string[];
  indicacoes: string[];
  contraindicacoes: string[];
  formaDeUso: string[];
  partesUtilizadas: string[];
  origem: string;
  curiosidades: string;
}

export const categorias = [
  { id: "calmantes", nome: "Calmantes e Sedativas", icone: "Moon", cor: "bg-indigo-100 text-indigo-700" },
  { id: "digestivas", nome: "Digestivas", icone: "Apple", cor: "bg-amber-100 text-amber-700" },
  { id: "anti-inflamatorias", nome: "Anti-inflamatórias", icone: "Shield", cor: "bg-red-100 text-red-700" },
  { id: "respiratorias", nome: "Sistema Respiratório", icone: "Wind", cor: "bg-sky-100 text-sky-700" },
  { id: "imunidade", nome: "Imunidade", icone: "Heart", cor: "bg-emerald-100 text-emerald-700" },
  { id: "analgesicas", nome: "Analgésicas", icone: "Zap", cor: "bg-orange-100 text-orange-700" },
  { id: "cardiovascular", nome: "Sistema Cardiovascular", icone: "Activity", cor: "bg-rose-100 text-rose-700" },
  { id: "dermatologicas", nome: "Dermatológicas", icone: "Sparkles", cor: "bg-pink-100 text-pink-700" },
  { id: "hepatoprotetoras", nome: "Hepatoprotetoras", icone: "Leaf", cor: "bg-lime-100 text-lime-700" },
  { id: "antioxidantes", nome: "Antioxidantes", icone: "Sun", cor: "bg-yellow-100 text-yellow-700" },
];

export const plantas: Planta[] = [
  {
    id: 1,
    slug: "camomila",
    nomePopular: "Camomila",
    nomeCientifico: "Matricaria chamomilla",
    familia: "Asteraceae",
    categoria: "calmantes",
    imagem: "🌼",
    descricao:
      "A camomila é uma das plantas medicinais mais antigas e populares do mundo. Conhecida por suas propriedades calmantes e anti-inflamatórias, é amplamente utilizada na forma de chá para aliviar o estresse, a ansiedade e problemas digestivos. Suas flores brancas com centro amarelo possuem um aroma suave e agradável.",
    propriedades: [
      "Calmante e sedativa",
      "Anti-inflamatória",
      "Antiespasmódica",
      "Carminativa",
      "Cicatrizante",
      "Antialérgica",
    ],
    indicacoes: [
      "Insônia e distúrbios do sono",
      "Ansiedade e estresse",
      "Cólicas intestinais e estomacais",
      "Inflamações na pele",
      "Irritações oculares (compressas)",
      "Dores de cabeça tensionais",
    ],
    contraindicacoes: [
      "Alergia a plantas da família Asteraceae",
      "Uso concomitante com anticoagulantes",
      "Gravidez (em doses elevadas)",
    ],
    formaDeUso: [
      "Infusão: 1-2 colheres de chá de flores secas em 200ml de água quente, por 5-10 minutos",
      "Compressas: aplicar o chá frio sobre a pele ou olhos",
      "Banho de imersão: adicionar o chá à água do banho",
      "Inalação: inspirar o vapor do chá",
    ],
    partesUtilizadas: ["Flores"],
    origem: "Europa e Ásia Ocidental",
    curiosidades:
      "Os antigos egípcios dedicavam a camomila ao deus Sol e a utilizavam para tratar febres. Na Idade Média, era conhecida como a 'médica das plantas', pois acreditava-se que sua presença mantinha outras plantas saudáveis.",
  },
  {
    id: 2,
    slug: "hortela",
    nomePopular: "Hortelã",
    nomeCientifico: "Mentha piperita",
    familia: "Lamiaceae",
    categoria: "digestivas",
    imagem: "🌿",
    descricao:
      "A hortelã é uma planta aromática muito versátil, conhecida por seu sabor refrescante e mentolado. É amplamente utilizada na culinária e na medicina tradicional para tratar problemas digestivos, dores de cabeça e congestão nasal. Suas folhas verde-escuras e serrilhadas liberam um aroma intenso quando esmagadas.",
    propriedades: [
      "Digestiva",
      "Antiespasmódica",
      "Carminativa",
      "Analgésica",
      "Descongestionante",
      "Antimicrobiana",
    ],
    indicacoes: [
      "Má digestão e gases",
      "Náuseas e enjoos",
      "Dores de cabeça e enxaqueca",
      "Congestão nasal e resfriados",
      "Cólicas intestinais",
      "Mau hálito",
    ],
    contraindicacoes: [
      "Refluxo gastroesofágico",
      "Crianças menores de 2 anos",
      "Cálculos biliares",
      "Hérnia de hiato",
    ],
    formaDeUso: [
      "Infusão: 1-2 colheres de chá de folhas frescas ou secas em 200ml de água quente",
      "Óleo essencial: uso tópico diluído para dores de cabeça",
      "Inalação: vapor com folhas frescas para congestão",
      "Uso culinário: tempero em saladas, sucos e pratos",
    ],
    partesUtilizadas: ["Folhas", "Sumidades floridas"],
    origem: "Europa",
    curiosidades:
      "O nome 'Mentha' vem da mitologia grega. Menta era uma ninfa que foi transformada em planta por Perséfone. Hades, não podendo reverter o feitiço, deu-lhe um aroma doce para que fosse sempre lembrada.",
  },
  {
    id: 3,
    slug: "erva-cidreira",
    nomePopular: "Erva-cidreira",
    nomeCientifico: "Melissa officinalis",
    familia: "Lamiaceae",
    categoria: "calmantes",
    imagem: "🍃",
    descricao:
      "A erva-cidreira, também conhecida como melissa, é uma planta herbácea muito apreciada por seu aroma cítrico agradável e suas propriedades calmantes. É uma das plantas medicinais mais utilizadas no Brasil para combater a insônia, a ansiedade e problemas digestivos de origem nervosa.",
    propriedades: [
      "Calmante e ansiolítica",
      "Antiespasmódica",
      "Antiviral",
      "Carminativa",
      "Digestiva",
      "Antidepressiva leve",
    ],
    indicacoes: [
      "Insônia e agitação",
      "Ansiedade e nervosismo",
      "Distúrbios gastrointestinais nervosos",
      "Herpes labial (uso tópico)",
      "Palpitações cardíacas de origem nervosa",
      "Cólicas menstruais",
    ],
    contraindicacoes: [
      "Hipotireoidismo",
      "Uso de sedativos",
      "Glaucoma",
    ],
    formaDeUso: [
      "Infusão: 1-2 colheres de sopa de folhas frescas em 200ml de água quente",
      "Tintura: 20-40 gotas diluídas em água, 3 vezes ao dia",
      "Banho relaxante: adicionar infusão concentrada à água do banho",
      "Compressa: aplicar sobre herpes labial",
    ],
    partesUtilizadas: ["Folhas"],
    origem: "Região Mediterrânea e Ásia Ocidental",
    curiosidades:
      "Na Idade Média, a erva-cidreira era considerada um 'elixir da vida'. Paracelso, famoso médico e alquimista, chamava-a de 'elixir vitae' e acreditava que ela poderia rejuvenescer o corpo e prolongar a vida.",
  },
  {
    id: 4,
    slug: "gengibre",
    nomePopular: "Gengibre",
    nomeCientifico: "Zingiber officinale",
    familia: "Zingiberaceae",
    categoria: "anti-inflamatorias",
    imagem: "🫚",
    descricao:
      "O gengibre é uma raiz tropical amplamente utilizada tanto na culinária quanto na medicina tradicional há milênios. Conhecido por seu sabor picante e aroma intenso, possui potentes propriedades anti-inflamatórias, analgésicas e digestivas. É um dos fitoterápicos mais estudados pela ciência moderna.",
    propriedades: [
      "Anti-inflamatório",
      "Antiemético",
      "Analgésico",
      "Termogênico",
      "Antioxidante",
      "Imunoestimulante",
    ],
    indicacoes: [
      "Náuseas e enjoos (inclusive na gravidez)",
      "Dores articulares e musculares",
      "Resfriados e gripes",
      "Má digestão",
      "Dores de garganta",
      "Cinetose (enjoo de movimento)",
    ],
    contraindicacoes: [
      "Uso de anticoagulantes (em altas doses)",
      "Cálculos biliares",
      "Úlcera gástrica ativa",
      "Pré-operatório (suspender 2 semanas antes)",
    ],
    formaDeUso: [
      "Decocção: ferver 2-3 fatias de gengibre fresco em 300ml de água por 10 minutos",
      "Ralado ou fatiado: adicionar a sucos, chás e receitas",
      "Cápsulas: 250mg de extrato seco, 2-4 vezes ao dia",
      "Cataplasma: aplicar pasta de gengibre sobre articulações doloridas",
    ],
    partesUtilizadas: ["Rizoma (raiz)"],
    origem: "Sudeste Asiático",
    curiosidades:
      "O gengibre era tão valioso na Europa medieval que uma libra de gengibre equivalia ao preço de uma ovelha. Os romanos o utilizavam como afrodisíaco e acreditavam que ele aquecia o corpo e a alma.",
  },
  {
    id: 5,
    slug: "alecrim",
    nomePopular: "Alecrim",
    nomeCientifico: "Rosmarinus officinalis",
    familia: "Lamiaceae",
    categoria: "antioxidantes",
    imagem: "🌱",
    descricao:
      "O alecrim é um arbusto aromático mediterrâneo com folhas finas e perfumadas. Além de ser um tempero clássico na culinária, é utilizado na fitoterapia por suas propriedades estimulantes, antioxidantes e de melhoria da memória e concentração. Seu aroma foi associado à clareza mental ao longo da história.",
    propriedades: [
      "Antioxidante",
      "Estimulante cerebral",
      "Anti-inflamatório",
      "Hepatoprotetor",
      "Antimicrobiano",
      "Tônico circulatório",
    ],
    indicacoes: [
      "Fadiga mental e falta de concentração",
      "Dores musculares e reumáticas",
      "Má circulação sanguínea",
      "Problemas hepáticos leves",
      "Queda de cabelo (uso tópico)",
      "Dispepsia",
    ],
    contraindicacoes: [
      "Gravidez (em altas doses)",
      "Epilepsia",
      "Hipertensão grave",
      "Crianças menores de 12 anos (óleo essencial)",
    ],
    formaDeUso: [
      "Infusão: 1 colher de chá de folhas secas em 200ml de água quente",
      "Óleo essencial: difusor ambiente ou massagem (diluído)",
      "Tintura: 20-30 gotas em água, 3 vezes ao dia",
      "Uso culinário: tempero em carnes, batatas e pães",
    ],
    partesUtilizadas: ["Folhas", "Sumidades floridas"],
    origem: "Região Mediterrânea",
    curiosidades:
      "Na Grécia Antiga, estudantes usavam coroas de alecrim durante os exames para melhorar a memória. Shakespeare escreveu em Hamlet: 'Há alecrim, que é para a lembrança'. Estudos modernos confirmam que seu aroma pode de fato melhorar a memória.",
  },
  {
    id: 6,
    slug: "boldo",
    nomePopular: "Boldo",
    nomeCientifico: "Peumus boldus",
    familia: "Monimiaceae",
    categoria: "hepatoprotetoras",
    imagem: "🍂",
    descricao:
      "O boldo é uma das plantas medicinais mais conhecidas no Brasil para problemas hepáticos e digestivos. Suas folhas aromáticas contêm boldina, um alcaloide com propriedades hepatoprotetoras e coleréticas. É amplamente consumido na forma de chá após refeições pesadas ou em casos de mal-estar digestivo.",
    propriedades: [
      "Hepatoprotetor",
      "Colerético e colagogo",
      "Digestivo",
      "Antiespasmódico",
      "Anti-inflamatório",
      "Antioxidante",
    ],
    indicacoes: [
      "Má digestão e dispepsia",
      "Problemas hepáticos e biliares",
      "Cólicas intestinais",
      "Ressaca",
      "Constipação leve",
      "Gases intestinais",
    ],
    contraindicacoes: [
      "Gravidez e amamentação",
      "Obstrução das vias biliares",
      "Hepatite aguda",
      "Crianças menores de 6 anos",
      "Uso prolongado (mais de 30 dias consecutivos)",
    ],
    formaDeUso: [
      "Infusão: 1 colher de chá de folhas secas em 200ml de água quente, por 10 minutos",
      "Tintura: 15-25 gotas em água, antes das refeições",
      "Cápsulas: conforme orientação profissional",
    ],
    partesUtilizadas: ["Folhas"],
    origem: "Chile (Andes)",
    curiosidades:
      "O boldo é utilizado há mais de 12.000 anos pelas populações indígenas do Chile. Arqueólogos encontraram vestígios de boldo em sítios arqueológicos pré-históricos, tornando-o um dos fitoterápicos com o uso documentado mais antigo da humanidade.",
  },
  {
    id: 7,
    slug: "guaco",
    nomePopular: "Guaco",
    nomeCientifico: "Mikania glomerata",
    familia: "Asteraceae",
    categoria: "respiratorias",
    imagem: "🌿",
    descricao:
      "O guaco é uma trepadeira nativa do Brasil amplamente utilizada na medicina popular para problemas respiratórios. Seu principal composto ativo, a cumarina, possui ações broncodilatadora e expectorante. É um dos fitoterápicos aprovados pela ANVISA para uso em problemas respiratórios.",
    propriedades: [
      "Broncodilatador",
      "Expectorante",
      "Anti-inflamatório",
      "Antialérgico",
      "Antimicrobiano",
      "Antitussígeno",
    ],
    indicacoes: [
      "Tosse e bronquite",
      "Asma brônquica",
      "Gripes e resfriados",
      "Rouquidão",
      "Inflamação de garganta",
      "Alergias respiratórias",
    ],
    contraindicacoes: [
      "Uso de anticoagulantes",
      "Doenças hepáticas",
      "Gravidez e amamentação",
      "Crianças menores de 2 anos",
    ],
    formaDeUso: [
      "Infusão: 2-3 folhas em 200ml de água quente, por 10 minutos",
      "Xarope: preparação conforme receita tradicional ou farmacêutica",
      "Tintura: 30-40 gotas em água, 3 vezes ao dia",
    ],
    partesUtilizadas: ["Folhas"],
    origem: "Brasil (Mata Atlântica)",
    curiosidades:
      "O nome 'guaco' vem do tupi-guarani e faz referência ao gavião guaco, uma ave que supostamente mastigava as folhas da planta antes de atacar cobras, pois acreditava-se que o guaco neutralizava o veneno de serpentes.",
  },
  {
    id: 8,
    slug: "arnica",
    nomePopular: "Arnica",
    nomeCientifico: "Arnica montana",
    familia: "Asteraceae",
    categoria: "analgesicas",
    imagem: "🌻",
    descricao:
      "A arnica é uma planta herbácea de flores amarelas muito utilizada no tratamento de contusões, hematomas e dores musculares. Suas propriedades anti-inflamatórias e analgésicas a tornam um dos fitoterápicos mais populares para uso externo. É amplamente encontrada em géis, pomadas e cremes.",
    propriedades: [
      "Anti-inflamatória",
      "Analgésica",
      "Antisséptica",
      "Cicatrizante",
      "Antiedematosa",
      "Rubefaciente",
    ],
    indicacoes: [
      "Contusões e hematomas",
      "Dores musculares e articulares",
      "Entorses e luxações",
      "Edemas pós-traumáticos",
      "Picadas de insetos",
      "Dores reumáticas",
    ],
    contraindicacoes: [
      "Uso interno (tóxica por via oral)",
      "Feridas abertas",
      "Alergia a plantas da família Asteraceae",
      "Gravidez e amamentação",
      "Pele lesionada",
    ],
    formaDeUso: [
      "Gel ou pomada: aplicar sobre a área afetada 2-3 vezes ao dia",
      "Compressas: preparar infusão e aplicar compressas frias",
      "Tintura (uso externo): diluir e aplicar sobre a pele íntegra",
    ],
    partesUtilizadas: ["Flores"],
    origem: "Europa Central e Meridional",
    curiosidades:
      "Goethe, o famoso escritor alemão, costumava beber chá de arnica para aliviar suas anginas. A arnica é tão popular na Alemanha que é chamada de 'Wundkraut' (erva das feridas) e faz parte da medicina popular há séculos.",
  },
  {
    id: 9,
    slug: "valeriana",
    nomePopular: "Valeriana",
    nomeCientifico: "Valeriana officinalis",
    familia: "Caprifoliaceae",
    categoria: "calmantes",
    imagem: "💮",
    descricao:
      "A valeriana é uma das plantas sedativas mais estudadas e utilizadas no mundo. Suas raízes contêm compostos que atuam no sistema nervoso central, promovendo relaxamento e indução do sono. É considerada uma alternativa natural aos medicamentos ansiolíticos e hipnóticos.",
    propriedades: [
      "Sedativa",
      "Ansiolítica",
      "Hipnótica",
      "Antiespasmódica",
      "Miorrelaxante",
      "Hipotensora leve",
    ],
    indicacoes: [
      "Insônia e distúrbios do sono",
      "Ansiedade e tensão nervosa",
      "Estresse e irritabilidade",
      "Espasmos musculares",
      "Síndrome do intestino irritável",
      "Palpitações de origem nervosa",
    ],
    contraindicacoes: [
      "Uso concomitante com benzodiazepínicos",
      "Gravidez e amamentação",
      "Crianças menores de 3 anos",
      "Antes de dirigir ou operar máquinas",
    ],
    formaDeUso: [
      "Infusão: 1 colher de chá de raiz seca em 200ml de água quente, por 15 minutos",
      "Cápsulas: 300-600mg de extrato seco, 30-60 minutos antes de dormir",
      "Tintura: 30-50 gotas em água antes de dormir",
      "Banho relaxante: adicionar decocção à água do banho",
    ],
    partesUtilizadas: ["Raízes e rizomas"],
    origem: "Europa e Ásia",
    curiosidades:
      "O nome 'valeriana' vem do latim 'valere', que significa 'ter saúde'. Na mitologia nórdica, a valeriana era associada à deusa Freya e usada para afastar os maus espíritos. Durante a Segunda Guerra Mundial, era utilizada na Inglaterra para acalmar os nervos durante os bombardeios.",
  },
  {
    id: 10,
    slug: "babosa",
    nomePopular: "Babosa (Aloe Vera)",
    nomeCientifico: "Aloe vera",
    familia: "Asphodelaceae",
    categoria: "dermatologicas",
    imagem: "🪴",
    descricao:
      "A babosa, ou aloe vera, é uma planta suculenta mundialmente famosa por suas propriedades dermatológicas. O gel transparente extraído de suas folhas é rico em vitaminas, minerais, aminoácidos e polissacarídeos, sendo utilizado para hidratação, cicatrização e tratamento de diversas condições de pele.",
    propriedades: [
      "Cicatrizante",
      "Hidratante",
      "Anti-inflamatória",
      "Antimicrobiana",
      "Emoliente",
      "Imunoestimulante",
    ],
    indicacoes: [
      "Queimaduras solares e térmicas",
      "Feridas e cortes superficiais",
      "Pele seca e desidratada",
      "Acne e espinhas",
      "Psoríase e dermatite",
      "Queda de cabelo",
    ],
    contraindicacoes: [
      "Uso interno do látex (purgativo potente)",
      "Gravidez (uso interno)",
      "Alergia à planta",
      "Insuficiência renal (uso interno)",
    ],
    formaDeUso: [
      "Gel tópico: aplicar o gel fresco diretamente sobre a pele",
      "Máscara capilar: aplicar o gel nos cabelos e deixar agir por 30 minutos",
      "Suco (polpa): conforme orientação profissional",
      "Compressas: aplicar sobre queimaduras e feridas",
    ],
    partesUtilizadas: ["Gel das folhas", "Polpa"],
    origem: "Península Arábica",
    curiosidades:
      "Cleópatra usava gel de aloe vera como parte de sua rotina de beleza. Alexandre, o Grande, conquistou a ilha de Socotra especificamente para ter acesso às plantações de aloe vera, que ele usava para tratar os ferimentos de seus soldados.",
  },
  {
    id: 11,
    slug: "cúrcuma",
    nomePopular: "Cúrcuma (Açafrão-da-terra)",
    nomeCientifico: "Curcuma longa",
    familia: "Zingiberaceae",
    categoria: "anti-inflamatorias",
    imagem: "🟡",
    descricao:
      "A cúrcuma é uma raiz dourada amplamente utilizada na culinária asiática e na medicina ayurvédica há milênios. Seu principal composto ativo, a curcumina, possui potentes propriedades anti-inflamatórias e antioxidantes, sendo objeto de milhares de estudos científicos modernos.",
    propriedades: [
      "Anti-inflamatória potente",
      "Antioxidante",
      "Hepatoprotetora",
      "Anticancerígena (em estudo)",
      "Neuroprotetora",
      "Imunomoduladora",
    ],
    indicacoes: [
      "Dores articulares e artrite",
      "Inflamações crônicas",
      "Problemas digestivos",
      "Proteção hepática",
      "Doenças neurodegenerativas (em estudo)",
      "Síndrome metabólica",
    ],
    contraindicacoes: [
      "Cálculos biliares",
      "Uso de anticoagulantes",
      "Obstrução das vias biliares",
      "Gravidez (em altas doses medicinais)",
    ],
    formaDeUso: [
      "Golden milk: 1 colher de chá de cúrcuma em pó em leite quente com pimenta-do-reino",
      "Cápsulas: 400-600mg de curcumina padronizada, 2-3 vezes ao dia",
      "Uso culinário: tempero em arroz, sopas, molhos e smoothies",
      "Pasta: misturar com mel para uso tópico em inflamações",
    ],
    partesUtilizadas: ["Rizoma (raiz)"],
    origem: "Índia e Sudeste Asiático",
    curiosidades:
      "Na Índia, a cúrcuma é chamada de 'açafrão indiano' e é considerada sagrada. É usada em cerimônias de casamento hindus, onde a pasta de cúrcuma é aplicada na pele dos noivos como símbolo de purificação e prosperidade.",
  },
  {
    id: 12,
    slug: "equinacea",
    nomePopular: "Equinácea",
    nomeCientifico: "Echinacea purpurea",
    familia: "Asteraceae",
    categoria: "imunidade",
    imagem: "🌸",
    descricao:
      "A equinácea é uma planta nativa da América do Norte reconhecida por suas propriedades imunoestimulantes. Utilizada há séculos pelos povos indígenas norte-americanos, é um dos fitoterápicos mais vendidos no mundo para prevenção e tratamento de gripes e resfriados.",
    propriedades: [
      "Imunoestimulante",
      "Anti-inflamatória",
      "Antiviral",
      "Antibacteriana",
      "Antioxidante",
      "Cicatrizante",
    ],
    indicacoes: [
      "Prevenção de gripes e resfriados",
      "Infecções do trato respiratório superior",
      "Fortalecimento do sistema imunológico",
      "Infecções urinárias recorrentes",
      "Cicatrização de feridas",
      "Herpes recorrente",
    ],
    contraindicacoes: [
      "Doenças autoimunes",
      "Esclerose múltipla",
      "HIV/AIDS",
      "Tuberculose",
      "Uso prolongado (mais de 8 semanas consecutivas)",
      "Alergia a plantas da família Asteraceae",
    ],
    formaDeUso: [
      "Infusão: 1-2 colheres de chá de raiz ou folhas em 200ml de água quente",
      "Tintura: 20-40 gotas, 3 vezes ao dia",
      "Cápsulas: 300-500mg de extrato seco, 3 vezes ao dia",
      "Suco fresco: da parte aérea da planta",
    ],
    partesUtilizadas: ["Raízes", "Folhas", "Flores"],
    origem: "América do Norte",
    curiosidades:
      "Os nativos americanos Sioux e Comanches utilizavam a equinácea para tratar mordidas de cobra e infecções. Estudos modernos confirmam que a planta pode reduzir a duração e a severidade dos resfriados em até 58%.",
  },
  {
    id: 13,
    slug: "maracuja",
    nomePopular: "Maracujá (Passiflora)",
    nomeCientifico: "Passiflora incarnata",
    familia: "Passifloraceae",
    categoria: "calmantes",
    imagem: "🌺",
    descricao:
      "A passiflora, conhecida como maracujá, é famosa por suas propriedades calmantes e sedativas. As folhas e flores são utilizadas na fitoterapia para tratar ansiedade, insônia e nervosismo. É um dos fitoterápicos ansiolíticos mais populares e estudados do mundo.",
    propriedades: [
      "Ansiolítica",
      "Sedativa leve",
      "Antiespasmódica",
      "Hipnótica",
      "Analgésica",
      "Hipotensora",
    ],
    indicacoes: [
      "Ansiedade generalizada",
      "Insônia",
      "Nervosismo e agitação",
      "Hipertensão leve",
      "Espasmos musculares",
      "Síndrome pré-menstrual",
    ],
    contraindicacoes: [
      "Gravidez (pode causar contrações uterinas)",
      "Uso com sedativos ou ansiolíticos",
      "Antes de procedimentos cirúrgicos",
      "Crianças menores de 6 anos",
    ],
    formaDeUso: [
      "Infusão: 1-2 colheres de chá de folhas secas em 200ml de água quente",
      "Tintura: 30-60 gotas em água, 2-3 vezes ao dia",
      "Cápsulas: 200-400mg de extrato seco antes de dormir",
      "Suco: preparado com a polpa do fruto",
    ],
    partesUtilizadas: ["Folhas", "Flores", "Frutos"],
    origem: "América do Sul e Central",
    curiosidades:
      "Os missionários espanhóis que chegaram à América do Sul no século XVI viram na flor do maracujá os símbolos da Paixão de Cristo: as cinco pétalas e cinco sépalas representavam os apóstolos, os filamentos a coroa de espinhos, e as três estigmas os pregos da cruz.",
  },
  {
    id: 14,
    slug: "espinheira-santa",
    nomePopular: "Espinheira-santa",
    nomeCientifico: "Maytenus ilicifolia",
    familia: "Celastraceae",
    categoria: "digestivas",
    imagem: "🌿",
    descricao:
      "A espinheira-santa é uma planta nativa do Brasil, especialmente popular no sul do país, utilizada tradicionalmente para tratar problemas gástricos como úlceras e gastrite. É um dos fitoterápicos mais estudados pela pesquisa brasileira e aprovado pela ANVISA.",
    propriedades: [
      "Antiulcerosa",
      "Antiácida",
      "Gastroprotetora",
      "Anti-inflamatória",
      "Analgésica",
      "Antisséptica",
    ],
    indicacoes: [
      "Úlcera gástrica e duodenal",
      "Gastrite",
      "Azia e refluxo",
      "Dispepsia",
      "Constipação intestinal",
      "Inflamações gastrointestinais",
    ],
    contraindicacoes: [
      "Gravidez e amamentação",
      "Crianças menores de 6 anos",
      "Uso prolongado sem orientação",
    ],
    formaDeUso: [
      "Infusão: 1-2 colheres de chá de folhas secas em 200ml de água quente",
      "Cápsulas: 380-760mg, 3 vezes ao dia",
      "Tintura: 20-30 gotas em água, 3 vezes ao dia",
    ],
    partesUtilizadas: ["Folhas"],
    origem: "Brasil (Sul e Sudeste)",
    curiosidades:
      "Pesquisas da Universidade Federal do Paraná na década de 1980 comprovaram cientificamente o que a medicina popular já dizia: a espinheira-santa é eficaz no tratamento de úlceras gástricas, o que levou à sua inclusão na Relação Nacional de Plantas Medicinais de Interesse do SUS (RENISUS).",
  },
  {
    id: 15,
    slug: "cha-verde",
    nomePopular: "Chá Verde",
    nomeCientifico: "Camellia sinensis",
    familia: "Theaceae",
    categoria: "antioxidantes",
    imagem: "🍵",
    descricao:
      "O chá verde é uma das bebidas mais consumidas no mundo e um dos antioxidantes naturais mais potentes. Produzido a partir das folhas não fermentadas da Camellia sinensis, é rico em catequinas, especialmente a EGCG, que possui inúmeros benefícios à saúde comprovados cientificamente.",
    propriedades: [
      "Antioxidante potente",
      "Termogênico",
      "Neuroprotetor",
      "Cardioprotetor",
      "Anticancerígeno (em estudo)",
      "Lipolítico",
    ],
    indicacoes: [
      "Proteção cardiovascular",
      "Auxílio na perda de peso",
      "Melhora da função cognitiva",
      "Prevenção do envelhecimento celular",
      "Redução do colesterol",
      "Proteção contra doenças neurodegenerativas",
    ],
    contraindicacoes: [
      "Insônia (contém cafeína)",
      "Anemia ferropriva (interfere na absorção de ferro)",
      "Gastrite e úlcera (em jejum)",
      "Gravidez (limitar consumo)",
      "Arritmias cardíacas",
    ],
    formaDeUso: [
      "Infusão: 1 colher de chá de folhas em 200ml de água a 80°C, por 2-3 minutos",
      "Matcha: 1-2g de pó em 200ml de água quente (consumo integral da folha)",
      "Cápsulas: 300-500mg de extrato padronizado em EGCG",
      "Uso culinário: smoothies, sobremesas, bolos",
    ],
    partesUtilizadas: ["Folhas"],
    origem: "China",
    curiosidades:
      "Conta a lenda que o chá foi descoberto em 2737 a.C., quando folhas da planta caíram acidentalmente na xícara de água quente do imperador chinês Shen Nung. O Japão elevou seu preparo a uma arte: a cerimônia do chá (Chanoyu) é um ritual de harmonia, respeito, pureza e tranquilidade.",
  },
  {
    id: 16,
    slug: "calêndula",
    nomePopular: "Calêndula",
    nomeCientifico: "Calendula officinalis",
    familia: "Asteraceae",
    categoria: "dermatologicas",
    imagem: "🌻",
    descricao:
      "A calêndula é uma planta ornamental e medicinal com flores alaranjadas vibrantes. É amplamente utilizada em dermatologia fitoterápica por suas propriedades cicatrizantes, anti-inflamatórias e antissépticas. Seus extratos são encontrados em diversos produtos cosméticos e dermatológicos.",
    propriedades: [
      "Cicatrizante",
      "Anti-inflamatória",
      "Antisséptica",
      "Antifúngica",
      "Emoliente",
      "Antiedematosa",
    ],
    indicacoes: [
      "Feridas e cortes",
      "Queimaduras leves",
      "Dermatite e eczema",
      "Assaduras em bebês",
      "Acne",
      "Úlceras de pele",
    ],
    contraindicacoes: [
      "Alergia a plantas da família Asteraceae",
      "Gravidez (uso interno)",
      "Uso interno sem orientação profissional",
    ],
    formaDeUso: [
      "Pomada/creme: aplicar sobre a pele afetada 2-3 vezes ao dia",
      "Infusão (compressas): preparar chá e aplicar compressas",
      "Tintura (uso tópico): aplicar diluída sobre feridas",
      "Óleo: macerar flores em óleo vegetal por 40 dias",
    ],
    partesUtilizadas: ["Flores (capítulos florais)"],
    origem: "Região Mediterrânea",
    curiosidades:
      "Na Idade Média, a calêndula era chamada de 'noiva do sol' porque suas flores se abrem ao amanhecer e se fecham ao entardecer, seguindo o movimento solar. Era usada como corante alimentar natural e chamada de 'açafrão dos pobres'.",
  },
  {
    id: 17,
    slug: "alho",
    nomePopular: "Alho",
    nomeCientifico: "Allium sativum",
    familia: "Amaryllidaceae",
    categoria: "cardiovascular",
    imagem: "🧄",
    descricao:
      "O alho é um dos alimentos medicinais mais antigos e estudados do mundo. Seus compostos sulfurados, especialmente a alicina, conferem-lhe propriedades cardiovasculares, antimicrobianas e antioxidantes excepcionais. É considerado um verdadeiro 'superalimento' pela ciência moderna.",
    propriedades: [
      "Hipotensor",
      "Hipolipidêmico",
      "Antimicrobiano",
      "Antioxidante",
      "Antiagregante plaquetário",
      "Imunoestimulante",
    ],
    indicacoes: [
      "Hipertensão arterial",
      "Colesterol alto",
      "Prevenção de doenças cardiovasculares",
      "Infecções respiratórias",
      "Fortalecimento imunológico",
      "Prevenção de trombose",
    ],
    contraindicacoes: [
      "Uso de anticoagulantes",
      "Pré-operatório (2 semanas antes)",
      "Hipoglicemia",
      "Gastrite aguda",
      "Amamentação (pode alterar o sabor do leite)",
    ],
    formaDeUso: [
      "In natura: 1-2 dentes de alho cru por dia (mastigados ou amassados)",
      "Cápsulas: extrato padronizado em alicina",
      "Óleo de alho: cápsulas gelatinosas",
      "Xarope: com mel para problemas respiratórios",
    ],
    partesUtilizadas: ["Bulbo (dentes)"],
    origem: "Ásia Central",
    curiosidades:
      "Os construtores das pirâmides do Egito recebiam alho diariamente para manter a saúde e a força. Hipócrates, o pai da medicina, prescrevia alho para diversas condições. Louis Pasteur documentou suas propriedades antibacterianas em 1858.",
  },
  {
    id: 18,
    slug: "unha-de-gato",
    nomePopular: "Unha-de-gato",
    nomeCientifico: "Uncaria tomentosa",
    familia: "Rubiaceae",
    categoria: "imunidade",
    imagem: "🌿",
    descricao:
      "A unha-de-gato é uma trepadeira amazônica cujos espinhos curvos em forma de garras lhe deram o nome. Utilizada há milênios pelos povos indígenas da Amazônia, é reconhecida por suas potentes propriedades imunomoduladoras e anti-inflamatórias. É um dos fitoterápicos amazônicos mais estudados internacionalmente.",
    propriedades: [
      "Imunomoduladora",
      "Anti-inflamatória",
      "Antioxidante",
      "Antiviral",
      "Antitumoral (em estudo)",
      "Gastroprotetora",
    ],
    indicacoes: [
      "Artrite reumatoide",
      "Fortalecimento imunológico",
      "Inflamações crônicas",
      "Infecções virais",
      "Úlceras gástricas",
      "Doenças degenerativas (adjuvante)",
    ],
    contraindicacoes: [
      "Doenças autoimunes",
      "Gravidez e amamentação",
      "Uso de imunossupressores",
      "Pré-operatório",
      "Crianças menores de 12 anos",
    ],
    formaDeUso: [
      "Decocção: 1-2g de casca em 200ml de água, ferver por 15 minutos",
      "Cápsulas: 300-500mg de extrato seco, 2-3 vezes ao dia",
      "Tintura: 30-40 gotas em água, 3 vezes ao dia",
    ],
    partesUtilizadas: ["Casca do caule", "Raízes"],
    origem: "Amazônia (Peru, Brasil, Colômbia)",
    curiosidades:
      "Os Ashaninka, povo indígena peruano, consideram a unha-de-gato uma planta sagrada e a utilizam há mais de 2.000 anos. Eles a chamam de 'savéntaro' e acreditam que ela é capaz de harmonizar o corpo e o espírito.",
  },
  {
    id: 19,
    slug: "cavalinha",
    nomePopular: "Cavalinha",
    nomeCientifico: "Equisetum arvense",
    familia: "Equisetaceae",
    categoria: "anti-inflamatorias",
    imagem: "🌾",
    descricao:
      "A cavalinha é uma planta primitiva que existe há mais de 300 milhões de anos, sendo considerada um fóssil vivo. Rica em silício orgânico, é amplamente utilizada como diurético natural e para fortalecer cabelos, unhas e ossos. Sua composição mineral única a torna valiosa na fitoterapia moderna.",
    propriedades: [
      "Diurética",
      "Remineralizante",
      "Anti-inflamatória",
      "Hemostática",
      "Adstringente",
      "Cicatrizante",
    ],
    indicacoes: [
      "Retenção de líquidos",
      "Infecções urinárias",
      "Fortalecimento de cabelos e unhas",
      "Osteoporose (adjuvante)",
      "Celulite",
      "Hemorragias leves",
    ],
    contraindicacoes: [
      "Insuficiência renal ou cardíaca",
      "Gravidez e amamentação",
      "Uso de diuréticos sintéticos",
      "Deficiência de tiamina (vitamina B1)",
    ],
    formaDeUso: [
      "Decocção: 2-3 colheres de chá de planta seca em 500ml de água, ferver por 15 minutos",
      "Cápsulas: 300-500mg, 2-3 vezes ao dia",
      "Tintura: 30-40 gotas em água, 3 vezes ao dia",
      "Banho capilar: aplicar decocção nos cabelos",
    ],
    partesUtilizadas: ["Partes aéreas (hastes)"],
    origem: "Europa, Ásia e América do Norte",
    curiosidades:
      "A cavalinha é uma das plantas mais antigas da Terra, existindo desde o período Carbonífero. Seus ancestrais podiam atingir 30 metros de altura! Na Roma Antiga, era usada para polir metais e limpar utensílios, graças ao seu alto teor de sílica.",
  },
  {
    id: 20,
    slug: "canela",
    nomePopular: "Canela",
    nomeCientifico: "Cinnamomum verum",
    familia: "Lauraceae",
    categoria: "antioxidantes",
    imagem: "🟤",
    descricao:
      "A canela é uma especiaria milenar obtida da casca interna de árvores do gênero Cinnamomum. Além de seu uso culinário, possui propriedades medicinais notáveis, incluindo ação antioxidante, anti-inflamatória e reguladora da glicemia. É uma das especiarias mais estudadas pela ciência moderna.",
    propriedades: [
      "Antioxidante",
      "Hipoglicemiante",
      "Anti-inflamatória",
      "Antimicrobiana",
      "Termogênica",
      "Carminativa",
    ],
    indicacoes: [
      "Controle glicêmico (diabetes tipo 2)",
      "Síndrome metabólica",
      "Má digestão e gases",
      "Resfriados e gripes",
      "Dores menstruais",
      "Prevenção do envelhecimento celular",
    ],
    contraindicacoes: [
      "Gravidez (em altas doses)",
      "Hepatopatias (canela cássia em excesso)",
      "Uso de anticoagulantes",
      "Úlcera gástrica ativa",
    ],
    formaDeUso: [
      "Infusão: 1 pau de canela em 200ml de água quente, por 10 minutos",
      "Pó: 1-3g por dia adicionado a alimentos e bebidas",
      "Óleo essencial: aromaterapia (difusor)",
      "Uso culinário: bolos, mingaus, frutas assadas, smoothies",
    ],
    partesUtilizadas: ["Casca interna"],
    origem: "Sri Lanka e Sul da Índia",
    curiosidades:
      "No Antigo Egito, a canela era mais valiosa que o ouro e era oferecida como presente aos reis e deuses. Os comerciantes árabes mantinham sua origem em segredo, inventando histórias fantásticas sobre pássaros gigantes que guardavam canela em ninhos inacessíveis.",
  },
];

export function getPlantaBySlug(slug: string): Planta | undefined {
  return plantas.find((p) => p.slug === slug);
}

export function getPlantasByCategoria(categoriaId: string): Planta[] {
  return plantas.filter((p) => p.categoria === categoriaId);
}

export function searchPlantas(query: string): Planta[] {
  const q = query.toLowerCase();
  return plantas.filter(
    (p) =>
      p.nomePopular.toLowerCase().includes(q) ||
      p.nomeCientifico.toLowerCase().includes(q) ||
      p.descricao.toLowerCase().includes(q) ||
      p.propriedades.some((prop) => prop.toLowerCase().includes(q)) ||
      p.indicacoes.some((ind) => ind.toLowerCase().includes(q))
  );
}
