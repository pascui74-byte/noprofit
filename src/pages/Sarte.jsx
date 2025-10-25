export default function Sarte() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:py-24">
      <header className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
          Le sarte che danno forma alle storie
        </h1>
        <p className="mt-4 text-neutral-600 max-w-xl">
          Collaboriamo con sarte indipendenti, spesso donne con anni di
          esperienza in laboratorio o sartoria su misura. Qui le mettiamo
          finalmente al centro.
        </p>
      </header>

      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {/* Sarta 1 */}
        <div className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-neutral-200">
          <div className="aspect-square w-full overflow-hidden rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-400 text-xs">
            FOTO MARTA
          </div>
          <h3 className="mt-4 text-base font-semibold text-neutral-900">
            Marta · rifiniture &amp; borse
          </h3>
          <p className="mt-1 text-sm text-neutral-500 leading-relaxed">
            Specializzata in cuciture rinforzate e dettagli puliti. Marta dà
            nuova vita a ritagli di cotone considerati inutilizzabili.
          </p>
        </div>

        {/* Sarta 2 */}
        <div className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-neutral-200">
          <div className="aspect-square w-full overflow-hidden rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-400 text-xs">
            FOTO GIULIA
          </div>
          <h3 className="mt-4 text-base font-semibold text-neutral-900">
            Giulia · accessori capelli
          </h3>
          <p className="mt-1 text-sm text-neutral-500 leading-relaxed">
            Trasforma pezzi di seta di fine collezione in fasce e scrunchies
            zero spreco.
          </p>
        </div>

        {/* Sarta 3 */}
        <div className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-neutral-200">
          <div className="aspect-square w-full overflow-hidden rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-400 text-xs">
            FOTO ROSA
          </div>
          <h3 className="mt-4 text-base font-semibold text-neutral-900">
            Rosa · casa &amp; arredo
          </h3>
          <p className="mt-1 text-sm text-neutral-500 leading-relaxed">
            Recupera tessuti d’arredo di altissima qualità (che spesso
            finiscono in discarica) e li trasforma in cuscini e plaid resistenti.
          </p>
        </div>
      </div>

      {/* CTA sarte nuove */}
      <div className="mt-20 rounded-2xl bg-neutral-900 p-8 text-neutral-100 shadow-xl ring-1 ring-neutral-800 sm:p-12">
        <h2 className="text-xl font-semibold text-white sm:text-2xl">
          Sei una sarta e vuoi collaborare?
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-neutral-400 max-w-xl">
          Lavoriamo con piccole realtà indipendenti. Se vuoi unirti alla rete o
          hai tessuti da recuperare, scrivici e raccontaci la tua storia.
        </p>

        <a
          href="mailto:collaborazioni@tessutirigenerati.it"
          className="mt-6 inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-medium text-neutral-900 shadow-lg hover:bg-neutral-100 transition"
        >
          Parliamone ✉
        </a>
      </div>
    </section>
  );
}