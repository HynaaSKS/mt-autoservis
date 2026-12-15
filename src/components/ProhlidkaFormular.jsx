import { useState } from "react";
import supabase from "../supabase.js";

export default function ProhlidkaFormular({ vuz }) {
  const [jmeno, setJmeno] = useState("");
  const [telefon, setTelefon] = useState("");
  const [email, setEmail] = useState("");
  const [termin, setTermin] = useState("");
  const [poznamka, setPoznamka] = useState("");
  const [odesilani, setOdesilani] = useState(false);
  const [odeslano, setOdeslano] = useState(false);
  const [chyba, setChyba] = useState("");

  const dnes = new Date().toISOString().slice(0, 10);

  async function odeslat(e) {
    e.preventDefault();
    setOdesilani(true);
    setChyba("");

    const { error } = await supabase.from("prohlidky").insert({
      vuz_id: vuz.id,
      jmeno: jmeno,
      telefon: telefon,
      email: email || null,
      termin: termin || null,
      poznamka: poznamka,
    });

    if (error) {
      setChyba("Žádost se nepodařilo odeslat. Zavolejte nám prosím.");
    } else {
      setOdeslano(true);
    }
    setOdesilani(false);
  }

  if (odeslano) {
    return <p>Děkujeme, ozveme se vám a domluvíme termín prohlídky.</p>;
  }

  return (
    <form className="formular" onSubmit={odeslat}>
      <h3>Domluvit prohlídku</h3>
      <p className="sedy">Vůz: {vuz.znacka} {vuz.model}</p>
      <label>Jméno<input value={jmeno} onChange={(e) => setJmeno(e.target.value)} required /></label>
      <label>Telefon<input type="tel" value={telefon} onChange={(e) => setTelefon(e.target.value)} pattern="[+0-9 ]{9,}" title="Zadejte telefon alespoň s 9 číslicemi" required /></label>
      <label>E-mail<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
      <label>Kdy by se vám hodilo<input type="date" value={termin} min={dnes} onChange={(e) => setTermin(e.target.value)} /></label>
      <label>Poznámka<textarea rows="3" value={poznamka} onChange={(e) => setPoznamka(e.target.value)} /></label>
      <p className="mala-poznamka">Údaje použijeme jen pro domluvení prohlídky.</p>
      {chyba && <p className="chyba">{chyba}</p>}
      <button type="submit" className="btn" disabled={odesilani}>
        {odesilani ? "Odesílám…" : "Odeslat žádost"}
      </button>
    </form>
  );
}