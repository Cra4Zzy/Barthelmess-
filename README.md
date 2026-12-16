# Barthelmess Maschinenhandel

Individuell gestalteter Website-Entwurf für Michael Barthelmeß, Reichenbach 7, 91555 Feuchtwangen.

## Seiten und Funktionen
- Startseite, Maschinenkatalog, Leistungen, Über uns und Kontakt.
- Sechs eigene Maschinendetailseiten sowie vorläufige Impressums- und Datenschutzhinweise.
- Suche, Kategorien, Sortierung und lokale Merkliste.
- Anfrageformular mit Maschinenübernahme, Validierung, Zusammenfassung und Textdownload.
- Drei echte Symbolfotos für die Hero-Bereiche (siehe assets/Bildnachweise.txt), vier Katalogfotos und zwei KI-Katalogmotive und lokal eingebundene Schriften.
- Responsive Gestaltung, Animationen, mobile Navigation und Berücksichtigung reduzierter Bewegung.

## Direkt bereitstellen
Die Website liegt im Hauptverzeichnis und benötigt keinen Build und keine npm-Abhängigkeiten. Der komplette Ordner kann auf einem statischen Webhost bereitgestellt werden. Relative Pfade unterstützen auch GitHub Pages unter einem Repository-Unterpfad.

Lokal: `python -m http.server 8000` im Repository starten und `http://localhost:8000/` öffnen. `index.html` ist der Einstieg.

## Bearbeiten
`build.py` enthält die Seitentemplates und die Beispieldaten des Katalogs. `python build.py` erzeugt die HTML-Seiten und `assets/catalog.json`. CSS und Interaktionen liegen in `assets/style.css` und `assets/app.js`. Bilder und Schriftdateien sind vollständig enthalten.

Prüfungen: `node --check assets/app.js`, `node check-functions.cjs` und `python check.py`.

## Stand des Entwurfs
Die Maschinen sind ausdrücklich Beispielangebote; Silo und Strohmühle sind KI-generierte Motive, keine Aufnahmen tatsächlicher Bestandsmaschinen. Die Beispielpreise werden in build.py gepflegt. Das Kontaktformular sendet keine Nachrichten, sondern bietet eine lokale Textdatei zum Download an. Onlinekauf und Zahlung sind nicht eingerichtet. Vor dem öffentlichen Kundenstart müssen echte Angebote, Preise, Bilder und Kontaktangaben eingesetzt, der Formularversand angebunden und die rechtlichen Texte vervollständigt werden.

Der Entwurf verwendet `noindex,nofollow` und eine sperrende robots.txt. Es sind keine Analytics oder extern geladenen Schriften eingebaut. 

Der vorherige Repository-Stand wurde vor der Übernahme im Branch `backup/vor-barthelmess-2026-10-14` gesichert.

## Ankauf und Extras
Vorführung unter /ankauf/ mit lokaler Fotoauswahl. /extras/ ist eine separate Demonstration für den Inhaber. In der Vorschau ist sie auf jeder Seite über die obere Leiste und die Fußzeile erreichbar. Vor dem Kundenstart die Vorschauleiste und den Extras-Link in build.py entfernen, neu bauen und das Verzeichnis extras vom öffentlichen Upload ausnehmen.
Nur HTML und assets ausliefern. server/ankauf.py ist eine optionale WSGI-Anwendung für POST /api/ankauf mit Pillow, HTTPS, Anfragelimit und 16 MB Request-Limit. SMTP_HOST, SMTP_USER, SMTP_PASSWORD und SMTP_FROM serverseitig setzen (SSL Port 465), Empfängeradresse bestätigen. Nach Einrichtung Datenschutzhinweise und Vorschautexte anpassen, data-send="enabled" am Formular in extensions.py setzen und neu bauen. Mailzustellung vor Veröffentlichung testen. Der Kontaktbereich bleibt eine lokale Anfragevorschau.

## Reichenbach – Gestaltung
assets/hof.css und assets/hof.js ergänzen das bestehende Layout. Bereichswechsel per Klick oder Wischgeste, gefilterte Kataloglinks und Scrolleffekt. Die Überschriften nutzen eine lokale Newsreader-Instanz (opsz 36, wght 480, Latin-Subset, Lizenz in assets/Newsreader-OFL.txt). Für neue Bilder das große Querformat im Kopfbereich und den separaten mobilen Ausschnitt prüfen.
