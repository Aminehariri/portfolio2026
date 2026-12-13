import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import ScrollStack, { ScrollStackItem } from "./animations/imgSlide";
import p1 from "@/app/images/p1.png"
import p2 from "@/app/images/p2.png"
import p3 from "@/app/images/p3.png"
import p4 from "@/app/images/p4.png"
import p5 from "@/app/images/p5.png"
import p6 from "@/app/images/p6.png"

const projects = [
  {
    image: p2,
    name: "Skiss agency",
    slug: "skiss",
    link: "https://www.skiss.fr/",
    description:
      "Un site vitrine pour une agence parisienne de photographie et de production audiovisuelle, qui met en avant son univers visuel et ses réalisations.",
    year: "2024",
    category: "Photographie & production audiovisuelle",
  },
  {
    image: p4,
    name: "BABI Architectes",
    link: "https://www.babi-architectes.fr/",
    description:
    "Un cabinet d’architecture parisien qui présente ses projets et sa démarche à travers une identité graphique affirmée.",
    year: "2025",
    category: "Cabinet d’architecture",
  },
  {
    image: p1,
    name: "tagify.ma",
    slug: "tagify.ma",
    link: "https://www.tagify.ma",
    description:
      "Une plateforme marocaine qui permet de créer son profil en ligne et de partager ses informations de contact en quelques clics.",
    year: "2024",
    category: "Plateforme de profils en ligne",
  },
  {
    image: p3,
    name: "ION & FILS",
    link: "https://www.if-renovation.fr/",
    description:
      "Une présentation claire des services de rénovation intérieure à Paris, à l’image du soin apporté à chaque chantier.",
    year: null,
    category: "Rénovation intérieure",
  },
  {
    image: p6,
    name: "Anne Lemaitre",
    link: "https://www.reiki-anne.fr/",
    description:
      "Le site d’une praticienne de Reiki Usui et Karuna à Paris, qui propose des soins énergétiques pour favoriser le bien-être et l’équilibre intérieur.",
    year: "2025",
    category: "Reiki Usui et Karuna",
  },
  {
    image: p5,
    name: "Jardi Paysage",
    link: "https://www.jardipaysage.fr/",
    description:
      "Des aménagements de jardins, de piscines et d’espaces extérieurs autour d’Oudeuil, réalisés par une entreprise paysagiste active depuis 1995.",
    year: null,
    category: "Paysagisme",
  },
];

function Realisation() {
  return (
    <section id='projet' className="py-16 md:px-5 bg-[#F1EBE0] max-w-7xl mx-auto px-12 sm:px-6 max-md:p-6">
      {/* Section header */}
      <div className="mb-10 flex justify-between border-[#151311]/20 pt-5">
        <h2 className="text-3xl sm:text-5xl font-semibold text-[#151311]">
          Mes Réalisations
          <p className="mt-4 font-medium max-w-2xl text-base text-[#696157] sm:text-lg">
    Voici un petit aperçu de mes projets. Chaque projet est unique.
    
      
  </p>
  <p className="mt-4 max-w-2xl font-medium  text-base text-[#696157] sm:text-lg">Contactez-moi
    pour en discuter en détail et parler de votre projet.</p>
        </h2>

      </div>

      {/* Projects grid */}
      <div className="grid grid-cols-1 gap-x-9 gap-y-14 sm:gap-y-20 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.link}>
            <Link
              target="_blank"
              href={project.link}
              aria-label={`Voir le projet ${project.name}`}
              className="group block rounded-[2rem] focus-visible:outline-2 focus-visible:outline-offset-8"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-[#e8e1d3] sm:aspect-[16/11]">
                {/* Blurred copy of the same image in the background */}
                <Image
                  src={project.image}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(max-width: 767px) 100vw, 50vw"
                  className="scale-125 object-cover opacity-80 blur-2xl"
                />

                {/* Sharp image, centered, with its own rounded corners */}
                <div className="absolute inset-0 flex items-center justify-center p-8 sm:p-12">
                  <Image
                    src={project.image}
                    alt={`Aperçu du site ${project.name}`}
                    sizes="(max-width: 767px) 100vw, 50vw"
                    className="h-auto max-h-full w-auto max-w-full rounded-2xl object-contain shadow-xl transition-transform duration-500 group-hover:scale-[1.025]"
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                <span className="absolute bottom-5 left-5 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#1e1b17]">
                  Voir le projet
                </span>

                <span className="absolute bottom-5 right-5 flex size-10 items-center justify-center rounded-full bg-white text-[#1e1b17] transition-transform duration-300 group-hover:rotate-45">
                  <FaArrowUpRightFromSquare
                    aria-hidden="true"
                    className="size-4"
                  />
                </span>
              </div>

              <div className="flex items-start justify-between gap-5 pt-6">
                <div>
                  <h3 className="text-2xl text-[#151311] sm:text-3xl">
                    {project.name}
                  </h3>

                  <p className="mt-2 text-base text-[#696157]">
                    {project.description}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm text-[#696157]">
                Site client · {project.category}
              </p>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Realisation;
