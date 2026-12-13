export default function HowToWork () {
  return (
    <section id='competences' className="py-16 md:px-5 bg-[#F1EBE0] max-w-7xl mx-auto px-12 sm:px-6 max-md:p-6">
      <div className="rounded-[28px] sm:rounded-[36px] bg-[#2A2521] text-[#f1ebe099] overflow-hidden px-6 pt-10 pb-10 sm:px-10 sm:pt-14 sm:pb-14">
      <div className="mb-10 sm:mb-12">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-gray-200">
            Ma façon de travailler
          </h2>
          {/* <div className="flex items-center gap-2 label-caps-dark text-[#f1ebe099]">
            <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
            <span>Processus</span>
          </div> */}
        </div>
        <p className="mt-6 max-w-3xl text-sm sm:text-base leading-relaxed text-[#f1ebe099] ">
          J&apos;allie design, développement et réflexion produit pour construire avec intention — de la compréhension du problème jusqu&apos;à la livraison et à l&apos;amélioration de l&apos;expérience finale.
        </p>
      </div>

      <ol className="md:grid md:grid-cols-3 md:gap-5">
        {/* 01 */}
        <li className="relative flex gap-5 pb-10 last:pb-0 md:block md:rounded-2xl md:bg-white/5 md:p-7 md:last:p-7">
          <span aria-hidden="true" className="absolute left-[21.5px] top-11 bottom-0 w-px bg-white/30 md:hidden"></span>
          <span aria-hidden="true" className="relative size-11 shrink-0 rounded-full bg-[#2A2521] md:mb-6 md:block">
            <span className="absolute inset-0 flex items-center justify-center rounded-full border border-white/30 text-white">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-compass size-4" aria-hidden="true">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"></path>
              </svg>
            </span>
          </span>
          <div className="min-w-0 pt-2 md:pt-0">
            <span className="text-xs font-medium text-[#f1ebe099]">01</span>
            <h3 className="mt-2 mb-3 text-lg sm:text-xl font-medium text-gray-200">Découvrir &amp; Définir</h3>
            <p className="text-sm sm:text-base leading-relaxed text-[#f1ebe099]">
              Comprendre l&apos;objectif, les utilisateurs et les vraies contraintes avant toute décision de design.
            </p>
            {/* <p className="mt-4 border-t border-white/30 pt-4 text-xs sm:text-sm leading-relaxed text-[#f1ebe099]">
              Sur Seeno : j&apos;ai cartographié le fonctionnement réel des petites entreprises, puis structuré le produit autour de trois modes d&apos;activité.
            </p> */}
          </div>
        </li>

        {/* 02 */}
        <li className="relative flex gap-5 pb-10 last:pb-0 md:block md:rounded-2xl md:bg-white/5 md:p-7 md:last:p-7">
          <span aria-hidden="true" className="absolute left-[21.5px] top-11 bottom-0 w-px bg-white/30 md:hidden"></span>
          <span aria-hidden="true" className="relative size-11 shrink-0 rounded-full bg-[#2A2521] md:mb-6 md:block">
            <span className="absolute inset-0 flex items-center justify-center rounded-full border border-white/30 text-white">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-pen-tool size-4" aria-hidden="true">
                <path d="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z"></path>
                <path d="m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18"></path>
                <path d="m2.3 2.3 7.286 7.286"></path>
                <circle cx="11" cy="11" r="2"></circle>
              </svg>
            </span>
          </span>
          <div className="min-w-0 pt-2 md:pt-0">
            <span className="text-xs font-medium text-[#f1ebe099]">02</span>
            <h3 className="mt-2 mb-3 text-lg sm:text-xl font-medium text-gray-200">Concevoir &amp; Construire</h3>
            <p className="text-sm sm:text-base leading-relaxed text-[#f1ebe099]  ">
              Transformer la direction en une interface fonctionnelle — structurée, responsive et développée avec React/Next.js.
            </p>
            {/* <p className="mt-4 border-t border-white/30 pt-4 text-xs sm:text-sm leading-relaxed text-[#f1ebe099]">
              Sur Ourphits : j&apos;ai conçu la boutique, puis développé le panier, le paiement et le tableau de bord d&apos;administration.
            </p> */}
          </div>
        </li>

        {/* 03 */}
        <li className="relative flex gap-5 pb-10 last:pb-0 md:block md:rounded-2xl md:bg-white/5 md:p-7 md:last:p-7">
          <span aria-hidden="true" className="relative size-11 shrink-0 rounded-full bg-[#2A2521] md:mb-6 md:block">
            <span className="absolute inset-0 flex items-center justify-center rounded-full border border-white/30 text-white">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-rocket size-4" aria-hidden="true">
                <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path>
                <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09"></path>
                <path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z"></path>
                <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05"></path>
              </svg>
            </span>
          </span>
          <div className="min-w-0 pt-2 md:pt-0">
            <span className="text-xs font-medium text-[#f1ebe099]">03</span>
            <h3 className="mt-2 mb-3 text-lg sm:text-xl font-medium text-gray-200">Livrer &amp; Améliorer</h3>
            <p className="text-sm sm:text-base leading-relaxed text-[#f1ebe099]  ">
              Lancer, puis itérer à partir de l&apos;usage réel et des retours plutôt que des suppositions.
            </p>
            {/* <p className="mt-4 border-t border-white/30 pt-4 text-xs sm:text-sm leading-relaxed text-[#f1ebe099]">
              Sur Ourphits : j&apos;ai ajusté les statuts de commande, les variations de stock et l&apos;activation de la liste d&apos;attente.
            </p> */}
          </div>
        </li>
      </ol>
    </div>
    </section>
  );
}