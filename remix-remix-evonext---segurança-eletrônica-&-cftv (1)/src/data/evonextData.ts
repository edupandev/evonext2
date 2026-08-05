import { ServiceItem, SolutionPillar, Differentiator, ProcessStep, MetricItem, ClientCase, Testimonial, CompanyInfo } from '../types';

import heroDatacenterImg from '../assets/images/evonext_hero_datacenter_1785253146177.jpg';
import nocDashboardImg from '../assets/images/evonext_noc_dashboard_1785253162566.jpg';
import techTeamImg from '../assets/images/evonext_tech_team_1785253179267.jpg';

import cameraInstalada1 from '../assets/images/camera_instalada_1_1785813806323.jpg';
import cameraInstalada2 from '../assets/images/camera_instalada_2_1785813819276.jpg';
import cameraInstalada3 from '../assets/images/camera_instalada_3_1785813833445.jpg';
import cameraInstalada4 from '../assets/images/camera_instalada_4_1785813845659.jpg';

export const CAMERA_PORTFOLIO_IMAGES = {
  extPergola: cameraInstalada1,
  extHasteParede: cameraInstalada2,
  intCornetaCondulete: cameraInstalada3,
  intDomeTeto: cameraInstalada4,
};

export interface RealInstallationCase {
  id: string;
  title: string;
  category: string;
  location: string;
  type: string;
  image: string;
  description: string;
  technicalSpecs: string[];
  environment: string;
}

export const REAL_INSTALLATIONS_PORTFOLIO: RealInstallationCase[] = [
  {
    id: 'case-1',
    title: 'Câmera Bullet IP Externa em Viga Perimetral',
    category: 'CFTV Externa',
    location: 'Área Perimetral',
    type: 'Residência & Condomínio',
    image: cameraInstalada1,
    description: 'Instalação técnica de câmera bullet de alta definição fixada em viga de pergolado com suporte vedado contra chuvas, maresia e intempéries.',
    technicalSpecs: [
      'Resolução Full HD / 4K com Visão Noturna IR',
      'Proteção IP67 contra chuva e sol direto',
      'Cabeamento de rede Cat6 blindado e vedação de conectores',
      'Ângulo estratégico para monitoramento de muros e telhados'
    ],
    environment: 'Área Externa / Perímetro'
  },
  {
    id: 'case-2',
    title: 'CFTV de Longo Alcance em Hastes Estendidas e Parede',
    category: 'CFTV Perimetral',
    location: 'Fachada & Pátio',
    type: 'Empresarial & Industrial',
    image: cameraInstalada2,
    description: 'Montagem de câmeras em hastes estendidas de alta resistência e parede externa para cobertura total de pátios e fachadas elevadas sem pontos cegos.',
    technicalSpecs: [
      'Lentes varifocais para ajuste fino de zoom e foco',
      'Fixação mecânica reforçada em tubulação de aço galvanizado',
      'Infraestrutura estendida contra vandalismo e sabotagem',
      'Conexão Gigabit com gravação contínua em NVR 4K'
    ],
    environment: 'Fachada & Pátio Externo'
  },
  {
    id: 'case-3',
    title: 'Câmera Bullet Interna Integrada com Sonorização',
    category: 'CFTV & Infraestrutura',
    location: 'Ambiente Interno',
    type: 'Comercial & Corporativo',
    image: cameraInstalada3,
    description: 'Instalação em ambiente interno com tubulação em condulete metálico aparente, alinhada com cornetas de aviso sonoro e rebaixamento de teto.',
    technicalSpecs: [
      'Conduletes metálicos NBR para proteção mecânica do cabo',
      'Integração de canal com sistema de alarme e alerta sonoro',
      'Captação de imagem e áudio ambiente em HD',
      'Acabamento industrial limpo sem fiação exposta'
    ],
    environment: 'Ambiente Interno / Loja / Galpão'
  },
  {
    id: 'case-4',
    title: 'Câmera Dome de Teto Discreta para Interiores',
    category: 'CFTV Interno',
    location: 'Interiores & Recepção',
    type: 'Escritório & Residência',
    image: cameraInstalada4,
    description: 'Instalação minimalista de câmera dome em canto de teto de gesso/alvenaria com passagem de fiação totalmente oculta e design discreto.',
    technicalSpecs: [
      'Modelo Dome anti-vandalismo de lente ultra wide',
      'Fiação 100% oculta no teto/sanca',
      'WDR Real para compensação de luz de janelas e vidraças',
      'Acesso ao vivo criptografado no celular do cliente'
    ],
    environment: 'Ambiente Interno / Recepção'
  }
];

