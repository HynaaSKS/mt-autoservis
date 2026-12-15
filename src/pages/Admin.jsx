import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import supabase from "../supabase.js";
import { formatCena } from "../format.js";

export default function Admin() {
  const [uzivatel, setUzivatel] = useState(null);
  const [vozy, setVozy] = useState([]);
  const [prohlidky, setProhlidky] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function zkontrolovatPrihlaseni() {
      const { data } = await supabase.auth.getSession();

      if (!data.session) {
        navigate("/admin/login");
      } else {
        setUzivatel(data.session.user);
        nacistVozy();
        nacistProhlidky();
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
   async function nacistProhlidky() {
    const { data } = await supabase
      .from("prohlidky")
      .select("*, vozy(znacka, model)")
      .order("vytvoreno", { ascending: false });

    if (data) setProhlidky(data);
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
    <title>Administrace | MT AUTOSERVIS</title>
      <meta name="robots" content="noindex" />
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
                <h2 className="tmavy admin-nadpis">Žádosti o prohlídku</h2>
        {prohlidky.length === 0 ? (
          <p>Zatím žádné žádosti.</p>
        ) : (
          <table className="admin-tabulka">
            <thead>
              <tr>
                <th>Přišlo</th>
                <th>Vůz</th>
                <th>Jméno</th>
                <th>Telefon</th>
                <th>E-mail</th>
                <th>Termín</th>
                <th>Poznámka</th>
              </tr>
            </thead>
            <tbody>
              {prohlidky.map((p) => (
                <tr key={p.id}>
                  <td>{new Date(p.vytvoreno).toLocaleDateString("cs-CZ")}</td>
                  <td>{p.vozy ? p.vozy.znacka + " " + p.vozy.model : "–"}</td>
                  <td>{p.jmeno}</td>
                  <td><a href={"tel:" + p.telefon}>{p.telefon}</a></td>
                  <td>{p.email || "–"}</td>
                  <td>{p.termin ? new Date(p.termin).toLocaleDateString("cs-CZ") : "–"}</td>
                  <td>{p.poznamka || "–"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}