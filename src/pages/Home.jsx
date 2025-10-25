import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_20%,rgba(16,185,129,0.08),transparent_60%)]"></div>

        <div className="mx-auto max-w-7xl px-6 py-20 lg:grid lg:grid-cols-2 lg:gap-16 lg:py-24">
          {/* Testo Hero */}
          <div className="relative z-10 flex flex-col justify-center">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
              ♻ tessuti recuperati · fatto a mano in Italia
            </span>

            <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight text-neutral-900 sm:text-5xl">
              Diamo nuova vita ai tessuti destinati allo scarto.
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-neutral-600 max-w-lg">
              Accessori e arredo tessile cuciti da sarte indipendenti usando
              rimanenze di alta qualità. Produzione etica, zero sprechi.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-5 py-3 text-base font-medium text-white shadow-lg shadow-emerald-600/30 hover:bg-emerald-700 transition"
              >
                Guarda lo shop
              </Link>
              <Link
                to="/impatto"
                className="inline-flex items-center justify-center rounded-xl border border-neutral-300 bg-white px-5 py-3 text-base font-medium text-neutral-800 hover:bg-neutral-100 transition"
              >
                Perché siamo diversi →
              </Link>
            </div>

            <div className="mt-10 flex items-center gap-6 text-xs text-neutral-500">
              <div className="flex items-center gap-2">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-500"></span>
                <span>Produzione locale</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-500"></span>
                <span>Serie limitate</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-500"></span>
                <span>Materiali salvati dallo spreco</span>
              </div>
            </div>
          </div>

          {/* Immagine Hero */}
          <div className="relative mt-16 lg:mt-0">
            <div className="relative mx-auto w-full max-w-md rounded-3xl bg-white p-4 shadow-xl ring-1 ring-neutral-200">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl bg-neutral-100 flex items-center justify-center text-neutral-400 text-xs">
                FOTO PRODOTTO
              </div>

              <div className="absolute -bottom-6 -left-6 hidden w-32 rounded-xl bg-white p-3 text-[10px] font-medium text-neutral-700 shadow-md ring-1 ring-neutral-200/60 sm:block">
                <p className="text-[11px] font-semibold text-neutral-900">
                  642g di tessuto salvato
                </p>
                <p className="text-neutral-500 leading-tight">
                  Nato da campioni di fine collezione destinati alla discarica.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ANTEPRIMA PRODOTTI */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
              Pezzi unici, quantità limitate
            </h2>
            <p className="mt-4 max-w-xl text-neutral-600">
              Ogni prodotto esiste perché abbiamo trovato quel tessuto.
              Quando finisce, finisce.
            </p>
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center justify-center rounded-xl border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-800 hover:bg-neutral-100 transition self-start sm:self-auto"
          >
            Vai allo shop →
          </Link>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <ProductCard
            img=""
            title="Tote Bag Patchwork"
            desc="Cotoni misti recuperati"
            price="€45"
            tag="100% upcycled"
          />
          <ProductCard
            img=""
            title="Cuscino Casa Morbida"
            desc="Lana da campionario divano"
            price="€35"
            tag="Riuso creativo"
          />
          <ProductCard
            img=""
            title="Fascia Seta Rinasce"
            desc="Seta di fine collezione"
            price="€18"
            tag="Pezzo unico"
          />
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-white border-t border-neutral-200">
        <div className="mx-auto max-w-7xl px-6 py-16 text-center sm:py-20">
          <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
            Hai tessuti inutilizzati?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-neutral-600">
            Recuperiamo rimanenze di negozi, sartorie e tappezzerie.
            Trasformiamo scarti in valore.
          </p>

          <Link
            to="/contatti"
            className="mx-auto mt-8 inline-flex items-center justify-center rounded-xl bg-neutral-900 px-5 py-3 text-base font-medium text-white shadow-lg hover:bg-neutral-800 transition"
          >
            Collabora con noi
          </Link>
        </div>
      </section>
    </>
  );
}