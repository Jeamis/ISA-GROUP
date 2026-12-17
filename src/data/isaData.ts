export type PageId =
  | 'accueil'
  | 'apropos'
  | 'filiales'
  | 'projets'
  | 'actualites'
  | 'contact';

export type HomeLang = 'fr' | 'en';

export type PillarId = 'production' | 'agribusiness' | 'capital-humain';

export type SubsidiaryId =
  | 'holding'
  | 'profarm'
  | 'agribusiness'
  | 'akaro'
  | 'academy'
  | 'foodco';

export type ContactProfileId =
  | 'bailleur'
  | 'institution'
  | 'producteur'
  | 'candidat';

export interface ImpactMetric {
  id: string;
  value: string;
  labelFr: string;
  labelEn: string;
  contextFr: string;
  contextEn: string;
}

export interface Pillar {
  id: PillarId;
  index: string;
  titleFr: string;
  titleEn: string;
  summaryFr: string;
  summaryEn: string;
  imageSrc: string;
  imageAltFr: string;
  imageAltEn: string;
  linkedSubsidiaries: string[];
}

export interface Subsidiary {
  id: SubsidiaryId;
  name: string;
  logoSrc: string;
  shortRoleFr: string;
  shortRoleEn: string;
  foundedYear: string;
  legalForm: string;
  pillarId: PillarId;
  summaryFr: string;
  activitiesFr: string[];
  targetAudienceFr: string;
  zoneFr: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  referenceUrl: string;
  accentHex: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  pillarId: PillarId;
  leadEntity: string;
  statusFr: string;
  zoneFr: string;
  partnersFr: string;
  summaryFr: string;
  objectivesFr: string[];
  resultsFr: string;
  imageSrc: string;
  imageAltFr: string;
}

export interface TimelineMilestone {
  year: string;
  subsidiaryId: SubsidiaryId;
  entity: string;
  logoSrc: string;
  titleFr: string;
  descriptionFr: string;
}

export interface ValueItem {
  name: string;
  meaningFr: string;
  descriptionFr: string;
  pointsFr: string[];
}

export type ZoneCategoryId = 'siege' | 'permanente' | 'frequente' | 'ponctuelle';

export interface InterventionZone {
  id: string;
  name: string;
  category: ZoneCategoryId;
  categoryLabelFr: string;
  categoryLabelEn: string;
  x: number;
  y: number;
  detailFr: string;
  detailEn: string;
}

export interface TeamMember {
  id: string;
  name: string;
  roleFr: string;
  entity: string;
  bioFr: string;
}

export interface NewsArticle {
  id: string;
  category: 'Actualité' | 'Recrutements / AMI';
  isRecruitmentOrAmi: boolean;
  dateFr: string;
  titleFr: string;
  summaryFr: string;
  entity: string;
  deadlineFr?: string;
  imageSrc: string;
  imageAltFr: string;
  bodyParagraphsFr: string[];
  recommendedProfile: ContactProfileId;
  recommendedSubsidiary: SubsidiaryId;
}

export interface ContactProfileOption {
  id: ContactProfileId;
  labelFr: string;
  descriptionFr: string;
  defaultSubjectFr: string;
}

export const MEDIA_ASSETS = {
  groupLogo: '/assets/aistudio/Logo-ISA-GROUP-Blanc-1_f35201ca.jpg',
  madagascarMap: '/assets/aistudio/image_82c74c43.png',
  heroAgriculture: '/src/assets/images/hero_madagascar_agriculture_1797497690550.jpg',
  pillarProduction: '/src/assets/images/pillar_production_rice_1797497690303.jpg',
  pillarAgribusiness: '/src/assets/images/pillar_agribusiness_community_1797497691923.jpg',
  pillarAcademy: '/src/assets/images/pillar_academy_training_1797497692604.jpg',
  projectFoodco: '/src/assets/images/project_foodco_harvest_1797497692518.jpg',
};

export const SITE_META = {
  brandName: 'ISA Group',
  coordinator: 'ISA Holding',
  ambitionFr: 'Des Malagasy autonomes et entreprenants, au cœur de territoires prospères',
  ambitionEn: 'Autonomous and entrepreneurial Malagasy people at the heart of prosperous territories',
  officialTaglineFr:
    'Nous proposons des solutions adaptées pour le monde rural et l’agribusiness afin d’impacter positivement l’alimentation, les revenus et l’éducation des Malagasy.',
  coordinates: {
    email: 'isagroup@isa.mg',
    phones: ['033 32 634 15', '034 59 009 47'],
    address: 'Lot II H 129 B Bis A Tsarasaotra, Soavimasoandro Antananarivo V',
    facebookUrl: 'https://www.facebook.com/your.ISAGroup?mibextid=ZbWKwL',
  },
};

export const NAVIGATION_ITEMS: { id: PageId; labelFr: string }[] = [
  { id: 'accueil', labelFr: 'Accueil' },
  { id: 'apropos', labelFr: 'À propos' },
  { id: 'filiales', labelFr: 'Filiales' },
  { id: 'projets', labelFr: 'Projets' },
  { id: 'actualites', labelFr: 'Actualités' },
];

export const HOME_COPY: Record<
  HomeLang,
  {
    heroEyebrow: string;
    heroTitle: string;
    heroLead: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    impactSectionTitle: string;
    impactSectionNote: string;
    pillarsSectionTitle: string;
    pillarsSectionLead: string;
    pillarsCta: string;
    subsidiariesSectionTitle: string;
    subsidiariesSectionLead: string;
    subsidiariesAllCta: string;
    historySectionTitle: string;
    historySectionLead: string;
    historyMoreCta: string;
    projectsSectionTitle: string;
    projectsSectionLead: string;
    projectsAllCta: string;
    zonesSectionTitle: string;
    zonesSectionLead: string;
    newsSectionTitle: string;
    newsSectionLead: string;
    newsAllCta: string;
    newsReadMore: string;
    partnershipTitle: string;
    partnershipLead: string;
    partnershipPrimaryCta: string;
    partnershipSecondaryCta: string;
  }
