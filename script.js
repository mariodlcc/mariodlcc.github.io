/* ==========================================================================
   1. TABLEAU DES PROJETS (MARIO DULIC)
   ========================================================================== */
const PROJECTS = [
  {
    id: "volley-app",
    room: "SALLE 01",
    marqueeLabel: "À L'AFFICHE • WEB & IA",
    title: "VOLEEZ",
    tagline: "Application web de scouting volley, stats live et aide tactique IA",
    category: "web",
    context: "Projet Personnel",
    year: "2026",
    duration: "En cours",
    billing: "NEXT.JS • REACT • TYPESCRIPT • SUPABASE • IA",
    image: "images/projets/volley-app.webp",
    imageFit: "landscape",
    gallery: [
      { src: "images/projets/volley-app.webp", label: "Saisie live" },
      { src: "images/projets/volley-ia.webp", label: "Adjoint tactique IA" },
      { src: "images/projets/volley-stats.webp", label: "Statistiques avancées" },
      { src: "images/projets/volley-dashboard.webp", label: "Diffusion live" }
    ],
    gradient: "radial-gradient(circle at 50% 24%, #E11D48 0%, #7F1D32 34%, #2B0A12 68%, #07080A 100%)",
    glowColor: "rgba(251, 113, 133, 0.36)",
    artSvg: `
      <svg class="poster-illustration" viewBox="0 0 240 360" fill="none" aria-hidden="true">
        <circle cx="120" cy="134" r="54" stroke="#FECDD3" stroke-opacity="0.58" stroke-width="1.6"/>
        <circle cx="120" cy="134" r="38" stroke="#FDA4AF" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="4 4"/>
        <path d="M74 114 C104 128, 136 128, 166 114" stroke="#FFE4E6" stroke-opacity="0.52" stroke-width="1.4"/>
        <path d="M84 166 C108 144, 132 144, 156 166" stroke="#FFE4E6" stroke-opacity="0.52" stroke-width="1.4"/>
        <path d="M120 80 C106 110, 106 158, 120 188" stroke="#FFE4E6" stroke-opacity="0.46" stroke-width="1.4"/>
        <path d="M36 218 L82 194 L120 206 L160 170 L204 186" stroke="#FDE047" stroke-opacity="0.78" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="82" cy="194" r="3.5" fill="#FFF1F2"/>
        <circle cx="160" cy="170" r="4.5" fill="#FDE047"/>
        <line x1="34" y1="224" x2="206" y2="224" stroke="#FDA4AF" stroke-opacity="0.25" stroke-width="1"/>
      </svg>
    `,
    trailerCaption: "Saisie de match en direct, statistiques joueurs et conseils tactiques IA pour tous les niveaux.",
    synopsis: "J'avais envie de croiser mes deux passions : le volley et l'informatique. En cherchant des outils de scouting, je me suis rendu compte que la plupart étaient pensés pour les pros, chers ou lourds à prendre en main. Du coup, j'ai lancé Voleez pour proposer une application web accessible à tous les niveaux de coachs : saisie en direct, suivi des stats, gestion d'équipe, diffusion live et un adjoint IA qui suggère des ajustements tactiques pendant le match.",
    contributions: [],
    stack: [],
    github: "https://github.com/mariodlcc"
  },
  {
    id: "ctf-agile",
    room: "SALLE 02",
    marqueeLabel: "À L'AFFICHE • BDD & SYSTÈME",
    title: "PLATEFORME CTF",
    tagline: "Conception d’un Capture The Flag en méthode Agile",
    category: "bdd",
    context: "PROJET DE 2E ANNEE DE BUT",
    year: "2026",
    duration: "",
    billing: "CTFD • DOCKER • VPS • AGILE SCRUM • UML • GITLAB • C • JAVA • WEB",
    image: "images/projets/ctf-app.webp",
    imageFit: "landscape",
    gradient: "radial-gradient(circle at 50% 24%, #10B981 0%, #065F46 36%, #05221B 68%, #07080A 100%)",
    glowColor: "rgba(52, 211, 153, 0.36)",
    artSvg: `
      <svg class="poster-illustration" viewBox="0 0 240 360" fill="none" aria-hidden="true">
        <rect x="44" y="88" width="152" height="114" rx="6" stroke="#A7F3D0" stroke-opacity="0.48" stroke-width="1.5" fill="#064E3B" fill-opacity="0.32"/>
        <line x1="44" y1="108" x2="196" y2="108" stroke="#6EE7B7" stroke-opacity="0.35" stroke-width="1.2"/>
        <circle cx="58" cy="98" r="3" fill="#FB7185"/>
        <circle cx="70" cy="98" r="3" fill="#FBBF24"/>
        <circle cx="82" cy="98" r="3" fill="#34D399"/>
        <path d="M98 186 V126 L152 142 L98 158" stroke="#FDE68A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="#FBBF24" fill-opacity="0.22"/>
        <line x1="88" y1="186" x2="112" y2="186" stroke="#A7F3D0" stroke-width="2" stroke-linecap="round"/>
        <path d="M48 220 H192" stroke="#34D399" stroke-opacity="0.3" stroke-width="1.2" stroke-dasharray="4 4"/>
      </svg>
    `,
    trailerCaption: "Plateforme de défis de différents genres hébergée sur VPS et développée en équipe en méthode Agile.",
    synopsis: "Projet du premier semestre de 2e année de BUT avec un vrai besoin client : concevoir une plateforme de Capture The Flag. Il a fallu recueillir les demandes au fil des sprints, travailler en Scrum et faire évoluer le produit. En tant que Scrum Master, j'ai animé les daily meetings, réparti les tâches et suivi l'équipe, tout en participant à la création des défis, au thème et au déploiement sur VPS avec Docker et CTFd.",
    contributions: [
      "Rôle de Scrum Master : organisation du groupe, daily meetings, suivi des sprints et cadrage (user mapping, cas d'utilisation, diagramme de classes)",
      "Participation à la création des défis et à la mise en place du thème de la plateforme",
      "Déploiement de CTFd et des épreuves sur VPS avec Docker, gestion du dépôt GitLab"
    ],
    stack: [],
    github: "https://github.com/mariodlcc"
  },
  {
    id: "dominion-seaside",
    room: "SALLE 03",
    marqueeLabel: "À L'AFFICHE • LOGICIEL",
    title: "DOMINION SEASIDE",
    tagline: "Conception d’un jeu de cartes (Backend en Java et Frontend en JavaFX)",
    category: "logiciel",
    context: "PROJET DE 1E ANNEE DE BUT • Binôme",
    year: "2026",
    duration: "",
    billing: "JAVA • JAVAFX • POO",
    image: "images/projets/dominion.webp",
    imageFit: "landscape",
    gradient: "radial-gradient(circle at 50% 24%, #3B82F6 0%, #1E3A5F 36%, #0D1726 68%, #07080A 100%)",
    glowColor: "rgba(96, 165, 250, 0.36)",
    artSvg: `
      <svg class="poster-illustration" viewBox="0 0 240 360" fill="none" aria-hidden="true">
        <rect x="46" y="102" width="70" height="100" rx="6" transform="rotate(-12 46 102)" stroke="#93C5FD" stroke-opacity="0.45" stroke-width="1.4" fill="#0F172A" fill-opacity="0.5"/>
        <rect x="86" y="88" width="74" height="106" rx="6" stroke="#E5C158" stroke-opacity="0.82" stroke-width="1.8" fill="#1E293B" fill-opacity="0.72"/>
        <rect x="132" y="106" width="70" height="100" rx="6" transform="rotate(11 132 106)" stroke="#93C5FD" stroke-opacity="0.45" stroke-width="1.4" fill="#0F172A" fill-opacity="0.5"/>
        <polygon points="123,112 134,132 123,152 112,132" fill="#E5C158" fill-opacity="0.85"/>
        <path d="M40 218 Q80 202 120 218 T200 218" stroke="#60A5FA" stroke-opacity="0.55" stroke-width="1.8"/>
      </svg>
    `,
    trailerCaption: "Adaptation en Java du jeu Dominion Seaside avec interface graphique JavaFX et batterie de tests.",
    synopsis: "Dans ce projet en binôme, on partait des règles du jeu Dominion Seaside pour tout retranscrire en code : mécaniques de cartes, effets sur plusieurs tours, conditions de fin et logique de partie. On a ensuite relié ce moteur à une interface graphique en JavaFX, et écrit une trentaine de tests pour vérifier les règles et les cas limites.",
    contributions: [
      "Retranscription des règles et programmation d'environ 60 % des cartes (Blockade, Pirate, Tactician, Wharf, Warehouse...)",
      "Développement de l'interface graphique en JavaFX connectée au moteur de jeu",
      "Écriture de tests pour valider les comportements et rattraper les cas particuliers"
    ],
    stack: ["Java", "JavaFX", "POO", "GitLab"],
    github: "https://github.com/mariodlcc"
  },
  {
    id: "club-plongee",
    room: "SALLE 04",
    marqueeLabel: "À L'AFFICHE • BASES DE DONNÉES",
    title: "CLUB DE PLONGÉE",
    tagline: "Modélisation & base de données",
    category: "bdd",
    context: "PROJET DE 1E ANNEE DE BUT • Binôme",
    year: "2025",
    duration: "",
    billing: "ORACLE SQL • LOOPING • MCD / MLD",
    image: "images/projets/plongee.webp",
    imageFit: "landscape",
    gradient: "radial-gradient(circle at 50% 24%, #14B8A6 0%, #115E59 35%, #092624 68%, #07080A 100%)",
    glowColor: "rgba(45, 212, 191, 0.36)",
    artSvg: `
      <svg class="poster-illustration" viewBox="0 0 240 360" fill="none" aria-hidden="true">
        <ellipse cx="120" cy="100" rx="54" ry="18" stroke="#99F6E4" stroke-opacity="0.72" stroke-width="1.6" fill="#0F766E" fill-opacity="0.32"/>
        <path d="M66 100 V184 C66 194 90 202 120 202 C150 202 174 194 174 184 V100" stroke="#99F6E4" stroke-opacity="0.58" stroke-width="1.6"/>
        <path d="M66 130 C66 140 90 148 120 148 C150 148 174 140 174 130" stroke="#5EEAD4" stroke-opacity="0.45" stroke-width="1.3"/>
        <path d="M66 158 C66 168 90 176 120 176 C150 176 174 168 174 158" stroke="#5EEAD4" stroke-opacity="0.45" stroke-width="1.3"/>
        <circle cx="92" cy="218" r="4" stroke="#CCFBF1" stroke-opacity="0.6"/>
        <circle cx="136" cy="214" r="6" stroke="#CCFBF1" stroke-opacity="0.5"/>
        <circle cx="154" cy="224" r="3" stroke="#CCFBF1" stroke-opacity="0.6"/>
      </svg>
    `,
    trailerCaption: "Conception d'une base de données Oracle pour organiser les sorties et le matériel d'un club de plongée.",
    synopsis: "Modélisation et création d'une base de données pour gérer un club de plongée : sorties en mer, palanquées, niveaux des plongeurs, matériel et facturation. J'ai travaillé sur le schéma entité-association sous Looping (une vingtaine de tables), les scripts et requêtes Oracle SQL, ainsi qu'une étude économique sur l'intérêt de moderniser la gestion.",
    contributions: [
      "Modélisation Entité Association sous Looping avec un schéma d'une vingtaine de tables",
      "Création des scripts SQL sous Oracle, insertion des données de test et écriture des requêtes",
      "Rédaction de l'étude économique sur la modernisation de la gestion du club"
    ],
    stack: ["Oracle SQL", "SQL", "Looping", "MCD"],
    github: "https://github.com/mariodlcc"
  },
  {
    id: "blackjack-ia",
    room: "SALLE 05",
    marqueeLabel: "À L'AFFICHE • LOGICIEL",
    title: "BLACKJACK & IA",
    tagline: "Jeu en Java",
    category: "logiciel",
    context: "PROJET DE 1E ANNEE DE BUT • Binôme",
    year: "2025",
    duration: "",
    billing: "JAVA • ALGORITHMES • IA • PYTHON • PROBABILITÉS",
    image: "images/projets/blackjack.webp",
    imageFit: "portrait",
    gradient: "radial-gradient(circle at 50% 24%, #8B5CF6 0%, #4C1D95 35%, #19132B 68%, #07080A 100%)",
    glowColor: "rgba(167, 139, 250, 0.36)",
    artSvg: `
      <svg class="poster-illustration" viewBox="0 0 240 360" fill="none" aria-hidden="true">
        <rect x="64" y="92" width="72" height="104" rx="7" transform="rotate(-9 64 92)" stroke="#DDD6FE" stroke-opacity="0.58" stroke-width="1.5" fill="#1E1B4B" fill-opacity="0.52"/>
        <rect x="104" y="96" width="72" height="104" rx="7" transform="rotate(8 104 96)" stroke="#E5C158" stroke-opacity="0.82" stroke-width="1.6" fill="#2E1065" fill-opacity="0.62"/>
        <path d="M138 128 C126 144 122 152 130 158 C135 162 138 156 138 156 C138 156 141 162 146 158 C154 152 150 144 138 128 Z" fill="#E5C158" fill-opacity="0.88"/>
        <line x1="138" y1="156" x2="138" y2="168" stroke="#E5C158" stroke-width="2"/>
        <text x="84" y="138" fill="#EDE9FE" font-size="18" font-family="monospace" font-weight="700">21</text>
      </svg>
    `,
    trailerCaption: "Conception d’un jeu de Blackjack en console avec Java accompagné d'une IA de jeu et de calculs de probabilités en Python.",
    synopsis: "Développement d'un Blackjack en Java (règles complètes et variante étendue) avec gestion des tours et des mains, accompagné d'une IA de décision. En parallèle, j'ai fait des simulations en Python sur les mélanges et les probabilités de tirage pour vérifier que les choix de l'IA tenaient la route mathématiquement.",
    contributions: [
      "Développement des règles et du déroulement des parties en Java (Blackjack et version étendue)",
      "Création d'une IA capable de jouer automatiquement selon les probabilités de tirage",
      "Simulations mathématiques des mélanges et probabilités en Python"
    ],
    stack: ["Java", "Algorithmique", "Python", "Probabilités", "IA"],
    github: "https://github.com/mariodlcc"
  },
  {
    id: "scofield-escape",
    room: "SALLE 06",
    marqueeLabel: "À L'AFFICHE • WEB",
    title: "SCOFIELD ESCAPE",
    tagline: "Recueil de besoins & Site Escape Game",
    category: "web",
    context: "PROJET DE 1ERE ANNEE DE BUT • Équipe de 5",
    year: "2025",
    duration: "",
    billing: "HTML • CSS • RECUEIL DE BESOINS • CONCEPTION",
    image: "images/projets/escape.webp",
    imageFit: "portrait",
    gallery: [
      { src: "images/projets/escape-site.webp", label: "Site web", fit: "landscape" },
      { src: "images/projets/escape.webp", label: "Flyer Escape Game", fit: "portrait" }
    ],
    gradient: "radial-gradient(circle at 50% 24%, #D97706 0%, #78350F 36%, #241106 68%, #07080A 100%)",
    glowColor: "rgba(251, 191, 36, 0.36)",
    artSvg: `
      <svg class="poster-illustration" viewBox="0 0 240 360" fill="none" aria-hidden="true">
        <circle cx="120" cy="138" r="44" stroke="#FDE68A" stroke-opacity="0.62" stroke-width="1.6"/>
        <circle cx="120" cy="138" r="14" stroke="#FBBF24" stroke-width="2" fill="#451A03" fill-opacity="0.65"/>
        <path d="M114 150 L108 184 H132 L126 150" stroke="#FBBF24" stroke-width="1.8" fill="#F59E0B" fill-opacity="0.24"/>
        <line x1="60" y1="210" x2="180" y2="210" stroke="#FDE68A" stroke-opacity="0.35" stroke-width="1.2" stroke-dasharray="4 4"/>
      </svg>
    `,
    trailerCaption: "Conception d'un Escape Game à partir d'un besoin client et réalisation du site web de présentation.",
    synopsis: "Projet en équipe de 5 autour du recueil de besoins : un autre groupe nous a confié l'idée d'un escape game (The Scofield Escape). On a mené les échanges pour cadrer les attentes, rédigé les fiches concepteur/prescripteur, imaginé le scénario et les énigmes, puis conçu le site de présentation en HTML/CSS et les supports visuels.",
    contributions: [
      "Échanges avec l'équipe cliente et rédaction des fiches concepteur et prescripteur",
      "Création du scénario et des énigmes de l'Escape Game",
      "Développement du site et création des supports de présentation"
    ],
    stack: ["HTML", "CSS", "CANVA"],
    github: "https://github.com/mariodlcc"
  },
  {
    id: "site-controverse",
    room: "SALLE 07",
    marqueeLabel: "À L'AFFICHE • WEB",
    title: "SITE CONTROVERSE",
    tagline: "Analyse PESTEL, Site web",
    category: "web",
    context: "PROJET DE 1E ANNEE DE BUT • Équipe de 4",
    year: "2025",
    duration: "",
    billing: "HTML • CSS • PESTEL • ARCHITECTURE WEB • GITLAB",
    image: "images/projets/controverse.webp",
    imageFit: "landscape",
    gradient: "radial-gradient(circle at 50% 24%, #0284C7 0%, #0C4A6E 36%, #081C2B 68%, #07080A 100%)",
    glowColor: "rgba(56, 189, 248, 0.34)",
    artSvg: `
      <svg class="poster-illustration" viewBox="0 0 240 360" fill="none" aria-hidden="true">
        <line x1="56" y1="152" x2="184" y2="152" stroke="#7DD3FC" stroke-width="2"/>
        <circle cx="72" cy="152" r="6" fill="#38BDF8"/>
        <circle cx="120" cy="152" r="7" fill="#E5C158"/>
        <circle cx="168" cy="152" r="6" fill="#38BDF8"/>
        <rect x="48" y="96" width="52" height="34" rx="4" stroke="#BAE6FD" stroke-opacity="0.55" fill="#0C4A6E" fill-opacity="0.45"/>
        <rect x="140" y="96" width="52" height="34" rx="4" stroke="#BAE6FD" stroke-opacity="0.55" fill="#0C4A6E" fill-opacity="0.45"/>
        <rect x="92" y="176" width="56" height="34" rx="4" stroke="#FDE68A" stroke-opacity="0.7" fill="#0C4A6E" fill-opacity="0.45"/>
      </svg>
    `,
    trailerCaption: "Site web sur la controverse : faut-il autoriser l'IA à produire du contenu sans supervision humaine ?",
    synopsis: "Réalisation à 4 d'un site web consacré à la question : « Faut-il autoriser l'IA à produire du contenu sans supervision humaine ? ». Au-delà de l'intégration HTML/CSS des pages, on a structuré l'argumentaire avec une frise chronologique et une analyse PESTEL, tout en coordonnant nos branches et merges sur GitLab.",
    contributions: [
      "Création et intégration HTML / CSS de l'ensemble des pages du site",
      "Mise en place de la frise chronologique et de la présentation PESTEL",
      "Gestion du dépôt GitLab et assemblage du travail en équipe de 4"
    ],
    stack: ["HTML", "CSS", "Analyse PESTEL", "GitLab"],
    github: "https://github.com/mariodlcc"
  },
  {
    id: "rileys-festival",
    room: "SALLE 08",
    marqueeLabel: "À L'AFFICHE • BASES DE DONNÉES & GESTION",
    title: "RILEYS FESTIVAL",
    tagline: "Gestion de projet PERT, Gantt & Gestion de budget",
    category: "bdd",
    context: "PROJET DE 1E ANNEE DE BUT • Équipe de 4",
    year: "2026",
    duration: "",
    billing: "GESTION DE PROJET • GANTT • PERT • GESTION DE BUDGET",
    image: "images/projets/festival.webp",
    imageFit: "portrait",
    gradient: "radial-gradient(circle at 50% 24%, #EC4899 0%, #831843 36%, #260A18 68%, #07080A 100%)",
    glowColor: "rgba(244, 114, 182, 0.34)",
    artSvg: `
      <svg class="poster-illustration" viewBox="0 0 240 360" fill="none" aria-hidden="true">
        <rect x="44" y="102" width="66" height="16" rx="4" fill="#F472B6" fill-opacity="0.72"/>
        <rect x="86" y="130" width="84" height="16" rx="4" fill="#E5C158" fill-opacity="0.86"/>
        <rect x="64" y="158" width="94" height="16" rx="4" fill="#F472B6" fill-opacity="0.58"/>
        <rect x="118" y="186" width="72" height="16" rx="4" fill="#34D399" fill-opacity="0.76"/>
        <line x1="44" y1="90" x2="44" y2="216" stroke="#FBCFE8" stroke-opacity="0.35" stroke-width="1.2"/>
        <line x1="120" y1="90" x2="120" y2="216" stroke="#FBCFE8" stroke-opacity="0.2" stroke-width="1" stroke-dasharray="3 3"/>
      </svg>
    `,
    trailerCaption: "Organisation complète d'un projet de festival : cahier des charges, planning Gantt/PERT et budget.",
    synopsis: "Organisation complète en équipe de 4 d'un festival de JO pour athlètes motorisés : rédaction du cahier des charges, repérage des risques, découpage des tâches avec diagrammes PERT et Gantt, et construction des tableaux de budget sur Excel pour soutenir la présentation.",
    contributions: [
      "Rédaction du cahier des charges et identification des risques du projet",
      "Réalisation du diagramme PERT et du diagramme de Gantt",
      "Construction des tableaux de budget sur Excel et du support de présentation"
    ],
    stack: ["Gestion de projet", "Gantt", "PERT", "Cahier des charges", "Excel"],
    github: "https://github.com/mariodlcc"
  }
];

