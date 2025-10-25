import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";

import Home from "./pages/Home.jsx";
import Shop from "./pages/Shop.jsx";
import Impatto from "./pages/Impatto.jsx";
import Sarte from "./pages/Sarte.jsx";
import Contatti from "./pages/Contatti.jsx";

export default function App() {
  return (
    <div className="bg-neutral-50 text-neutral-900 antialiased flex min-h-screen flex-col">
      <Header />

      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/impatto" element={<Impatto />} />
          <Route path="/sarte" element={<Sarte />} />
          <Route path="/contatti" element={<Contatti />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}