> = {
  fr: {
    heroEyebrow: 'Groupe malagasy coordonné par ISA Holding',
    heroTitle: 'Des Malagasy autonomes et entreprenants, au cœur de territoires prospères.',
    heroLead:
      'Nous proposons des solutions adaptées pour le monde rural et l’agribusiness afin d’impacter positivement l’alimentation, les revenus et l’éducation des Malagasy.',
    heroPrimaryCta: 'Découvrir nos projets',
    heroSecondaryCta: 'Devenir partenaire',
    impactSectionTitle: 'Repères du groupe',
    impactSectionNote: 'Données institutionnelles consolidées par ISA Holding',
    pillarsSectionTitle: 'Trois piliers stratégiques complémentaires',
    pillarsSectionLead:
      'Nos opérations relient l’accès aux intrants de qualité, la structuration de l’entrepreneuriat rural et le développement des compétences.',
    pillarsCta: 'Explorer les projets du pilier',
    subsidiariesSectionTitle: 'Six entités coordonnées par ISA Holding',
    subsidiariesSectionLead:
      'Une architecture intégrée combinant entreprises spécialisées, formation et action associative au plus près des réalités rurales.',
    subsidiariesAllCta: 'Toutes les filiales',
    historySectionTitle: 'Historique du groupe',
    historySectionLead:
      'De PROFARM en 2017 jusqu’à ISA Academy et FoodCo Madagascar en 2024 : chaque étape répond à un besoin concret du monde rural malagasy.',
    historyMoreCta: 'En savoir plus sur le groupe',
    projectsSectionTitle: 'Projets phares',
    projectsSectionLead:
      'Des programmes structurants menés avec les producteurs, les collectivités et les partenaires techniques et financiers.',
    projectsAllCta: 'Voir tous les projets',
    zonesSectionTitle: 'Zones d’intervention à Madagascar',
    zonesSectionLead:
      'Explorez notre présence permanente et nos interventions régionales sur la carte interactive ci-dessous.',
    newsSectionTitle: 'Actualités et opportunités',
    newsSectionLead:
      'Suivez nos initiatives sur le terrain ainsi que les avis de recrutement et appels à manifestation d’intérêt.',
    newsAllCta: 'Toutes les actualités',
    newsReadMore: 'Lire l’article',
    partnershipTitle: 'Agir ensemble pour les territoires de Madagascar',
    partnershipLead:
      'Bailleurs, institutions, médias, organisations de producteurs ou candidats : orientez directement votre message vers l’entité compétente.',
    partnershipPrimaryCta: 'Contacter ISA Group',
    partnershipSecondaryCta: 'Voir Recrutements / AMI',
  },
  en: {
    heroEyebrow: 'Malagasy group coordinated by ISA Holding',
    heroTitle: 'Autonomous and entrepreneurial Malagasy people at the heart of prosperous territories.',
    heroLead:
      'We deliver tailored solutions for rural communities and agribusiness to positively impact food security, incomes, and education across Madagascar.',
    heroPrimaryCta: 'Explore our projects',
    heroSecondaryCta: 'Partner with us',
    impactSectionTitle: 'Group overview',
    impactSectionNote: 'Institutional benchmarks coordinated by ISA Holding',
    pillarsSectionTitle: 'Three complementary strategic pillars',
    pillarsSectionLead:
      'Our entities connect agricultural inputs and food production, sustainable rural entrepreneurship, and human capital development.',
    pillarsCta: 'View pillar projects',
    subsidiariesSectionTitle: 'Six entities coordinated by ISA Holding',
    subsidiariesSectionLead:
      'An integrated group uniting specialized agribusiness companies, vocational training, and community-driven NGO programs.',
    subsidiariesAllCta: 'All subsidiaries',
    historySectionTitle: 'Our history (2017 – 2024)',
    historySectionLead:
      'From PROFARM in 2017 to ISA Academy and FoodCo Madagascar in 2024: each milestone answers concrete rural needs in Madagascar.',
    historyMoreCta: 'About ISA Group',
    projectsSectionTitle: 'Flagship initiatives',
    projectsSectionLead:
      'Structured programs implemented with producers, local communities, and technical or financial partners.',
    projectsAllCta: 'View all projects',
    zonesSectionTitle: 'Intervention areas across Madagascar',
    zonesSectionLead:
      'Click any region or filter by presence level on the interactive Madagascar map below.',
    newsSectionTitle: 'Latest updates & opportunities',
    newsSectionLead:
      'Recent milestones from the field alongside open recruitment notices and calls for expressions of interest.',
    newsAllCta: 'All news & calls',
    newsReadMore: 'Read article',
    partnershipTitle: 'Building lasting rural partnerships in Madagascar',
    partnershipLead:
      'Donors, institutions, media, producer organizations, or job applicants: reach the dedicated team through our routed contact desk.',
    partnershipPrimaryCta: 'Contact ISA Group',
    partnershipSecondaryCta: 'View Recruitment / EOI',
  },
};

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'since',
    value: 'Depuis 2017',
    labelFr: 'Ancrage continu dans le monde rural',
    labelEn: 'Continuous rural presence',
    contextFr: 'De PROFARM à la création d’ISA Academy et FoodCo',
    contextEn: 'From PROFARM to ISA Academy and FoodCo',
  },
  {
    id: 'entities',
    value: '6 entités',
    labelFr: 'Filiales et ONG coordonnées',
    labelEn: 'Coordinated subsidiaries & NGO',
    contextFr: 'Pilotage stratégique assuré par ISA Holding',
    contextEn: 'Strategic coordination led by ISA Holding',
  },
  {
    id: 'pillars',
    value: '3 piliers',
    labelFr: 'Axes d’intervention intégrés',
    labelEn: 'Integrated strategic pillars',
    contextFr: 'Production, agribusiness durable et capital humain',
    contextEn: 'Production, sustainable agribusiness & human capital',
  },
  {
    id: 'projects',
    value: '3 programmes',
    labelFr: 'Initiatives phares actives',
    labelEn: 'Active flagship programs',
    contextFr: 'RIZ PLUS, Full Circle Initiative et MIARY',
    contextEn: 'RIZ PLUS, Full Circle Initiative & MIARY',
  },
];

