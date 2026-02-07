"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/Button";

const services = [
  {
    id: "matrimonial",
    title: "Courtage matrimonial",
    description:
      "Nous vous offrons un accompagnement personnalisé et discret dans la recherche de partenaires de vie compatibles, basé sur des critères rigoureux et des valeurs partagées. Au-delà de la mise en relation, nous prenons en charge l'intégralité des aspects juridiques, incluant la rédaction de contrats de mariage sur mesure pour protéger vos intérêts et votre patrimoine, ainsi que la gestion des formalités administratives liées à l'union civile ou religieuse.",
    image: "/courtage-matrimonial-caracteristiques-et-contrat.jpg",
  },
  {
    id: "recouvrement",
    title: "Recouvrement amiable de créances",
    description:
      "Notre service de recouvrement privilégie une approche amiable et diplomatique pour préserver vos relations commerciales tout en assurant l'encaissement effectif de vos impayés. Nous intervenons dès la première relance jusqu'à l'élaboration d'échéanciers de paiement réalistes. Si nécessaire, nous préparons et coordonnons les actions contentieuses avec nos partenaires juridiques, garantissant ainsi une gestion complète du cycle de recouvrement.",
    image: "/recouvrement-creances-1.jpg",
  },
  {
    id: "administration",
    title: "Administration de biens meubles",
    description:
      "Nous assurons la gestion complète, la conservation et la valorisation de votre patrimoine mobilier, qu'il s'agisse de flottes de véhicules, d'équipements industriels ou de biens personnels de valeur. Notre prestation inclut l'inventaire détaillé, la maintenance préventive, la gestion des assurances et l'optimisation fiscale, vous libérant ainsi de toutes les contraintes techniques et administratives.",
    image: "/Meuble-par-anticipation-01.jpg",
  },
  {
    id: "fiscalite",
    title: "Déclarations d’impôts et réclamations fiscales",
    description:
      "Bénéficiez d'une expertise pointue pour la préparation et le dépôt de toutes vos déclarations fiscales (impôt sur le revenu, TVA, impôt sur les sociétés). Nous vous assistons également en cas de contrôle ou de litige avec l'administration fiscale, en rédigeant les réclamations et en vous représentant pour défendre vos droits et optimiser votre situation fiscale dans le strict respect de la loi.",
    image: "/CONTROLE-FISCAL.jpg",
  },
  {
    id: "mediation",
    title: "Représentation dans les procédures de médiation",
    description:
      "En tant que tiers neutre et expert, nous vous assistons dans la résolution amiable de vos conflits civils, commerciaux ou familiaux. La médiation permet d'éviter les coûts et les délais d'un procès tout en aboutissant à des solutions durables et mutuellement acceptables. Nous vous accompagnons à chaque étape, de la négociation à la rédaction de l'accord transactionnel homologué.",
    image: "/successful mediation.webp",
  },
  {
    id: "genealogie",
    title: "Généalogie successorale",
    description:
      "Nous mettons notre expertise au service des notaires et des particuliers pour rechercher et identifier les héritiers légaux en France et à l'international. Nous vérifions les droits de chacun, établissons l'arbre généalogique certifié et assistons au règlement complet de la succession, incluant la recherche d'actifs et la gestion des passifs éventuels.",
    image: "/article-juridique-12.jpg",
  },
  {
    id: "immobilier",
    title: "Gestion et transaction immobilières",
    description:
      "De l'estimation précise à la signature de l'acte authentique, nous sécurisons vos transactions d'achat, de vente ou de location. En gestion locative, nous nous occupons de tout : recherche de locataires, états des lieux, encaissement des loyers, gestion des travaux et suivi juridique. Notre objectif est de maximiser la rentabilité de votre patrimoine immobilier tout en vous garantissant une tranquillité d'esprit totale.",
    image: "/conseil-notaire-projet-immobilier-main-8255734.webp",
  },
  {
    id: "conseil",
    title: "Intermédiation et assistance-conseil juridique",
    description:
      "Nous agissons comme votre partenaire stratégique pour faciliter vos démarches légales et administratives complexes. Que ce soit pour la négociation de contrats commerciaux, l'audit de conformité ou la gestion de risques juridiques, nous vous apportons des conseils pragmatiques et orientés solutions pour sécuriser vos opérations et favoriser le développement de vos activités.",
    image:
      "/conseiller-juridique-discute-loi-du-concept-justice-legale_1016675-8158.avif",
  },
  {
    id: "creation",
    title: "Création de structures juridiques",
    description:
      "Nous vous guidons dans le choix de la forme juridique la plus adaptée à votre projet (SARL, SA, SAS, ONG, Association, Fondation). Notre accompagnement clé en main comprend la rédaction des statuts, l'enregistrement auprès des autorités compétentes, la publication des annonces légales et l'obtention de tous les documents nécessaires au démarrage immédiat de votre activité.",
    image: "/Lancer-sa-filiale-en-Côte-dIvoire.jpg",
  },
  {
    id: "domiciliation",
    title: "Domiciliation d’entreprises",
    description:
      "Offrez à votre entreprise une adresse prestigieuse au cœur du quartier d'affaires, renforçant ainsi votre crédibilité auprès de vos clients et partenaires. Notre service inclut la gestion et la réexpédition de votre courrier, l'accueil téléphonique personnalisé et l'accès ponctuel à nos salles de réunion équipées, vous permettant de séparer vie privée et vie professionnelle à moindre coût.",
    image: "/domiciliation-entreprise.jpg",
  },
  {
    id: "coworking",
    title: "Mise à disposition d’espaces de coworking",
    description:
      "Accédez à des espaces de travail modernes, flexibles et entièrement équipés (internet haut débit, impression, espaces détente). Que vous ayez besoin d'un bureau privé ou d'un poste en open space, nos formules s'adaptent à votre rythme. Rejoignez une communauté dynamique de professionnels et bénéficiez d'un environnement stimulant propice aux échanges et à la productivité.",
    image: "/image_fx-1.webp",
  },
  {
    id: "formation",
    title: "Formation professionnelle et accompagnement",
    description:
      "Nous concevons et animons des sessions de formation sur mesure pour vos équipes, couvrant des thématiques essentielles telles que le droit du travail, la fiscalité d'entreprise, la gestion contractuelle et les procédures administratives. Nos programmes allient théorie et cas pratiques pour renforcer les compétences internes et assurer la conformité de vos pratiques professionnelles.",
    image:
      "/Formation-Referent-Alerte-Ethique-Maitrisez-la-gestion-des-dispositifs-de-signalement.png",
  },
  {
    id: "divers",
    title: "Prestations diverses sur mesure",
    description:
      "Parce que chaque situation est unique, nous proposons des services à la carte pour répondre à vos besoins spécifiques non couverts par nos offres standards. Cela peut inclure l'assistance à l'expatriation, la traduction de documents juridiques, l'organisation d'assemblées générales ou tout autre support administratif nécessitant rigueur et confidentialité.",
    image: "/law-consulting-agreements-contracts-african-600nw-2294583265.webp",
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold font-serif tracking-tight text-primary sm:text-4xl">
            Nos Services Détaillés
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Une expertise complète et approfondie pour répondre à toutes vos
            exigences professionnelles et personnelles.
          </p>
        </div>

        <div className="space-y-32">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-20 ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Image Section */}
              <div className="flex-1 w-full">
                <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transform hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-black/5" />
                </div>
              </div>

              {/* Text Section */}
              <div className="flex-1 space-y-6">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xl font-bold text-accent">
                    {index + 1}
                  </span>
                  <h3 className="text-3xl font-bold font-serif text-foreground mt-1">
                    {service.title}
                  </h3>
                </div>
                <div className="pl-16">
                  <p className="text-lg leading-loose text-muted-foreground text-justify mb-8">
                    {service.description}
                  </p>
                  <Button
                    variant="accent"
                    href={`/contact?service=${service.id}`}
                  >
                    Contactez-nous
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
