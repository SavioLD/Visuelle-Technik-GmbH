# Visuelle Technik GmbH – Karriereseite

Recruiting-Landingpage für eine Stelle: **Ingenieur/Techniker/Mechatroniker (m/w/d)**, Gengenbach.

- `index.html` – komplette Seite, kein Build-Schritt
- `bilder/` – Logos und Fotos von visuelle-technik.de
- `fonts/` – Hausschrift Assistant, lokal eingebunden
- `creatives/` – Facebook-Profil- und Titelbild im Stil der Firma (`node creatives/build.cjs`) und die Anzeigen im Stil von Fachkräfte Kompass (`node creatives/build-fk.cjs`): Motive `techniker`, `pruefung`, `messstation`, je als Post 4:5, Story 9:16 und Querformat 1,91:1

Auf den Anzeigen stehen weder Name noch Logo des Arbeitgebers. In `foto-messstation.jpg` sind die Firmenaufkleber auf den Geräten deshalb wegretuschiert. `foto-techniker.jpg` stammt von der Fachkräfte-Kompass-Seite und zeigt niemanden aus dem Betrieb.

## Live schalten

Settings → Pages → Deploy from a branch → `main` / `(root)`.
Adresse: https://saviold.github.io/Visuelle-Technik-GmbH/

## Vorfilterung

| # | Feld | Kategorie | Nicht erfüllt bei |
|---|------|-----------|-------------------|
| 1 | `qualifikation` | Pflicht | „Nichts davon“: Ende, es wird nichts gesendet |
| 2 | `software_kenntnisse` | Optional, Mehrfachauswahl | „Noch keines davon“ |
| 3 | `reisebereitschaft` | Optional | „Keine Reisebereitschaft“ |
| 4 | `englischkenntnisse` | Optional | Grundkenntnisse oder keine |

Optionale Antworten, die nicht passen, kommen mit dem Zusatz „(nicht erfüllt)“ an.
Pflicht/optional steht in `QUESTIONS` am Ende der `index.html`, erfüllte Antworten tragen `data-ok="1"`.

## Lead Table

Die URL steht in `WEBHOOK_URL`. Gesendet werden, jeweils genau einmal: `vorname`, `nachname`,
`telefon`, `email`, `stelle`, die vier Antworten, `quelle` und `seite`.

## Farben

Blau-Grau nach Vorgabe, zentral im `:root`-Block der `index.html`. Das Logo bleibt im Original (Grün/Rot).