export const PILLARS: Pillar[] = [
  {
    id: 'production',
    index: '01',
    titleFr: 'Production agricole et alimentaire',
    titleEn: 'Agricultural and food production',
    summaryFr:
      'Renforcer la disponibilité des intrants et semences de qualité tout en valorisant les produits agricoles et agroalimentaires malagasy.',
    summaryEn:
      'Improving access to quality agricultural inputs and seeds while adding value to Malagasy agricultural and food products.',
    imageSrc: MEDIA_ASSETS.pillarProduction,
    imageAltFr: 'Jeunes plants de riz et semences de qualité entre les mains d’un producteur à Madagascar',
    imageAltEn: 'Rice seedlings and quality seeds held by a farmer in Madagascar',
    linkedSubsidiaries: ['PROFARM', 'FoodCo Madagascar'],
  },
  {
    id: 'agribusiness',
    index: '02',
    titleFr: 'Agribusiness, entrepreneuriat et développement rural durables',
    titleEn: 'Sustainable agribusiness, entrepreneurship and rural development',
    summaryFr:
      'Structurer des chaînes de valeur inclusives, accompagner les entrepreneurs ruraux et soutenir les communautés et les jeunes dans les territoires.',
    summaryEn:
      'Structuring inclusive value chains, mentoring rural entrepreneurs, and supporting youth and community resilience.',
    imageSrc: MEDIA_ASSETS.pillarAgribusiness,
    imageAltFr: 'Producteurs et entrepreneurs ruraux malagasy échangeant autour de leurs récoltes et cahiers de suivi',
    imageAltEn: 'Malagasy rural entrepreneurs and cooperative members reviewing harvests together',
    linkedSubsidiaries: ['ISA Agribusiness', 'AKARO Initiatives'],
  },
  {
    id: 'capital-humain',
    index: '03',
    titleFr: 'Capital humain et performance des organisations',
    titleEn: 'Human capital and organizational performance',
    summaryFr:
      'Former et insérer les talents locaux tout en dotant les organisations d’outils de gestion, de gouvernance et de développement d’affaires.',
    summaryEn:
      'Training and placing local talent while strengthening organizational management, governance, and business development.',
    imageSrc: MEDIA_ASSETS.pillarAcademy,
    imageAltFr: 'Jeunes professionnels malagasy en séance de formation pratique et de travail collaboratif',
    imageAltEn: 'Young Malagasy professionals collaborating in a bright training workshop',
    linkedSubsidiaries: ['ISA Academy', 'ISA Holding'],
  },
];

