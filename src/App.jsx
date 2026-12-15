import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Uvod from "./pages/Uvod.jsx";
import Sluzby from "./pages/Sluzby.jsx";
import NabidkaVozu from "./pages/NabidkaVozu.jsx";
import DetailVozu from "./pages/DetailVozu.jsx";
import Kontakt from "./pages/Kontakt.jsx";
import AdminLogin from "./pages/AdminLogin.jsx";
import Admin from "./pages/Admin.jsx";
import AdminVuz from "./pages/AdminVuz.jsx";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Uvod />} />
          <Route path="/sluzby" element={<Sluzby />} />
          <Route path="/nabidka-vozu" element={<NabidkaVozu />} />
          <Route path="/nabidka-vozu/:id" element={<DetailVozu />} />
          <Route path="/kontakt" element={<Kontakt />} />
          <Route path="*" element={<p className="container section"><title>Stránka nenalezena | MT AUTOSERVIS</title>Stránka nenalezena.</p>} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/vuz/:id" element={<AdminVuz />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
