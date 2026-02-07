import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google"; // Using Playfair for headings
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";


const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cabinet Facility",
  description:
    "Votre partenaire juridique de confiance pour l'accompagnement, le conseil et la gestion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${inter.variable} ${playfair.variable} antialiased flex flex-col min-h-screen`}
      >
        <Header />
        <main className="grow pt-20">{children}</main>{" "}
        {/* pt-20 to account for fixed header */}
        <Footer />
      </body>
    </html>
  );
}