export const COMPANY_INFO: CompanyInfo = {
  name: 'EVONEXT',
  legalName: 'EVONEXT Soluções em Tecnologia e Segurança Ltda.',
  tagline: 'Infraestrutura & Segurança Eletrônica de Alta Performance',
  subTagline: 'Instalação, manutenção, reparo, redes, CFTV e controle de acesso com engenharia de precisão para empresas, condomínios e residências.',
  phone: '+55 13 97402-3515',
  whatsapp: '5513974023515',
  whatsappFormatted: '+55 13 97402-3515',
  email: 'suporte.evonext@gmail.com',
  salesEmail: 'suporte.evonext@gmail.com',
  nocEmail: 'suporte.evonext@gmail.com',
  address: '',
  availability: {
    hours: 'Das 08h00 às 22h00',
    days: 'Segunda a Domingo',
    status: 'DISPONÍVEL 08:00 - 22:00'
  },
  coverage_area: [
    'São Paulo',
    'São Vicente',
    'Santos',
    'Praia Grande'
  ],
  services_list: [
    'Ambiente Wi-Fi',
    'Câmeras de Segurança',
    'Controle de Acesso',
    'Interfones',
    'Rede',
    'Infraestrutura',
    'Instalações Elétricas'
  ],
  slogans: [
    'Engenharia de segurança e conectividade de alta confiabilidade.',
    'Instalação, reparo e manutenção com padrão corporativo.',
    'Proteção patrimonial e redes de alta velocidade para sua empresa ou residência.'
  ]
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'ambiente-wifi',
    title: 'Ambiente Wi-Fi',
    category: 'WIFI',
    shortDesc: 'Projetos, instalação e otimização de redes sem fio residenciais e corporativas.',
    fullDesc: 'Projetos, instalação e otimização de redes sem fio residenciais e corporativas.',
    iconName: 'Wifi',
    badge: 'Projetos & Otimização',
    metrics: 'Cobertura estável sem pontos cegos',
    features: [
      'Projetos, instalação e otimização de redes sem fio residenciais e corporativas.'
    ]
  },
  {
    id: 'cameras-seguranca',
    title: 'Câmeras de Segurança',
    category: 'CFTV',
    shortDesc: 'Instalação, manutenção, reparo e configuração de sistemas de CFTV (IP e analógico).',
    fullDesc: 'Instalação, manutenção, reparo e configuração de sistemas de CFTV (IP e analógico).',
    iconName: 'Camera',
    badge: 'CFTV IP & Analógico',
    metrics: 'Gravação e acesso remoto',
    features: [
      'Instalação, manutenção, reparo e configuração de sistemas de CFTV (IP e analógico).'
    ]
  },
  {
    id: 'controle-acesso',
    title: 'Controle de Acesso',
    category: 'ACESSO',
    shortDesc: 'Instalação de leitores biométricos, tags, catracas e fechaduras digitais.',
    fullDesc: 'Instalação de leitores biométricos, tags, catracas e fechaduras digitais.',
    iconName: 'KeyRound',
    badge: 'Biometria & Fechaduras',
    metrics: 'Controle inteligente de acessos',
    features: [
      'Instalação de leitores biométricos, tags, catracas e fechaduras digitais.'
    ]
  },
  {
    id: 'interfones',
    title: 'Interfones',
    category: 'INTERFONE',
    shortDesc: 'Instalação e reparo de sistemas de interfonia para condomínios e residências.',
    fullDesc: 'Instalação e reparo de sistemas de interfonia para condomínios e residências.',
    iconName: 'PhoneCall',
    badge: 'Residencial & Condominial',
    metrics: 'Interfonia e comunicação limpa',
    features: [
      'Instalação e reparo de sistemas de interfonia para condomínios e residências.'
    ]
  },
  {
    id: 'rede',
    title: 'Rede',
    category: 'REDE',
    shortDesc: 'Cabeamento estruturado, organização de racks e pontos de rede de alta velocidade.',
    fullDesc: 'Cabeamento estruturado, organização de racks e pontos de rede de alta velocidade.',
    iconName: 'Network',
    badge: 'Cabeamento & Racks',
    metrics: 'Alta velocidade e estabilidade',
    features: [
      'Cabeamento estruturado, organização de racks e pontos de rede de alta velocidade.'
    ]
  },
  {
    id: 'infraestrutura',
    title: 'Infraestrutura',
    category: 'INFRA',
    shortDesc: 'Passagem de cabos, eletrocalhas, tubulações e suporte físico para sistemas eletrônicos.',
    fullDesc: 'Passagem de cabos, eletrocalhas, tubulações e suporte físico para sistemas eletrônicos.',
    iconName: 'Server',
    badge: 'Tubulações & Eletrocalhas',
    metrics: 'Infraestrutura e suporte físico',
    features: [
      'Passagem de cabos, eletrocalhas, tubulações e suporte físico para sistemas eletrônicos.'
    ]
  },
  {
    id: 'instalacoes-eletricas',
    title: 'Instalações Elétricas',
    category: 'ELETRICA',
    shortDesc: 'Adequação e suporte elétrico focado na alimentação de equipamentos de segurança e conectividade.',
    fullDesc: 'Adequação e suporte elétrico focado na alimentação de equipamentos de segurança e conectividade.',
    iconName: 'Zap',
    badge: 'Alimentação & Conectividade',
    metrics: 'Energia dedicada e segura',
    features: [
      'Adequação e suporte elétrico focado na alimentação de equipamentos de segurança e conectividade.'
    ]
  }
];

