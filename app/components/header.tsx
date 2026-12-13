"use client";

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import logo from '@/app/images/logo.png'
// import filetext from react-icons/fi
import { LuFileText, LuMenu, LuX } from "react-icons/lu";

import { FiFileText as FileText } from 'react-icons/fi'
import Grainient from '@/app/components/animations/bgAnimation'
// import Link

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#experience", label: "Expérience" },
  { href: "#projet", label: "Projets" },
  { href: "#competences", label: "Compétences" },
];

export default function Header  () {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu with the Escape key
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <section className="relative overflow-hidden">
        {/* header code */}
        <header className="relative overflow-hidden">

        {/* ===== Desktop header (hidden on mobile) ===== */}
        <nav className="fixed top-4 sm:top-12 left-0 right-0 z-50 px-4 sm:px-6 hidden md:flex justify-center pointer-events-none">
          <div className="pointer-events-auto w-full max-w-[46rem] bg-[#D3CCC4]/90 backdrop-blur-sm -border -border-white/40 -shadow-lg -shadow-black/5 rounded-full px-5 py-2.5 flex items-center justify-between transition-all">

          <Link rel="stylesheet" href="/" className="group flex items-center gap-2 font-display text-lg sm:text-xl font-bold tracking-tight text-[#2a2521] hover:opacity-80 transition-opacity"> 
          <Image src={logo} alt="Logo" width={50} height={50} className="w-5 h-5 sm:w-6 sm:h-6 object-contain transition-transform duration-300 group-hover:scale-105" />
          <span>Hariri.</span>
          </Link>

            <a href="#services" className="text-sm font-medium transition-colors text-[#544E47] hover:text-[#181614]">Services</a>
            <a href="#experience" className="text-sm font-medium transition-colors text-[#544E47] hover:text-[#181614]">Expérience</a>
            <a href="#projet" className="text-sm font-medium transition-colors text-[#544E47] hover:text-[#181614]">Projets</a>
            <a href="#competences" className="text-sm font-medium transition-colors text-[#544E47] hover:text-[#181614]">Compétences</a>
            <a href="#contact" className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold bg-[#2a2521] hover:bg-[#2a2521] cursor-pointer text-white px-4 sm:px-5 py-2 rounded-full transition-all group shadow-sm">Me contacter</a>
          
          </div>
        </nav>

        {/* ===== Mobile header (hidden on md and up) ===== */}
        {/* Tap-outside layer: closes the menu when you tap anywhere else */}
        {menuOpen && (
          <button
            type="button"
            aria-hidden="true"
            tabIndex={-1}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-40 cursor-default md:hidden"
          />
        )}

        <nav className="fixed top-4 left-0 right-0 z-50 flex justify-center px-3 pointer-events-none md:hidden">
          <div className="pointer-events-auto relative w-full max-w-[46rem]">

            {/* Pill: logo + burger button */}
            <div className="flex items-center justify-between rounded-full bg-[#D3CCC4]/90 py-1.5 pl-5 pr-1.5 backdrop-blur-sm">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="group flex items-center gap-2 font-display text-lg font-bold tracking-tight text-[#2a2521] transition-opacity hover:opacity-80"
              >
                <Image src={logo} alt="Logo" width={50} height={50} className="h-5 w-5 object-contain" />
                <span>Hariri.</span>
              </Link>

              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
                className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-[#2a2521] text-white transition-transform duration-200 active:scale-95"
              >
                {menuOpen ? (
                  <LuX aria-hidden="true" className="size-5" />
                ) : (
                  <LuMenu aria-hidden="true" className="size-5" />
                )}
              </button>
            </div>

            {/* Dropdown panel */}
            {menuOpen && (
              <div
                id="mobile-menu"
                className="absolute left-0 right-0 top-full mt-2 rounded-3xl bg-[#D3CCC4]/95 p-3 shadow-xl shadow-black/10 backdrop-blur-md"
              >
                <ul className="flex flex-col">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className="block rounded-2xl px-4 py-3.5 text-base font-medium text-[#2a2521] transition-colors hover:bg-black/5 active:bg-black/10"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="mt-2 block rounded-full bg-[#2a2521] px-5 py-3.5 text-center text-sm font-semibold text-white transition-opacity active:opacity-80"
                >
                  Me contacter
                </a>
              </div>
            )}
          </div>
        </nav>
          
        </header>
        {/* banner code */}
        <section className="relative px-3 pt-[90px] pb-4 sm:p-4 md:p-5 bg-[#F1EBE0]">
          


        <div className="relative w-full h-[calc(100svh-106px)] min-h-[540px] sm:h-[calc(100vh-2.5rem)] sm:min-h-[580px] max-h-[920px] rounded-[28px] sm:rounded-[36px] md:rounded-[40px] overflow-hidden text-white flex flex-col justify-end p-7 sm:p-12 md:p-16 border bbbg-[#151311 ]">

      {/* Animated Canvas Background */}
      <div className="absolute inset-0 z-10 pointer-events-none bgAnimation">
        {/* <div className="grainient-container w-full h-full">
          <canvas className="w-full h-full block" />
        </div> */}
        <div style={{ width: '100%', height: '600px', position: 'relative',zIndex: 9 }}>
          < Grainient
            colors={["#130500","#67471f","#130500","#422c0f","#201d19"]}
            angle={219}
            flow={1.1}
            silk={0.6}
            grainAmount={0.02}
            type="linear"
            bands={1}
            softness={1}
            scale={1}
            speed={3}
            grainSize={0.7}
            grainAnimated
            contrast={1.3}
            saturation={1.51}
            variation={0}
            interactive
            stir={1.6}
            clickSwirl
            intro
            lightMode={false}
          />
        </div>
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#2A2521] bg-gradient-to-t from-black/75 via-black/25 to-black/20 z-0 pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8 w-full">

        {/* Main Heading */}
        <h1 className="font-display text-3xl sm:text-6xl md:text-7xl lg:text-[5rem] font-bold text-white leading-[1.04] tracking-tight max-w-3xl">

          <span className="block">
            <span className="sr-only">
              Je développe des produits digitaux performants.
            </span>

            <span aria-hidden="true">
              <span className="block overflow-hidden">
                <span className="block">
                  Je développe
                </span>
              </span>

              <span className="block overflow-hidden">
                <span className="block">
                  des produits
                </span>
              </span>

              <span className="block overflow-hidden">
                <span className="block">
                  digitaux performants.
                </span>
              </span>
            </span>
          </span>
        </h1>

        {/* Right Content */}
        <div className="max-w-xs sm:max-w-sm text-left md:text-right space-y-2 pb-1">

          <div className="flex items-center gap-2 md:justify-end text-white/80 text-[11px] sm:text-xs font-semibold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-white/80 inline-block" />
            <span>AMINE HARIRI</span>
          </div>

          <p className="text-white/80 text-xs sm:text-sm leading-relaxed font-normal">
            Développeur web Full-Stack, je conçois et développe des applications web modernes, performantes et adaptées aux besoins des clients.
          </p>

          {/* Resume Button */}
          <div className="pt-3 flex md:justify-end">
            <a
              href="/Cv-amine-hariri.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-[#F1EBE0] py-1.5 pl-5 pr-1.5 text-xs sm:text-sm font-semibold text-[#151311] shadow-lg shadow-black/20 transition-colors duration-300 hover:bg-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <span>Voir mon CV</span>

              <span className="flex size-8 items-center justify-center overflow-hidden rounded-full bg-[#151311] text-[var(--section-dark-text)]">
                <LuFileText className="w-3.5 text-white h-3.5 transition-transform duration-300 group-hover:scale-110" />
              </span>
            </a>
          </div>

        </div>
      </div> 
    </div>
        </section>
        {/* <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Disponible
                </p> */}
    </section>
    
  )
}
