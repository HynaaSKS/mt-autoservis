import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import supabase from "../supabase.js";
import { formatCena, formatKm } from "../format.js";
import ProhlidkaFormular from "../components/ProhlidkaFormular.jsx";

export default function DetailVozu() {
  const { id } = useParams();
  const [vuz, setVuz] = useState(null);
  const [nacitani, setNacitani] = useState(true);

  useEffect(() => {
    async function nacistVuz() {
      const { data } = await supabase
        .from("vozy")
        .select("*")
        .eq("id", id)
        .eq("viditelne", true)
        .maybeSingle();

      setVuz(data);
      setNacitani(false);
    }
    nacistVuz();
  }, [id]);

  if (nacitani) {
    return <p className="container section">Načítám vůz…</p>;
  }

  if (!vuz) {
    return <p className="container section">Vůz nebyl nalezen. <Link to="/nabidka-vozu">Zpět na nabídku</Link></p>;
  }

  return (
    <section className="section svetla">
      <title>{vuz.znacka + " " + vuz.model + " | MT AUTOSERVIS Sobotka"}</title>
      <meta name="description" content={vuz.znacka + " " + vuz.model + ", " + vuz.rok + ", " + vuz.km + " km, " + vuz.palivo + ". Cena " + vuz.cena + " Kč."} />
      <div className="container detail">
        <div>
          <Link to="/nabidka-vozu">← Zpět na nabídku</Link>
          {vuz.fotka ? (
            <img src={vuz.fotka} alt={vuz.znacka + " " + vuz.model} className="vuz-foto velka" />
          ) : (
            <div className="vuz-foto velka">Fotografie vozu</div>
          )}
          {vuz.demonstracni && <span className="stitek-demo">Demonstrační vůz</span>}
          <h1 className="tmavy">{vuz.znacka} {vuz.model}</h1>
          <p className="sedy-tmavy">{vuz.verze}</p>
          <table className="parametry">
            <tbody>
              <tr><th>Rok výroby</th><td>{vuz.rok}</td></tr>
              <tr><th>Najeto</th><td>{formatKm(vuz.km)}</td></tr>
              <tr><th>Palivo</th><td>{vuz.palivo}</td></tr>
              <tr><th>Převodovka</th><td>{vuz.prevodovka}</td></tr>
            </tbody>
          </table>
          <p>{vuz.popis}</p>
        </div>
          <aside className="detail-panel">
          <p className="detail-cena">{formatCena(vuz.cena)}</p>
          <p>Máte o vůz zájem? Zavolejte nám.</p>
          <p className="footer-tel">+420 739 662 964</p>
          <hr className="oddelovac" />
          <ProhlidkaFormular vuz={vuz} />
        </aside>
      </div>
    </section>
  );
}