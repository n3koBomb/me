# Portfolio lokal starten und bereitstellen

Die Website besteht aus HTML, CSS, JavaScript und eigenen SVG-Illustrationen in `site/`. Sie benötigt keinen Frontend-Build, keine externen Schriftarten und keine Laufzeit-Abhängigkeiten. Der Cloudflare Worker in `worker/index.js` liefert diese Dateien über das `ASSETS`-Binding aus.

## Lokal starten

Voraussetzung: Node.js ab Version 22 und npm. Im **Projektstamm** ausführen:

```powershell
npm install
npm run dev
```

Anschließend `http://localhost:8787` öffnen. Wrangler stellt den Worker und die Assets lokal bereit; ein Cloudflare-Login ist dafür nicht erforderlich. Änderungen an `site/` werden im lokalen Server übernommen; die Browserseite danach neu laden.

## Aufbau

```text
site/
  index.html          Inhalte und Seitenstruktur
  styles.css          Layout und responsive Darstellung
  script.js           Mobile Navigation und aktive Menüpunkte
  404.html            Fehlerseite
  assets/             Projektillustrationen und Favicon
worker/
  index.js            Worker mit ASSETS-Binding und HTTP-Headern
  index.test.js       Tests für Auslieferung und HTTP-Verhalten
  wrangler.jsonc      Cloudflare-Konfiguration
```

`assets.directory` in `worker/wrangler.jsonc` zeigt relativ zur Konfigurationsdatei auf `../site`. `run_worker_first` sorgt dafür, dass die Antworten durch den Worker laufen und dessen Sicherheitsheader erhalten. Es werden nur `GET` und `HEAD` zugelassen. Unbekannte Pfade liefern die eigene Fehlerseite mit HTTP-Status 404.

Die Inhalte wurden aus der vorhandenen Projekt-README übernommen und redaktionell gekürzt. Ändere Texte und Links direkt in `site/index.html`. Die Projektgrafiken sind Illustrationen, keine Screenshots der verlinkten Anwendungen. Der Kontakt führt zum vorhandenen GitHub-Profil; es wurde keine E-Mail-Adresse ergänzt.

## Prüfen

```powershell
npm run check
npm run build
```

`check` prüft die JavaScript-Syntax und das Worker-Verhalten. `build` führt einen Wrangler-Dry-Run aus und schreibt das Worker-Bundle nach `dist/`, ohne etwas zu veröffentlichen. Die Website wird direkt aus `site/` ausgeliefert.

## Auf Cloudflare veröffentlichen

Bei Bedarf den Worker-Namen in `worker/wrangler.jsonc` anpassen. Dann im Projektstamm:

```powershell
npx wrangler login
npm run deploy
```

Wrangler lädt den Worker und die Dateien aus `site/` hoch und gibt die erreichbare URL aus. Eine eigene Domain lässt sich anschließend im Cloudflare-Dashboard zuordnen.

Konfigurationsreferenz: [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/binding/).
