export default function Contatti() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:py-24">
      <header className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
          Contatti &amp; collaborazioni
        </h1>
        <p className="mt-4 text-neutral-600 max-w-xl">
          Vuoi proporre dei tessuti? Lavori in boutique e cerchi pezzi unici?
          Sei una sarta e vuoi entrare nella rete?
        </p>
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        {/* Box 1 - donazione tessuti */}
        <div className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-neutral-200">
          <h2 className="text-base font-semibold text-neutral-900">
            Ho tessuti di scarto da donare
          </h2>
          <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
            Ritiriamo rimanenze pulite da sartorie, negozi di tessuti, tappezzerie
            e aziende di arredamento. Diamo priorità a fibre naturali
            e campionari in buono stato.
          </p>

          <a
            className="mt-4 inline-flex items-center justify-center rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800 transition"
            href="mailto:materiali@tessutirigenerati.it?subject=Ho tessuti da donare"
          >
            Scrivi per il ritiro →
          </a>
        </div>

        {/* Box 2 - rivenditori */}
        <div className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-neutral-200">
          <h2 className="text-base font-semibold text-neutral-900">
            Sono un negozio / concept store
          </h2>
          <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
            Lavoriamo con boutique indipendenti che credono in filiere pulite,
            produzioni locali e trasparenza.
          </p>

          <a
            className="mt-4 inline-flex items-center justify-center rounded-xl border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-800 hover:bg-neutral-100 transition"
            href="mailto:wholesale@tessutirigenerati.it?subject=Richiesta wholesale"
          >
            Richiedi catalogo B2B
          </a>
        </div>

        {/* Box 3 - clienti finali */}
        <div className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-neutral-200">
          <h2 className="text-base font-semibold text-neutral-900">
            Vorrei comprare un pezzo
          </h2>
          <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
            Gli ordini si fanno anche via WhatsApp. Ti rispondiamo in orario
            laboratorio, con foto live dei pezzi disponibili.
          </p>

          <a
            className="mt-4 inline-flex items-center justify-center rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-emerald-600/30 hover:bg-emerald-700 transition"
            href="https://wa.me/39XXXXXXXXXX?text=Ciao!%20Vorrei%20info%20su%20un%20prodotto%20🌿"
          >
            Scrivici su WhatsApp
          </a>
        </div>

        {/* Box 4 - sarte */}
        <div className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-neutral-200">
          <h2 className="text-base font-semibold text-neutral-900">
            Sono una sarta e voglio partecipare
          </h2>
          <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
            Cerchiamo mani esperte, non produzioni anonime.
            Se ti interessa artigianato giusto e recupero materiali,
            vogliamo parlarti.
          </p>

          <a
            className="mt-4 inline-flex items-center justify-center rounded-xl bg-white px-4 py-2 text-sm font-medium text-neutral-900 ring-1 ring-neutral-300 hover:bg-neutral-100 transition"
            href="mailto:collaborazioni@tessutirigenerati.it?subject=Vorrei collaborare come sarta"
          >
            Mandaci una mail ✉
          </a>
        </div>
      </div>

      {/* FAQ mini */}
      <div className="mt-20 max-w-2xl">
        <h2 className="text-xl font-semibold text-neutral-900">
          Domande frequenti
        </h2>

        <div className="mt-8 space-y-6 text-sm text-neutral-700">
          <div>
            <p className="font-medium text-neutral-900">
              Fate spedizioni?
            </p>
            <p className="mt-1 text-neutral-600">
              Sì, spediamo in tutta Italia con imballaggi plastic-free.
            </p>
          </div>

          <div>
            <p className="font-medium text-neutral-900">
              Riparate prodotti acquistati da voi?
            </p>
            <p className="mt-1 text-neutral-600">
              Sempre. Preferiamo riparare piuttosto che sostituire.
            </p>
          </div>

          <div>
            <p className="font-medium text-neutral-900">
              Ogni pezzo è davvero unico?
            </p>
            <p className="mt-1 text-neutral-600">
              Sì. Se il tessuto è finito, quel design non può essere replicato
              identico.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}