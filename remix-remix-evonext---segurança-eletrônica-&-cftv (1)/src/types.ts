export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  features: string[];
  metrics: string;
  badge?: string;
  category: 'CFTV' | 'WIFI' | 'ACESSO' | 'INTERFONE' | 'REDE' | 'INFRA' | 'ELETRICA';
}

export interface SolutionPillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  techStack: string[];
  imageSrc: string;
  stats: { label: string; value: string }[];
}

export interface Differentiator {
  title: string;
  description: string;
  iconName: string;
  badge: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  deliverables: string[];
  duration: string;
}

export interface MetricItem {
  value: string;
  label: string;
  sublabel: string;
  iconName: string;
}

export interface ClientCase {
  id: string;
  name: string;
  sector: string;
  challenge: string;
  solution: string;
  result: string;
  logoText: string;
  metrics: { label: string; value: string };
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
  rating: number;
  verified: boolean;
}

export interface CompanyInfo {
  name: string;
  legalName: string;
  tagline: string;
  subTagline: string;
  phone: string;
  whatsapp: string;
  whatsappFormatted: string;
  email: string; // suporte.evonext@gmail.com
  salesEmail: string;
  nocEmail: string;
  address: string;
  availability: {
    hours: string; // Das 08h00 às 22h00
    days: string;
    status: string;
  };
  coverage_area: string[]; // ['São Paulo', 'São Vicente', 'Santos', 'Praia Grande']
  services_list: string[];
  slogans: string[];
}

export interface QuoteFormData {
  nameOrCompany: string;
  cityOrLocation: string;
  phone: string;
  email: string;
  serviceType: string;
  description: string;
}