export const SUBSIDIARIES: Subsidiary[] = [
  {
    id: 'profarm',
    name: 'PROFARM',
    logoSrc: '/assets/aistudio/PROFARM_ff95089e.jpg',
    shortRoleFr: 'Intrants et semences pour les producteurs',
    shortRoleEn: 'Agricultural inputs and seeds for producers',
    foundedYear: '2017',
    legalForm: 'Filiale opérationnelle',
    pillarId: 'production',
    summaryFr:
      'Première entité historique du groupe, PROFARM accompagne les exploitations agricoles en facilitant l’accès à des intrants fiables, des semences adaptées et un conseil technique de proximité.',
    activitiesFr: [
      'Approvisionnement en intrants agricoles pour les producteurs',
      'Fourniture de semences certifiées adaptées aux zones de culture',
      'Appui-conseil technique auprès des coopératives et distributeurs ruraux',
    ],
    targetAudienceFr: 'Producteurs, coopératives agricoles et réseaux de distribution ruraux',
    zoneFr: 'Bassins agricoles de Madagascar (coordination depuis Antananarivo)',
    contactEmail: 'isagroup@isa.mg',
    contactPhone: '033 32 634 15 / 034 59 009 47',
    contactAddress: 'Lot II H 129 B Bis A Tsarasaotra, Antananarivo',
    referenceUrl: 'https://www.isa.mg/profarm/',
    accentHex: '#0F4C3A',
  },
  {
    id: 'agribusiness',
    name: 'ISA Agribusiness',
    logoSrc: '/assets/aistudio/Logo-Isagribusiness-couleur_819edfa7.jpg',
    shortRoleFr: 'Accompagnement, entrepreneuriat, chaînes de valeur',
    shortRoleEn: 'Advisory, entrepreneurship and agricultural value chains',
    foundedYear: '2019',
    legalForm: 'Filiale conseil et structuration',
    pillarId: 'agribusiness',
    summaryFr:
      'ISA Agribusiness conçoit et déploie des dispositifs d’accompagnement entrepreneurial et de structuration de chaînes de valeur pour stimuler la compétitivité des acteurs ruraux.',
    activitiesFr: [
      'Accompagnement technique et stratégique des porteurs de projets ruraux',
      'Incubation et accélération d’entreprises agricoles et agroalimentaires',
      'Études de filières et mise en relation commerciale durable',
    ],
    targetAudienceFr: 'Entrepreneurs ruraux, TPME agroalimentaires, bailleurs et programmes sectoriels',
    zoneFr: 'Intervention nationale et accompagnement multi-régional',
    contactEmail: 'isagroup@isa.mg',
    contactPhone: '033 32 634 15 / 034 59 009 47',
    contactAddress: 'Lot II H 129 B Bis A Tsarasaotra, Antananarivo',
    referenceUrl: 'https://www.isa.mg/isa-agribusiness/',
    accentHex: '#D96B27',
  },
  {
    id: 'holding',
    name: 'ISA Holding',
    logoSrc: '/assets/aistudio/ISAHO_e5db2074.jpg',
    shortRoleFr: 'Développement d’affaires, gestion, ressources humaines',
    shortRoleEn: 'Business development, management and human resources',
    foundedYear: '2021',
    legalForm: 'Société faîtière de coordination',
    pillarId: 'capital-humain',
    summaryFr:
      'ISA Holding assure le pilotage stratégique du groupe, la mutualisation des fonctions support, la gestion des ressources humaines et le développement de nouveaux partenariats.',
    activitiesFr: [
      'Coordination stratégique et gouvernance des six entités du groupe',
      'Développement d’affaires et relations avec les partenaires institutionnels',
      'Gestion administrative, financière et ressources humaines mutualisées',
    ],
    targetAudienceFr: 'Bailleurs, partenaires institutionnels, investisseurs et candidats',
    zoneFr: 'Siège à Tsarasaotra, Antananarivo — coordination nationale',
    contactEmail: 'isagroup@isa.mg',
    contactPhone: '033 32 634 15 / 034 59 009 47',
    contactAddress: 'Lot II H 129 B Bis A Tsarasaotra, Antananarivo',
    referenceUrl: 'https://www.isa.mg/isa-holding/',
    accentHex: '#1F3A32',
  },
  {
    id: 'akaro',
    name: 'AKARO Initiatives',
    logoSrc: '/assets/aistudio/Akaro-couleur_9748f8aa.jpg',
    shortRoleFr: 'ONG : jeunes et communautés rurales',
    shortRoleEn: 'NGO supporting youth and rural communities',
    foundedYear: '2023',
    legalForm: 'ONG / Organisation à but non lucratif',
    pillarId: 'agribusiness',
    summaryFr:
      'Bras associatif du groupe, l’ONG AKARO Initiatives agit directement auprès des jeunes et des communautés rurales pour favoriser l’inclusion socio-économique et la résilience territoriale.',
    activitiesFr: [
      'Mobilisation et accompagnement socio-économique des jeunes ruraux',
      'Projets d’appui communautaire et de solidarité territoriale',
      'Partenariats locaux avec les collectivités et la société civile',
    ],
    targetAudienceFr: 'Jeunes ruraux, groupements villageois et bailleurs sociaux',
    zoneFr: 'Zones rurales et communautés partenaires à Madagascar',
    contactEmail: 'isagroup@isa.mg',
    contactPhone: '033 32 634 15 / 034 59 009 47',
    contactAddress: 'Lot II H 129 B Bis A Tsarasaotra, Antananarivo',
    referenceUrl: 'https://www.isa.mg/akaro/',
    accentHex: '#B8541A',
  },
  {
    id: 'academy',
    name: 'ISA Academy',
    logoSrc: '/assets/aistudio/Isa-academy-couleur_5b33dab5.jpg',
    shortRoleFr: 'Formation et insertion',
    shortRoleEn: 'Training and professional integration',
    foundedYear: '2024',
    legalForm: 'Entité formation et compétences',
    pillarId: 'capital-humain',
    summaryFr:
      'ISA Academy développe des parcours de formation pratiques orientés vers les métiers de l’agriculture, de l’entrepreneuriat et de la gestion afin de faciliter l’insertion professionnelle durable.',
    activitiesFr: [
      'Parcours de formation technique, managériale et entrepreneuriale',
      'Accompagnement vers l’emploi et l’auto-entrepreneuriat des jeunes',
      'Renforcement de capacités sur mesure pour les organisations partenaires',
    ],
    targetAudienceFr: 'Jeunes en insertion, professionnels agricoles et équipes d’entreprises',
    zoneFr: 'Antananarivo et sessions délocalisées en régions',
    contactEmail: 'isagroup@isa.mg',
    contactPhone: '033 32 634 15 / 034 59 009 47',
    contactAddress: 'Lot II H 129 B Bis A Tsarasaotra, Antananarivo',
    referenceUrl: 'https://www.isa.mg/isa-academy/',
    accentHex: '#155E4B',
  },
  {
    id: 'foodco',
    name: 'FoodCo Madagascar',
    logoSrc: '/assets/aistudio/Logo-FoodCo-01_ef8bcd12.jpg',
    shortRoleFr: 'Produits agricoles et agroalimentaires',
    shortRoleEn: 'Agricultural and agri-food products',
    foundedYear: '2024',
    legalForm: 'Filiale valorisation et mise en marché',
    pillarId: 'production',
    summaryFr:
      'FoodCo Madagascar assure la collecte, la valorisation et la commercialisation de produits agricoles et agroalimentaires issus des terroirs malagasy, en lien direct avec les bassins de production.',
    activitiesFr: [
      'Collecte et structuration de l’approvisionnement auprès des producteurs',
      'Transformation et conditionnement de denrées agroalimentaires',
      'Commercialisation sur les marchés locaux et spécialisés',
    ],
    targetAudienceFr: 'Producteurs fournisseurs, distributeurs et acheteurs agroalimentaires',
    zoneFr: 'Bassins agricoles partenaires et marché national',
    contactEmail: 'isagroup@isa.mg',
    contactPhone: '033 32 634 15 / 034 59 009 47',
    contactAddress: 'Lot II H 129 B Bis A Tsarasaotra, Antananarivo',
    referenceUrl: 'https://www.isa.mg/foodco/',
    accentHex: '#9A4B16',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'riz-plus',
    title: 'RIZ PLUS',
    pillarId: 'production',
    leadEntity: 'ISA Group & partenaires filière riz',
    statusFr: 'Programme actif',
    zoneFr: 'Grands bassins rizicoles de Madagascar',
    partnersFr: 'Organisations de producteurs, institutions sectorielles et partenaires techniques',
    summaryFr:
      'Initiative dédiée à l’amélioration de la productivité rizicole, à l’adoption de semences et d’itinéraires techniques résilients et à la sécurité alimentaire des ménages ruraux.',
    objectivesFr: [
      'Faciliter l’accès des riziculteurs aux semences et intrants adaptés',
      'Diffuser des pratiques culturales durables face aux aléas climatiques',
      'Améliorer la valorisation et la mise en marché des récoltes',
    ],
    resultsFr: 'Indicateurs de campagne et volumes consolidés en cours de validation par la coordination',
    imageSrc: MEDIA_ASSETS.pillarProduction,
    imageAltFr: 'Culture du riz et semences sélectionnées dans les périmètres ruraux malagasy',
  },
  {
    id: 'full-circle-initiative',
    title: 'Full Circle Initiative',
    pillarId: 'agribusiness',
    leadEntity: 'ISA Agribusiness & AKARO Initiatives',
    statusFr: 'Programme actif',
    zoneFr: 'Territoires ruraux pilotes à Madagascar',
    partnersFr: 'Acteurs de l’économie circulaire, ONG et communautés locales',
    summaryFr:
      'Démarche intégrée reliant valorisation durable des ressources agricoles, entrepreneuriat rural responsable et création de valeur partagée au sein des communautés.',
    objectivesFr: [
      'Promouvoir des modèles agricoles circulaires et économes en ressources',
      'Soutenir les micro-entreprises locales dans la transformation et les services ruraux',
      'Renforcer la gouvernance communautaire autour des ressources naturelles',
    ],
    resultsFr: 'Bilan d’étape et données territoriales en cours de consolidation',
    imageSrc: MEDIA_ASSETS.projectFoodco,
    imageAltFr: 'Produits agricoles malagasy valorisés en paniers naturels',
  },
  {
    id: 'miary',
    title: 'MIARY',
    pillarId: 'capital-humain',
    leadEntity: 'ISA Agribusiness & ISA Academy',
    statusFr: 'Programme actif',
    zoneFr: 'Antananarivo et pôles régionaux',
    partnersFr: 'Structures d’appui à l’entrepreneuriat et institutions partenaires',
    summaryFr:
      'Programme axé sur le renforcement des capacités entrepreneuriales, l’accompagnement de jeunes porteurs de projets et la professionnalisation des organisations économiques.',
    objectivesFr: [
      'Former et coacher les jeunes entrepreneurs et promoteurs de projets ruraux',
      'Structurer les modèles économiques et plans d’affaires des bénéficiaires',
      'Faciliter l’insertion professionnelle et l’accès aux réseaux de partenaires',
    ],
    resultsFr: 'Suivi des cohortes accompagnées en cours de consolidation',
    imageSrc: MEDIA_ASSETS.pillarAcademy,
    imageAltFr: 'Jeunes entrepreneurs en atelier de formation et de structuration de projet',
  },
];

