import Link from "next/link";
import { Button } from "@/components/ui/Button";
import Image from "next/image";

export const metadata = {
  title: "À Propos | Cabinet Facility",
  description: "En savoir plus sur notre cabinet et nos valeurs.",
};

export default function AboutPage() {
  return (
    <div className="bg-white dark:bg-slate-950">
      <main className="isolate">
        {/* Mission Section */}
        <div className="relative isolate -z-10 overflow-hidden bg-linear-to-b from-primary/20 pt-14">
          <div className="mx-auto max-w-7xl px-6 py-32 sm:py-40 lg:px-8">
            <div className="mx-auto max-w-2xl lg:mx-0 lg:grid lg:max-w-none lg:grid-cols-2 lg:gap-x-16 lg:gap-y-6 xl:grid-cols-1 xl:grid-rows-1 xl:gap-x-8">
              <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-primary sm:text-6xl font-serif lg:col-span-2 xl:col-auto">
                Notre Mission : Vous Accompagner vers la Réussite
              </h1>
              <div className="mt-6 max-w-xl lg:mt-0 xl:col-end-1 xl:row-start-1">
                <p className="text-lg leading-8 text-gray-600 dark:text-gray-300">
                  Cabinet Facility est né d'une volonté simple : offrir un
                  accompagnement global et expert à nos clients, qu'ils soient
                  particuliers ou professionnels. Nous croyons en une approche
                  humaine du droit et de l'administration, où chaque problème
                  trouve sa solution grâce à l'écoute et à l'expertise.
                </p>
              </div>
              <Image
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1587&q=80"
                alt=""
                width={2432}
                height={1442}
                className="mt-10 aspect-6/5 w-full max-w-lg rounded-2xl object-cover sm:mt-16 lg:mt-0 lg:max-w-none xl:row-span-2 xl:row-end-2 xl:mt-36"
              />
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-linear-to-t from-white dark:from-slate-950 sm:h-32" />
        </div>

        {/* Values Section */}
        <div className="mx-auto mt-32 max-w-7xl px-6 sm:mt-40 lg:px-8">
          <div className="mx-auto max-w-2xl lg:mx-0">
            <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl font-serif">
              Nos Valeurs
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
              L'excellence, l'intégrité et la proximité sont au cœur de chacune
              de nos actions.
            </p>
          </div>
          <dl className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 text-base leading-7 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            {[
              {
                name: "Excellence",
                description:
                  "Nous visons la perfection dans chaque dossier, chaque conseil et chaque accompagnement.",
              },
              {
                name: "Confidentialité",
                description:
                  "Le secret professionnel est absolu. Vos informations sont en sécurité avec nous.",
              },
              {
                name: "Proximité",
                description:
                  "Nous sommes à vos côtés à chaque étape, disponibles et réactifs.",
              },
            ].map((value) => (
              <div key={value.name}>
                <dt className="font-semibold text-primary dark:text-white">
                  {value.name}
                </dt>
                <dd className="mt-1 text-gray-600 dark:text-gray-400">
                  {value.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* CTA */}
        <div className="relative isolate -z-10 mt-32 sm:mt-40 overflow-hidden bg-primary py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl font-serif">
              Prêt à collaborer ?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-300">
              Contactez-nous pour discuter de vos besoins.
            </p>
            <div className="mt-10 flex justify-center gap-x-6">
              <Button href="/contact" variant="accent">
                Contactez-nous
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
