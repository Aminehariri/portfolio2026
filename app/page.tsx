import Header from '@/app/components/header'
import {profile} from '@/app/db'
import About from './components/about';
import Skils from './components/skils';
import Realisation from './components/realisation';
import Avis from './components/avis';
import HowToWork from './components/howToWork';
import Footer from './components/footer';


/* ---------- Content (from the CV) ---------- */














function Tag({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span className={`rounded-full border px-3 py-1 text-xs ${dark ? "border-neutral-700 bg-neutral-800 text-neutral-200" : "border-neutral-200 bg-white text-neutral-700"}`}>
      {/* <Header/> */}
      {children}
    </span>
  );
}

function Icon({ d, className = "h-5 w-5" }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={d} />
    </svg>
  );
}



/* ---------- Page ---------- */

export default function Home() {
  const yearsExp = new Date().getFullYear() - 2022;

  return (
    <main className=" bg-[#F2EEE8]">
      {/* Nav */}
      
      <Header />
      <About/>
      <Skils/>
      <Realisation/>  
      <HowToWork/>
      <Avis/>
      <Footer/>
      
      
    </main>
  );
}
