import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, MapPin, Music2, Navigation } from "lucide-react";

export const Route = createFileRoute("/vacation2026")({
  head: () => ({
    meta: [
      { title: "Road to Turkey 2026 — Mert Durasi" },
      { name: "description", content: "Platzhalter für den Roadtrip Road to Turkey 2026." },
      { property: "og:title", content: "Road to Turkey 2026 — Mert Durasi" },
      { property: "og:description", content: "Platzhalter für Route, Musik und Eindrücke des Roadtrips." },
    ],
  }),
  component: Vacation2026,
});

function Vacation2026() {
  return (
    <main className="vacation-page">
      <section className="vacation-bento" aria-labelledby="vacation-title">
        <header className="vacation-heading">
          <Link to="/" className="vacation-back"><ArrowLeft /> Zur Vita</Link>
          <p>// ROADTRIP · 2026</p>
          <h1 id="vacation-title">Road to<br />Turkey 2026</h1>
        </header>

        <article className="bento-panel bento-map">
          <div className="bento-label"><MapPin /> Live-Position · Platzhalter</div>
          <div className="map-placeholder" aria-label="Platzhalter für die Roadtrip-Karte">
            <span className="map-route" />
            <span className="map-marker"><Navigation /></span>
            <p>Große Map<br />Platzhalter</p>
          </div>
        </article>

        <article className="bento-panel bento-music">
          <div className="bento-label"><Music2 /> Aktuell läuft</div>
          <div className="music-placeholder">
            <span className="album-placeholder">Cover</span>
            <div><strong>Spotify Player</strong><p>Titel · Interpret · Platzhalter</p></div>
          </div>
        </article>

        <article className="bento-panel bento-status">
          <div className="bento-label">Status · Platzhalter</div>
          <strong>000 km</strong>
          <p>Etappe · Ort · Datum</p>
        </article>

        <article className="bento-panel bento-note">
          <div className="bento-label">Unterwegs notiert</div>
          <blockquote>„Text-Platzhalter für einen Gedanken von der Straße.“</blockquote>
        </article>

        <article className="bento-panel bento-facts">
          <div className="bento-label">Reisedaten</div>
          <dl>
            <div><dt>Nächster Halt</dt><dd>Platzhalter</dd></div>
            <div><dt>Wetter</dt><dd>00°</dd></div>
            <div><dt>Tag</dt><dd>00 / 00</dd></div>
          </dl>
        </article>
      </section>
    </main>
  );
}