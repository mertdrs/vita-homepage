import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/datenschutz")({
  head: () => ({
    meta: [
      { title: "Datenschutz — Mert Durasi" },
      { name: "description", content: "Datenschutzerklärung von Mert Durasi." },
      { property: "og:title", content: "Datenschutz — Mert Durasi" },
      { property: "og:description", content: "Datenschutzerklärung von Mert Durasi." },
    ],
    links: [{ rel: "canonical", href: "/datenschutz" }],
  }),
  component: Datenschutz,
});

function Datenschutz() {
  return (
    <div className="min-h-screen bg-white text-black">
      <div className="mx-auto max-w-2xl px-6 py-16">
        <Link to="/" className="inline-block text-sm font-medium underline underline-offset-4 hover:no-underline">
          ← Zurück
        </Link>
        <h1 className="mt-8 text-3xl font-bold tracking-tight">Datenschutzerklärung</h1>

        <section className="mt-10 space-y-6 text-base leading-relaxed">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Verantwortlicher</h2>
            <p className="mt-2">Mert Durasi</p>
            <p>E-Mail: mert@durasi.de</p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Allgemeine Hinweise</h2>
            <p className="mt-2">
              Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Datenerfassung auf dieser Website</h2>
            <p className="mt-2">
              <strong>Wer ist verantwortlich für die Datenerfassung auf dieser Website?</strong>
            </p>
            <p className="mt-1">
              Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten können Sie dem Abschnitt „Verantwortlicher“ entnehmen.
            </p>
            <p className="mt-3">
              <strong>Wie erfassen wir Ihre Daten?</strong>
            </p>
            <p className="mt-1">
              Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Andere Daten werden automatisch oder nach Ihrer Einwilligung beim Besuch der Website durch unsere IT-Systeme erfasst.
            </p>
            <p className="mt-3">
              <strong>Wofür nutzen wir Ihre Daten?</strong>
            </p>
            <p className="mt-1">
              Ein Teil der Daten wird erhoben, um eine fehlerfreie Bereitstellung der Website zu gewährleisten. Andere Daten können zur Analyse Ihres Nutzerverhaltens verwendet werden.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Hosting</h2>
            <p className="mt-2">
              Diese Website wird bei einem externen Dienstleister gehostet (Hoster). Die personenbezogenen Daten, die auf dieser Website erfasst werden, werden auf den Servern des Hosters gespeichert.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Cookies</h2>
            <p className="mt-2">
              Diese Website verwendet keine Cookies zur Tracking von Nutzern.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Ihre Rechte</h2>
            <p className="mt-2">
              Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht, die Berichtigung oder Löschung dieser Daten zu verlangen.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">SSL- bzw. TLS-Verschlüsselung</h2>
            <p className="mt-2">
              Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte eine SSL- bzw. TLS-Verschlüsselung.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
