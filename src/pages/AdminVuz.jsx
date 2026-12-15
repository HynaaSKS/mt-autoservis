import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import supabase from "../supabase.js";

const prazdnyVuz = {
  znacka: "",
  model: "",
  verze: "",
  rok: "",
  km: "",
  palivo: "Benzín",
  prevodovka: "Manuál",
  cena: "",
  popis: "",
  fotka: "",
  demonstracni: false,
  viditelne: true,
};

function nazevZAdresy(adresa) {
  return adresa.split("/fotky/").pop();
}

export default function AdminVuz() {
  const { id } = useParams();
  const jeNovy = id === "novy";
  const navigate = useNavigate();

  const [vuz, setVuz] = useState(prazdnyVuz);
  const [puvodniFotka, setPuvodniFotka] = useState("");
  const [soubor, setSoubor] = useState(null);
  const [ukladani, setUkladani] = useState(false);
  const [chyba, setChyba] = useState("");

  useEffect(() => {
    async function nacist() {
      const { data } = await supabase.auth.getSession();
      if (!data.session) {
        navigate("/admin/login");
        return;
      }

      if (!jeNovy) {
        const { data: nalezeny } = await supabase
          .from("vozy")
          .select("*")
          .eq("id", id)
          .maybeSingle();

        if (nalezeny) {
          setVuz(nalezeny);
          setPuvodniFotka(nalezeny.fotka || "");
        }
      }
    }
    nacist();
  }, [id, jeNovy, navigate]);

  function zmena(e) {
    const { name, value, type, checked } = e.target;
    setVuz({ ...vuz, [name]: type === "checkbox" ? checked : value });
  }

  function odstranitFotku() {
    setVuz({ ...vuz, fotka: "" });
    setSoubor(null);
  }

  async function ulozit(e) {
    e.preventDefault();
    setUkladani(true);
    setChyba("");

    let adresaFotky = vuz.fotka;

    if (soubor) {
      const pripona = soubor.name.split(".").pop();
      const nazevSouboru = Date.now() + "." + pripona;

      const { error: chybaNahrani } = await supabase.storage
        .from("fotky")
        .upload(nazevSouboru, soubor);

      if (chybaNahrani) {
        setChyba("Fotku se nepodařilo nahrát.");
        setUkladani(false);
        return;
      }

      adresaFotky = supabase.storage.from("fotky").getPublicUrl(nazevSouboru).data.publicUrl;
    }

    const udaje = {
      znacka: vuz.znacka,
      model: vuz.model,
      verze: vuz.verze,
      rok: Number(vuz.rok),
      km: Number(vuz.km),
      palivo: vuz.palivo,
      prevodovka: vuz.prevodovka,
      cena: Number(vuz.cena),
      popis: vuz.popis,
      fotka: adresaFotky || null,
      demonstracni: vuz.demonstracni,
      viditelne: vuz.viditelne,
    };

    let vysledek;
    if (jeNovy) {
      vysledek = await supabase.from("vozy").insert(udaje);
    } else {
      vysledek = await supabase.from("vozy").update(udaje).eq("id", id);
    }

    if (vysledek.error) {
      setChyba("Vůz se nepodařilo uložit.");
      setUkladani(false);
      return;
    }

    if (puvodniFotka && puvodniFotka !== adresaFotky) {
      await supabase.storage.from("fotky").remove([nazevZAdresy(puvodniFotka)]);
    }

    navigate("/admin");
  }

  return (
    <section className="section svetla">
    <title>Administrace | MT AUTOSERVIS</title>
      <meta name="robots" content="noindex" />
      <div className="container admin-formular">
        <Link to="/admin">← Zpět do administrace</Link>
        <h1 className="tmavy">{jeNovy ? "Přidat vůz" : "Upravit vůz"}</h1>

        <form className="formular" onSubmit={ulozit}>
          <div className="dva-sloupce">
            <label>
              Značka
              <input name="znacka" value={vuz.znacka} onChange={zmena} required />
            </label>
            <label>
              Model
              <input name="model" value={vuz.model} onChange={zmena} required />
            </label>
          </div>

          <label>
            Motorizace a výbava
            <input name="verze" value={vuz.verze || ""} onChange={zmena} placeholder="např. 2.0 TDI 110 kW · Style" />
          </label>

          <div className="dva-sloupce">
            <label>
              Rok výroby
              <input type="number" name="rok" value={vuz.rok} onChange={zmena} min="1950" max="2030" required />
            </label>
            <label>
              Najeto (km)
              <input type="number" name="km" value={vuz.km} onChange={zmena} min="0" required />
            </label>
          </div>

          <div className="dva-sloupce">
            <label>
              Palivo
              <select name="palivo" value={vuz.palivo} onChange={zmena}>
                <option>Benzín</option>
                <option>Nafta</option>
                <option>Hybrid</option>
                <option>Elektro</option>
                <option>LPG</option>
              </select>
            </label>
            <label>
              Převodovka
              <select name="prevodovka" value={vuz.prevodovka} onChange={zmena}>
                <option>Manuál</option>
                <option>Automat</option>
              </select>
            </label>
          </div>

          <label>
            Cena (Kč)
            <input type="number" name="cena" value={vuz.cena} onChange={zmena} min="0" required />
          </label>

          <label>
            Popis
            <textarea name="popis" value={vuz.popis || ""} onChange={zmena} rows="4" />
          </label>

          <div className="admin-fotka">
            <span className="popisek">Fotografie</span>
            {vuz.fotka && (
              <div className="admin-fotka-nahled">
                <img src={vuz.fotka} alt="Současná fotka" className="admin-nahled" />
                <button type="button" className="tlacitko-odstranit" onClick={odstranitFotku}>
                  Odstranit fotku
                </button>
              </div>
            )}
            <input type="file" accept="image/*" onChange={(e) => setSoubor(e.target.files[0])} />
          </div>

          <label className="zaskrtavaci">
            <input type="checkbox" name="viditelne" checked={vuz.viditelne} onChange={zmena} />
            Zobrazit v nabídce
          </label>

          {chyba && <p className="chyba">{chyba}</p>}

          <button type="submit" className="btn" disabled={ukladani}>
            {ukladani ? "Ukládám…" : "Uložit vůz"}
          </button>
        </form>
      </div>
    </section>
  );
}