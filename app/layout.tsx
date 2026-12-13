import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-serif-it" });

export const metadata: Metadata = {
  title: "Amine Hariri — Développeur Web Front-End",
  description:
    "Portfolio d'Amine Hariri, développeur web full-stack basé à Casablanca. Découvrez mes projets, compétences et expériences dans le développement web.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${serif.variable}`}>
      <body className="font-sans antialiased ">
        {children}
      </body>
    </html>
  );
}
