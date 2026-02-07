"use client";

import { Button } from "@/components/ui/Button";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";

export function Hero() {
  const [currentServiceIndex, setCurrentServiceIndex] = useState(0);

  const services = [
    {
      title: "Recouvrement amiable de créances",
      image: "/recouvrement-creances-1.jpg",
      comment:
        "Solutions efficaces pour récupérer vos impayés tout en préservant la relation client.",
    },
    {
      title: "Administration de biens meubles",
      image:
        "/AdobeStock_Responsable-de-la-transaction-immobiliere-scaled.webp",
      comment: "Gestion rigoureuse et optimisée de votre patrimoine mobilier.",
    },
    {
      title: "Représentation des parties dans les procédures de médiation",
      image: "/successful mediation.webp",
      comment: "Accompagnement expert pour résoudre les conflits à l'amiable.",
    },
    {
      title: "Généalogie successorale",
      image: "/juridique1.jpg",
      comment:
        "Recherche d'héritiers et sécurisation de la dévolution successorale.",
    },
    {
      title: "Création de structures juridiques",
      image: "/domiciliation-entreprise.jpg",
      comment:
        "Conseil et accompagnement pour choisir la structure adaptée à votre projet.",
    },
    {
      title: "Formation professionnelle et accompagnement juridique",
      image:
        "/Formation-Referent-Alerte-Ethique-Maitrisez-la-gestion-des-dispositifs-de-signalement.png",
      comment:
        "Développement des compétences et sécurisation juridique de votre activité.",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentServiceIndex((prevIndex) => (prevIndex + 1) % services.length);
    }, 5000); // Change service every 5 seconds

    return () => clearInterval(interval);
  }, [services.length]);

  const currentService = services[currentServiceIndex];

  return (
    <section className="relative overflow-hidden bg-primary px-6 py-16 sm:px-12 lg:px-24 lg:py-24">
      {/* Background decoration (optional, subtle) */}
      <div className="absolute inset-0 z-0 ">
        <div className="absolute inset-0 bg-black bg-cover bg-center mix-blend-overlay" />
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left Column: Text */}
          <div className="text-center lg:text-left min-h-[400px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentServiceIndex}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.5 }}
              >
                <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl font-serif leading-tight">
                  {currentService.title}
                </h1>

                {/* Commentaire pour chaque service */}
                <p className="mb-10 text-lg leading-8 text-gray-300 sm:text-xl">
                  {currentService.comment}
                </p>

                <div className="flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
                  <Button size="lg" variant="accent" href="/contact">
                    Prendre Rendez-vous
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="text-white border-white hover:bg-white/10"
                    href="/services"
                  >
                    Découvrir nos Services
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Indicators */}
            <div className="mt-8 flex justify-center gap-3 lg:justify-start">
              {services.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentServiceIndex(index)}
                  className={`h-3 w-3 rounded-full transition-all duration-300 ${
                    index === currentServiceIndex
                      ? "bg-accent w-8"
                      : "bg-white/30 hover:bg-white/50"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Right Column: Image */}
          <div className="relative hidden lg:block h-[600px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentServiceIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <div className="relative h-full w-full overflow-hidden rounded-2xl shadow-2xl border-4 border-white/10">
                  <Image
                    src={currentService.image}
                    alt={currentService.title}
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  {/* <div className="absolute inset-0 bg-linear-to-t from-primary/60 to-transparent" /> */}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Decoration circle */}
            <div className="absolute -bottom-10 -right-10 -z-10 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
            <div className="absolute -top-10 -left-10 -z-10 h-64 w-64 rounded-full bg-secondary/20 blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