export const ABOUT_DATA = {
  missionTitleFr: 'Notre mission et notre vision territoriale',
  missionLeadFr:
    '« Des Malagasy autonomes et entreprenants, au cœur de territoires prospères. »',
  missionBodyFr: [
    'Nous proposons des solutions adaptées pour le monde rural et l’agribusiness afin d’impacter positivement l’alimentation, les revenus et l’éducation des Malagasy.',
    'Coordonné par ISA Holding depuis Tsarasaotra Antananarivo, ISA Group articule six entités complémentaires : fourniture d’intrants agricoles et semences, accompagnement entrepreneurial, gouvernance partagée, action associative auprès des jeunes, formation professionnelle et mise en marché agroalimentaire.',
  ],
  values: [
    {
      name: 'Miaraka',
      meaningFr: 'Ensemble · Coopération & esprit d’équipe',
      descriptionFr:
        'Avancer ensemble dans la confiance mutuelle, la complémentarité et la collaboration gagnant-gagnant.',
      pointsFr: [
        'Entraide et partage',
        'Sentiment d’appartenance',
        'Confiance et respect mutuel',
        'Collaboration gagnant-gagnant',
        'Esprit d’équipe et complémentarité',
      ],
    },
    {
      name: 'Mahomby',
      meaningFr: 'Efficace · Performance & professionnalisme',
      descriptionFr:
        'Cultiver l’exigence opérationnelle, la prise d’initiatives et le sens des résultats au service des acteurs ruraux.',
      pointsFr: [
        'Performance',
        'Professionnalisme',
        'Culture des résultats',
        'Discipline et engagement',
        'Prise de responsabilités et initiatives',
      ],
    },
    {
      name: 'Maharitra',
      meaningFr: 'Pérenne · Vision long-terme & durabilité',
      descriptionFr:
        'Inscrire chaque action dans la durée en conciliant viabilité économique, environnement et relations humaines.',
      pointsFr: [
        'Approche long-terme',
        'Bénéfices et rentabilité mutuels',
        'Préservation de l’environnement',
        'Entretien des relations humaines',
        'Impacts socio-économiques positifs',
      ],
    },
  ] as ValueItem[],
  timeline: [
    {
      year: '2017',
      subsidiaryId: 'profarm',
      entity: 'PROFARM',
      logoSrc: '/assets/aistudio/PROFARM_ff95089e.jpg',
      titleFr: 'Création de PROFARM — « Vokatry ny Tany »',
      descriptionFr:
        'PROFARM est née d’une conviction forte : offrir aux producteurs malagasy l’accès à des intrants de qualité pour améliorer leur production. Partie d’une initiative visant à fournir des semences certifiées, l’entreprise s’est construite grâce à l’engagement de femmes et d’hommes déterminés à accompagner les producteurs dans l’amélioration de leurs rendements et la valorisation de leur travail. Au fil des années, PROFARM a grandi aux côtés de ses producteurs partenaires de terrain, fidèle à sa mission de renforcer la production agricole à Madagascar.',
    },
    {
      year: '2019',
      subsidiaryId: 'agribusiness',
      entity: 'ISA Agribusiness',
      logoSrc: '/assets/aistudio/Logo-Isagribusiness-couleur_819edfa7.jpg',
      titleFr: 'Lancement d’ISA Agribusiness',
      descriptionFr:
        'ISA Agribusiness est née d’un constat clair : malgré l’intérêt croissant pour l’agribusiness et le développement rural, les acteurs de ces secteurs manquent souvent de soutien pour réussir leurs projets. Initialement centrée sur le conseil et l’assistance technique ponctuelle, l’organisation a élargi ses actions à des accompagnements à impact dans l’entrepreneuriat et le développement des chaînes de valeur. Aujourd’hui, elle intervient dans toutes les régions de Madagascar avec des acteurs nationaux et internationaux.',
    },
    {
      year: '2021',
      subsidiaryId: 'holding',
      entity: 'ISA Holding',
      logoSrc: '/assets/aistudio/ISAHO_e5db2074.jpg',
      titleFr: 'Structuration autour d’ISA Holding',
      descriptionFr:
        'Née de la conviction que la réussite passe par le développement du capital humain, ISA Holding est créée pour accompagner les organisations dans leur croissance. En prenant en charge les fonctions de développement d’affaires et de gestion administrative et financière, elle renforce la cohérence stratégique et libère les filiales pour qu’elles se consacrent entièrement à leur cœur de métier respectif, tout en centralisant les ressources humaines.',
    },
    {
      year: '2023',
      subsidiaryId: 'akaro',
      entity: 'AKARO Initiatives',
      logoSrc: '/assets/aistudio/Akaro-couleur_9748f8aa.jpg',
      titleFr: 'Création de l’ONG AKARO Initiatives',
      descriptionFr:
        'Porté par un fort sens de redevabilité et la conviction que le développement commence par chaque individu, ISA Group a créé AKARO Initiatives pour contribuer durablement à l’amélioration des conditions de vie des Malagasy. D’abord structure interne, AKARO a évolué pour devenir une ONG ciblant d’abord les jeunes via des pépinières d’entrepreneuriat et d’agribusiness, avant d’étendre son impact à l’éducation, l’autonomisation et l’amélioration des moyens de vie des communautés rurales.',
    },
    {
      year: '2024',
      subsidiaryId: 'academy',
      entity: 'ISA Academy',
      logoSrc: '/assets/aistudio/Isa-academy-couleur_5b33dab5.jpg',
      titleFr: 'Création d’ISA Academy',
      descriptionFr:
        'Animée par la conviction que le développement du pays passe avant tout par la valorisation du capital humain, ISA Academy voit le jour pour renforcer les compétences des acteurs de l’agribusiness et du développement rural, tout en ouvrant de nouvelles perspectives aux jeunes. Grâce à des formations pratiques adaptées aux besoins ainsi qu’à des projets d’insertion professionnelle, ISA Academy contribue à l’employabilité et à la montée en compétence du monde rural malagasy.',
    },
    {
      year: '2024',
      subsidiaryId: 'foodco',
      entity: 'FoodCo Madagascar',
      logoSrc: '/assets/aistudio/Logo-FoodCo-01_ef8bcd12.jpg',
      titleFr: 'Lancement de FoodCo Madagascar',
      descriptionFr:
        'FoodCo Madagascar est née d’une conviction forte : permettre à chaque Malagasy d’accéder à une alimentation saine, de qualité, issue des richesses de nos terroirs, tout en offrant aux agriculteurs de meilleures perspectives de commercialisation. En développant des partenariats équitables et durables, l’entreprise accompagne les agriculteurs dans des systèmes de production responsables pour une chaîne de valeur gagnant-gagnant.',
    },
  ] as TimelineMilestone[],
  zonesFr: {
    title: 'Zones d’intervention à Madagascar',
    lead:
      'Depuis son siège social à Tsarasaotra (Antananarivo V), ISA Group assure une présence permanente sur les hautes terres centrales et intervient fréquemment ou ponctuellement sur l’ensemble des régions de Madagascar.',
    details:
      'Cliquez sur une région sur la carte interactive ou filtrez par niveau de présence pour consulter le maillage territorial du groupe.',
    hqAddress: 'Siège social : Lot II H 129 B Bis A Tsarasaotra, Soavimasoandro Antananarivo V',
  },
  team: [
    {
      id: 'direction-generale',
      name: 'Direction Générale',
      roleFr: 'Pilotage stratégique — ISA Holding',
      entity: 'ISA Holding',
      bioFr: 'Supervision de la vision du groupe, gouvernance des filiales et alliances institutionnelles.',
    },
    {
      id: 'direction-operations',
      name: 'Coordination des Opérations',
      roleFr: 'Filières agricoles & agroalimentaires',
      entity: 'PROFARM & FoodCo Madagascar',
      bioFr: 'Déploiement des réseaux d’intrants, approvisionnement auprès des producteurs et qualité produits.',
    },
    {
      id: 'direction-programmes',
      name: 'Pôle Programmes & Territoires',
      roleFr: 'Chaînes de valeur & action communautaire',
      entity: 'ISA Agribusiness & AKARO Initiatives',
      bioFr: 'Conduite des programmes entrepreneuriaux, partenariats bailleurs et initiatives jeunesse.',
    },
    {
      id: 'direction-rh-academy',
      name: 'Capital Humain & Formation',
      roleFr: 'Ressources humaines & insertion',
      entity: 'ISA Holding & ISA Academy',
      bioFr: 'Ingénierie de formation, accompagnement des parcours d’insertion et gestion des talents.',
    },
  ] as TeamMember[],
};

