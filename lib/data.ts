import {
  HeartHandshake,
  Scale,
  Briefcase,
  FileText,
  Users,
  Scroll,
  Home,
  MessageSquare,
  Building2,
  MapPin,
  Laptop,
  GraduationCap,
  Gavel,
} from "lucide-react";

export const services = [
  {
    id: "matrimonial",
    title: "Courtage Matrimonial",
    description:
      "Accompagnement dans la recherche de partenaires compatibles, gestion des formalités légales et rédaction de contrats matrimoniaux sécurisés.",
    icon: HeartHandshake,
  },
  {
    id: "recouvrement",
    title: "Recouvrement Amiable",
    description:
      "Assistance dans la récupération des sommes dues par les débiteurs, en privilégiant la négociation et la résolution amiable avant toute procédure judiciaire.",
    icon: Scale, // Or Coins/HandCoins if available, Scale works for legal
  },
  {
    id: "biens-meubles",
    title: "Administration de Biens Meubles",
    description:
      "Gestion, conservation et valorisation des biens meubles (mobilier, véhicules, équipements) pour le compte de particuliers ou d’entreprises.",
    icon: Briefcase,
  },
  {
    id: "fiscalite",
    title: "Déclarations & Réclamations Fiscales",
    description:
      "Accompagnement dans la préparation et le dépôt des déclarations fiscales, ainsi que dans le traitement des litiges ou contestations auprès des administrations fiscales.",
    icon: FileText,
  },
  {
    id: "mediation",
    title: "Médiation & Représentation",
    description:
      "Assistance juridique et représentation dans les conflits civils, commerciaux ou familiaux, en favorisant des solutions amiables et durables.",
    icon: Users,
  },
  {
    id: "genealogie",
    title: "Généalogie Successorale",
    description:
      "Recherche et établissement de l’arbre généalogique pour identifier les héritiers légaux et organiser les successions conformément à la loi.",
    icon: Scroll,
  },
  {
    id: "immobilier",
    title: "Gestion & Transaction Immobilières",
    description:
      "Conseil et accompagnement dans l’achat, la vente, la location et la gestion des biens immobiliers, avec sécurité juridique et optimisation des transactions.",
    icon: Home,
  },
  {
    id: "conseil-juridique",
    title: "Assistance-Conseil Juridique",
    description:
      "Services de conseil pour faciliter les démarches légales, la négociation de contrats et l’optimisation des obligations juridiques des clients.",
    icon: MessageSquare,
  },
  {
    id: "creation-structures",
    title: "Création de Structures Juridiques",
    description:
      "Accompagnement complet dans la création et l’immatriculation de toutes formes d’entités légales (sociétés, ONG, associations), avec assistance dans la rédaction des statuts.",
    icon: Building2,
  },
  {
    id: "domiciliation",
    title: "Domiciliation d’Entreprises",
    description:
      "Mise à disposition d’une adresse légale pour les entreprises, permettant la réception du courrier officiel et l’établissement administratif de la société.",
    icon: MapPin,
  },
  {
    id: "coworking",
    title: "Espaces de Coworking",
    description:
      "Fourniture d’espaces de travail équipés et sécurisés, adaptés aux besoins des professionnels et entrepreneurs.",
    icon: Laptop,
  },
  {
    id: "formation",
    title: "Formation Professionnelle",
    description:
      "Organisation de sessions de formation et de conseils personnalisés pour renforcer les compétences en droit, gestion d’entreprise et procédures administratives.",
    icon: GraduationCap,
  },
  {
    id: "divers",
    title: "Prestations Diverses",
    description:
      "Toute autre prestation ligée aux besoins juridiques et administratifs des clients, assurant un accompagnement complet et sur mesure.",
    icon: Gavel,
  },
];
