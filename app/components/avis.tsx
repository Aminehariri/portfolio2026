"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Link from "next/link";
import "swiper/css";
import "swiper/css/pagination";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      "J’ai eu le plaisir de collaborer avec Amine chez Futur Digital sur des projets de développement web. j’ai particulièrement apprécié ses compétences techniques, son esprit d’initiative et sa capacité à apporter des idées pertinentes. Amine se distingue également par son leadership, son sens des responsabilités et son approche proactive face aux différents défis.",
    name: "Mohamed Sakkay",
    role: "Business Development & Digital Transformation",
    company: "Collègue chez Futur Digital",
  },
  {
    quote:
      "Amine se distingue par sa curiosité, sa capacité d’apprentissage et sa volonté constante de progresser. Son esprit d’équipe, son professionnalisme et sa détermination sont de réels atouts. Je le recommande vivement .",
    name: "Oussama BELAHCEN",
    role: "Software Engineer",
    company: "Collègue Freelance",
  },
  {
    quote:
      "Amine is a talented and dedicated Front-End Developer with strong technical skills and a keen eye for detail. He combines technical expertise with problem-solving abilities and a collaborative mindset. He is reliable, professional, and committed to delivering high-quality work. I would definitely recommend him as a valuable asset to any development team.",
    name: "Zineb Rahou",
    role: "Senior Frontend Developer",
    company: "Collègue chez Futur Digital",
  },
  {
    quote:
      "J'ai travaillé avec Amin sur un projet freelance et le résultat m'a ravi. Son code est propre, et il s'adapte à toutes les technologies. Sérieux, à l'écoute et agréable, je le recommande les yeux fermés !",
    name: "Mohamed Zaitoune",
    role: "Software developer",
    company: "Collègue Freelance",
  },
];

function Quote() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="lucide lucide-quote size-6 mb-5 sm:mb-6 text-[#b4ac9c]"
      aria-hidden="true"
    >
      <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"></path>
      <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"></path>
    </svg>
  );
}

export default function Avis() {
  return (
    <section className="py-16 md:px-5 bg-[#F1EBE0] max-w-7xl mx-auto px-12 sm:px-6 max-md:p-6">
      <div className="mb-10 sm:mb-12">
        <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[var(--text-main)]">
          Les avis de mes collègues
        </h2>
      </div>
      

      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={20}
        slidesPerView={1}
        speed={700}
        grabCursor
        
        // pagination={{ clickable: true }}
        autoplay={{
          delay: 4500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        rewind
        breakpoints={{
          768: { slidesPerView: 2, spaceBetween: 20 },
          1024: { slidesPerView: 3, spaceBetween: 24 },
        }}
        className="pb-12  "
      >
        {testimonials.map((t) => (
          <SwiperSlide key={t.name} className="h-auto">
            <figure className="group  flex h-full flex-col justify-between rounded-[24px] sm:rounded-[32px] bg-[#F8F5EF] border border-gray-300 p-6 sm:p-8 hover:border-gray-400 transition-colors duration-300 text-left">
              <div>
                <Quote />
                <p className="text-[15px] font-medium leading-snug tracking-tight">
                  “{t.quote}”
                </p>
              </div>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-[#696157]  transition-colors">
                <Link href='https://www.linkedin.com/in/amine-hariri-966485235/' target="_blank" className="flex items-center gap-1.5 text-xs font-semibold text-[#696157]  transition-colors hover:text-[#151311]">
                  <span>Lire la suite</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-right w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true">
                    <path d="M7 7h10v10"></path>
                    <path d="M7 17 17 7"></path>
                  </svg>
                </Link>
              </div>

              <figcaption className="mt-8 flex items-center gap-3 border-t border-gray-300 pt-5">
                <div
                  aria-hidden="true"
                  className="size-11 rounded-full bg-[#2A2521] text-white flex items-center justify-center font-display font-semibold text-base shrink-0 shadow-sm select-none"
                >
                  {t.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-md">
                    {t.name}
                  </p>
                  <p className="text-xs leading-snug text-[#696157] mt-0.5">
                    {t.role}
                  </p>
                  <p className="text-xs leading-snug text-[#696157]">
                    {t.company}
                  </p>
                </div>
              </figcaption>
            </figure>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

