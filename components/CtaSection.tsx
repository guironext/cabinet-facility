"use client";

import React from "react";
import { Button } from "./ui/Button";
import { MapPin, Phone, ArrowRight, Mail } from "lucide-react";
import { motion } from "framer-motion";

const CtaSection = () => {
  return (
    <section className="relative isolate overflow-hidden bg-slate-950 py-16 sm:py-24 lg:py-32">
      {/* Background decoration */}
      <div
        className="absolute left-1/2 top-0 -z-10 -translate-x-1/2 blur-3xl xl:-top-6"
        aria-hidden="true"
      >
        <div
          className="aspect-1155/678 w-288.75 bg-linear-to-tr from-accent to-secondary opacity-30"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-xl lg:max-w-lg"
          >
            <h2 className="text-3xl font-bold font-serif tracking-tight text-white sm:text-4xl">
              Besoin d'un accompagnement{" "}
              <span className="text-accent">sur mesure</span> ?
            </h2>
            <p className="mt-4 text-lg leading-8 text-gray-300">
              Chaque situation est unique. Contactez-nous dès aujourd'hui pour
              bénéficier d'une consultation personnalisée. Nos experts sont à
              votre écoute pour défendre vos intérêts et trouver la solution
              adaptée.
            </p>
            <div className="mt-8 flex max-w-md gap-x-4">
              <Button
                variant="accent"
                size="lg"
                href="/contact"
                className="group"
              >
                Nous Contacter
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:pt-2"
          >
            <div className="flex flex-col items-start rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 transition-colors hover:bg-white/10">
              <div className="rounded-lg bg-accent/10 p-3 ring-1 ring-accent/20">
                <MapPin className="h-6 w-6 text-accent" aria-hidden="true" />
              </div>
              <dt className="mt-4 font-semibold text-white">Nos Bureaux</dt>
              <dd className="mt-2 leading-7 text-gray-400">
                123 Avenue de la Justice
                <br />
                Conakry, Guinée
              </dd>
            </div>

            <div className="flex flex-col items-start rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 transition-colors hover:bg-white/10">
              <div className="rounded-lg bg-accent/10 p-3 ring-1 ring-accent/20">
                <Phone className="h-6 w-6 text-accent" aria-hidden="true" />
              </div>
              <dt className="mt-4 font-semibold text-white">Appelez-nous</dt>
              <dd className="mt-2 leading-7 text-gray-400">
                <a
                  href="tel:+224123456789"
                  className="hover:text-white transition-colors"
                >
                  +224 123 456 789
                </a>
                <br />
                Lun-Ven 9h-18h
              </dd>
            </div>
          </motion.dl>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
