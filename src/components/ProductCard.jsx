export default function ProductCard({ img, title, desc, price, tag }) {
  return (
    <article className="group relative rounded-2xl bg-white p-4 shadow-lg ring-1 ring-neutral-200">
      <div className="aspect-square w-full overflow-hidden rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-400 text-xs">
        {img ? (
          <img
            src={img}
            alt={title}
            className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          "FOTO PRODOTTO"
        )}
      </div>

      <div className="mt-4 flex items-start justify-between">
        <div>
          <h3 className="text-base font-semibold text-neutral-900">{title}</h3>
          <p className="mt-1 text-sm text-neutral-500">{desc}</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold text-neutral-900">{price}</p>
          <p className="text-[11px] font-medium text-emerald-600">{tag}</p>
        </div>
      </div>

      {/* QR filiera */}
      <div className="mt-4 flex items-start gap-3 rounded-xl border border-neutral-200 bg-neutral-50 p-3 text-[10px] text-neutral-600 ring-1 ring-neutral-200/60">
        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-white ring-1 ring-neutral-300 flex items-center justify-center text-[8px] text-neutral-500">
          QR CODE
        </div>
        <div className="leading-relaxed">
          <p className="font-medium text-neutral-900 text-[11px]">
            Tracciabilità
          </p>
          <p className="text-[10px] text-neutral-600 leading-snug">
            Scansiona e scopri: da dove arriva il tessuto, chi l'ha cucito,
            quanta stoffa è stata salvata.
          </p>
        </div>
      </div>

      <button className="mt-4 w-full rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800 transition">
        Aggiungi al carrello
      </button>
    </article>
  );
}