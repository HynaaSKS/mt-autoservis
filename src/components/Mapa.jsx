export default function Mapa() {
  return (
    <section className="section">
      <div className="container">
        <p className="nadpisek">Kde nás najdete</p>
        <h2>Spyšovská 297, Sobotka</h2>
        <iframe
          className="mapa"
          title="Mapa – MT AUTOSERVIS Sobotka"
          src="https://www.openstreetmap.org/export/embed?bbox=15.180822908878328%2C50.46476942514489%2C15.183156430721285%2C50.46596798160775&layer=mapnik&marker=50.46536870717353%2C15.181989669799805"
          loading="lazy"
        ></iframe>
        <p>
          <a href="https://www.openstreetmap.org/?mlat=50.465369&mlon=15.181990#map=19/50.465369/15.181990" target="_blank" rel="noreferrer">
            Zobrazit větší mapu →
          </a>
        </p>
      </div>
    </section>
  );
}