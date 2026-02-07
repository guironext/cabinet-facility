"use client";

import { Button } from "@/components/ui/Button";
import { services } from "@/lib/data";
import { Mail, MapPin, Phone } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function ContactForm() {
  const searchParams = useSearchParams();
  const selectedService = searchParams.get("service");

  return (
    <form className="mx-auto mt-16 max-w-xl sm:mt-20">
      <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="first-name"
            className="block text-sm font-semibold leading-6 text-foreground"
          >
            Prénom
          </label>
          <div className="mt-2.5">
            <input
              type="text"
              name="first-name"
              id="first-name"
              autoComplete="given-name"
              className="block w-full rounded-md border-0 px-3.5 py-2 text-foreground shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-accent sm:text-sm sm:leading-6 bg-white dark:bg-white/5"
            />
          </div>
        </div>
        <div>
          <label
            htmlFor="last-name"
            className="block text-sm font-semibold leading-6 text-foreground"
          >
            Nom
          </label>
          <div className="mt-2.5">
            <input
              type="text"
              name="last-name"
              id="last-name"
              autoComplete="family-name"
              className="block w-full rounded-md border-0 px-3.5 py-2 text-foreground shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-accent sm:text-sm sm:leading-6 bg-white dark:bg-white/5"
            />
          </div>
        </div>
        <div className="sm:col-span-2">
          <label
            htmlFor="email"
            className="block text-sm font-semibold leading-6 text-foreground"
          >
            Email
          </label>
          <div className="mt-2.5">
            <input
              type="email"
              name="email"
              id="email"
              autoComplete="email"
              className="block w-full rounded-md border-0 px-3.5 py-2 text-foreground shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-accent sm:text-sm sm:leading-6 bg-white dark:bg-white/5"
            />
          </div>
        </div>
        <div className="sm:col-span-2">
          <label
            htmlFor="service"
            className="block text-sm font-semibold leading-6 text-foreground"
          >
            Service concerné
          </label>
          <div className="mt-2.5">
            <select
              id="service"
              name="service"
              defaultValue={selectedService || ""}
              className="block w-full rounded-md border-0 px-3.5 py-2 text-foreground shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-accent sm:text-sm sm:leading-6 bg-white dark:bg-white/5"
            >
              <option value="">Sélectionnez un service</option>
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="sm:col-span-2">
          <label
            htmlFor="message"
            className="block text-sm font-semibold leading-6 text-foreground"
          >
            Message
          </label>
          <div className="mt-2.5">
            <textarea
              name="message"
              id="message"
              rows={4}
              className="block w-full rounded-md border-0 px-3.5 py-2 text-foreground shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-accent sm:text-sm sm:leading-6 bg-white dark:bg-white/5"
              defaultValue={""}
            />
          </div>
        </div>
      </div>
      <div className="mt-10">
        <Button type="submit" className="w-full" variant="primary">
          Envoyer le message
        </Button>
      </div>
    </form>
  );
}

export default function ContactPage() {
  return (
    <div className="isolate bg-background px-6 py-24 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold font-serif tracking-tight text-primary sm:text-4xl">
          Contactez-nous
        </h2>
        <p className="mt-2 text-lg leading-8 text-muted-foreground">
          Une question ? Un besoin spécifique ? Notre équipe est à votre
          disposition.
        </p>
      </div>
      <Suspense fallback={<div>Loading form...</div>}>
        <ContactForm />
      </Suspense>
    </div>
  );
}
