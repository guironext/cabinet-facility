"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Phone, Mail, MapPin, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";

const navigation = [
  { name: "Accueil", href: "/" },
  { name: "Services", href: "/services" },
  { name: "À Propos", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  return (
    <>
      <motion.header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-white/90 dark:bg-slate-950/90 backdrop-blur-md shadow-sm py-2"
            : "bg-transparent py-4",
        )}
        initial={{ y: 0 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Top Bar - Hidden on Scroll */}
        <motion.div
          className={cn(
            "hidden lg:flex items-center justify-between px-6 lg:px-8 max-w-7xl mx-auto mb-4 text-sm text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-800 pb-2",
            scrolled && "hidden",
          )}
          initial={{ opacity: 1, height: "auto" }}
          animate={{
            opacity: scrolled ? 0 : 1,
            height: scrolled ? 0 : "auto",
            marginBottom: scrolled ? 0 : "1rem",
          }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center gap-6">
            <a
              href="tel:+224123456789"
              className="flex items-center gap-2 hover:text-accent transition-colors"
            >
              <Phone className="h-4 w-4 text-accent" />
              <span>
                (+225) 27 21 52 01 52 / 07 48 58 91 00 / 05 55 57 52 51
              </span>
            </a>
            <a
              href="mailto:contact@cabinetfacility.com"
              className="flex items-center gap-2 hover:text-accent transition-colors"
            >
              <Mail className="h-4 w-4 text-accent" />
              <span>cabinetfacility.judiciaire@gmail.com</span>
            </a>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-accent" />
            <span>Résidence de Grand-Bassam, Bld HKB</span>
          </div>
        </motion.div>

        <nav
          className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8"
          aria-label="Global"
        >
          <div className="flex lg:flex-1">
            <Link
              href="/"
              className="-m-1.5 p-1.5 flex items-center gap-2 group"
            >
              <div
                className={cn(
                  "relative transition-all duration-300",
                  scrolled ? "w-10 h-10" : "w-12 h-12",
                )}
              >
                <Image
                  src="/logo.jpg"
                  alt="Logo"
                  fill
                  className="object-contain "
                />
              </div>
              <div className="flex flex-col">
                <span
                  className={cn(
                    "font-bold font-serif text-primary dark:text-white transition-all duration-300",
                    scrolled ? "text-xl" : "text-2xl",
                  )}
                >
                  Cabinet Facility
                </span>
                {!scrolled && (
                  <span className="text-xs text-accent tracking-widest  font-medium">
                    Étude de Me Antoine Koua KOUA
                  </span>
                )}
              </div>
            </Link>
          </div>
          <div className="flex lg:hidden">
            <button
              type="button"
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700 dark:text-gray-200"
              onClick={() => setMobileMenuOpen(true)}
            >
              <span className="sr-only">Open main menu</span>
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="hidden lg:flex lg:gap-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="relative text-base font-medium leading-6 text-gray-900 dark:text-gray-100 hover:text-accent transition-colors group py-2"
              >
                {item.name}
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out" />
              </Link>
            ))}
          </div>
          <div className="hidden lg:flex lg:flex-1 lg:justify-end">
            <Link
              href="/contact"
              className={cn(
                "rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-black shadow-sm hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all duration-300",
                scrolled ? "py-2" : "py-2.5",
              )}
            >
              Prendre Rendez-vous
            </Link>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-50 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="fixed inset-0 bg-black/20 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            />

            <motion.div
              className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white dark:bg-slate-950 px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10 dark:ring-gray-100/10 shadow-xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
            >
              <div className="flex items-center justify-between">
                <Link
                  href="/"
                  className="-m-1.5 p-1.5 flex items-center gap-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="relative w-10 h-10">
                    <Image
                      src="/logo.jpg"
                      alt="Logo"
                      fill
                      className="object-contain "
                    />
                  </div>
                  <span className="text-xl font-bold font-serif text-primary dark:text-white">
                    Cabinet Facility
                  </span>
                </Link>
                <button
                  type="button"
                  className="-m-2.5 rounded-md p-2.5 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className="sr-only">Close menu</span>
                  <X className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>
              <div className="mt-8 flow-root">
                <div className="-my-6 divide-y divide-gray-500/10">
                  <div className="space-y-2 py-6">
                    {navigation.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-slate-800 hover:text-accent transition-all"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                  <div className="py-6 space-y-4">
                    <div className="flex flex-col gap-3 text-sm text-gray-500 dark:text-gray-400">
                      <a
                        href="tel:+224123456789"
                        className="flex items-center gap-2 hover:text-accent"
                      >
                        <Phone className="h-4 w-4" />
                        <span>
                           (+225) 27 21 52 01 52 / 07 48 58 91 00 / 05 55 57 52 51
                        </span>
                      </a>
                      <a
                        href="mailto:contact@cabinetfacility.com"
                        className="flex items-center gap-2 hover:text-accent"
                      >
                        <Mail className="h-4 w-4" />
                        <span>
                          cabinetfacility.judiciaire@gmail.com
                        </span>
                      </a>
                    </div>
                    <Link
                      href="/contact"
                      className="w-full block text-center rounded-full bg-primary px-3 py-2.5 text-base font-semibold leading-7 text-black hover:bg-primary/90 transition-colors shadow-sm"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Prendre Rendez-vous
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