/* ==========================================================================
   1B. TABLEAU DES PASSIONS (SALLE D'ARCADE — 4 BORNES)
   ========================================================================== */
const PASSIONS = [
  {
    id: "volleyball",
    slot: "BORNE 01",
    category: "SPORT COLLECTIF • 13 ANS",
    title: "VOLLEYBALL",
    tagline: "13 ans de volley",
    hiScore: "99130",
    neon: "#F97316",
    neonGlow: "rgba(249, 115, 22, 0.45)",
    marqueeBg: "linear-gradient(135deg, #F97316 0%, #DC2626 58%, #2A0A0A 100%)",
    screenBg: "radial-gradient(circle at 50% 25%, #7C2D12 0%, #2B100A 58%, #070505 100%)",
    image: "images/passions/volley-1.webp",
    imageBlur: true,
    iconSvg: `
      <svg viewBox="0 0 120 90" fill="none" aria-hidden="true">
        <defs>
          <clipPath id="vb-clip">
            <circle cx="60" cy="45" r="28"/>
          </clipPath>
        </defs>
        <circle cx="60" cy="45" r="28" stroke="currentColor" stroke-width="2.6" fill="currentColor" fill-opacity="0.1"/>
        <g clip-path="url(#vb-clip)" stroke="currentColor" stroke-linecap="round">
          <path d="M60 45 C54 31, 46 21, 37 16" stroke-width="2.2"/>
          <path d="M60 45 C74 44, 84 48, 91 55" stroke-width="2.2"/>
          <path d="M60 45 C52 57, 44 65, 35 72" stroke-width="2.2"/>
          <path d="M47 23 C59 20, 74 23, 87 34" stroke-width="1.7" stroke-opacity="0.88"/>
          <path d="M53 33 C66 30, 79 34, 90 45" stroke-width="1.7" stroke-opacity="0.88"/>
          <path d="M45 63 C58 68, 73 66, 85 57" stroke-width="1.7" stroke-opacity="0.88"/>
          <path d="M51 54 C63 58, 75 56, 86 49" stroke-width="1.7" stroke-opacity="0.88"/>
          <path d="M36 28 C33 41, 35 55, 42 66" stroke-width="1.7" stroke-opacity="0.88"/>
          <path d="M45 34 C42 45, 44 55, 50 64" stroke-width="1.7" stroke-opacity="0.88"/>
        </g>
      </svg>
    `,
    intro: {
      headline: "13 ans de volley au poste de passeur",
      description: "Je joue au volley depuis 13 ans en compétitions régionales et nationales. Au poste de passeur, il faut lire le jeu vite, anticiper les trajectoires et garder une communication claire avec toute l'équipe : c'est souvent là que se décide l'orientation du jeu. J'ai aussi arbitré pour mon club, ce qui m'a appris à trancher calmement sous pression.",
      smallPhotos: [
        "images/passions/volley-1.webp",
        "images/passions/volley-2.webp",
        "images/passions/volley-3.webp",
        "images/passions/volley-4.webp"
      ]
    },
    devLink: {
      headline: "Ce que le volley m'apporte en informatique",
      summary: "Sur le plan informatique, ça m'a surtout donné des réflexes de collectif, de réactivité et de régularité.",
      skills: ["Travail d'équipe", "Réactivité", "Communication", "Ponctualité et régularité"]
    }
  },
  {
    id: "piano",
    slot: "BORNE 02",
    category: "MUSIQUE • 6 ANS & SCÈNE",
    title: "PIANO & MUSIQUE",
    tagline: "6 ans de piano, scène & Musixmatch",
    hiScore: "94200",
    neon: "#A855F7",
    neonGlow: "rgba(168, 85, 247, 0.45)",
    marqueeBg: "linear-gradient(135deg, #A855F7 0%, #6D28D9 58%, #170A2E 100%)",
    screenBg: "radial-gradient(circle at 50% 25%, #4C1D95 0%, #1C0D38 58%, #07040F 100%)",
    image: "images/passions/musixmatchj.webp",
    iconSvg: `
      <svg viewBox="0 0 120 90" fill="none" aria-hidden="true">
        <rect x="20" y="24" width="80" height="44" rx="5" stroke="currentColor" stroke-width="2.4" fill="currentColor" fill-opacity="0.08"/>
        <line x1="36" y1="24" x2="36" y2="68" stroke="currentColor" stroke-opacity="0.5" stroke-width="1.4"/>
        <line x1="52" y1="24" x2="52" y2="68" stroke="currentColor" stroke-opacity="0.5" stroke-width="1.4"/>
        <line x1="68" y1="24" x2="68" y2="68" stroke="currentColor" stroke-opacity="0.5" stroke-width="1.4"/>
        <line x1="84" y1="24" x2="84" y2="68" stroke="currentColor" stroke-opacity="0.5" stroke-width="1.4"/>
        <rect x="31" y="24" width="9" height="25" rx="2" fill="currentColor"/>
        <rect x="47" y="24" width="9" height="25" rx="2" fill="currentColor"/>
        <rect x="79" y="24" width="9" height="25" rx="2" fill="#FBBF24"/>
      </svg>
    `,
    intro: {
      headline: "6 ans de piano et curateur sur Musixmatch",
      description: "J'ai fait du piano pendant 6 ans avec des prestations sur scène. Depuis 2025, je suis aussi curateur de paroles sur Musixmatch : je transcris, vérifie et synchronise des textes diffusés sur Spotify, Apple Music ou Instagram."
    },
    devLink: {
      headline: "Ce que la musique m’apporte en informatique",
      summary: "Le piano m'a appris la patience quand un passage bloque, et la scène m'a aidé à gagner en aisance pour présenter un travail devant du public.",
      skills: ["Patience", "Sens du détail", "Aisance à l'oral", "Persévérance"]
    }
  },
  {
    id: "randonnee",
    slot: "BORNE 03",
    category: "PLEIN AIR",
    title: "RANDONNÉE",
    tagline: "",
    hiScore: "91850",
    neon: "#38BDF8",
    neonGlow: "rgba(56, 189, 248, 0.45)",
    marqueeBg: "linear-gradient(135deg, #0EA5E9 0%, #0D9488 55%, #0F172A 100%)",
    screenBg: "radial-gradient(circle at 50% 25%, #164E63 0%, #0B192C 58%, #04070D 100%)",
    image: "images/passions/montagne-3.webp",
    iconSvg: `
      <svg viewBox="0 0 120 90" fill="none" aria-hidden="true">
        <polygon points="18,68 48,26 78,68" stroke="currentColor" stroke-width="2.4" fill="currentColor" fill-opacity="0.12"/>
        <polygon points="52,68 78,34 104,68" stroke="currentColor" stroke-opacity="0.78" stroke-width="2.2" fill="currentColor" fill-opacity="0.08"/>
        <path d="M24 68 C44 60, 56 54, 72 56 C84 58, 92 50, 102 46" stroke="#FBBF24" stroke-width="2" stroke-dasharray="4 3" stroke-linecap="round"/>
        <circle cx="88" cy="24" r="6" stroke="#FBBF24" stroke-width="1.8"/>
      </svg>
    `,
    intro: {
      headline: "Des randonnées tout au long de l’année",
      description: "J'aime partir marcher toute l'année sur des terrains variés : cinq jours sur la partie espagnole du Chemin de Compostelle, les crêtes du Caroux dans l'Hérault, et des sorties en montagne en France et en Suisse.",
      galleryPhotos: [
        "images/passions/montagne-3.webp",
        "images/passions/montagne-4.webp",
        "images/passions/montagne-1.webp",
        "images/passions/montagne-2.webp"
      ]
    },
    devLink: {
      headline: "Garder le cap sur la durée",
      summary: "Ça m'aide à avancer étape par étape sur des projets longs, mais aussi à couper et prendre du recul quand je bloque sur un problème.",
      skills: ["Endurance", "Calme", "Curiosité", "Autonomie"]
    }
  },
  {
    id: "cinema",
    slot: "BORNE 04",
    category: "FILMS & SÉRIES",
    title: "CINÉMA",
    tagline: "Parasite, Grand Budapest Hotel, Get Out",
    hiScore: "96800",
    neon: "#FBBF24",
    neonGlow: "rgba(251, 191, 36, 0.45)",
    marqueeBg: "linear-gradient(135deg, #FBBF24 0%, #D97706 58%, #261404 100%)",
    screenBg: "radial-gradient(circle at 50% 25%, #78350F 0%, #241206 58%, #070503 100%)",
    image: "images/passions/grand-budapest.webp",
    iconSvg: `
      <svg viewBox="0 0 120 90" fill="none" aria-hidden="true">
        <rect x="22" y="24" width="76" height="44" rx="6" stroke="currentColor" stroke-width="2.5" fill="currentColor" fill-opacity="0.1"/>
        <circle cx="42" cy="46" r="10" stroke="currentColor" stroke-width="2"/>
        <circle cx="78" cy="46" r="10" stroke="currentColor" stroke-width="2"/>
        <line x1="22" y1="33" x2="98" y2="33" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.5"/>
        <line x1="22" y1="59" x2="98" y2="59" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.5"/>
        <polygon points="56,41 66,46 56,51" fill="currentColor"/>
      </svg>
    `,
    intro: {
      headline: "Une passion pour le cinéma",
      description: "J'aime beaucoup aller en salle pour découvrir des histoires, des époques et des façons de filmer très différentes — c'est d'ailleurs ce qui m'a donné l'idée de construire ce portfolio comme un cinéma."
    },
    favorites: [
      { name: "PARASITE", tag: "BONG JOON-HO", score: 98, poster: "images/passions/parasite.webp", note: "Satire sociale implacable." },
      { name: "THE GRAND BUDAPEST HOTEL", tag: "WES ANDERSON", score: 90, poster: "images/passions/grand-budapest.webp", note: "Couleurs assumées et humour sec." },
      { name: "GET OUT", tag: "JORDAN PEELE", score: 96, poster: "images/passions/get-out.webp", note: "Horreur détournée en critique très fine." }
    ],
    devLink: {
      headline: "Soigner l’apparence de mes réalisations",
      summary: "Le cinéma m'inspire pour penser mes interfaces : jouer sur les ambiances, les couleurs et les transitions plutôt que de faire une page classique sans âme.",
      skills: ["Sens visuel", "Créativité", "Attention aux détails", "Mise en scène d'interface"]
    }
  }
];

