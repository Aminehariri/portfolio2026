import React from 'react'
import {profile} from '@/app/db'
import { IoIosCall } from "react-icons/io";
import { LuFileText } from "react-icons/lu";
import { FaLinkedinIn } from "react-icons/fa";

export default function footer() {
    const yearsExp = new Date().getFullYear() - 2022;

  return (
    <>
       {/* Contact */}
        <section id="contact" className="py-16 md:px-5 bg-[#F1EBE0] text-[#f1ebe099] max-w-7xl mx-auto px-12 sm:px-6 max-md:p-6">
            <div className="rounded-[28px] sm:rounded-[36px] bg-[#2A2521] text-[#f1ebe099] overflow-hidden px-6 pt-10 pb-10 sm:px-10 sm:pt-14 sm:pb-14">
              <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
                <h2 className="text-gray-200 text-3xl font-medium leading-tight tracking-tight sm:text-5xl">
                  La suite secrit avec vous <br />
                  <br />
                </h2>
              </div>
              <p className="mt-6 max-w-xl text-[#f1ebe099]">
                Ouvert aux nouvelles opportunités : un poste, une mission freelance ou simplement une question&nbsp;? Écrivez-moi,
                
              </p>
              
              <div className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
  <a
    href={`tel:${profile.phoneIntl}`}
    className="group inline-flex w-fit items-center gap-3 rounded-full bg-[#F1EBE0] py-1.5 pl-5 pr-1.5 text-xs sm:text-sm font-semibold text-[#151311] shadow-lg shadow-black/20 transition-colors duration-300 hover:bg-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
  >
    <span>{profile.phone}</span>

    <span className="flex size-8 items-center justify-center overflow-hidden rounded-full bg-[#151311] text-white">
      <IoIosCall className="size-3.5 transition-transform duration-300 group-hover:scale-110" />
    </span>
  </a>

  <a
    href={profile.linkedin}
    target="_blank"
    rel="noopener noreferrer"
    className="group inline-flex w-fit items-center gap-3 rounded-full bg-[#F1EBE0] py-1.5 pl-5 pr-1.5 text-xs sm:text-sm font-semibold text-[#151311] shadow-lg shadow-black/20 transition-colors duration-300 hover:bg-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
  >
    <span>LinkedIn</span>

    <span className="flex size-8 items-center justify-center overflow-hidden rounded-full bg-[#151311] text-white">
      <FaLinkedinIn className="size-3.5 transition-transform duration-300 group-hover:scale-110" />
    </span>
  </a>

  <a
    href='CV-Amine-Hariri.pdf'
    target="_blank"
    rel="noopener noreferrer"
    className="group inline-flex w-fit items-center gap-3 rounded-full bg-[#F1EBE0] py-1.5 pl-5 pr-1.5 text-xs sm:text-sm font-semibold text-[#151311] shadow-lg shadow-black/20 transition-colors duration-300 hover:bg-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
  >
    <span>Voir mon CV</span>

    <span className="flex size-8 items-center justify-center overflow-hidden rounded-full bg-[#151311] text-white">
      <LuFileText className="size-3.5 transition-transform duration-300 group-hover:scale-110" />
    </span>
  </a>
</div>
        <footer className="text-[#f1ebe099] flex flex-col mt-5 border-t border-[#ffffff49] items-center justify-between gap-2 px-6 py-8 text-sm sm:flex-row">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Version beta </span>
        </footer>
            </div>
        </section>

    </>
  )
}
