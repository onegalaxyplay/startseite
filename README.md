# samuel.tools

Startseite für https://samuel.tools, verlinkt die anderen Seiten nach Erscheinungsdatum:

- https://vokabel.samuel.tools (Vokabeln, Repository `vokabel-app`, nur mit Anmeldung)
- https://emotionen.samuel.tools (Gefühlsnetz, Repository `gefuehlsnetz`)
- https://feelings.samuel.tools (Feelings Web, gebaut aus `gefuehlsnetz`)
- https://trinken.samuel.tools (Trinken und Training, Repository `trinken`)
- https://training.samuel.tools (Trainingsübersicht, Repository `training-app`, nur mit Anmeldung)
- https://poker.samuel.tools (Poker, Repository `poker`, läuft auf Cloudflare Workers)

Ohne Bibliotheken und Build. Neue Seite: in `index.html` ein weiteres `<li>` mit Datum ans Ende der Liste setzen, `script.js` zeichnet die Linie dazu. Die Plätze der ersten sechs stehen in `style.css`, weitere folgen darunter.

Bei Änderungen an `style.css` oder `script.js` die `?v=`-Nummer in `index.html` erhöhen. Das Vorschaubild entsteht aus `vorschau-quelle.svg`.