export const MADAGASCAR_ZONES: InterventionZone[] = [
  {
    id: 'siege-social',
    name: 'Tsarasaotra, Antananarivo (Siège social)',
    category: 'siege',
    categoryLabelFr: 'Siège social',
    categoryLabelEn: 'Headquarters',
    x: 56,
    y: 47,
    detailFr: 'Coordination centrale d’ISA Holding et des six entités du groupe — Lot II H 129 B Bis A Tsarasaotra, Soavimasoandro Antananarivo V.',
    detailEn: 'Central coordination of ISA Holding and all six entities — Tsarasaotra, Antananarivo V.',
  },
  {
    id: 'analamanga',
    name: 'Analamanga',
    category: 'permanente',
    categoryLabelFr: 'Présence permanente',
    categoryLabelEn: 'Permanent presence',
    x: 57,
    y: 44,
    detailFr: 'Zone d’ancrage permanent : coordination du groupe, formations ISA Academy, appui entrepreneurial et distribution d’intrants.',
    detailEn: 'Permanent hub: group coordination, ISA Academy sessions, agribusiness advisory, and input distribution.',
  },
  {
    id: 'itasy',
    name: 'Itasy',
    category: 'permanente',
    categoryLabelFr: 'Présence permanente',
    categoryLabelEn: 'Permanent presence',
    x: 48,
    y: 49,
    detailFr: 'Présence permanente auprès des bassins de production maraîchers et vivriers, semences PROFARM et accompagnement des producteurs.',
    detailEn: 'Permanent field presence supporting agricultural producers, PROFARM inputs, and rural entrepreneurship.',
  },
  {
    id: 'bongolava',
    name: 'Bongolava',
    category: 'permanente',
    categoryLabelFr: 'Présence permanente',
    categoryLabelEn: 'Permanent presence',
    x: 40,
    y: 46,
    detailFr: 'Présence permanente dans l’un des principaux bassins agricoles et d’élevage des hautes terres occidentales.',
    detailEn: 'Permanent presence across key crop and rural value-chain basins.',
  },
  {
    id: 'diana',
    name: 'DIANA',
    category: 'frequente',
    categoryLabelFr: 'Interventions fréquentes',
    categoryLabelEn: 'Frequent operations',
    x: 74,
    y: 11,
    detailFr: 'Interventions fréquentes dans le Nord de Madagascar auprès des filières agricoles, entrepreneurs et jeunes.',
    detailEn: 'Frequent operations in northern Madagascar supporting agricultural value chains and youth.',
  },
  {
    id: 'melaky',
    name: 'Melaky',
    category: 'frequente',
    categoryLabelFr: 'Interventions fréquentes',
    categoryLabelEn: 'Frequent operations',
    x: 25,
    y: 43,
    detailFr: 'Interventions fréquentes dans l’Ouest malagasy pour le développement rural et la structuration des acteurs.',
    detailEn: 'Frequent western-region interventions focused on rural structuring.',
  },
  {
    id: 'menabe',
    name: 'Menabe',
    category: 'frequente',
    categoryLabelFr: 'Interventions fréquentes',
    categoryLabelEn: 'Frequent operations',
    x: 28,
    y: 61,
    detailFr: 'Interventions fréquentes sur les chaînes de valeur agricoles et l’appui aux communautés rurales.',
    detailEn: 'Frequent operations supporting local agricultural value chains and communities.',
  },
  {
    id: 'vatovavy',
    name: 'Vatovavy',
    category: 'frequente',
    categoryLabelFr: 'Interventions fréquentes',
    categoryLabelEn: 'Frequent operations',
    x: 63,
    y: 64,
    detailFr: 'Interventions fréquentes dans le Sud-Est en appui à l’agribusiness durable et aux producteurs.',
    detailEn: 'Frequent operations in southeastern Madagascar for sustainable agribusiness.',
  },
  {
    id: 'fitovinany',
    name: 'Fitovinany',
    category: 'frequente',
    categoryLabelFr: 'Interventions fréquentes',
    categoryLabelEn: 'Frequent operations',
    x: 61,
    y: 71,
    detailFr: 'Interventions fréquentes auprès des filières locales et des dynamiques communautaires rurales.',
    detailEn: 'Frequent operations with rural communities and local producers.',
  },
  {
    id: 'atsimo-atsinanana',
    name: 'Atsimo Atsinanana',
    category: 'frequente',
    categoryLabelFr: 'Interventions fréquentes',
    categoryLabelEn: 'Frequent operations',
    x: 59,
    y: 78,
    detailFr: 'Interventions fréquentes en faveur de la résilience agricole et de l’accompagnement entrepreneurial.',
    detailEn: 'Frequent operations supporting agricultural resilience and entrepreneurship.',
  },
  {
    id: 'atsimo-andrefana',
    name: 'Atsimo Andrefana',
    category: 'frequente',
    categoryLabelFr: 'Interventions fréquentes',
    categoryLabelEn: 'Frequent operations',
    x: 21,
    y: 78,
    detailFr: 'Interventions fréquentes dans le Sud-Ouest sur la sécurité alimentaire et le renforcement des capacités.',
    detailEn: 'Frequent operations in southwestern Madagascar on food security and capacity building.',
  },
  {
    id: 'androy',
    name: 'Androy',
    category: 'frequente',
    categoryLabelFr: 'Interventions fréquentes',
    categoryLabelEn: 'Frequent operations',
    x: 34,
    y: 91,
    detailFr: 'Interventions fréquentes dans le Grand Sud pour l’adaptation agricole, les jeunes et les communautés rurales.',
    detailEn: 'Frequent operations in the Deep South for agricultural resilience and youth support.',
  },
  {
    id: 'anosy',
    name: 'Anosy',
    category: 'frequente',
    categoryLabelFr: 'Interventions fréquentes',
    categoryLabelEn: 'Frequent operations',
    x: 46,
    y: 88,
    detailFr: 'Interventions fréquentes dans l’extrême Sud-Est sur l’agriculture durable et l’inclusion économique.',
    detailEn: 'Frequent operations in Anosy focused on sustainable farming and economic inclusion.',
  },
  {
    id: 'sava',
    name: 'SAVA',
    category: 'ponctuelle',
    categoryLabelFr: 'Interventions ponctuelles',
    categoryLabelEn: 'Occasional operations',
    x: 84,
    y: 18,
    detailFr: 'Interventions ponctuelles et missions d’accompagnement technique dans le Nord-Est.',
    detailEn: 'Targeted advisory and technical missions in northeastern Madagascar.',
  },
  {
    id: 'sofia',
    name: 'Sofia',
    category: 'ponctuelle',
    categoryLabelFr: 'Interventions ponctuelles',
    categoryLabelEn: 'Occasional operations',
    x: 66,
    y: 24,
    detailFr: 'Interventions ponctuelles sur les bassins rizicoles et filières agricoles du Nord.',
    detailEn: 'Targeted interventions across northern rice and agricultural basins.',
  },
  {
    id: 'boeny',
    name: 'Boeny',
    category: 'ponctuelle',
    categoryLabelFr: 'Interventions ponctuelles',
    categoryLabelEn: 'Occasional operations',
    x: 44,
    y: 29,
    detailFr: 'Interventions ponctuelles d’appui-conseil, formation et mise en réseau des acteurs.',
    detailEn: 'Targeted advisory, training, and stakeholder networking missions.',
  },
  {
    id: 'alaotra-mangoro',
    name: 'Alaotra-Mangoro',
    category: 'ponctuelle',
    categoryLabelFr: 'Interventions ponctuelles',
    categoryLabelEn: 'Occasional operations',
    x: 69,
    y: 41,
    detailFr: 'Interventions ponctuelles dans le premier grenier rizicole de Madagascar.',
    detailEn: 'Targeted interventions in Madagascar’s leading rice-producing basin.',
  },
  {
    id: 'atsinanana',
    name: 'Atsinanana',
    category: 'ponctuelle',
    categoryLabelFr: 'Interventions ponctuelles',
    categoryLabelEn: 'Occasional operations',
    x: 75,
    y: 50,
    detailFr: 'Interventions ponctuelles sur la côte Est pour la structuration commerciale et l’agribusiness.',
    detailEn: 'Targeted eastern-coast agribusiness and market linkage missions.',
  },
  {
    id: 'vakinankaratra',
    name: 'Vakinankaratra',
    category: 'ponctuelle',
    categoryLabelFr: 'Interventions ponctuelles',
    categoryLabelEn: 'Occasional operations',
    x: 52,
    y: 55,
    detailFr: 'Interventions ponctuelles au cœur des hautes terres agricoles et agroalimentaires.',
    detailEn: 'Targeted missions in the central highland agri-food basin.',
  },
  {
    id: 'haute-matsiatra',
    name: 'Haute Matsiatra',
    category: 'ponctuelle',
    categoryLabelFr: 'Interventions ponctuelles',
    categoryLabelEn: 'Occasional operations',
    x: 49,
    y: 69,
    detailFr: 'Interventions ponctuelles en appui aux organisations paysannes et à la formation.',
    detailEn: 'Targeted support to farmer organizations and local training.',
  },
  {
    id: 'ihorombe',
    name: 'Ihorombe',
    category: 'ponctuelle',
    categoryLabelFr: 'Interventions ponctuelles',
    categoryLabelEn: 'Occasional operations',
    x: 41,
    y: 74,
    detailFr: 'Interventions ponctuelles d’évaluation et d’accompagnement dans le Centre-Sud.',
    detailEn: 'Targeted field missions in south-central Madagascar.',
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'ami-recrutements-2026',
    category: 'Recrutements / AMI',
    isRecruitmentOrAmi: true,
    dateFr: 'Espace permanent · Mise à jour 2026',
    titleFr: 'Recrutements et Appels à Manifestation d’Intérêt (AMI) — ISA Group',
    summaryFr:
      'Consultez les opportunités de carrière au sein des six entités du groupe ainsi que les appels destinés aux consultants, prestataires et fournisseurs.',
    entity: 'ISA Holding & Filiales',
    deadlineFr: 'Candidatures et manifestations d’intérêt reçues en continu selon les appels actifs',
    imageSrc: MEDIA_ASSETS.pillarAcademy,
    imageAltFr: 'Collaborateurs et jeunes talents d’ISA Group en séance de travail',
    bodyParagraphsFr: [
      'Dans le cadre du développement de ses activités agricoles, entrepreneuriales et de formation à Madagascar, ISA Holding centralise les recrutements et les Appels à Manifestation d’Intérêt (AMI) pour l’ensemble des entités du groupe.',
      'Nous recherchons régulièrement des profils engagés dans les domaines de l’agronomie, du conseil en agribusiness, de la gestion de projets ruraux, de la pédagogie professionnelle et des fonctions support.',
      'Les fournisseurs agricoles, prestataires techniques et consultants souhaitant collaborer avec PROFARM, ISA Agribusiness, AKARO Initiatives, ISA Academy ou FoodCo Madagascar peuvent déposer leur dossier via notre formulaire de contact orienté.',
    ],
    recommendedProfile: 'candidat',
    recommendedSubsidiary: 'holding',
  },
  {
    id: 'synergie-filiales-2026',
    category: 'Actualité',
    isRecruitmentOrAmi: false,
    dateFr: 'Actualité Groupe',
    titleFr: 'Synergie des six entités d’ISA Group autour des chaînes de valeur rurales',
    summaryFr:
      'Comment la coordination assurée par ISA Holding relie la fourniture d’intrants, l’accompagnement des entrepreneurs et l’insertion des jeunes.',
    entity: 'ISA Group',
    imageSrc: MEDIA_ASSETS.pillarAgribusiness,
    imageAltFr: 'Producteurs et membres de coopératives réunis avec les équipes terrain',
    bodyParagraphsFr: [
      'Depuis la création de PROFARM en 2017 jusqu’au lancement d’ISA Academy et de FoodCo Madagascar en 2024, ISA Group a bâti une chaîne d’acteurs complémentaires au service des territoires malagasy.',
      'Cette complémentarité permet d’accompagner un même territoire de bout en bout : accès aux semences et intrants, renforcement des compétences locales, structuration de coopératives et valorisation des récoltes sur les marchés.',
    ],
    recommendedProfile: 'institution',
    recommendedSubsidiary: 'holding',
  },
  {
    id: 'insertion-jeunes-ruralite',
    category: 'Actualité',
    isRecruitmentOrAmi: false,
    dateFr: 'Actualité Territoires',
    titleFr: 'ISA Academy et AKARO Initiatives : former et accompagner la jeunesse rurale',
    summaryFr:
      'Zoom sur l’articulation entre formation pratique et appui communautaire pour favoriser l’autonomie économique des jeunes.',
    entity: 'AKARO Initiatives & ISA Academy',
    imageSrc: MEDIA_ASSETS.heroAgriculture,
    imageAltFr: 'Territoires ruraux et rizières en terrasses à Madagascar',
    bodyParagraphsFr: [
      'Portées par la même ambition d’autonomie et d’initiative locale, AKARO Initiatives et ISA Academy conjuguent sensibilisation communautaire et formation professionnalisante.',
      'Les parcours associent apprentissage technique sur le terrain, gestion simplifiée d’activité et mise en relation avec les dynamiques économiques portées par les autres filiales du groupe.',
    ],
    recommendedProfile: 'bailleur',
    recommendedSubsidiary: 'akaro',
  },
];

