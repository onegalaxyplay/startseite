# samuel.tools

Startseite für https://samuel.tools, verlinkt die anderen Seiten nach Erscheinungsdatum:

- https://vokabel.samuel.tools (Vokabeln, Repository `vokabel-app`, nur mit Anmeldung)
- https://emotionen.samuel.tools (Gefühlsnetz, Repository `gefuehlsnetz`)
- https://feelings.samuel.tools (Feelings Web, gebaut aus `gefuehlsnetz`)
- https://trinken.samuel.tools (Trinken und Training, Repository `trinken`)
- https://training.samuel.tools (Trainingsübersicht, Repository `training-app`, nur mit Anmeldung)
- https://poker.samuel.tools (Poker, Repository `poker`, läuft auf Cloudflare Workers)
- https://journal.samuel.tools (Journal, Projekt `journal-app`, nur mit Anmeldung)
- https://schule.samuel.tools (Schule, aus demselben Projekt, nur mit Anmeldung)
- https://todo.samuel.tools (To-do, aus demselben Projekt, nur mit Anmeldung)

Ohne Bibliotheken und Build. Neue Seite: in `index.html` ein weiteres `<li>` mit Datum ans Ende der Liste setzen, `script.js` zeichnet die Linie dazu. Die Plätze der ersten neun stehen in `style.css`, weitere folgen darunter.

Bei Änderungen an `style.css` oder `script.js` die `?v=`-Nummer in `index.html` erhöhen. Das Vorschaubild entsteht aus `vorschau-quelle.svg`.
