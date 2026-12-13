export const metadata = { title: "Datenschutz — Laya Living" };

export default function DatenschutzPage() {
  return (
    <section className="wrap max-w-prose py-20 md:py-28">
      <h1 className="text-5xl">Datenschutz</h1>
      <div className="mt-10 space-y-6 text-ink-muted">
        <p>
          Wir erfassen nur die Daten, die du uns aktiv übermittelst (z.B. bei
          einer Buchungsanfrage oder via E-Mail). Diese Daten werden
          ausschliesslich zur Bearbeitung deiner Anfrage verwendet und nicht
          an Dritte weitergegeben.
        </p>
        <p>
          Diese Website verwendet keine Tracking-Cookies. Für die Buchung
          nutzen wir Lodgify als Buchungsplattform — deren Datenschutz-
          bestimmungen findest du auf{" "}
          <a
            href="https://www.lodgify.com/privacy-policy"
            className="underline underline-offset-4"
            target="_blank"
            rel="noreferrer"
          >
            lodgify.com/privacy-policy
          </a>
          .
        </p>
        <p>
          Für anonyme Besucherstatistiken nutzen wir Vercel Web Analytics.
          Dabei werden keine Cookies gesetzt und keine personenbezogenen
          Profile erstellt; erfasst werden nur aggregierte Angaben wie
          aufgerufene Seiten, Herkunftsland und Gerätetyp. Weitere
          Informationen findest du auf{" "}
          <a
            href="https://vercel.com/legal/privacy-policy"
            className="underline underline-offset-4"
            target="_blank"
            rel="noreferrer"
          >
            vercel.com/legal/privacy-policy
          </a>
          .
        </p>
        <p>
          Auf einigen Seiten binden wir Karten von Google Maps ein. Beim
          Laden der Karte wird deine IP-Adresse an Google übermittelt. Mehr
          dazu in der{" "}
          <a
            href="https://policies.google.com/privacy"
            className="underline underline-offset-4"
            target="_blank"
            rel="noreferrer"
          >
            Datenschutzerklärung von Google
          </a>
          .
        </p>
        <p className="text-sm">
          Fragen zum Datenschutz: <a
            href="mailto:info.layaliving@gmail.com"
            className="underline underline-offset-4"
          >info.layaliving@gmail.com</a>
        </p>
      </div>
    </section>
  );
}
