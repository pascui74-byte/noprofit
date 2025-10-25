export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-300 mt-20">
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="text-white font-semibold text-sm uppercase tracking-wide">
            Brand
          </h3>
          <p className="mt-4 text-sm text-neutral-400 leading-relaxed">
            Recuperiamo tessuti destinati allo scarto e li trasformiamo in
            prodotti utili e belli, cuciti in piccole serie da sarte locali.
          </p>
        </div>

        <div>
          <h3 className="text-white font-semibold text-sm uppercase tracking-wide">
            Shop
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-neutral-400">
            <li>Borse</li>
            <li>Accessori capelli</li>
            <li>Cuscini &amp; casa</li>
            <li>Edizioni limitate</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold text-sm uppercase tracking-wide">
            Info
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-neutral-400">
            <li>Impatto e trasparenza</li>
            <li>Le sarte</li>
            <li>FAQ &amp; Resi</li>
            <li>Cura e riparazioni</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold text-sm uppercase tracking-wide">
            Contatti
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-neutral-400">
            <li>ciao@tessutirigenerati.it</li>
            <li>IG: @tessuti.rigenerati</li>
            <li>Made in Italia</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-neutral-800 py-6 text-center text-xs text-neutral-600">
        © {new Date().getFullYear()} Tessuti Rigenerati · tutti i diritti
        riservati
      </div>
    </footer>
  );
}