export const DIFFERENTIATORS_DATA: Differentiator[] = [
  {
    title: 'Atendimento das 08h às 22h',
    description: 'Suporte técnico ativo durante todo o dia para resolver chamados e emergências.',
    iconName: 'Clock',
    badge: '08h00 - 22h00'
  },
  {
    title: 'Equipe Especializada e Certificada',
    description: 'Técnicos treinados em segurança eletrônica, CFTV IP, redes e normas elétricas NBR 5410.',
    iconName: 'ShieldCheck',
    badge: 'Técnicos Certificados'
  },
  {
    title: 'Atendimento Regional Rápido',
    description: 'Atendimento presencial ágil em São Paulo, Santos, São Vicente e Praia Grande.',
    iconName: 'MapPin',
    badge: 'SP & Baixada Santista'
  },
  {
    title: 'Garantia e Suporte Pós-Instalação',
    description: 'Todos os serviços acompanham garantia de instalação, testes de qualidade e suporte dedicado.',
    iconName: 'Award',
    badge: 'Garantia de Serviço'
  },
  {
    title: 'Diagnóstico Sem Enrolação',
    description: 'Identificação rápida de defeitos em câmeras, cabeamento ou rede com orçamento transparente.',
    iconName: 'CheckCircle2',
    badge: 'Orçamento Transparente'
  },
  {
    title: 'Projetos Sob Medida',
    description: 'Dimensionamento exato de câmeras, equipamentos e pontos de rede conforme a necessidade do seu imóvel.',
    iconName: 'Sliders',
    badge: 'Personalização Total'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: 'Solicitação & Alinhamento',
    subtitle: 'Contato direto via WhatsApp ou E-mail',
    description: 'Entendemos a sua necessidade de instalação, manutenção ou reparo para sua empresa, residência ou condomínio.',
    iconName: 'MessageSquare',
    deliverables: ['Análise preliminar da necessidade', 'Agendamento de visita se necessário'],
    duration: 'Atendimento imediato'
  },
  {
    step: 2,
    title: 'Vistoria Técnica & Diagnóstico',
    subtitle: 'Avaliação detalhada no local',
    description: 'Analisamos a infraestrutura existente, pontos de cobertura de câmeras, rede e infraestrutura elétrica.',
    iconName: 'Search',
    deliverables: ['Mapeamento de pontos técnicos', 'Definição de equipamentos adequados'],
    duration: 'Conforme agendamento'
  },
  {
    step: 3,
    title: 'Proposta & Aprovação',
    subtitle: 'Orçamento claro e transparente',
    description: 'Enviamos uma proposta detalhada com especificação de materiais, prazos e custos sem surpresas.',
    iconName: 'FileText',
    deliverables: ['Orçamento detalhado por item', 'Condições facilitadas de pagamento'],
    duration: 'Envio rápido'
  },
  {
    step: 4,
    title: 'Instalação e Homologação',
    subtitle: 'Execução limpa e testes finais',
    description: 'Realizamos a instalação técnica com acabamento profissional, testes de sinal, configuração de aplicativos e entrega.',
    iconName: 'CheckCircle',
    deliverables: ['Instalação finalizada e testada', 'Treinamento de uso ao cliente'],
    duration: 'Execução ágil'
  }
];

export const METRICS_DATA: MetricItem[] = [
  {
    value: '+500',
    label: 'Projetos Entregues',
    sublabel: 'Câmeras, redes e controle de acesso',
    iconName: 'Shield'
  },
  {
    value: '08h - 22h',
    label: 'Horário de Atendimento',
    sublabel: 'Segunda a Domingo',
    iconName: 'Clock'
  },
  {
    value: '4 Cidades',
    label: 'Regiões Atendidas',
    sublabel: 'São Paulo, Santos, São Vicente, Praia Grande',
    iconName: 'MapPin'
  },
  {
    value: '100%',
    label: 'Garantia Técnica',
    sublabel: 'Suporte pós-instalação',
    iconName: 'Award'
  }
];
