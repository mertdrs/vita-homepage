import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/impressum")({
  head: () => ({
    meta: [
      { title: "Impressum — Mert Durasi" },
      { name: "description", content: "Impressum von Mert Durasi." },
      { property: "og:title", content: "Impressum — Mert Durasi" },
      { property: "og:description", content: "Impressum von Mert Durasi." },
    ],
    links: [{ rel: "canonical", href: "/impressum" }],
  }),
  component: Impressum,
});

function Impressum() {
  return (
    <div className="min-h-screen bg-white text-black">
      <div className="mx-auto max-w-2xl px-6 py-16">
        <Link to="/" className="inline-block text-sm font-medium underline underline-offset-4 hover:no-underline">
          ← Zurück
        </Link>
        <h1 className="mt-8 text-3xl font-bold tracking-tight">Impressum</h1>

        <section className="mt-10 space-y-6 text-base leading-relaxed">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Angaben gemäß § 5 TMG</h2>
            <p className="mt-2">Mert Durasi</p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Kontakt</h2>
            <p className="mt-2">E-Mail: mert@durasi.de</p>
            <p>LinkedIn: <a href="http://linkedin.de/in/mertdurasi" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:no-underline">linkedin.de/in/mertdurasi</a></p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h2>
            <p className="mt-2">Mert Durasi</p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Haftung für Inhalte</h2>
            <p className="mt-2">
              Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Haftung für Links</h2>
            <p className="mt-2">
              Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Urheberrecht</h2>
            <p className="mt-2">
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