export const CONTACT_PROFILES: ContactProfileOption[] = [
  {
    id: 'bailleur',
    labelFr: 'Bailleur / Partenaire financier',
    descriptionFr: 'Financement de programmes, subventions, appui institutionnel ou co-développement.',
    defaultSubjectFr: 'Proposition de partenariat ou de cofinancement',
  },
  {
    id: 'institution',
    labelFr: 'Institution ou média',
    descriptionFr: 'Collectivités, ministères, ONG, presse, demandes d’entretien ou d’information.',
    defaultSubjectFr: 'Demande institutionnelle ou presse',
  },
  {
    id: 'producteur',
    labelFr: 'Producteur ou fournisseur',
    descriptionFr: 'Accès aux intrants, collecte agricole, approvisionnement ou réponse à un AMI.',
    defaultSubjectFr: 'Demande commerciale, approvisionnement ou AMI',
  },
  {
    id: 'candidat',
    labelFr: 'Candidat (emploi, stage, formation)',
    descriptionFr: 'Candidature spontanée, réponse à une offre de recrutement ou demande de formation.',
    defaultSubjectFr: 'Candidature / Recrutement ISA Group',
  },
];

export function resolveContactRecipient(
  profileId: ContactProfileId,
  subsidiaryId: SubsidiaryId
): {
  entityName: string;
  deskLabel: string;
  email: string;
  note: string;
} {
  const subsidiary = SUBSIDIARIES.find((s) => s.id === subsidiaryId) ?? SUBSIDIARIES[2];

  const deskByProfile: Record<ContactProfileId, string> = {
    bailleur: 'Pôle Partenariats & Financements',
    institution: 'Direction Communication & Relations Institutionnelles',
    producteur: 'Service Opérations, Filières & Achats',
    candidat: 'Direction des Ressources Humaines & Talents',
  };

  const routingNote =
    subsidiary.id === 'holding'
      ? 'Votre message sera orienté vers la coordination centrale d’ISA Holding à Tsarasaotra.'
      : `Votre message sera adressé au point focal ${subsidiary.name} avec suivi coordonné par ISA Holding (${SITE_META.coordinates.email}).`;

  return {
    entityName: subsidiary.name,
    deskLabel: deskByProfile[profileId],
    email: subsidiary.contactEmail,
    note: routingNote,
  };
}
