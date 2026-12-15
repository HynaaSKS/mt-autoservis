import { useState } from "react";
import { useNavigate } from "react-router-dom";
import supabase from "../supabase.js";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [heslo, setHeslo] = useState("");
  const [chyba, setChyba] = useState("");
  const navigate = useNavigate();

  async function prihlasit(e) {
    e.preventDefault();
    setChyba("");

    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: heslo,
    });

    if (error) {
      setChyba("Nesprávný e-mail nebo heslo.");
    } else {
      navigate("/admin");
    }
  }

  return (
    <section className="section svetla">
    <title>Administrace | MT AUTOSERVIS</title>
      <meta name="robots" content="noindex" />
      <div className="container admin-login">
        <h1 className="tmavy">Přihlášení do administrace</h1>
        <form className="formular" onSubmit={prihlasit}>
          <label>
            E-mail
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>
          <label>
            Heslo
            <input type="password" value={heslo} onChange={(e) => setHeslo(e.target.value)} required />
          </label>
          {chyba && <p className="chyba">{chyba}</p>}
          <button type="submit" className="btn">Přihlásit se</button>
        </form>
      </div>
    </section>
  );
}