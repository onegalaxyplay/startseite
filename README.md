# samuel.tools

Startseite für https://samuel.tools. Ohne Bibliotheken und Build, zwei Seiten:

- `index.html` (https://samuel.tools): für Besucher, nur Seiten, die jeder ohne Anmeldung benutzen kann.
- `ich.html` (https://samuel.tools/ich): „Mein Bereich“, alle Seiten in Körben. Unauffällig verlinkt, aber nicht geheim: nichts hineinschreiben, was niemand sehen darf.

| Korb | Seiten |
|---|---|
| Jeden Tag | https://todo.samuel.tools, https://journal.samuel.tools (beide `journal-app`), https://training.samuel.tools (`training-app`) |
| Lernen | https://schule.samuel.tools (`journal-app`), https://vokabel.samuel.tools (`vokabel-app`) |
| Für alle | https://poker.samuel.tools (`poker`), https://emotionen.samuel.tools (`gefuehlsnetz`, nur auf der Besucherseite), https://feelings.samuel.tools (gebaut aus `gefuehlsnetz`), https://trinken.samuel.tools (`trinken`) |

Alles außer „Für alle“ braucht eine Anmeldung.

Neue Seite: in `ich.html` eine Taste in den passenden Korb setzen, mit Bild (`.bild`, am Laptop) und Symbol (`.zeichen`, am Handy). Ist sie für alle offen, zusätzlich in `index.html` ein `<li>` mit Datum ans Ende der Liste. Die Linien zeichnet `script.js`. Körbe richten sich danach, wann man etwas braucht; ein neuer lohnt sich erst ab mehr als sechs Tasten in einem.

Bei Änderungen an `style.css` oder `script.js` die `?v=`-Nummer in `index.html` und `ich.html` erhöhen. Das Vorschaubild entsteht aus `vorschau-quelle.svg`.
