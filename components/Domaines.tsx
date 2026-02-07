"use client";

import React from "react";
import { services } from "@/lib/data";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

const Domaines = () => {
  return (
    <section className="relative overflow-hidden bg-secondary/30 py-24 px-6 sm:px-12 lg:px-24">
      {/* Background Blobs for specific aesthetic */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 h-72 w-72 rounded-full bg-accent/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold font-serif tracking-tight text-primary sm:text-4xl md:text-5xl"
          >
            Nos Domaines d'Intervention
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg leading-relaxed text-muted-foreground"
          >
            Découvrez une sélection de nos services phares conçus pour vous
            protéger et vous faire progresser.
          </motion.p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => (
            <motion.div key={service.id} variants={item} className="h-full">
              <ServiceCard
                title={service.title}
                description={service.description}
                icon={service.icon}
                href={`/services#${service.id}`}
                className="h-full hover:-translate-y-1 transition-transform duration-300"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Domaines;