/* ==========================================================================
   1C. DÉTAILS DES 4 VITRINES CONFISERIE (#profil)
   ========================================================================== */
const CONCESSION_BAYS = [
  {
    id: "profil",
    tabLabel: "01 PROFIL",
    kicker: "VITRINE 01 • PROFIL",
    title: "MARIO DULIC • RECHERCHE DE STAGE",
    lead: "Étudiant en 2e année de BUT Informatique (parcours IAMSI) à l'IUT Montpellier-Sète.",
    text: "Je suis basé à Montpellier (mobile sur Grenoble et Lausanne) et je recherche un stage de 8 à 10 semaines ou une alternance à partir d'avril 2027. J'aime construire des applications concrètes en équipe, de la base de données jusqu'à l'interface.",
    cards: [
      {
        label: "STAGE OU ALTERNANCE",
        title: "Dès avril 2027 • 8 à 10 semaines",
        desc: "Web, Logiciel, Base de Données."
      },
      {
        label: "ATOUTS",
        title: "Travail d'équipe, rigueur et curiosité",
        desc: "Ponctuel, patient et réactif. Habitué aux projets en équipe sur GitLab et Trello."
      }
    ],
    tags: ["Travail d'équipe", "Ponctuel", "Patient", "Curieux", "Réactif", "Montpellier"],
    showCvCta: true
  },
  {
    id: "parcours",
    tabLabel: "02 PARCOURS",
    kicker: "VITRINE 02 • FORMATIONS & EXPÉRIENCES",
    title: "PARCOURS & EXPÉRIENCES",
    lead: "Mes formations en informatique ainsi que mes expériences associatives et jobs.",
    timeline: [
      {
        year: "2025 / 2027",
        title: "BUT Informatique, parcours IAMSI (2e année)",
        place: "IUT Montpellier-Sète",
        desc: "Intégration d'Applications et Management du Système d'Information : Java, JavaFX, Web (HTML, CSS, JS, PHP), bases de données Oracle et SQL, Linux, Docker et gestion de projet Agile.",
        tags: ["Parcours IAMSI", "SAÉ en équipe", "Agile / Scrum", "Oracle SQL", "Java & Web"]
      },
      {
        year: "2022 / 2025",
        title: "Baccalauréat Général, Mention Bien",
        place: "Lycée Joffre • Montpellier",
        desc: "Spécialités Mathématiques et Numérique et Sciences Informatiques (NSI) : bases en Python, algorithmique et web.",
        tags: ["Mention Bien", "Spécialité NSI", "Mathématiques"]
      },
      {
        year: "2023 / 2025",
        title: "Arbitre de volley-ball",
        place: "Club de volley",
        desc: "Arbitrage de matchs pour un club et des équipes de jeunes : prise de décision rapide, gestion du jeu et pédagogie.",
        tags: ["Volley-ball", "Prise de décision", "Responsabilité"]
      },
      {
        year: "Depuis 2025",
        title: "Curateur de paroles",
        place: "Musixmatch",
        desc: "Transcription, vérification et synchronisation de paroles de chansons sur la plateforme communautaire Musixmatch.",
        tags: ["Musique", "Précision", "Communauté"]
      },
      {
        year: "Septembre 2026",
        title: "Bénévole au festival Beer Love Fest",
        place: "Montpellier",
        desc: "Participation à l'organisation et à l'accueil du public pendant le festival.",
        tags: ["Bénévolat", "Événementiel", "Travail d'équipe"]
      },
      {
        year: "Été 2025",
        title: "Employé de marché fruits et légumes",
        place: "Emploi saisonnier",
        desc: "Mise en place, service et conseil clients sur le marché : sens du contact, rapidité et ponctualité.",
        tags: ["Relation client", "Ponctualité", "Autonomie"]
      }
    ]
  },
  {
    id: "langues",
    tabLabel: "03 LANGUES",
    kicker: "VITRINE 03 • LANGUES",
    title: "LANGUES PRATIQUÉES",
    lead: "Français natif et niveau B1 en anglais pour la documentation technique et les échanges courants.",
    languages: [
      {
        name: "Français",
        level: "C2",
        percent: 100,
        subtitle: "Langue maternelle",
        desc: "Rédaction de dossiers d'analyse, cahiers des charges, comptes rendus et soutenances orales."
      },
      {
        name: "Anglais",
        level: "B1",
        percent: 60,
        subtitle: "Technique & courant",
        desc: "Lecture de documentations techniques, compréhension d'articles et échanges courants."
      }
    ]
  },
  {
    id: "competences",
    tabLabel: "04 COMPÉTENCES",
    kicker: "VITRINE 04 • STACK TECHNIQUE",
    title: "COMPÉTENCES & OUTILS",
    lead: "Les langages, outils et méthodes utilisés dans mes projets à l'IUT et mes projets personnels.",
    tiers: [
      {
        label: "Étagère 01 • Langages & Développement",
        theme: "tier-amber",
        items: [
          { name: "Java", ctx: "Dominion Seaside, Blackjack & IA" },
          { name: "SQL / PL-SQL", ctx: "Club de plongée, requêtes Oracle" },
          { name: "JavaScript / TypeScript", ctx: "Volley App, Portfolio" },
          { name: "PHP", ctx: "Développement Web MVC & PDO" },
          { name: "Python", ctx: "Probabilités (Blackjack)" },
          { name: "C", ctx: "Bases système (BUT)" }
        ]
      },
      {
        label: "Étagère 02 • Web, Architecture & Systèmes",
        theme: "tier-crimson",
        items: [
          { name: "HTML / CSS", ctx: "Site Controverse, Escape Game, Portfolio" },
          { name: "React / Next.js", ctx: "Volley App & IA (Tailwind, Recharts)" },
          { name: "JavaFX / FXML", ctx: "Interface Dominion Seaside" },
          { name: "Architecture MVC / PDO", ctx: "Applications Web" },
          { name: "Linux / VPS", ctx: "Déploiement CTF (SAÉ 3.01)" },
          { name: "Docker / CTFd", ctx: "Hébergement & défis CTF" }
        ]
      },
      {
        label: "Étagère 03 • Bases de données, Gestion & Outils",
        theme: "tier-ivory",
        items: [
          { name: "Oracle SQL", ctx: "Schéma d'une vingtaine de tables, vues & CSV" },
          { name: "Supabase", ctx: "BDD & Auth sur Volley App" },
          { name: "MariaDB", ctx: "Bases relationnelles Web" },
          { name: "Looping (MCD / MLD)", ctx: "Modélisation Entité Association" },
          { name: "Git / GitLab", ctx: "Dépôts, Merge Requests, tickets" },
          { name: "Trello / Agile", ctx: "Sprints, PERT, Gantt" }
        ]
      }
    ]
  }
];

document.addEventListener("DOMContentLoaded", () => {

  /* ========================================================================
     1D. MODE FLUIDE PERMANENT & PAUSE DES ANIMATIONS HORS ÉCRAN
     ======================================================================== */
  document.body.classList.add("perf-light");

  // Met en pause les animations CSS des salles hors écran
  if ("IntersectionObserver" in window) {
    const roomAnimObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        entry.target.classList.toggle("is-offscreen", !entry.isIntersecting);
      });
    }, { rootMargin: "150px 0px" });
    ["#cinema-room", "#projets", "#passions", "#profil"].forEach(sel => {
      const el = document.querySelector(sel);
      if (el) roomAnimObserver.observe(el);
    });
  }

  // Bus de scroll unifié (1 seul listener throttlé par requestAnimationFrame)
  const scrollSubscribers = [];
  let scrollRafScheduled = false;
  function onScrollFrame() {
    scrollRafScheduled = false;
    const sy = window.scrollY;
    for (let i = 0; i < scrollSubscribers.length; i++) {
      scrollSubscribers[i](sy);
    }
  }
  window.addEventListener("scroll", () => {
    if (!scrollRafScheduled) {
      scrollRafScheduled = true;
      requestAnimationFrame(onScrollFrame);
    }
  }, { passive: true });

