import { Button } from "@/components/ui/Button";
import { Hero } from "@/components/Hero";
import {
  HeartHandshake,
  Scale,
  Briefcase,
  FileText,
  Users,
  Scroll,
  Home as HomeIcon,
  MessageSquare,
  Building2,
  MapPin,
  Laptop,
  GraduationCap,
  Gavel,
  Phone,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Domaines from "@/components/Domaines";
import Parallax from "@/components/Parallax";
import CtaSection from "@/components/CtaSection";

const featuredServices = [
  {
    title: "Courtage Matrimonial",
    description:
      "Accompagnement dans la recherche de partenaires, gestion des formalités et contrats.",
    icon: HeartHandshake,
    href: "/services#matrimonial",
  },
  {
    title: "Gestion Immobilière",
    description:
      "Conseil et accompagnement dans l'achat, la vente et la gestion de biens immobiliers.",
    icon: HomeIcon,
    href: "/services#immobilier",
  },
  {
    title: "Création de Sociétés",
    description:
      "Accompagnement complet dans la création et l'immatriculation d'entités légales.",
    icon: Building2,
    href: "/services#creation-societes",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <Hero />
      {/* Services Preview */}
      <Domaines />

      <Parallax />

      {/* CTA Section */}
      <CtaSection />
    </div>
  );
}
