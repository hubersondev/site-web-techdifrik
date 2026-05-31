import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Cloud,
  Code,
  GraduationCap,
  Monitor,
  Radio,
  Shield,
  Smartphone,
  Wrench,
} from "lucide-react";

export type ServiceItem = {
  id: string;
  icon: LucideIcon;
  image: string;
  title: string;
  description: string;
  shortTitle?: string;
  shortDescription?: string;
  features: string[];
  color: string;
  featured: boolean;
};

export const services: ServiceItem[] = [
  {
    id: "developpement",
    icon: Code,
    image: "/images/services/solutions-logicielles.webp",
    title: "Développement de solutions logicielles sur mesure",
    description:
      "Conception et développement d'applications personnalisées répondant parfaitement à vos besoins métier spécifiques.",
    shortTitle: "Solutions logicielles sur mesure",
    shortDescription: "Applications personnalisées répondant à vos besoins métier",
    features: [
      "Analyse des besoins et cahier des charges",
      "Architecture logicielle robuste",
      "Développement agile et itératif",
      "Tests et assurance qualité",
    ],
    color: "from-blue-500 to-blue-600",
    featured: true,
  },
  {
    id: "cloud",
    icon: Cloud,
    image: "/images/services/cloud.webp",
    title: "Services Cloud et hébergement sécurisé",
    description:
      "Solutions d'hébergement cloud performantes et sécurisées pour vos applications et données critiques.",
    shortTitle: "Services Cloud",
    shortDescription: "Hébergement sécurisé et migration vers le cloud",
    features: [
      "Migration vers le cloud",
      "Hébergement haute disponibilité",
      "Sauvegarde et récupération",
      "Optimisation des coûts cloud",
    ],
    color: "from-cyan-500 to-cyan-600",
    featured: true,
  },
  {
    id: "cybersecurite",
    icon: Shield,
    image: "/images/services/cybersecurite.webp",
    title: "Cybersécurité & protection des données",
    description:
      "Protection complète de votre infrastructure et de vos données contre les menaces informatiques.",
    shortTitle: "Cybersécurité",
    shortDescription: "Protection des données et sécurité informatique",
    features: [
      "Audit de sécurité",
      "Protection contre les cyberattaques",
      "Conformité RGPD",
      "Formation à la sécurité",
    ],
    color: "from-red-500 to-red-600",
    featured: true,
  },
  {
    id: "integration",
    icon: Monitor,
    image: "/images/services/integration-erp.webp",
    title: "Intégration de systèmes & ERP",
    description:
      "Intégration harmonieuse de vos différents systèmes pour une gestion unifiée de votre entreprise.",
    shortTitle: "Intégration ERP",
    shortDescription: "Systèmes de gestion intégrés pour votre entreprise",
    features: [
      "Intégration ERP (SAP, Odoo, etc.)",
      "Connecteurs et API",
      "Automatisation des processus",
      "Migration de données",
    ],
    color: "from-purple-500 to-purple-600",
    featured: true,
  },
  {
    id: "bi-analytics",
    icon: BarChart3,
    image: "/images/services/business-intelligence.webp",
    title: "Business Intelligence & Data Analytics",
    description:
      "Transformez vos données en insights stratégiques pour prendre des décisions éclairées.",
    shortTitle: "Business Intelligence",
    shortDescription: "Analyse de données et tableaux de bord décisionnels",
    features: [
      "Tableaux de bord interactifs",
      "Analyse prédictive",
      "Reporting automatisé",
      "Data visualisation",
    ],
    color: "from-amber-500 to-amber-600",
    featured: true,
  },
  {
    id: "maintenance",
    icon: Wrench,
    image: "/images/services/maintenance.webp",
    title: "Maintenance informatique & support technique",
    description:
      "Support technique réactif et maintenance préventive pour garantir la continuité de vos opérations.",
    features: [
      "Support 24/7",
      "Maintenance préventive",
      "Gestion de parc informatique",
      "Assistance utilisateurs",
    ],
    color: "from-gray-500 to-gray-600",
    featured: false,
  },
  {
    id: "conseil",
    icon: Radio,
    image: "/images/services/conseil.webp",
    title: "Conseil en transformation digitale",
    description:
      "Accompagnement stratégique pour réussir votre transformation numérique et rester compétitif.",
    features: [
      "Audit digital",
      "Stratégie de transformation",
      "Conduite du changement",
      "Roadmap technologique",
    ],
    color: "from-[#155A36] to-green-600",
    featured: false,
  },
  {
    id: "apps",
    icon: Smartphone,
    image: "/images/services/applications-web-mobile.webp",
    title: "Développement d'applications web & mobiles",
    description:
      "Applications web et mobiles modernes, performantes et adaptées à tous les appareils.",
    shortTitle: "Applications Web & Mobile",
    shortDescription: "Développement iOS, Android et applications web",
    features: [
      "Applications iOS & Android",
      "Progressive Web Apps (PWA)",
      "Design responsive",
      "Expérience utilisateur optimisée",
    ],
    color: "from-[#FF6B00] to-orange-600",
    featured: true,
  },
  {
    id: "formation",
    icon: GraduationCap,
    image: "/images/services/formation.webp",
    title: "Formations professionnelles IT & accompagnement digital",
    description:
      "Programmes de formation sur mesure pour développer les compétences digitales de vos équipes.",
    features: [
      "Formations personnalisées",
      "Ateliers pratiques",
      "Certification professionnelle",
      "Suivi post-formation",
    ],
    color: "from-indigo-500 to-indigo-600",
    featured: false,
  },
];

export const featuredServices = services.filter((s) => s.featured);