/* ========================================================================
     2. GÉNÉRATION DES 6 RANGÉES DE FAUTEUILS (DU FOND JUSQU'À TES GENOUX)
     ======================================================================== */
  const seatsContainer = document.getElementById("seatsContainer");
  // maxRiseVh suit la loi projective 1/z : plus la rangée est proche, plus elle monte vite
  const rowsConfig = [
    { className: "row-6", count: 10, maxRiseVh: 1.5,  scaleBoost: 0.00 },
    { className: "row-5", count: 9,  maxRiseVh: 3.0,  scaleBoost: 0.01 },
    { className: "row-4", count: 8,  maxRiseVh: 5.0,  scaleBoost: 0.02 },
    { className: "row-3", count: 8,  maxRiseVh: 8.0,  scaleBoost: 0.03 },
    { className: "row-2", count: 7,  maxRiseVh: 12.5, scaleBoost: 0.05 },
    { className: "row-1", count: 5,  maxRiseVh: 18.0, scaleBoost: 0.08 }
  ];

  const rowElements = [];

  rowsConfig.forEach(cfg => {
    const rowDiv = document.createElement("div");
    rowDiv.className = `seat-row ${cfg.className}`;
    rowDiv.dataset.maxRise = cfg.maxRiseVh;
    rowDiv.dataset.scaleBoost = cfg.scaleBoost;

    for (let i = 0; i < cfg.count; i++) {
      const seat = document.createElement("div");
      seat.className = "cinema-seat";
      rowDiv.appendChild(seat);
    }

    seatsContainer.appendChild(rowDiv);
    rowElements.push(rowDiv);
  });

  /* ========================================================================
     3. PARALLAXE PROJECTIVE (1/z) : CHAQUE RANGÉE BOUGE SELON SA DISTANCE
        - Au repos : tu vois les 6 rangées s'étager devant toi jusqu'à la scène.
        - En scrollant : ton point de vue s'abaisse, la rangée 1 (juste devant
          tes genoux) remonte beaucoup plus vite que les autres et finit par
          masquer les 5 rangées de devant sans jamais toucher l'écran blanc.
     ======================================================================== */
  const cinemaRoom = document.getElementById("cinema-room");
  const cinemaScreen = document.getElementById("cinemaScreen");
  const topNav = document.getElementById("topNav");
  const navBurger = document.getElementById("navBurger");
  const primaryNav = document.getElementById("primaryNav");
  const navMenuBackdrop = document.getElementById("navMenuBackdrop");
  const cinemaCamera = document.getElementById("cinemaCamera");

  if (navBurger && topNav && primaryNav) {
    const closeMobileMenu = (restoreFocus = false) => {
      if (!topNav.classList.contains("menu-open")) return;
      topNav.classList.remove("menu-open");
      if (navMenuBackdrop) navMenuBackdrop.classList.remove("is-open");
      navBurger.setAttribute("aria-expanded", "false");
      navBurger.setAttribute("aria-label", "Ouvrir le menu");
      if (document.body.style.overflow === "hidden") {
        document.body.style.overflow = "";
      }
      if (restoreFocus) navBurger.focus();
    };

    const openMobileMenu = () => {
      topNav.classList.add("menu-open");
      if (navMenuBackdrop) navMenuBackdrop.classList.add("is-open");
      navBurger.setAttribute("aria-expanded", "true");
      navBurger.setAttribute("aria-label", "Fermer le menu");
      document.body.style.overflow = "hidden";
    };

    navBurger.addEventListener("click", (e) => {
      e.stopPropagation();
      if (topNav.classList.contains("menu-open")) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    if (navMenuBackdrop) {
      navMenuBackdrop.addEventListener("click", () => closeMobileMenu());
    }

    primaryNav.querySelectorAll("a, button").forEach(item => {
      item.addEventListener("click", () => closeMobileMenu());
    });

    document.addEventListener("click", (e) => {
      if (topNav.classList.contains("menu-open") && !topNav.contains(e.target)) {
        closeMobileMenu();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && topNav.classList.contains("menu-open")) {
        closeMobileMenu(true);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768) {
        closeMobileMenu();
      }
    }, { passive: true });
  }

  let cachedRoomHeight = 0;
  let cachedRatioClamp = 1;
  let isCinemaRoomVisible = true;
  let lastSeatTransformProgress = -1;

  function refreshCinemaMetrics() {
    cachedRoomHeight = Math.max(0, cinemaRoom.offsetHeight - window.innerHeight);
    const screenBottomPx = cinemaScreen.getBoundingClientRect().bottom;
    const availableRisePx = Math.max(0, (window.innerHeight * 0.87) - screenBottomPx - 8);
    const maxFrontRiseVh = Math.min(18, (availableRisePx / (window.innerHeight || 1)) * 100);
    cachedRatioClamp = maxFrontRiseVh / 18;
    lastSeatTransformProgress = -1;
  }

  function updateParallax(scrollY = window.scrollY) {
    topNav.classList.toggle("scrolled", scrollY > 50);

    if (document.body.classList.contains("perf-light") || window.innerWidth <= 900) return;

    // Si on est descendu bien après la salle 1, ne plus recalculer les fauteuils
    if (!isCinemaRoomVisible && lastSeatTransformProgress === 1) return;

    const progress = cachedRoomHeight > 0 ? Math.min(Math.max(scrollY / cachedRoomHeight, 0), 1) : 0;
    if (Math.abs(progress - lastSeatTransformProgress) < 0.001) return;
    lastSeatTransformProgress = progress;

    rowElements.forEach(rowEl => {
      const maxRise = parseFloat(rowEl.dataset.maxRise) * cachedRatioClamp;
      const scaleBoost = parseFloat(rowEl.dataset.scaleBoost);
      const riseVh = progress * maxRise;
      const scale = 1 + progress * scaleBoost;

      rowEl.style.transform = `translate3d(-50%, ${-riseVh.toFixed(2)}vh, 0) scale(${scale.toFixed(3)})`;
    });
  }

  refreshCinemaMetrics();
  scrollSubscribers.push(updateParallax);
  window.addEventListener("resize", () => {
    refreshCinemaMetrics();
    updateParallax();
  }, { passive: true });
  updateParallax();

  /* ========================================================================
     3B. PROJECTION ÉCRAN PRINCIPAL (BANDE-ANNONCE EN BOUCLE FLUIDE)
     ======================================================================== */
  const screenReelEl = document.getElementById("screenReel");
  const screenReelDotsEl = document.getElementById("screenReelDots");
  const screenReelCounterEl = document.getElementById("screenReelCounter");
  const screenReelTitleEl = document.getElementById("screenReelTitle");
  const screenNowPlayingBtn = document.getElementById("screenNowPlaying");

  const SCREEN_REEL_ITEMS = [
    { projectId: "volley-app", title: "VOLEEZ", image: "images/projets/volley-app.webp" },
    { projectId: "ctf-agile", title: "PLATEFORME CTF", image: "images/projets/ctf-app.webp" },
    { projectId: "dominion-seaside", title: "DOMINION SEASIDE", image: "images/projets/dominion.webp" },
    { projectId: "scofield-escape", title: "SCOFIELD ESCAPE", image: "images/projets/escape-site.webp" }
  ];

  if (cinemaScreen && screenReelEl && screenReelDotsEl) {
    let activeReelIndex = -1;
    let reelTimerId = null;
    const totalSlides = SCREEN_REEL_ITEMS.length;
    const leaveTimeouts = new Map();

    const slideNodes = SCREEN_REEL_ITEMS.map((item, idx) => {
      const slide = document.createElement("div");
      slide.className = "screen-reel-slide";
      if (idx === 0) {
        slide.style.backgroundImage = `url("${item.image}")`;
        slide.dataset.loaded = "1";
      }
      screenReelEl.appendChild(slide);
      return slide;
    });

    const dotNodes = SCREEN_REEL_ITEMS.map((item, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "screen-reel-dot";
      dot.setAttribute("aria-label", `Projeter ${item.title}`);
      dot.addEventListener("click", () => {
        showReelSlide(idx);
        restartReelTimer();
      });
      screenReelDotsEl.appendChild(dot);
      return dot;
    });

    function showReelSlide(index) {
      const nextIndex = (index + totalSlides) % totalSlides;
      if (nextIndex === activeReelIndex) return;

      const prevIndex = activeReelIndex;
      activeReelIndex = nextIndex;
      const current = SCREEN_REEL_ITEMS[activeReelIndex];

      // Chargement différé de l'image de la diapositive au moment où elle s'affiche
      if (slideNodes[nextIndex] && !slideNodes[nextIndex].dataset.loaded) {
        slideNodes[nextIndex].style.backgroundImage = `url("${current.image}")`;
        slideNodes[nextIndex].dataset.loaded = "1";
      }

      // L'image sortante continue son fondu tout en gardant son zoom (pas de retour arrière)
      if (prevIndex >= 0 && slideNodes[prevIndex]) {
        const prevNode = slideNodes[prevIndex];
        prevNode.classList.remove("is-active");
        prevNode.classList.add("is-leaving");
        if (leaveTimeouts.has(prevIndex)) clearTimeout(leaveTimeouts.get(prevIndex));
        leaveTimeouts.set(prevIndex, setTimeout(() => {
          prevNode.classList.remove("is-leaving");
          leaveTimeouts.delete(prevIndex);
        }, 1250));
      }

      // L'image entrante repart proprement du zoom initial sans saut visible
      const nextNode = slideNodes[nextIndex];
      if (leaveTimeouts.has(nextIndex)) {
        clearTimeout(leaveTimeouts.get(nextIndex));
        leaveTimeouts.delete(nextIndex);
      }
      nextNode.classList.remove("is-leaving");
      void nextNode.offsetWidth; // garantit le départ depuis scale(1.03)
      nextNode.classList.add("is-active");

      dotNodes.forEach((dot, idx) => {
        dot.classList.toggle("is-active", idx === activeReelIndex);
      });

      if (screenReelCounterEl) {
        screenReelCounterEl.textContent = `BOBINE 0${activeReelIndex + 1} / 0${totalSlides}`;
      }
      if (screenReelTitleEl) {
        screenReelTitleEl.textContent = current.title;
      }
    }

    function stopReelTimer() {
      if (reelTimerId) {
        clearInterval(reelTimerId);
        reelTimerId = null;
      }
    }

    function restartReelTimer() {
      stopReelTimer();
      if (!isCinemaRoomVisible || document.hidden) return;
      reelTimerId = setInterval(() => {
        showReelSlide(activeReelIndex + 1);
      }, 4600);
    }

    if ("IntersectionObserver" in window && cinemaRoom) {
      const cinemaObs = new IntersectionObserver((entries) => {
        isCinemaRoomVisible = entries[0].isIntersecting;
        cinemaRoom.classList.toggle("is-offscreen", !isCinemaRoomVisible);
        if (isCinemaRoomVisible) {
          restartReelTimer();
        } else {
          stopReelTimer();
        }
      }, { rootMargin: "80px 0px" });
      cinemaObs.observe(cinemaRoom);
    }

    if (screenNowPlayingBtn) {
      screenNowPlayingBtn.addEventListener("click", () => {
        const currentItem = SCREEN_REEL_ITEMS[Math.max(activeReelIndex, 0)];
        const matched = PROJECTS.find((p) => p.id === currentItem.projectId);
        if (matched) openProjectModal(matched);
      });
    }

    // Lance directement la projection dès l'arrivée sans décompte
    requestAnimationFrame(() => {
      showReelSlide(0);
      restartReelTimer();
    });
  }

  /* ========================================================================
     4. ANIMATION 3D D'OUVERTURE DES PORTES LATÉRALES
     ======================================================================== */
  const doors = document.querySelectorAll(".door-unit");
  const doorCurtain = document.getElementById("doorCurtain");
  let isAnimatingDoor = false;

  function triggerDoorSequence(doorEl) {
    if (isAnimatingDoor) return;
    isAnimatingDoor = true;

    const side = doorEl.dataset.side;
    const targetSelector = doorEl.dataset.target;
    const targetSection = document.querySelector(targetSelector);

    doorEl.classList.add("is-open");

setTimeout(() => {
      const frame = doorEl.querySelector(".door-frame-recess");
      const rect = frame.getBoundingClientRect();
      const originX = ((rect.left + rect.width / 2) / window.innerWidth) * 100;
      const originY = ((rect.top + rect.height / 2) / window.innerHeight) * 100;
      cinemaCamera.style.transformOrigin = `${originX.toFixed(1)}% ${originY.toFixed(1)}%`;
      cinemaCamera.style.transform = "scale(4.5)";
    }, 180);

    setTimeout(() => {
      doorCurtain.classList.add("active");
    }, 620);

    setTimeout(() => {
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: "instant" });
      }

      cinemaCamera.style.transition = "none";
      cinemaCamera.style.transform = "scale(1)";
      doorEl.classList.remove("is-open");

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          cinemaCamera.style.transition = "transform 0.85s cubic-bezier(0.55, 0.055, 0.675, 0.19)";
          doorCurtain.classList.remove("active");
          isAnimatingDoor = false;
        });
      });
    }, 1050);
  }

  doors.forEach(door => {
    door.addEventListener("click", () => triggerDoorSequence(door));
    door.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerDoorSequence(door);
      }
    });
  });

  // Portes 3D des salles Passions (#passions) et Profil (#profil)
  const roomDoors = document.querySelectorAll(".room-door");

  function triggerRoomDoorSequence(doorEl) {
    if (isAnimatingDoor) return;
    isAnimatingDoor = true;

    const targetSelector = doorEl.dataset.target;
    const targetSection = document.querySelector(targetSelector);

    doorEl.classList.add("is-open");

    setTimeout(() => {
      doorCurtain.classList.add("active");
    }, 300);

    setTimeout(() => {
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: "instant" });
      }
      doorEl.classList.remove("is-open");

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          doorCurtain.classList.remove("active");
          isAnimatingDoor = false;
        });
      });
    }, 740);
  }

  roomDoors.forEach(door => {
    door.addEventListener("click", () => triggerRoomDoorSequence(door));
    door.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerRoomDoorSequence(door);
      }
    });
  });

  /* ========================================================================
     5. GALERIE D'AFFICHES 2:3 ANCRÉES DANS LE MUR EN COULOIR INFINI
     ======================================================================== */
  const hallSection = document.getElementById("projets");
  const hallCorridorStage = document.getElementById("hallCorridorStage");
  const hallViewport = document.getElementById("hallViewport");
  const hallWallTrack = document.getElementById("hallWallTrack");
  const postersGrid = document.getElementById("postersGrid");
  const hallBenchesRow = document.getElementById("hallBenchesRow");
  const hallCarpetPlane = document.getElementById("hallCarpetPlane");
  const hallPrevBtn = document.getElementById("hallPrevBtn");
  const hallNextBtn = document.getElementById("hallNextBtn");
  const hallCorridorStatus = document.getElementById("hallCorridorStatus");
  const hallCorridorCounter = document.getElementById("hallCorridorCounter");
  const hallCorridorDots = document.getElementById("hallCorridorDots");
  const filterAllBtn = document.getElementById("filterAllBtn");
  const filterPills = document.querySelectorAll(".filter-pill");

  if (filterAllBtn) {
    filterAllBtn.textContent = `Tous (${PROJECTS.length})`;
  }

  let currentFilter = "all";
  let currentList = PROJECTS;
  let isLoopMode = false;
  let copyCount = 3;
  let middleCopyIndex = 1;
  let stepPx = 292;
  let loopWidthPx = 0;
  let centerZeroOffset = 0;
  let tileCyclePx = 194;

  // Position virtuelle continue unique pilotant à la même frame le mur ET la moquette 3D
  let virtualX = 0;

  // Animation douce par requestAnimationFrame pour les flèches / points
  let animRafId = null;
  let animStartX = 0;
  let animTargetX = 0;
  let animStartTime = 0;
  const ANIM_DURATION_MS = 460;

  function mod(n, m) {
    return ((n % m) + m) % m;
  }

  function getVisibleTargetCount() {
    const raw = getComputedStyle(hallSection).getPropertyValue("--visible-posters");
    return Math.max(1, parseInt(raw, 10) || 4);
  }

  function createBenchHTML() {
    return `
      <div class="hall-bench">
        <div class="bench-cushion">
          <span class="bench-tuft"></span>
          <span class="bench-tuft"></span>
          <span class="bench-tuft"></span>
          <span class="bench-tuft"></span>
          <span class="bench-tuft"></span>
        </div>
        <div class="bench-rail"></div>
        <div class="bench-legs"><span></span><span></span><span></span></div>
        <div class="bench-shadow"></div>
      </div>
    `;
  }

  function buildPosterBay(project, idx, isPrimaryCopy) {
    const bay = document.createElement("div");
    bay.className = "poster-bay";

    const card = document.createElement("article");
    card.className = "poster-card";
    card.style.setProperty("--poster-glow", project.glowColor || "rgba(229, 193, 88, 0.3)");
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Ouvrir la fiche du projet ${project.title}`);

    card.innerHTML = `
      <div class="poster-frame-bevel">
        <div class="poster-marquee" aria-hidden="true">
          <span class="marquee-bulbs"></span>
          <span class="marquee-text">${project.marqueeLabel}</span>
        </div>

        <div class="poster-mat">
          <div class="poster-screen">
            <div class="poster-art" style="background: ${project.gradient};">
              ${project.image ? `<img class="poster-photo ${project.imageFit === "landscape" ? "is-landscape" : "is-portrait"}" data-project-id="${project.id}" src="${project.image}" alt="" loading="eager" decoding="async"${isPrimaryCopy ? ' fetchpriority="high"' : ""} onerror="this.remove()">` : ""}
              ${project.artSvg || ""}
            </div>
            <div class="poster-vignette"></div>
            <div class="poster-glass-glare" aria-hidden="true"></div>

            <div class="poster-top">
              <span class="poster-tag">${project.context}</span>
              <span class="poster-year">${project.year}</span>
            </div>

            <span class="poster-cta">Voir la fiche technique</span>

            <div class="poster-bottom">
              <span class="poster-tagline">${project.tagline}</span>
              <h3 class="poster-title">${project.title}</h3>
              <div class="poster-billing">${project.billing}</div>
            </div>
          </div>
        </div>
      </div>
    `;

    card.addEventListener("click", () => openProjectModal(project));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal(project);
      }
    });

    bay.appendChild(card);
    return bay;
  }

  function updateIndicator() {
    if (!isLoopMode || currentList.length === 0) return;

    const activeIdx = mod(Math.round(virtualX / stepPx), currentList.length);
    const numStr = String(activeIdx + 1).padStart(2, "0");
    const totalStr = String(currentList.length).padStart(2, "0");
    hallCorridorCounter.textContent = `${numStr} / ${totalStr}`;

    const dots = hallCorridorDots.querySelectorAll(".corridor-dot");
    dots.forEach((dot, i) => {
      const isActive = i === activeIdx;
      dot.classList.toggle("is-active", isActive);
      dot.setAttribute("aria-current", isActive ? "true" : "false");
    });
  }

  function applyVirtualX(vx) {
    virtualX = vx;
    if (hallViewport.scrollLeft !== 0) {
      hallViewport.scrollLeft = 0;
    }

    if (isLoopMode && loopWidthPx > 0) {
      // Mur + plafond + tableaux + banquettes ET moquette 3D mis à jour ensemble sur la même frame GPU (0 latence)
      const wrappedWall = mod(virtualX + loopWidthPx * 0.5, loopWidthPx) - loopWidthPx * 0.5;
      const trackX = -(centerZeroOffset + wrappedWall);
      hallWallTrack.style.transform = `translate3d(${trackX.toFixed(2)}px, 0, 0)`;

      if (hallCarpetPlane && tileCyclePx > 0) {
        const carpetOffset = mod(virtualX, tileCyclePx);
        hallCarpetPlane.style.transform = `rotateX(62deg) translate3d(${(-carpetOffset).toFixed(2)}px, 0, 0)`;
      }
    } else {
      hallWallTrack.style.transform = "translate3d(0, 0, 0)";
      if (hallCarpetPlane) {
        hallCarpetPlane.style.transform = "rotateX(62deg) translate3d(0, 0, 0)";
      }
    }

    updateIndicator();
  }

  hallViewport.addEventListener("scroll", () => {
    if (hallViewport.scrollLeft !== 0) {
      hallViewport.scrollLeft = 0;
    }
  }, { passive: true });

  function cancelCorridorAnimation() {
    if (animRafId) {
      cancelAnimationFrame(animRafId);
      animRafId = null;
    }
  }

  function animateToVirtualX(targetX) {
    cancelCorridorAnimation();
    animStartX = virtualX;
    animTargetX = targetX;
    animStartTime = performance.now();

    function tick(now) {
      const elapsed = now - animStartTime;
      const t = Math.min(1, elapsed / ANIM_DURATION_MS);
      const eased = 1 - Math.pow(1 - t, 3);
      applyVirtualX(animStartX + (animTargetX - animStartX) * eased);

      if (t < 1) {
        animRafId = requestAnimationFrame(tick);
      } else {
        animRafId = null;
        applyVirtualX(animTargetX);
      }
    }

    animRafId = requestAnimationFrame(tick);
  }

  function stepCorridor(direction) {
    if (!isLoopMode || stepPx <= 0) return;
    const baseX = animRafId ? animTargetX : Math.round(virtualX / stepPx) * stepPx;
    animateToVirtualX(baseX + direction * stepPx);
  }

  function jumpToProjectIndex(targetIdx) {
    if (!isLoopMode || currentList.length === 0 || stepPx <= 0) return;
    const n = currentList.length;
    const currentIdx = mod(Math.round((animRafId ? animTargetX : virtualX) / stepPx), n);
    const diff = mod(targetIdx - currentIdx + Math.floor(n / 2), n) - Math.floor(n / 2);
    if (diff === 0 && !animRafId) return;
    const baseX = animRafId ? animTargetX : Math.round(virtualX / stepPx) * stepPx;
    animateToVirtualX(baseX + diff * stepPx);
  }

  function renderBenches(loopMode) {
    hallBenchesRow.innerHTML = "";
    hallBenchesRow.classList.toggle("is-static", !loopMode);

    if (!loopMode) {
      const staticCount = window.innerWidth <= 768 ? 1 : 2;
      hallBenchesRow.innerHTML = Array.from({ length: staticCount }, createBenchHTML).join("");
      return;
    }

    const benchesPerCopy = Math.max(1, Math.round(currentList.length / 2));
    const singleCopyBenches = Array.from({ length: benchesPerCopy }, createBenchHTML).join("");

    for (let c = 0; c < copyCount; c++) {
      const copyEl = document.createElement("div");
      copyEl.className = "hall-benches-copy";
      copyEl.innerHTML = singleCopyBenches;
      hallBenchesRow.appendChild(copyEl);
    }
  }

  function measureAndPositionLoop(preserveIndex = 0) {
    const bays = postersGrid.querySelectorAll(".poster-bay");
    if (bays.length < 2) return;

    stepPx = bays[1].offsetLeft - bays[0].offsetLeft;
    loopWidthPx = currentList.length * stepPx;

    // Taille de dalle exacte pour un bouclage de moquette 3D synchronisé 1:1 avec les tableaux
    const tilePx = Math.max(48, stepPx / 3);
    tileCyclePx = tilePx * 2;
    hallSection.style.setProperty("--carpet-tile", `${tilePx.toFixed(2)}px`);

    // Chaque copie de banquettes épouse exactement la largeur d'un cycle complet
    hallBenchesRow.querySelectorAll(".hall-benches-copy").forEach(copyEl => {
      copyEl.style.width = `${loopWidthPx}px`;
      copyEl.style.flexBasis = `${loopWidthPx}px`;
    });

    const visibleTarget = getVisibleTargetCount();
    const groupBayWidth = visibleTarget * stepPx;
    const desiredLeftX = (hallViewport.clientWidth - groupBayWidth) / 2;
    centerZeroOffset = middleCopyIndex * loopWidthPx - desiredLeftX;

    applyVirtualX(preserveIndex * stepPx);
  }

  function buildCorridorDots() {
    hallCorridorDots.innerHTML = "";
    currentList.forEach((project, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "corridor-dot";
      dot.setAttribute("aria-label", `Aller au projet ${project.title}`);
      dot.addEventListener("click", () => jumpToProjectIndex(i));
      hallCorridorDots.appendChild(dot);
    });
  }

  function renderPosters(filter = "all", preserveIdx = 0) {
    cancelCorridorAnimation();
    currentFilter = filter;
    currentList = filter === "all" ? PROJECTS : PROJECTS.filter(p => p.category === filter);
    postersGrid.innerHTML = "";

    const visibleTarget = getVisibleTargetCount();
    isLoopMode = currentList.length > visibleTarget;

    if (!isLoopMode) {
      currentList.forEach((project, idx) => {
        postersGrid.appendChild(buildPosterBay(project, idx, true));
      });
      postersGrid.classList.add("is-centered");
      hallCorridorStage.classList.add("is-static");
      hallCorridorStatus.classList.add("is-hidden");
      hallPrevBtn.disabled = true;
      hallNextBtn.disabled = true;
      renderBenches(false);
      applyVirtualX(0);
      return;
    }

    const approxCardStep = 290;
    const approxLoopW = currentList.length * approxCardStep;
    copyCount = 3;
    while (Math.floor(copyCount / 2) * approxLoopW < window.innerWidth) {
      copyCount += 2;
    }
    middleCopyIndex = Math.floor(copyCount / 2);

    for (let c = 0; c < copyCount; c++) {
      currentList.forEach((project, idx) => {
        postersGrid.appendChild(buildPosterBay(project, idx, c === middleCopyIndex));
      });
    }

    postersGrid.classList.remove("is-centered");
    hallCorridorStage.classList.remove("is-static");
    hallCorridorStatus.classList.remove("is-hidden");
    hallPrevBtn.disabled = false;
    hallNextBtn.disabled = false;

    renderBenches(true);
    buildCorridorDots();

    requestAnimationFrame(() => {
      measureAndPositionLoop(preserveIdx);
    });
  }

  // Pavé tactile / molette horizontale : mur et moquette 3D avancent sur la même frame sans décalage
  hallViewport.addEventListener("wheel", (e) => {
    if (!isLoopMode || loopWidthPx <= 0) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 0) {
      e.preventDefault();
      cancelCorridorAnimation();
      applyVirtualX(virtualX + e.deltaX);
    }
  }, { passive: false });

  // Swipe tactile mobile / tablette avec synchro 0 latence mur + moquette 3D
  let touchStartX = 0;
  let touchStartY = 0;
  let touchStartVirtualX = 0;
  let touchAxis = null;

  hallViewport.addEventListener("touchstart", (e) => {
    if (!isLoopMode || e.touches.length !== 1) return;
    cancelCorridorAnimation();
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
    touchStartVirtualX = virtualX;
    touchAxis = null;
  }, { passive: true });

  hallViewport.addEventListener("touchmove", (e) => {
    if (!isLoopMode || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - touchStartX;
    const dy = e.touches[0].clientY - touchStartY;
    if (!touchAxis && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
      touchAxis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
    }
    if (touchAxis === "x") {
      e.preventDefault();
      applyVirtualX(touchStartVirtualX - dx);
    }
  }, { passive: false });

  hallViewport.addEventListener("touchend", () => {
    if (touchAxis === "x" && isLoopMode && stepPx > 0) {
      const snappedX = Math.round(virtualX / stepPx) * stepPx;
      animateToVirtualX(snappedX);
    }
    touchAxis = null;
  }, { passive: true });

  hallPrevBtn.addEventListener("click", () => stepCorridor(-1));
  hallNextBtn.addEventListener("click", () => stepCorridor(1));

  hallViewport.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      stepCorridor(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepCorridor(-1);
    }
  });

  let resizeTimer = null;
  let lastCorridorWindowW = window.innerWidth;
  window.addEventListener("resize", () => {
    // Sur mobile, le masquage de la barre d'adresse ne change que innerHeight : on évite de reconstruire le couloir
    if (Math.abs(window.innerWidth - lastCorridorWindowW) < 2) return;
    lastCorridorWindowW = window.innerWidth;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const visibleTarget = getVisibleTargetCount();
      const shouldLoopNow = currentList.length > visibleTarget;
      const currentIdx = isLoopMode && stepPx > 0
        ? mod(Math.round(virtualX / stepPx), currentList.length)
        : 0;
      if (shouldLoopNow !== isLoopMode) {
        renderPosters(currentFilter, currentIdx);
      } else if (isLoopMode) {
        measureAndPositionLoop(currentIdx);
      } else {
        renderBenches(false);
      }
    }, 120);
  }, { passive: true });

  renderPosters("all");

  filterPills.forEach(pill => {
    pill.addEventListener("click", () => {
      filterPills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      renderPosters(pill.dataset.filter, 0);
    });
  });

  /* ========================================================================
     6. SALLE DE JEUX / ARCADE (#passions) + ZOOM PLEIN ÉCRAN INTERACTIF
     ======================================================================== */
  const arcadeCabinetsGrid = document.getElementById("arcadeCabinetsGrid");
  const arcadeOverlay = document.getElementById("arcadeOverlay");
  const arcadeOverlayBackdrop = document.getElementById("arcadeOverlayBackdrop");
  const arcadeFullscreenFrame = document.getElementById("arcadeFullscreenFrame");
  const arcadeCrtFlash = document.getElementById("arcadeCrtFlash");
  const arcadeHudSlot = document.getElementById("arcadeHudSlot");
  const arcadeScreenTitle = document.getElementById("arcadeScreenTitle");
  const arcadeHudScore = document.getElementById("arcadeHudScore");
  const arcadeStageTabs = document.getElementById("arcadeStageTabs");
  const arcadeScreenContent = document.getElementById("arcadeScreenContent");
  const arcadeMiniStick = document.getElementById("arcadeMiniStick");
  const arcadePrevCabBtn = document.getElementById("arcadePrevCabBtn");
  const arcadeNextCabBtn = document.getElementById("arcadeNextCabBtn");
  const arcadeCloseBtn = document.getElementById("arcadeCloseBtn");
  const arcadeBtnA = document.getElementById("arcadeBtnA");
  const arcadeBtnB = document.getElementById("arcadeBtnB");

  function getStagesForPassion(passion) {
    const stages = [
      { key: "intro", label: "01 INTRO" }
    ];
    let step = 2;
    if (passion && passion.favorites && passion.favorites.length > 0) {
      stages.push({ key: "favorites", label: `0${step++} FAVORIS` });
    }
    if (passion && passion.trophies && passion.trophies.length > 0) {
      stages.push({ key: "trophies", label: `0${step++} TROPHÉES` });
    }
    stages.push({ key: "dev", label: `0${step} LIEN DEV` });
    return stages;
  }

  let isArcadeOpen = false;
  let isArcadeAnimating = false;
  let activePassionIdx = 0;
  let activeStageIdx = 0;
  let activeFavIdx = 0;
  let stickResetTimer = null;

  function renderArcadeCabinets() {
    if (!arcadeCabinetsGrid) return;
    arcadeCabinetsGrid.innerHTML = "";

    PASSIONS.forEach((passion, idx) => {
      const cab = document.createElement("article");
      cab.className = "arcade-cabinet";
      cab.dataset.index = String(idx);
      cab.style.setProperty("--cab-neon", passion.neon);
      cab.style.setProperty("--cab-glow", passion.neonGlow);
      cab.setAttribute("tabindex", "0");
      cab.setAttribute("role", "button");
      cab.setAttribute("aria-label", `Ouvrir la borne d'arcade ${passion.title}`);

      cab.innerHTML = `
        <div class="cab-side-led left" aria-hidden="true"></div>
        <div class="cab-side-led right" aria-hidden="true"></div>

        <!-- Fronton lumineux supérieur -->
        <div class="cab-marquee" style="background: ${passion.marqueeBg};">
          <span class="cab-marquee-slot">${passion.slot}</span>
          <h3 class="cab-marquee-title">${passion.title}</h3>
        </div>

        <!-- Écran encastré lumineux -->
        <div class="cab-monitor-housing">
          <div class="cab-monitor" style="background: ${passion.screenBg};">
            ${passion.image ? `<img class="cab-monitor-photo${passion.imageBlur ? " is-blurred" : ""}${passion.imageIsLogo ? " is-logo" : ""}" src="${passion.image}" alt="" loading="lazy" decoding="async" onerror="this.remove()">` : ""}
            <div class="cab-monitor-scanlines" aria-hidden="true"></div>
            <div class="cab-monitor-hud">
              <span>1UP</span>
              <span>HI ${passion.hiScore}</span>
            </div>
            <div class="cab-monitor-icon">${passion.iconSvg}</div>
            <p class="cab-monitor-tag">${passion.tagline}</p>
            <span class="cab-press-start">PRESS START ▶</span>
          </div>
        </div>

        <!-- Pupitre incliné avec joystick et 3 boutons lumineux -->
        <div class="cab-deck" aria-hidden="true">
          <div class="cab-deck-stick">
            <span class="deck-stick-shaft"></span>
            <span class="deck-stick-ball"></span>
          </div>
          <div class="cab-deck-buttons">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>

        <!-- Caisson bas avec porte monnayeur -->
        <div class="cab-base" aria-hidden="true">
          <div class="cab-speaker-vents"></div>
          <div class="cab-coin-door">
            <span class="coin-slot">25¢</span>
            <span class="coin-slot">PLAY</span>
          </div>
        </div>
      `;

      const handleOpen = () => {
        const monitorEl = cab.querySelector(".cab-monitor");
        openArcadeCabinet(idx, monitorEl);
      };

      cab.addEventListener("click", handleOpen);
      cab.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleOpen();
        }
      });

      arcadeCabinetsGrid.appendChild(cab);
    });
  }

  function nudgeMiniStick(dir) {
    if (!arcadeMiniStick) return;
    arcadeMiniStick.classList.remove("tilt-left", "tilt-right");
    void arcadeMiniStick.offsetWidth;
    arcadeMiniStick.classList.add(dir < 0 ? "tilt-left" : "tilt-right");
    clearTimeout(stickResetTimer);
    stickResetTimer = setTimeout(() => {
      arcadeMiniStick.classList.remove("tilt-left", "tilt-right");
    }, 240);
  }

  function triggerCrtFlash() {
    if (!arcadeCrtFlash) return;
    arcadeCrtFlash.classList.remove("flash");
    void arcadeCrtFlash.offsetWidth;
    arcadeCrtFlash.classList.add("flash");
  }

  function renderArcadeStageTabs() {
    const stages = getStagesForPassion(PASSIONS[activePassionIdx]);
    arcadeStageTabs.innerHTML = "";
    stages.forEach((stage, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `arcade-stage-tab${i === activeStageIdx ? " is-active" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", i === activeStageIdx ? "true" : "false");
      btn.textContent = stage.label;
      btn.addEventListener("click", () => {
        if (i !== activeStageIdx) {
          nudgeMiniStick(i > activeStageIdx ? 1 : -1);
          activeStageIdx = i;
          renderArcadeScreen();
        }
      });
      arcadeStageTabs.appendChild(btn);
    });
  }

  function renderArcadeScreen() {
    const passion = PASSIONS[activePassionIdx];
    if (!passion) return;

    const stages = getStagesForPassion(passion);
    activeStageIdx = Math.max(0, Math.min(stages.length - 1, activeStageIdx));

    arcadeOverlay.style.setProperty("--cab-neon", passion.neon);
    arcadeOverlay.style.setProperty("--cab-glow", passion.neonGlow);
    arcadeOverlay.style.setProperty("--cab-screen-bg", passion.screenBg);

    arcadeHudSlot.textContent = `${passion.slot} • ${passion.category}`;
    arcadeScreenTitle.textContent = passion.title;
    arcadeHudScore.textContent = passion.hiScore;

    renderArcadeStageTabs();

    const stageKey = stages[activeStageIdx].key;
    arcadeScreenContent.classList.remove("screen-enter");
    void arcadeScreenContent.offsetWidth;
    arcadeScreenContent.classList.add("screen-enter");

    if (stageKey === "intro") {
      const hasStats = Array.isArray(passion.intro.stats) && passion.intro.stats.length > 0;
      const posterFavs = Array.isArray(passion.favorites) ? passion.favorites.filter(f => f.poster) : [];
      const galleryPhotos = Array.isArray(passion.intro.galleryPhotos) ? passion.intro.galleryPhotos : [];
      const smallPhotos = Array.isArray(passion.intro.smallPhotos) ? passion.intro.smallPhotos : [];
      arcadeScreenContent.innerHTML = `
        <div class="arcade-stage-intro">
          <div class="arcade-intro-hero">
            <div class="arcade-hero-emblem">
              ${passion.image ? `<img class="arcade-hero-photo${passion.imageBlur ? " is-blurred" : ""}${passion.imageIsLogo ? " is-logo" : ""}" src="${passion.image}" alt="${passion.title}" onerror="this.remove()">` : ""}
              ${passion.iconSvg}
            </div>
            <div class="arcade-hero-copy">
              <span class="arcade-stage-badge">STAGE 01 • PRÉSENTATION</span>
              <h3 class="arcade-stage-heading">${passion.intro.headline}</h3>
              <p class="arcade-stage-desc">${passion.intro.description}</p>
            </div>
          </div>

          ${hasStats ? `
            <div class="arcade-stats-grid">
              ${passion.intro.stats.map(s => `
                <div class="arcade-stat-box">
                  <span class="arcade-stat-label">${s.label}</span>
                  <strong class="arcade-stat-value">${s.value}</strong>
                </div>
              `).join("")}
            </div>
          ` : ""}

          ${smallPhotos.length > 0 ? `
            <div class="arcade-small-photo-strip" aria-label="Aperçu souvenirs de volley">
              ${smallPhotos.map((src, idx) => `
                <div class="arcade-small-photo-card">
                  <img src="${src}" alt="Souvenir volley ${idx + 1}" onerror="this.parentElement.remove()">
                </div>
              `).join("")}
            </div>
          ` : ""}

          ${galleryPhotos.length > 0 ? `
            <div class="arcade-photo-strip" aria-label="Photos de randonnées">
              ${galleryPhotos.map((src, idx) => `
                <div class="arcade-photo-card">
                  <img src="${src}" alt="Photo montagne ${idx + 1}" onerror="this.parentElement.remove()">
                </div>
              `).join("")}
            </div>
          ` : ""}

          ${posterFavs.length > 0 ? `
            <div class="arcade-film-strip">
              ${posterFavs.map((f, idx) => `
                <button type="button" class="arcade-film-card" data-jump-fav="${idx}">
                  <img class="arcade-film-poster" src="${f.poster}" alt="Affiche ${f.name}" onerror="this.remove()">
                  <span class="arcade-film-name">${f.name}</span>
                </button>
              `).join("")}
            </div>
          ` : ""}
        </div>
      `;

      arcadeScreenContent.querySelectorAll(".arcade-film-card").forEach(card => {
        card.addEventListener("click", () => {
          activeFavIdx = parseInt(card.dataset.jumpFav, 10) || 0;
          activeStageIdx = 1;
          renderArcadeScreen();
        });
      });
    } else if (stageKey === "favorites") {
      const favs = passion.favorites;
      activeFavIdx = Math.max(0, Math.min(favs.length - 1, activeFavIdx));
      const selected = favs[activeFavIdx];
      const favVisual = selected.poster || selected.photo || "";

      arcadeScreenContent.innerHTML = `
        <div class="arcade-stage-favs">
          <div class="arcade-fav-list" role="listbox" aria-label="Sélection des favoris">
            <span class="arcade-stage-badge">STAGE 02 • TOP SÉLECTION (↑ ↓ OU CLIC)</span>
            ${favs.map((f, i) => `
              <button type="button" class="arcade-fav-item${i === activeFavIdx ? " is-selected" : ""}" data-fav-idx="${i}" role="option" aria-selected="${i === activeFavIdx ? "true" : "false"}">
                <span class="fav-cursor" aria-hidden="true">▶</span>
                <span class="fav-name">${f.name}</span>
                <span class="fav-score">${f.score} PTS</span>
              </button>
            `).join("")}
          </div>

          <div class="arcade-fav-detail">
            <div class="fav-detail-layout">
              ${favVisual ? `<img class="fav-detail-poster${selected.photo ? " is-landscape-thumb" : ""}" src="${favVisual}" alt="${selected.name}" onerror="this.remove()">` : ""}
              <div class="fav-detail-copy">
                <span class="fav-detail-tag">${selected.tag}</span>
                <h3 class="fav-detail-title">${selected.name}</h3>
                <p class="fav-detail-note">${selected.note}</p>
                <div class="fav-meter">
                  <div class="fav-meter-head">
                    <span>NOTE PERSO</span>
                    <span>${selected.score} / 100</span>
                  </div>
                  <div class="fav-meter-track">
                    <span class="fav-meter-fill" style="width: ${selected.score}%;"></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;

      arcadeScreenContent.querySelectorAll(".arcade-fav-item").forEach(btn => {
        btn.addEventListener("click", () => {
          activeFavIdx = parseInt(btn.dataset.favIdx, 10) || 0;
          renderArcadeScreen();
        });
      });
    } else if (stageKey === "trophies") {
      arcadeScreenContent.innerHTML = `
        <div class="arcade-stage-trophies">
          <span class="arcade-stage-badge">STAGE 03 • SUCCÈS &amp; SOUVENIRS DÉBLOQUÉS</span>
          <div class="arcade-trophies-grid">
            ${passion.trophies.map((t, i) => `
              <div class="arcade-trophy-card">
                <div class="trophy-top">
                  <span class="trophy-medal" aria-hidden="true">★ 0${i + 1}</span>
                  <span class="trophy-year">${t.year}</span>
                </div>
                <h4 class="trophy-title">${t.title}</h4>
                <p class="trophy-desc">${t.desc}</p>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    } else {
      arcadeScreenContent.innerHTML = `
        <div class="arcade-stage-dev">
          <span class="arcade-stage-badge">BONUS STAGE • IMPACT EN DÉVELOPPEMENT</span>
          <h3 class="arcade-stage-heading">${passion.devLink.headline}</h3>
          <p class="arcade-stage-desc">${passion.devLink.summary}</p>
          <div class="arcade-dev-chips">
            ${passion.devLink.skills.map(sk => `
              <div class="arcade-dev-chip">
                <span class="dev-chip-bullet" aria-hidden="true">◆</span>
                <span>${sk}</span>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }
  }

  function stepArcadeStage(delta) {
    const stages = getStagesForPassion(PASSIONS[activePassionIdx]);
    nudgeMiniStick(delta);
    activeStageIdx = (activeStageIdx + delta + stages.length) % stages.length;
    activeFavIdx = 0;
    renderArcadeScreen();
  }

  function switchArcadeCabinet(delta) {
    nudgeMiniStick(delta);
    activePassionIdx = (activePassionIdx + delta + PASSIONS.length) % PASSIONS.length;
    activeStageIdx = 0;
    activeFavIdx = 0;
    triggerCrtFlash();
    renderArcadeScreen();
  }

    let arcadeAnimTimer = null;

  function openArcadeCabinet(passionIdx, sourceMonitorEl) {
    if (isArcadeOpen || isArcadeAnimating) return;
    if (arcadeAnimTimer) {
      clearTimeout(arcadeAnimTimer);
      arcadeAnimTimer = null;
    }
    isArcadeAnimating = true;
    activePassionIdx = passionIdx;
    activeStageIdx = 0;
    activeFavIdx = 0;

    renderArcadeScreen();

    const sourceRect = sourceMonitorEl ? sourceMonitorEl.getBoundingClientRect() : null;

    arcadeOverlay.classList.add("is-open");
    arcadeOverlay.setAttribute("aria-hidden", "false");
    document.documentElement.classList.add("modal-open");
    document.body.style.overflow = "hidden";

    if (sourceRect && sourceRect.width > 0 && sourceRect.height > 0) {
      arcadeFullscreenFrame.style.transition = "none";
      arcadeFullscreenFrame.style.transform = "none";
      const targetRect = arcadeFullscreenFrame.getBoundingClientRect();

      const dx = (sourceRect.left + sourceRect.width / 2) - (targetRect.left + targetRect.width / 2);
      const dy = (sourceRect.top + sourceRect.height / 2) - (targetRect.top + targetRect.height / 2);
      const sx = Math.max(0.08, sourceRect.width / targetRect.width);
      const sy = Math.max(0.08, sourceRect.height / targetRect.height);

      arcadeFullscreenFrame.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
      arcadeFullscreenFrame.style.opacity = "0.75";
      void arcadeFullscreenFrame.offsetWidth;

      requestAnimationFrame(() => {
        arcadeOverlay.classList.add("is-zoomed");
        arcadeFullscreenFrame.style.transition = "transform 0.54s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease";
        arcadeFullscreenFrame.style.transform = "translate3d(0, 0, 0) scale(1, 1)";
        arcadeFullscreenFrame.style.opacity = "1";
        triggerCrtFlash();

        arcadeAnimTimer = setTimeout(() => {
          arcadeAnimTimer = null;
          isArcadeOpen = true;
          isArcadeAnimating = false;
        }, 540);
      });
    } else {
      arcadeOverlay.classList.add("is-zoomed");
      isArcadeOpen = true;
      isArcadeAnimating = false;
    }
  }

  function closeArcadeCabinet() {
    if (!isArcadeOpen || isArcadeAnimating) return;
    if (arcadeAnimTimer) {
      clearTimeout(arcadeAnimTimer);
      arcadeAnimTimer = null;
    }
    isArcadeAnimating = true;

    const currentCabMonitor = document.querySelector(`.arcade-cabinet[data-index="${activePassionIdx}"] .cab-monitor`);
    const targetRect = arcadeFullscreenFrame.getBoundingClientRect();
    const destRect = currentCabMonitor ? currentCabMonitor.getBoundingClientRect() : null;

    arcadeOverlay.classList.remove("is-zoomed");

    if (destRect && destRect.width > 0 && destRect.height > 0) {
      const dx = (destRect.left + destRect.width / 2) - (targetRect.left + targetRect.width / 2);
      const dy = (destRect.top + destRect.height / 2) - (targetRect.top + targetRect.height / 2);
      const sx = Math.max(0.08, destRect.width / targetRect.width);
      const sy = Math.max(0.08, destRect.height / targetRect.height);

      arcadeFullscreenFrame.style.transition = "transform 0.42s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.34s ease";
      arcadeFullscreenFrame.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
      arcadeFullscreenFrame.style.opacity = "0";
    }

    arcadeAnimTimer = setTimeout(() => {
      arcadeAnimTimer = null;
      arcadeOverlay.classList.remove("is-open");
      arcadeOverlay.setAttribute("aria-hidden", "true");
      arcadeFullscreenFrame.style.transition = "none";
      arcadeFullscreenFrame.style.transform = "none";
      arcadeFullscreenFrame.style.opacity = "0";
      document.body.style.overflow = "";
      document.documentElement.classList.remove("modal-open");
      isArcadeOpen = false;
      isArcadeAnimating = false;
    }, 430);
  }

  renderArcadeCabinets();

  if (arcadeCloseBtn) arcadeCloseBtn.addEventListener("click", closeArcadeCabinet);
  if (arcadeBtnB) arcadeBtnB.addEventListener("click", closeArcadeCabinet);
  if (arcadeOverlayBackdrop) arcadeOverlayBackdrop.addEventListener("click", closeArcadeCabinet);
  if (arcadeBtnA) arcadeBtnA.addEventListener("click", () => stepArcadeStage(1));
  if (arcadePrevCabBtn) arcadePrevCabBtn.addEventListener("click", () => switchArcadeCabinet(-1));
  if (arcadeNextCabBtn) arcadeNextCabBtn.addEventListener("click", () => switchArcadeCabinet(1));

  /* ========================================================================
     6B. CONFISERIE 3D (#profil) : PARALLAXE AU SCROLL & DÉTAIL DES VITRINES
     ======================================================================== */
  const concessionSection = document.getElementById("profil");
  const concessionStage = document.getElementById("concessionStage");
  const concessionModal = document.getElementById("concessionModal");
  const concessionModalKicker = document.getElementById("concessionModalKicker");
  const concessionModalTitle = document.getElementById("concessionModalTitle");
  const concessionModalTabs = document.getElementById("concessionModalTabs");
  const concessionModalBody = document.getElementById("concessionModalBody");
  const concessionPrevBtn = document.getElementById("concessionPrevBtn");
  const concessionNextBtn = document.getElementById("concessionNextBtn");
  const closeConcessionModalBtn = document.getElementById("closeConcessionModal");

  let isConcessionModalOpen = false;
  let activeConcessionIdx = 0;

  if (concessionSection && concessionStage) {
    const depthLayers = Array.from(concessionStage.querySelectorAll("[data-depth]")).map(el => ({
      el,
      rel: (parseFloat(el.dataset.depth) || 0.5) - 0.5
    }));

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let isConcessionVisible = true;
    let targetScrollNorm = 0;
    let currentScrollNorm = 0;
    let concessionRafId = null;
    let cachedConcessionTop = 0;
    let cachedConcessionHeight = 0;

    function refreshConcessionBounds() {
      const rect = concessionSection.getBoundingClientRect();
      cachedConcessionTop = rect.top + window.scrollY;
      cachedConcessionHeight = rect.height || window.innerHeight || 1;
    }

    function computeScrollNorm(scrollY = window.scrollY) {
      if (!cachedConcessionHeight) refreshConcessionBounds();
      const vh = window.innerHeight || 1;
      const rectTop = cachedConcessionTop - scrollY;
      const centerDelta = (rectTop + cachedConcessionHeight * 0.5 - vh * 0.5) / (vh * 0.85);
      return Math.max(-1, Math.min(1, centerDelta));
    }

    function resetConcessionParallax() {
      depthLayers.forEach(layer => {
        layer.el.style.transform = "";
      });
    }

    function tickConcessionParallax() {
      concessionRafId = null;

      if (reducedMotionQuery.matches || document.body.classList.contains("perf-light") || window.innerWidth <= 900) {
        resetConcessionParallax();
        return;
      }

      currentScrollNorm += (targetScrollNorm - currentScrollNorm) * 0.16;

      depthLayers.forEach(({ el, rel }) => {
        if (Math.abs(rel) < 0.001) return;
        const shiftY = -currentScrollNorm * rel * 20;
        el.style.transform = `translate3d(0, ${shiftY.toFixed(2)}px, 0)`;
      });

      if (Math.abs(targetScrollNorm - currentScrollNorm) > 0.002 && isConcessionVisible) {
        concessionRafId = requestAnimationFrame(tickConcessionParallax);
      }
    }

    function requestConcessionFrame() {
      if (!isConcessionVisible || concessionRafId !== null) return;
      concessionRafId = requestAnimationFrame(tickConcessionParallax);
    }

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver((entries) => {
        isConcessionVisible = entries[0].isIntersecting;
        if (isConcessionVisible) {
          refreshConcessionBounds();
          targetScrollNorm = computeScrollNorm();
          requestConcessionFrame();
        }
      }, { rootMargin: "120px 0px" });
      obs.observe(concessionSection);
    }

    scrollSubscribers.push((sy) => {
      if (!isConcessionVisible) return;
      targetScrollNorm = computeScrollNorm(sy);
      requestConcessionFrame();
    });

    window.addEventListener("resize", () => {
      refreshConcessionBounds();
      targetScrollNorm = computeScrollNorm();
      requestConcessionFrame();
    }, { passive: true });

    refreshConcessionBounds();
    targetScrollNorm = computeScrollNorm();
    currentScrollNorm = targetScrollNorm;
    requestConcessionFrame();
  }

  function renderConcessionModalTabs() {
    if (!concessionModalTabs) return;
    concessionModalTabs.innerHTML = "";
    CONCESSION_BAYS.forEach((bay, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `concession-tab-btn${idx === activeConcessionIdx ? " is-active" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", idx === activeConcessionIdx ? "true" : "false");
      btn.textContent = bay.tabLabel;
      btn.addEventListener("click", () => {
        activeConcessionIdx = idx;
        renderConcessionModal();
      });
      concessionModalTabs.appendChild(btn);
    });
  }

  function renderConcessionModal() {
    const bay = CONCESSION_BAYS[activeConcessionIdx];
    if (!bay || !concessionModalBody) return;

    concessionModalKicker.textContent = bay.kicker;
    concessionModalTitle.textContent = bay.title;
    renderConcessionModalTabs();

    let html = `<p class="cm-lead">${bay.lead}</p>`;

    if (bay.id === "profil") {
      html += `
        <p class="cm-text">${bay.text}</p>
        <div class="cm-grid-2">
          ${bay.cards.map(card => `
            <div class="cm-card">
              <span class="cm-card-label">${card.label}</span>
              <h4 class="cm-card-title">${card.title}</h4>
              <p class="cm-card-desc">${card.desc}</p>
            </div>
          `).join("")}
        </div>
        <div class="cm-tag-row">
          ${bay.tags.map(tag => `<span class="cm-tag">${tag}</span>`).join("")}
        </div>
        <div class="cm-footer-cta">
          <button type="button" class="btn-concession-cv" id="concessionModalCvBtn">
            <span>Ouvrir mon CV (PDF)</span>
          </button>
        </div>
      `;
    } else if (bay.id === "parcours") {
      html += `
        <div class="cm-timeline">
          ${bay.timeline.map(item => `
            <div class="cm-timeline-item">
              <div class="cm-timeline-head">
                <h4 class="cm-card-title">${item.title}</h4>
                <span class="cm-timeline-year">${item.year}</span>
              </div>
              <span class="cm-card-label" style="margin-bottom: 0.45rem;">${item.place}</span>
              <p class="cm-card-desc">${item.desc}</p>
              <div class="cm-tag-row">
                ${item.tags.map(t => `<span class="cm-tag">${t}</span>`).join("")}
              </div>
            </div>
          `).join("")}
        </div>
      `;
    } else if (bay.id === "langues") {
      html += `
        <div class="cm-lang-list">
          ${bay.languages.map(lang => `
            <div class="cm-lang-card">
              <div class="cm-lang-top">
                <strong class="cm-lang-name">${lang.name} <span class="lang-note">• ${lang.subtitle}</span></strong>
                <span class="lang-level">${lang.level}</span>
              </div>
              <div class="lang-bar" style="margin-bottom: 0.65rem;"><span style="width: ${lang.percent}%;"></span></div>
              <p class="cm-card-desc">${lang.desc}</p>
            </div>
          `).join("")}
        </div>
      `;
    } else if (bay.id === "competences") {
      html += `
        <div class="cm-skill-tiers">
          ${bay.tiers.map(tier => `
            <div class="cm-skill-tier ${tier.theme}">
              <span class="tier-label">${tier.label}</span>
              <div class="cm-skill-list">
                ${tier.items.map(item => `
                  <div class="cm-skill-row">
                    <span class="cm-skill-name">${item.name}</span>
                    <span class="cm-skill-ctx">${item.ctx}</span>
                  </div>
                `).join("")}
              </div>
            </div>
          `).join("")}
        </div>
      `;
    }

    const prevHeight = isConcessionModalOpen ? concessionModalBody.offsetHeight : 0;

    concessionModalBody.innerHTML = html;

    if (isConcessionModalOpen && prevHeight > 0) {
      concessionModalBody.style.transition = "none";
      concessionModalBody.style.height = "auto";
      const nextHeight = concessionModalBody.offsetHeight;
      if (Math.abs(nextHeight - prevHeight) > 2) {
        concessionModalBody.style.overflow = "hidden";
        concessionModalBody.style.height = `${prevHeight}px`;
        void concessionModalBody.offsetHeight;
        concessionModalBody.style.transition = "height 0.34s cubic-bezier(0.22, 1, 0.36, 1)";
        concessionModalBody.style.height = `${nextHeight}px`;

        const onEnd = (e) => {
          if (e.propertyName !== "height") return;
          concessionModalBody.style.height = "";
          concessionModalBody.style.overflow = "";
          concessionModalBody.removeEventListener("transitionend", onEnd);
        };
        concessionModalBody.addEventListener("transitionend", onEnd);
      } else {
        concessionModalBody.style.height = "";
        concessionModalBody.style.overflow = "";
      }
    } else {
      concessionModalBody.style.height = "";
      concessionModalBody.style.overflow = "";
    }

    const modalCvBtn = document.getElementById("concessionModalCvBtn");
    if (modalCvBtn) {
      modalCvBtn.addEventListener("click", () => {
        closeConcessionModal();
        cvModal.classList.add("open");
        document.body.style.overflow = "hidden";
      });
    }
  }

  function openConcessionModal(bayId) {
    const idx = CONCESSION_BAYS.findIndex(b => b.id === bayId);
    activeConcessionIdx = idx >= 0 ? idx : 0;
    renderConcessionModal();
    isConcessionModalOpen = true;
    concessionModal.classList.add("open");
    concessionModal.setAttribute("aria-hidden", "false");
    document.documentElement.classList.add("modal-open");
    document.body.style.overflow = "hidden";
  }

  function closeConcessionModal() {
    if (!isConcessionModalOpen) return;
    isConcessionModalOpen = false;
    concessionModal.classList.remove("open");
    concessionModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    document.documentElement.classList.remove("modal-open");
  }

  function stepConcessionModal(delta) {
    activeConcessionIdx = (activeConcessionIdx + delta + CONCESSION_BAYS.length) % CONCESSION_BAYS.length;
    renderConcessionModal();
  }

  document.querySelectorAll(".concession-showcase[data-bay]").forEach(showcase => {
    const bayId = showcase.dataset.bay;
    showcase.addEventListener("click", () => openConcessionModal(bayId));
    showcase.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openConcessionModal(bayId);
      }
    });
  });

  if (closeConcessionModalBtn) closeConcessionModalBtn.addEventListener("click", closeConcessionModal);
  if (concessionModal) {
    concessionModal.addEventListener("click", (e) => {
      if (e.target === concessionModal) closeConcessionModal();
    });
  }
  if (concessionPrevBtn) concessionPrevBtn.addEventListener("click", () => stepConcessionModal(-1));
  if (concessionNextBtn) concessionNextBtn.addEventListener("click", () => stepConcessionModal(1));

  /* ========================================================================
     7. MODALES (FICHE PROJET & CV) + COPIE E-MAIL + DIAPORAMA AUTO 3S
     ======================================================================== */
  const projectModal = document.getElementById("projectModal");
  const closeProjectModalBtn = document.getElementById("closeProjectModal");
  let modalGalleryTimer = null;

  // Défilement automatique toutes les 3s sur les affiches des projets ayant plusieurs captures
  const posterSlideState = new Map();
  PROJECTS.forEach(p => {
    if (Array.isArray(p.gallery) && p.gallery.length > 1) {
      posterSlideState.set(p.id, 0);
    }
  });

  let isHallVisible = false;

  if (posterSlideState.size > 0) {
    if ("IntersectionObserver" in window && hallSection) {
      const hallObs = new IntersectionObserver((entries) => {
        isHallVisible = entries[0].isIntersecting;
      }, { rootMargin: "120px 0px" });
      hallObs.observe(hallSection);
    } else {
      isHallVisible = true;
    }

    setInterval(() => {
      if (document.hidden || !isHallVisible) return;
      PROJECTS.forEach(p => {
        if (!posterSlideState.has(p.id)) return;
        const nextIdx = (posterSlideState.get(p.id) + 1) % p.gallery.length;
        posterSlideState.set(p.id, nextIdx);
        const nextSlide = p.gallery[nextIdx];
        const nextSrc = nextSlide.src;
        const nextFit = nextSlide.fit || p.imageFit;
        document.querySelectorAll(`.poster-photo[data-project-id="${p.id}"]`).forEach(img => {
          img.classList.add("is-fading");
          setTimeout(() => {
            img.src = nextSrc;
            if (nextFit) {
              img.classList.toggle("is-landscape", nextFit === "landscape");
              img.classList.toggle("is-portrait", nextFit !== "landscape");
            }
            img.classList.remove("is-fading");
          }, 160);
        });
      });
    }, 3000);
  }

  function stopModalGalleryTimer() {
    if (modalGalleryTimer !== null) {
      clearInterval(modalGalleryTimer);
      modalGalleryTimer = null;
    }
  }

  function openProjectModal(project) {
    stopModalGalleryTimer();

    const trailerEl = document.getElementById("modalTrailer");
    const galleryTabsEl = document.getElementById("modalGalleryTabs");
    trailerEl.style.background = project.gradient;
    trailerEl.innerHTML = "";
    galleryTabsEl.innerHTML = "";

    const slides = (Array.isArray(project.gallery) && project.gallery.length > 0)
      ? project.gallery
      : (project.image ? [{ src: project.image, label: project.title }] : []);

    let activeSlideIdx = 0;
    let previewImg = null;

    if (slides.length > 0) {
      previewImg = document.createElement("img");
      previewImg.className = "modal-trailer-img";
      previewImg.src = slides[0].src;
      previewImg.alt = `Aperçu ${project.title}`;
      previewImg.onerror = () => previewImg.remove();
      trailerEl.appendChild(previewImg);
    }

    function showModalSlide(idx) {
      activeSlideIdx = ((idx % slides.length) + slides.length) % slides.length;
      if (previewImg) {
        previewImg.classList.add("is-fading");
        setTimeout(() => {
          previewImg.src = slides[activeSlideIdx].src;
          previewImg.classList.remove("is-fading");
        }, 150);
      }
      galleryTabsEl.querySelectorAll(".modal-gallery-tab").forEach((b, i) => {
        b.classList.toggle("is-active", i === activeSlideIdx);
      });
    }

    function startModalAutoCycle() {
      stopModalGalleryTimer();
      if (slides.length <= 1) return;
      modalGalleryTimer = setInterval(() => {
        showModalSlide(activeSlideIdx + 1);
      }, 3000);
    }

    if (slides.length > 1) {
      slides.forEach((slide, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `modal-gallery-tab${idx === 0 ? " is-active" : ""}`;
        btn.textContent = slide.label;
        btn.addEventListener("click", () => {
          showModalSlide(idx);
          startModalAutoCycle();
        });
        galleryTabsEl.appendChild(btn);
      });
      startModalAutoCycle();
    }

    document.getElementById("modalTrailerBadge").textContent = `APERÇU • ${project.title}`;
    document.getElementById("modalTrailerText").textContent = project.trailerCaption;
    const metaEl = document.querySelector("#projectModal .modal-meta");
    if (metaEl) {
      const metaParts = [project.context, project.year, project.duration].filter(Boolean);
      metaEl.innerHTML = metaParts.map(part => `<span>${part}</span>`).join("<span>•</span>");
    }
    document.getElementById("modalTitle").textContent = project.title;
    document.getElementById("modalSynopsis").textContent = project.synopsis;

    const roleListEl = document.getElementById("modalRoleList");
    const roleBlock = roleListEl.closest(".modal-block");
    if (project.contributions && project.contributions.length > 0) {
      roleListEl.innerHTML = project.contributions.map(c => `<li>${c}</li>`).join("");
      if (roleBlock) roleBlock.style.display = "";
    } else {
      roleListEl.innerHTML = "";
      if (roleBlock) roleBlock.style.display = "none";
    }

    const stackEl = document.getElementById("modalStack");
    const stackBlock = stackEl.closest(".modal-block");
    if (project.stack && project.stack.length > 0) {
      stackEl.innerHTML = project.stack.map(s => `<span class="skill-badge">${s}</span>`).join("");
      if (stackBlock) stackBlock.style.display = "";
    } else {
      stackEl.innerHTML = "";
      if (stackBlock) stackBlock.style.display = "none";
    }

    document.getElementById("modalGithub").href = project.github;

    const modalBox = projectModal.querySelector(".modal-box");
    if (modalBox) modalBox.scrollTop = 0;

    document.documentElement.classList.add("modal-open");
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => {
      projectModal.classList.add("open");
    });
  }

  function closeModals() {
    stopModalGalleryTimer();
    projectModal.classList.remove("open");
    cvModal.classList.remove("open");
    if (cvPreviewModal) cvPreviewModal.classList.remove("open");
    document.body.style.overflow = "";
    document.documentElement.classList.remove("modal-open");
  }

  closeProjectModalBtn.addEventListener("click", closeModals);
  projectModal.addEventListener("click", (e) => { if (e.target === projectModal) closeModals(); });

  const cvModal = document.getElementById("cvModal");
  const cvPreviewModal = document.getElementById("cvPreviewModal");
  const cvPreviewFrame = document.getElementById("cvPreviewFrame");
  const profileViewCvBtn = document.getElementById("profileViewCvBtn");
  const closeCvPreviewModalBtn = document.getElementById("closeCvPreviewModal");

  [document.getElementById("navCvBtn"), document.getElementById("profileCvBtn")].forEach(btn => {
    if (!btn) return;
    btn.addEventListener("click", () => {
      cvModal.classList.add("open");
      document.body.style.overflow = "hidden";
    });
  });

  if (profileViewCvBtn && cvPreviewModal) {
    profileViewCvBtn.addEventListener("click", () => {
      if (cvPreviewFrame && !cvPreviewFrame.getAttribute("src")) {
        cvPreviewFrame.setAttribute("src", "CV%20Mario%20Dulic.pdf#view=FitH");
      }
      cvPreviewModal.classList.add("open");
      document.body.style.overflow = "hidden";
    });
  }

  if (closeCvPreviewModalBtn) {
    closeCvPreviewModalBtn.addEventListener("click", closeModals);
  }
  if (cvPreviewModal) {
    cvPreviewModal.addEventListener("click", (e) => {
      if (e.target === cvPreviewModal) closeModals();
    });
  }

  [document.getElementById("closeCvModal"), document.getElementById("closeCvSecondary")].forEach(btn => {
    btn.addEventListener("click", closeModals);
  });
  cvModal.addEventListener("click", (e) => { if (e.target === cvModal) closeModals(); });

  document.addEventListener("keydown", (e) => {
    if (isArcadeOpen) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeArcadeCabinet();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepArcadeStage(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepArcadeStage(-1);
      } else if (getStagesForPassion(PASSIONS[activePassionIdx])[activeStageIdx].key === "favorites" && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
        e.preventDefault();
        const len = PASSIONS[activePassionIdx].favorites.length;
        activeFavIdx = (activeFavIdx + (e.key === "ArrowDown" ? 1 : -1) + len) % len;
        renderArcadeScreen();
      }
      return;
    }

    if (isConcessionModalOpen) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeConcessionModal();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepConcessionModal(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepConcessionModal(-1);
      }
      return;
    }

    if (e.key === "Escape") closeModals();
  });

  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyPhoneBtn = document.getElementById("copyPhoneBtn");
  const toastMsg = document.getElementById("toastMsg");
  let toastTimerId = null;

  function copyWithToast(value, message) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    if (toastMsg) {
      toastMsg.textContent = message;
      toastMsg.classList.add("show");
      if (toastTimerId) clearTimeout(toastTimerId);
      toastTimerId = setTimeout(() => toastMsg.classList.remove("show"), 2800);
    }
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", () => {
      copyWithToast(copyEmailBtn.dataset.email, "Adresse e-mail copiée dans le presse-papiers !");
    });
  }

  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener("click", () => {
      copyWithToast(copyPhoneBtn.dataset.phone, "Numéro de téléphone copié dans le presse-papiers !");
    });
  }

  /* ========================================================================
     8. NAVIGATION PAR SALLE AU SCROLL (UN PETIT SCROLL = SALLE SUIVANTE)
     ======================================================================== */
  const ROOM_SELECTORS = ["#cinema-room", "#projets", "#passions", "#profil"];
  const roomSections = ROOM_SELECTORS.map(sel => document.querySelector(sel)).filter(Boolean);
  const roomRailDots = Array.from(document.querySelectorAll(".room-rail-dot"));
  const navRoomLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const reducedMotionScrollQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  let isRoomScrolling = false;
  let roomScrollRafId = null;
  let lastWheelTime = 0;
  let lastWheelAbsDelta = 0;
  let wheelIgnoreUntil = 0;
  let lastRoomTransitionEnd = 0;
  let activeRoomIdx = 0;
  let roomResizeTimer = null;

  function isFullViewportRoomMode() {
    return window.innerWidth > 900 && window.innerHeight >= 620;
  }

  function isAnyOverlayOpen() {
    return (
      isAnimatingDoor ||
      isArcadeOpen ||
      isArcadeAnimating ||
      isConcessionModalOpen ||
      (projectModal && projectModal.classList.contains("open")) ||
      (cvModal && cvModal.classList.contains("open")) ||
      (cvPreviewModal && cvPreviewModal.classList.contains("open"))
    );
  }

  function getMaxDocScrollY() {
    return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  }

  const arcadeSectionEl = document.getElementById("passions");
  if ("IntersectionObserver" in window && arcadeSectionEl) {
    const arcadeObs = new IntersectionObserver((entries) => {
      arcadeSectionEl.classList.toggle("is-offscreen", !entries[0].isIntersecting);
    }, { rootMargin: "120px 0px" });
    arcadeObs.observe(arcadeSectionEl);
  }

  let cachedRoomBounds = [];

  function refreshRoomBounds() {
    const maxY = getMaxDocScrollY();
    const fullViewport = isFullViewportRoomMode();
    cachedRoomBounds = roomSections.map((el, index) => {
      if (!el || index === 0) return { top: 0, bottom: 0 };
      const elTop = Math.round(el.getBoundingClientRect().top + window.scrollY);
      const top = Math.min(maxY, Math.max(0, elTop));
      if (fullViewport) return { top, bottom: top };
      if (index === roomSections.length - 1) return { top, bottom: maxY };
      const elBottom = elTop + el.offsetHeight;
      const bottom = Math.min(maxY, Math.max(top, Math.round(elBottom - window.innerHeight)));
      return { top, bottom };
    });
  }

  function getRoomBounds(index) {
    if (!cachedRoomBounds.length) refreshRoomBounds();
    return cachedRoomBounds[index] || { top: 0, bottom: 0 };
  }

  function getCurrentRoomIndex() {
    const probeY = window.scrollY + Math.min(180, window.innerHeight * 0.25);
    let activeIdx = 0;
    for (let i = 0; i < roomSections.length; i++) {
      const { top } = getRoomBounds(i);
      if (probeY >= top - 6) {
        activeIdx = i;
      }
    }
    return activeIdx;
  }

  function updateRoomIndicators(forcedIdx = null) {
    const idx = forcedIdx !== null ? forcedIdx : getCurrentRoomIndex();
    activeRoomIdx = idx;
    const activeSelector = ROOM_SELECTORS[idx];

    roomRailDots.forEach((dot, i) => {
      const active = i === idx;
      dot.classList.toggle("is-active", active);
      if (active) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }
    });

    navRoomLinks.forEach(link => {
      link.classList.toggle("is-active", link.getAttribute("href") === activeSelector);
    });
  }

  function cancelRoomScrollAnim() {
    if (roomScrollRafId !== null) {
      cancelAnimationFrame(roomScrollRafId);
      roomScrollRafId = null;
    }
    isRoomScrolling = false;
  }

  function animateRoomScrollTo(targetY, targetRoomIdx = null) {
    const clampedTarget = Math.max(0, Math.min(getMaxDocScrollY(), Math.round(targetY)));
    const startY = window.scrollY;
    const distance = clampedTarget - startY;

    if (Math.abs(distance) < 4) {
      if (targetRoomIdx !== null) updateRoomIndicators(targetRoomIdx);
      return;
    }

    cancelRoomScrollAnim();

    if (targetRoomIdx !== null) {
      updateRoomIndicators(targetRoomIdx);
    }

    window.scrollTo({
      top: clampedTarget,
      behavior: reducedMotionScrollQuery.matches ? "instant" : "smooth"
    });
  }

  function goToRoom(index) {
    refreshRoomBounds();
    const safeIdx = Math.max(0, Math.min(roomSections.length - 1, index));
    const { top } = getRoomBounds(safeIdx);
    animateRoomScrollTo(top, safeIdx);
  }

  function handleRoomStep(direction) {
    refreshRoomBounds();
    const currentIdx = getCurrentRoomIndex();
    const bounds = getRoomBounds(currentIdx);
    const y = window.scrollY;

    if (direction > 0) {
      if (y < bounds.bottom - 10) {
        return false;
      }
      if (currentIdx < roomSections.length - 1) {
        goToRoom(currentIdx + 1);
        return true;
      }
      return false;
    } else {
      if (y > bounds.top + 10) {
        return false;
      }
      if (currentIdx === 0 && y > 40) {
        goToRoom(0);
        return true;
      }
      if (currentIdx > 0) {
        const prevIdx = currentIdx - 1;
        const prevBounds = getRoomBounds(prevIdx);
        animateRoomScrollTo(prevBounds.bottom, prevIdx);
        return true;
      }
      return false;
    }
  }

  function shouldRoomStepOnBoundary(direction) {
    if (!cachedRoomBounds.length) refreshRoomBounds();
    const currentIdx = getCurrentRoomIndex();
    const bounds = getRoomBounds(currentIdx);
    const y = window.scrollY;

    if (direction > 0) {
      return y >= bounds.bottom - 10 && currentIdx < roomSections.length - 1;
    }
    return (y <= bounds.top + 10 && currentIdx > 0) || (currentIdx === 0 && y > 40);
  }

  // Scroll vertical 100% natif sur le thread compositeur (aucun wheel/touchmove non-passif sur window)
  // pour garder un défilement parfaitement fluide au trackpad sur Chrome sans bloquer le main thread.

  window.addEventListener("touchcancel", () => {
    roomTouchAxis = null;
    roomTouchLockDir = 0;
  }, { passive: true });

  // Navigation clavier PageDown / PageUp entre les salles
  document.addEventListener("keydown", (e) => {
    if (isAnyOverlayOpen()) return;
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;

    if (e.key === "PageDown") {
      if (shouldRoomStepOnBoundary(1)) {
        e.preventDefault();
        handleRoomStep(1);
      }
    } else if (e.key === "PageUp") {
      if (shouldRoomStepOnBoundary(-1)) {
        e.preventDefault();
        handleRoomStep(-1);
      }
    }
  });

  // Clic sur les pastilles du rail droit
  roomRailDots.forEach((dot, idx) => {
    dot.addEventListener("click", () => goToRoom(idx));
  });

  // Liens d'ancres internes vers les 4 salles (menu, boutons écran cinéma, indication scroll)
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    const href = link.getAttribute("href");
    const targetIdx = ROOM_SELECTORS.indexOf(href);
    if (targetIdx === -1) return;
    link.addEventListener("click", (e) => {
      e.preventDefault();
      goToRoom(targetIdx);
    });
  });

  scrollSubscribers.push(() => {
    if (!isRoomScrolling && !isSettlingScroll) {
      updateRoomIndicators();
    }
  });

  // Recalage doux uniquement lorsqu'on s'arrête tout près d'une salle (jamais au milieu, jamais dans #profil)
  let settleTimer = null;
  let settleRafId = null;
  let isSettlingScroll = false;

  function cancelSettleGlide() {
    if (settleRafId !== null) {
      cancelAnimationFrame(settleRafId);
      settleRafId = null;
    }
    isSettlingScroll = false;
  }

  function glideScrollTo(targetY) {
    cancelSettleGlide();
    const startY = window.scrollY;
    const dist = targetY - startY;
    if (Math.abs(dist) <= 4) return;

    isSettlingScroll = true;
    const startT = performance.now();
    const dur = Math.min(420, Math.max(240, Math.round(180 + Math.abs(dist) * 0.55)));

    function tick(now) {
      const p = Math.min(1, (now - startT) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      window.scrollTo({ top: Math.round(startY + dist * eased), behavior: "instant" });
      if (p < 1) {
        settleRafId = requestAnimationFrame(tick);
      } else {
        settleRafId = null;
        window.scrollTo({ top: targetY, behavior: "instant" });
        updateRoomIndicators();
        setTimeout(() => { isSettlingScroll = false; }, 120);
      }
    }
    settleRafId = requestAnimationFrame(tick);
  }

  function settleToNearestRoom() {
    if (isSettlingScroll || isRoomScrolling || isAnyOverlayOpen()) return;
    if (topNav && topNav.classList.contains("menu-open")) return;
    if (!cachedRoomBounds.length) refreshRoomBounds();

    const y = window.scrollY;
    const profilTop = (cachedRoomBounds[3] && cachedRoomBounds[3].top) || Infinity;
    if (y > profilTop + 24) return;

    // Aimant plus fort (~42% de l'écran) avec glisse fluide après l'arrêt du geste
    const threshold = Math.round(window.innerHeight * 0.42);
    let bestTarget = null;
    let bestDist = Infinity;

    for (let i = 0; i < cachedRoomBounds.length; i++) {
      const top = cachedRoomBounds[i].top;
      const dist = Math.abs(y - top);
      if (dist <= threshold && dist < bestDist) {
        bestDist = dist;
        bestTarget = top;
      }
    }

    if (bestTarget !== null && bestDist > 4) {
      glideScrollTo(bestTarget);
    }
  }

  window.addEventListener("touchstart", cancelSettleGlide, { passive: true });
  window.addEventListener("wheel", cancelSettleGlide, { passive: true });

  if ("onscrollend" in window) {
    window.addEventListener("scrollend", settleToNearestRoom, { passive: true });
  } else {
    scrollSubscribers.push(() => {
      clearTimeout(settleTimer);
      settleTimer = setTimeout(settleToNearestRoom, 160);
    });
  }

  let lastRoomWindowW = window.innerWidth;
  window.addEventListener("resize", () => {
    if (Math.abs(window.innerWidth - lastRoomWindowW) < 2) return;
    lastRoomWindowW = window.innerWidth;
    clearTimeout(roomResizeTimer);
    roomResizeTimer = setTimeout(() => {
      refreshRoomBounds();
      if (isFullViewportRoomMode() && !isRoomScrolling && !isAnyOverlayOpen()) {
        const { top } = getRoomBounds(activeRoomIdx);
        window.scrollTo({ top, behavior: "instant" });
      }
      updateRoomIndicators();
    }, 120);
  }, { passive: true });

  refreshRoomBounds();
  updateRoomIndicators();
});