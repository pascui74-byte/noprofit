import ProductCard from "../components/ProductCard.jsx";

export default function Shop() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:py-24">
      <header className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
          Shop
        </h1>
        <p className="mt-4 text-neutral-600">
          Tutti i pezzi vengono creati a partire da rimanenze di tessuto.
          Stock limitato: quando il tessuto finisce, il prodotto sparisce.
        </p>
      </header>

      {/* Filtri UI */}
      <div className="mt-10 flex flex-wrap gap-3 text-sm">
        <button className="rounded-full border border-neutral-300 bg-white px-4 py-2 text-neutral-700 hover:bg-neutral-100">
          Tutto
        </button>
        <button className="rounded-full border border-neutral-300 bg-white px-4 py-2 text-neutral-700 hover:bg-neutral-100">
          Borse
        </button>
        <button className="rounded-full border border-neutral-300 bg-white px-4 py-2 text-neutral-700 hover:bg-neutral-100">
          Accessori capelli
        </button>
        <button className="rounded-full border border-neutral-300 bg-white px-4 py-2 text-neutral-700 hover:bg-neutral-100">
          Casa &amp; arredo
        </button>
        <button className="rounded-full border border-neutral-300 bg-white px-4 py-2 text-neutral-700 hover:bg-neutral-100">
          Edizione limitata
        </button>
      </div>

      {/* Griglia prodotti */}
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
          title="Fascia Seta Rinasce"
          desc="Seta riciclata"
          price="€18"
          tag="Pezzo unico"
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
          title="Plaid Tappezzeria"
          desc="Tessuti d'arredo salvati"
          price="€60"
          tag="Serie limitata"
        />
        <ProductCard
          img=""
          title="Pochette MiniScarto"
          desc="Ritagli minuscoli assemblati"
          price="€22"
          tag="Zero sprechi"
        />
        <ProductCard
          img=""
          title="Scrunchie Seta"
          desc="Seta di fine collezione"
          price="€7"
          tag="Upcycled"
        />
      </div>
    </section>
  );
}