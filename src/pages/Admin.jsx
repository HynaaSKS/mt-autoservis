import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import supabase from "../supabase.js";

export default function Admin() {
  const [uzivatel, setUzivatel] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function zkontrolovatPrihlaseni() {
      const { data } = await supabase.auth.getSession();

      if (!data.session) {
        navigate("/admin/login");
      } else {
        setUzivatel(data.session.user);
      }
    }
    zkontrolovatPrihlaseni();
  }, [navigate]);

  async function odhlasit() {
    await supabase.auth.signOut();
    navigate("/admin/login");
  }

  if (!uzivatel) {
    return <p className="container section">Načítám…</p>;
  }

  return (
    <section className="section svetla">
      <div className="container">
        <div className="admin-hlavicka">
          <h1 className="tmavy">Administrace</h1>
          <div>
            <span className="sedy-tmavy">Přihlášen: {uzivatel.email}</span>{" "}
            <button className="btn" onClick={odhlasit}>Odhlásit se</button>
          </div>
        </div>
        <p>Zde bude seznam vozů.</p>
      </div>
    </section>
  );
}