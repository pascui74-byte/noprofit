import { ImpactStat } from "../components/ImpactStat.jsx";

export default function Impatto() {
  return (
    <section className="relative bg-neutral-900 text-neutral-100 py-20 lg:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_0%,rgba(16,185,129,0.18),transparent_60%)]"></div>

      <div className="relative mx-auto max-w-7xl px-6 grid gap-16 lg:grid-cols-2 lg:gap-24">
        {/* Testo principale */}
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Non è solo moda. È responsabilità.
          </h1>
          <p className="mt-6 text-base leading-relaxed text-neutral-300">
            Ogni anno tonnellate di tessuti nuovi vengono buttate perché
            sono “avanzi di produzione”. Noi le intercettiamo prima
            che diventino rifiuto e le trasformiamo in oggetti belli,
            durevoli e riparabili.
          </p>

          <p className="mt-6 text-base leading-relaxed text-neutral-300">
            Il nostro obiettivo è dimostrare che un prodotto può essere estetico,
            accessibile e giusto con chi lo realizza — senza dipendere
            da produzione industriale in massa.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-8 text-left text-neutral-100 sm:max-w-md">
            <ImpactStat value="87%" label="tessuto recuperato" />
            <ImpactStat value="0 stock" label="produciamo solo ciò che serve" />
            <ImpactStat value="+3" label="sarte indipendenti coinvolte" />
            <ImpactStat value="locale" label="filiera corta in Italia" />
          </div>
        </div>

        {/* Box valori */}
        <div className="flex flex-col gap-6">
          <div className="rounded-2xl bg-neutral-800/50 p-6 ring-1 ring-neutral-700">
            <h2 className="text-base font-semibold text-white">
              Paghi le persone, non il brand
            </h2>
            <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
              Il prezzo che vedi non va al magazzino globale di una
              multinazionale. Va direttamente al lavoro delle sarte,
              al recupero dei materiali e a un’economia più giusta.
            </p>
          </div>

          <div className="rounded-2xl bg-neutral-800/50 p-6 ring-1 ring-neutral-700">
            <h2 className="text-base font-semibold text-white">
              Riparabilità garantita
            </h2>
            <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
              Se qualcosa si rovina, lo ripariamo.
              Allunghiamo la vita del prodotto e riduciamo rifiuti.
            </p>
          </div>

          <div className="rounded-2xl bg-neutral-800/50 p-6 ring-1 ring-neutral-700">
            <h2 className="text-base font-semibold text-white">
              Tracciabilità trasparente
            </h2>
            <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
              Ogni pezzo racconta da dove arriva il tessuto, chi l’ha
              cucito e quanta stoffa è stata salvata.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}