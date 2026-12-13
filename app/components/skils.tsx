
"use client";
import { useState } from "react";
// import { FaArrowUpRight } from "react-icons/fa6";

const services = [
  {
    title: "Web Design & UI/UX",
    features: [
      "Design web responsive",
      "Conception d'interfaces",
      "Expérience utilisateur",
      "Wireframes & prototypes",
    ],
    description:
      "Concevoir des expériences digitales intuitives et engageantes, en mettant l'accent sur l'ergonomie et l'accessibilité.",
  },
  {
    title: "Développement Full-Stack",
    features: [
      "Développement Front-end",
      "Développement Back-end",
      "Intégration d'API",
      "Gestion de bases de données",
    ],
    description:
      "Développer des applications web performantes et évolutives, de l'interface utilisateur jusqu'à la logique serveur.",
  },
  {
    title: "E-Commerce & Expériences Digitales",
    features: [
      "Sites e-commerce",
      "Intégration de paniers",
      "Intégration de paiements",
      "Optimisation des performances",
    ],
    description:
      "Créer des expériences d'achat en ligne fluides et intuitives qui accompagnent les entreprises dans leur croissance.",
  },
  {
    title: "Conception de Produits Digitaux",
    features: [
      "Stratégie produit",
      "Design d'interfaces",
      "Prototypage",
      "Systèmes de design",
    ],
    description:
      "Transformer des idées en produits digitaux fonctionnels grâce à une approche qui associe réflexion, design et technologie.",
  },
  {
    title: "Maintenance & Performance",
    features: [
      "Mises à jour & correctifs de bugs",
      "Optimisation de la vitesse",
      "Sécurité & sauvegardes",
      "Refonte et modernisation d'anciens projets",
    ],
    description:
      "Assurer la fiabilité et la performance de vos sites existants, pour qu'ils restent rapides, sécurisés et à jour dans le temps.",
  },
];

export default function Skills() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id='services' className="py-16 md:px-5 bg-[#F1EBE0] max-w-7xl mx-auto px-12 sm:px-6 max-md:p-6 ">
      <div className=" text-gray-300 rounded-[28px] sm:rounded-[36px] bg-[#2A2521]  overflow-hidden px-6 pt-10 pb-6 sm:px-10 sm:pt-14 sm:pb-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-8 sm:mb-10">
          <h2 className="font-display text-gray-300 text-3xl sm:text-5xl font-semibold">
            Mes Services
          </h2>

          {/* <div className="flex items-center gap-2 label-caps-dark">
            <span className="w-1.5 h-1.5 rounded-full " />
            <span>05 Services</span>
          </div> */}
        </div>

        {/* Services */}
        <div className="border-t border-white/10 grid ">
          {services.map((service, index) => {
            const isActive = activeIndex === index;

            return (
              <div
                key={service.title}
                className="border-b border-white/10"
              >
                {/* Service Header */}
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(isActive ? -1 : index)
                  }
                  aria-expanded={isActive}
                  className="w-full flex items-center justify-between gap-5 py-6 sm:py-8 text-left group"
                >
                  <div className="flex items-center gap-4 sm:gap-8 min-w-0">
                    <span
                      className={`text-xs font-medium shrink-0 transition-colors ${
                        isActive
                          ? "text-[var(--section-dark-text)]"
                          : "text-[var(--section-dark-text-muted)]"
                      }`}
                    >
                      ({String(index + 1).padStart(2, "0")})
                    </span>

                    <span
                      className={`text-lg sm:text-2xl font-medium transition-colors duration-300 ${
                        isActive
                          ? "text-[var(--section-dark-text)]"
                          : "text-[var(--section-dark-text-muted)] group-hover:text-[var(--section-dark-text)]"
                      }`}
                    >
                      {service.title}
                    </span>
                  </div>

                  {/* Arrow */}
                  <span
                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isActive
                        ? "bg-[var(--section-dark-text)] text-[var(--section-dark-bg)] rotate-90"
                        : "border border-[var(--section-dark-border)] text-[var(--section-dark-text-muted)] group-hover:text-[var(--section-dark-text)]"
                    }`}
                  >
                    +
                    {/* <FaArrowUpRight className="w-4 h-4" /> */}
                  </span>
                </button>

                {/* Animated Content */}
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${
                    isActive
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div
                      className={`pl-8 sm:pl-16 pb-7 sm:pb-9 transition-transform duration-500 ease-in-out ${
                        isActive
                          ? "translate-y-0"
                          : "-translate-y-3"
                      }`}
                    >
                      <p className="text-sm sm:text-base leading-relaxed text-[var(--section-dark-text-muted)] max-w-2xl mb-6">
                        {service.description}
                      </p>

                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 max-w-2xl">
                        {service.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-center gap-3 text-xs sm:text-sm "
                          >
                            <span className="pl-1">✔ </span>
                            <span className="w-1 h-1 rounded-full  shrink-0" />
                            
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
