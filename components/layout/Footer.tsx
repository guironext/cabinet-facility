import Link from "next/link";
import Image from "next/image";
import {
  Facebook,
  Twitter,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Instagram,
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="bg-slate-950 text-white border-t border-white/10"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        Pied de page
      </h2>
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-16 sm:pt-24 lg:px-8 lg:pt-32">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          {/* Brand Column */}
          <div className="space-y-8">
            <Link href="/" className="inline-block">
              <span className="sr-only">Cabinet Facility</span>
              <div className="relative h-20 w-auto min-w-[150px] bg-white rounded-md p-2">
                <Image
                  src="/logo.jpg"
                  alt="Cabinet Facility Logo"
                  width={180}
                  height={80}
                  className="object-contain h-full w-full"
                  priority
                />
              </div>
            </Link>
            <p className="text-sm leading-6 text-gray-300 max-w-xs">
              Votre partenaire de confiance pour tous vos besoins juridiques,
              administratifs et immobiliers. Une expertise pluridisciplinaire à
              votre service.
            </p>
            <div className="flex space-x-6">
              <Link
                href="#"
                className="text-gray-400 hover:text-accent transition-colors"
              >
                <span className="sr-only">Facebook</span>
                <Facebook className="h-6 w-6" aria-hidden="true" />
              </Link>
              <Link
                href="#"
                className="text-gray-400 hover:text-accent transition-colors"
              >
                <span className="sr-only">LinkedIn</span>
                <Linkedin className="h-6 w-6" aria-hidden="true" />
              </Link>
              <Link
                href="#"
                className="text-gray-400 hover:text-accent transition-colors"
              >
                <span className="sr-only">Twitter</span>
                <Twitter className="h-6 w-6" aria-hidden="true" />
              </Link>
              <Link
                href="#"
                className="text-gray-400 hover:text-accent transition-colors"
              >
                <span className="sr-only">Instagram</span>
                <Instagram className="h-6 w-6" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Links Columns */}
          <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold leading-6 text-white font-serif tracking-wider">
                  Expertises
                </h3>
                <ul role="list" className="mt-6 space-y-4">
                  <li>
                    <Link
                      href="/services#matrimonial"
                      className="text-sm leading-6 text-gray-300 hover:text-accent transition-colors"
                    >
                      Courtage Matrimonial
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/services#recouvrement"
                      className="text-sm leading-6 text-gray-300 hover:text-accent transition-colors"
                    >
                      Recouvrement
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/services#immobilier"
                      className="text-sm leading-6 text-gray-300 hover:text-accent transition-colors"
                    >
                      Immobilier
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/services#mediation"
                      className="text-sm leading-6 text-gray-300 hover:text-accent transition-colors"
                    >
                      Médiation
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold leading-6 text-white font-serif tracking-wider">
                  Cabinet
                </h3>
                <ul role="list" className="mt-6 space-y-4">
                  <li>
                    <Link
                      href="/about"
                      className="text-sm leading-6 text-gray-300 hover:text-accent transition-colors"
                    >
                      À Propos
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/services"
                      className="text-sm leading-6 text-gray-300 hover:text-accent transition-colors"
                    >
                      Nos Services
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      className="text-sm leading-6 text-gray-300 hover:text-accent transition-colors"
                    >
                      Nous Contacter
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/privacy"
                      className="text-sm leading-6 text-gray-300 hover:text-accent transition-colors"
                    >
                      Mentions Légales
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Contact Column */}
            <div className="md:grid md:grid-cols-1 md:gap-8">
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold leading-6 text-white font-serif tracking-wider">
                  Coordonnées
                </h3>
                <ul role="list" className="mt-6 space-y-6">
                  <li className="flex gap-x-3">
                    <MapPin
                      className="h-6 w-5 flex-none text-accent"
                      aria-hidden="true"
                    />
                    <span className="text-sm leading-6 text-gray-300">
                      123 Avenue de la Justice
                      <br />
                      Conakry, Guinée
                    </span>
                  </li>
                  <li className="flex gap-x-3">
                    <Phone
                      className="h-6 w-5 flex-none text-accent"
                      aria-hidden="true"
                    />
                    <a
                      href="tel:+224123456789"
                      className="text-sm leading-6 text-gray-300 hover:text-accent transition-colors"
                    >
                      +224 123 456 789
                    </a>
                  </li>
                  <li className="flex gap-x-3">
                    <Mail
                      className="h-6 w-5 flex-none text-accent"
                      aria-hidden="true"
                    />
                    <a
                      href="mailto:contact@cabinetfacility.com"
                      className="text-sm leading-6 text-gray-300 hover:text-accent transition-colors"
                    >
                      contact@cabinetfacility.com
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 border-t border-white/10 pt-8 sm:mt-20 lg:mt-24 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs leading-5 text-gray-400">
            &copy; {currentYear} Cabinet Facility. Tous droits réservés.
          </p>
          <p className="text-xs leading-5 text-gray-500">
            Conçu avec excellence juridique.
          </p>
        </div>
      </div>
    </footer>
  );
}
