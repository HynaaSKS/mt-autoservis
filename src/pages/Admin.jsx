import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import supabase from "../supabase.js";
import { formatCena } from "../format.js";

export default function Admin() {
  const [uzivatel, setUzivatel] = useState(null);
  const [vozy, setVozy] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function zkontrolovatPrihlaseni() {
      const { data } = await supabase.auth.getSession();

      if (!data.session) {
        navigate("/admin/login");
      } else {
        setUzivatel(data.session.user);
        nacistVozy();
      }
    }
    zkontrolovatPrihlaseni();
  }, [navigate]);

  async function nacistVozy() {
    const { data } = await supabase
      .from("vozy")
      .select("*")
      .order("id");

    if (data) setVozy(data);
  }

  async function zmenitViditelnost(vuz) {
    await supabase
      .from("vozy")
      .update({ viditelne: !vuz.viditelne })
      .eq("id", vuz.id);

    nacistVozy();
  }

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
            <button className="btn btn-obrys-svetly" onClick={odhlasit}>Odhlásit se</button>
          </div>
        </div>

        <p><Link to="/admin/vuz/novy" className="btn">+ Přidat vůz</Link></p>

        <table className="admin-tabulka">
          <thead>
            <tr>
              <th>ID</th>
              <th>Vůz</th>
              <th>Rok</th>
              <th>Cena</th>
              <th>Stav</th>
              <th>Akce</th>
            </tr>
          </thead>
          <tbody>
            {vozy.map((vuz) => (
              <tr key={vuz.id} className={vuz.viditelne ? "" : "skryty"}>
                <td>{vuz.id}</td>
                <td>{vuz.znacka} {vuz.model}</td>
                <td>{vuz.rok}</td>
                <td>{formatCena(vuz.cena)}</td>
                <td>{vuz.viditelne ? "Zobrazen" : "Skrytý"}</td>
                <td className="admin-akce">
                  <Link to={"/admin/vuz/" + vuz.id}>Upravit</Link>
                  <button onClick={() => zmenitViditelnost(vuz)}>
                    {vuz.viditelne ? "Skrýt" : "Zobrazit"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}