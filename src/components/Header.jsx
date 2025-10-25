import { Link, NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-neutral-200 py-4 px-6 flex items-center justify-between">
      <Link
        to="/"
        className="text-lg font-semibold text-neutral-900 tracking-tight"
      >
        Tessuti<span className="text-emerald-600">Rigenerati</span>
      </Link>

      <nav className="hidden md:flex gap-6 text-sm font-medium text-neutral-700">
        <NavLink
          to="/shop"
          className={({ isActive }) =>
            `hover:text-neutral-900 ${isActive ? "text-neutral-900" : ""}`
          }
        >
          Shop
        </NavLink>
        <NavLink
          to="/impatto"
          className={({ isActive }) =>
            `hover:text-neutral-900 ${isActive ? "text-neutral-900" : ""}`
          }
        >
          Impatto
        </NavLink>
        <NavLink
          to="/sarte"
          className={({ isActive }) =>
            `hover:text-neutral-900 ${isActive ? "text-neutral-900" : ""}`
          }
        >
          Le Sarte
        </NavLink>
        <NavLink
          to="/contatti"
          className={({ isActive }) =>
            `hover:text-neutral-900 ${isActive ? "text-neutral-900" : ""}`
          }
        >
          Contatti
        </NavLink>
      </nav>

      <a
        href="https://wa.me/39XXXXXXXXXX?text=Ciao!%20Vorrei%20fare%20un%20ordine%20🙂"
        className="rounded-xl bg-neutral-900 px-4 py-2 text-xs font-medium text-white shadow-lg hover:bg-neutral-800 transition"
      >
        Ordina su WhatsApp
      </a>
    </header>
  );
}