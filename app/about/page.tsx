"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/Button";

export default function AboutPage() {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-primary py-24 sm:py-32">
        <div className="absolute inset-0 -z-10 bg-black/50" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-bold tracking-tight text-white sm:text-6xl font-serif"
          >
            CABINET FACILITY
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-xl leading-8 text-gray-300 max-w-2xl mx-auto"
          >
            Étude de Me Antoine Koua KOUA
            <br />
            <span className="text-accent font-semibold">
              Agent d’Affaires Judiciaires
            </span>
          </motion.p>
        </div>
        <Image
          src="/juridique1.jpg"
          alt="Cabinet Facility Bureau"
          fill
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          priority
        />
      </section>

      {/* Presentation Section */}
      <section className="py-24 sm:py-32 overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-y-16 gap-x-8 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/5] w-full max-w-md rounded-2xl bg-gray-100 overflow-hidden shadow-xl mx-auto lg:mx-0">
                <Image
                  src="/conseiller-juridique-discute-loi-du-concept-justice-legale_1016675-8158.avif"
                  alt="Me Antoine Koua KOUA"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 h-64 w-64 rounded-full bg-accent/10 blur-3xl -z-10" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl font-serif mb-6">
                Une Expertise Juridique Reconnue
              </h2>
              <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
                <p>
                  Le <strong>CABINET FACILITY</strong>, dirigé par{" "}
                  <strong>Me Antoine Koua KOUA</strong>, est une étude de
                  référence dans le domaine des affaires judiciaires et du
                  conseil juridique. Fort d'une solide expérience et d'une
                  réputation d'intégrité, notre cabinet s'engage à défendre les
                  intérêts de ses clients avec rigueur et dévouement.
                </p>
                <p>
                  Nous comprenons que chaque situation juridique est unique.
                  C'est pourquoi nous privilégions une approche personnalisée,
                  basée sur l'écoute attentive et une analyse approfondie de
                  chaque dossier. Notre objectif est de vous apporter des
                  solutions juridiques claires, pragmatiques et efficaces.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Profession Section */}
      <section className="bg-secondary/20 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl font-serif">
              La Profession d'Agent d’Affaires Judiciaires
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              Un partenaire stratégique au service de vos droits et de vos
              intérêts.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-y-16 gap-x-8 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:order-2 relative"
            >
              <div className="aspect-video w-full rounded-2xl bg-gray-100 overflow-hidden shadow-xl">
                <Image
                  src="/law-consulting-agreements-contracts-african-600nw-2294583265.webp"
                  alt="Collaboration juridique"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -top-6 -left-6 h-64 w-64 rounded-full bg-primary/5 blur-3xl -z-10" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:order-1"
            >
              <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
                <p>
                  L'<strong>Agent d’Affaires Judiciaires</strong> est un
                  professionnel du droit mandaté pour agir au nom et pour le
                  compte d'autrui dans la gestion de ses affaires contentieuses
                  ou non contentieuses. Véritable trait d'union entre le
                  justiciable et l'appareil judiciaire, il joue un rôle crucial
                  de conseiller, de négociateur et de représentant.
                </p>
                <ul className="list-disc pl-6 space-y-2 marker:text-accent">
                  <li>
                    <strong>Représentation :</strong> Il représente ses clients
                    devant les administrations et certaines juridictions,
                    portant leur voix et défendant leurs droits.
                  </li>
                  <li>
                    <strong>Négociation :</strong> Expert en résolution amiable,
                    il œuvre pour trouver des accords transactionnels
                    avantageux, évitant ainsi les aléas et les coûts des
                    procédures longues.
                  </li>
                  <li>
                    <strong>Conseil :</strong> Il éclaire ses clients sur la
                    faisabilité de leurs projets juridiques, les risques
                    encourus et les meilleures stratégies à adopter.
                  </li>
                  <li>
                    <strong>Recouvrement :</strong> Il assure le recouvrement de
                    créances avec une efficacité redoutable, utilisant tous les
                    leviers légaux à sa disposition.
                  </li>
                </ul>
                <p>
                  En choisissant Me Antoine Koua KOUA, vous choisissez un Agent
                  d'Affaires Judiciaires qui allie maîtrise technique, éthique
                  irréprochable et combativité au service de votre cause.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values/Methodology Section */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-3 gap-x-8">
            {[
              {
                title: "Rigueur & Compétence",
                desc: "Chaque dossier est traité avec le plus haut niveau d'exigence professionnelle et une veille juridique constante.",
                icon: "⚖️",
              },
              {
                title: "Écoute & Proximité",
                desc: "Nous plaçons l'humain au cœur de notre démarche, assurant une disponibilité et une compréhension totale de vos enjeux.",
                icon: "🤝",
              },
              {
                title: "Transparence & Éthique",
                desc: "Nous garantissons une totale transparence sur nos honoraires et nos actions, dans le strict respect de la déontologie.",
                icon: "🛡️",
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col items-center text-center p-8 rounded-2xl bg-secondary/10 hover:bg-secondary/20 transition-colors"
              >
                <span className="text-4xl mb-4">{item.icon}</span>
                <h3 className="text-xl font-bold font-serif text-primary mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative isolate overflow-hidden bg-slate-950 py-24 sm:py-32">
        <Image
          src="/successful mediation.webp"
          alt="Succès"
          fill
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-10 mix-blend-overlay"
        />
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl font-serif">
            Confiez vos affaires à un expert
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-300">
            Prenez rendez-vous avec Me Antoine Koua KOUA pour une consultation
            personnalisée.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button href="/contact" variant="accent" size="lg">
              Contactez le Cabinet
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
