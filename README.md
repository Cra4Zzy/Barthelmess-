# Barthelmess Maschinenhandel

Individuell gestalteter Website-Entwurf für Michael Barthelmeß, Reichenbach 7, 91555 Feuchtwangen.

## Seiten und Funktionen
- Startseite, Maschinenkatalog, Leistungen, Über uns und Kontakt.
- Vier eigene Maschinendetailseiten sowie vorläufige Impressums- und Datenschutzhinweise.
- Suche, Kategorien, Sortierung und lokale Merkliste.
- Anfrageformular mit Maschinenübernahme, Validierung, Zusammenfassung und Textdownload.
- Ausschließlich echte Fotos (Nachweise in assets/Bildnachweise.txt), keine KI-Bilder. Schrift Archivo lokal eingebunden (Lizenz in assets/Archivo-OFL.txt).
- Liste mit echten Kleinanzeigen-Inseraten in bestand.py (Zeile kopieren, anpassen, `python3 build.py`). Preise und Verfügbarkeit vor jeder Veröffentlichung abgleichen.
- Responsive Gestaltung, mobile Navigation und Berücksichtigung reduzierter Bewegung.

## Direkt bereitstellen
Die Website liegt im Hauptverzeichnis und benötigt keinen Build und keine npm-Abhängigkeiten. Der komplette Ordner kann auf einem statischen Webhost bereitgestellt werden. Relative Pfade unterstützen auch GitHub Pages unter einem Repository-Unterpfad.

Lokal: `python -m http.server 8000` im Repository starten und `http://localhost:8000/` öffnen. `index.html` ist der Einstieg.

## Bearbeiten
`build.py` enthält die Seitentemplates und die Beispieldaten des Katalogs. `python build.py` erzeugt die HTML-Seiten und `assets/catalog.json`. CSS und Interaktionen liegen in `assets/style.css` und `assets/app.js`. Bilder und Schriftdateien sind vollständig enthalten.

Prüfungen: `node --check assets/app.js`, `node check-functions.cjs` und `python check.py`.

## Stand des Entwurfs
Die Maschinen mit Foto sind Beispielangebote, keine Aufnahmen tatsächlicher Bestandsmaschinen. Die Beispielpreise werden in build.py gepflegt. Das Kontaktformular sendet keine Nachrichten, sondern bietet eine lokale Textdatei zum Download an. Onlinekauf und Zahlung sind nicht eingerichtet. Vor dem öffentlichen Kundenstart müssen echte Angebote, Preise, Bilder und Kontaktangaben eingesetzt, der Formularversand angebunden und die rechtlichen Texte vervollständigt werden.

Der Entwurf verwendet `noindex,nofollow` und eine sperrende robots.txt. Es sind keine Analytics oder extern geladenen Schriften eingebaut. 

Der vorherige Repository-Stand wurde vor der Übernahme im Branch `backup/vor-barthelmess-2026-10-14` gesichert.

## Ankauf und Extras
Vorführung unter /ankauf/ mit lokaler Fotoauswahl. /extras/ ist eine separate Demonstration für den Inhaber. In der Vorschau ist sie auf jeder Seite nur noch direkt unter /extras/ erreichbar, nicht mehr verlinkt. Vor dem Kundenstart die Vorschauleiste und den Extras-Link in build.py entfernen, neu bauen und das Verzeichnis extras vom öffentlichen Upload ausnehmen.
Nur HTML und assets ausliefern. server/ankauf.py ist eine optionale WSGI-Anwendung für POST /api/ankauf mit Pillow, HTTPS, Anfragelimit und 16 MB Request-Limit. SMTP_HOST, SMTP_USER, SMTP_PASSWORD und SMTP_FROM serverseitig setzen (SSL Port 465), Empfängeradresse bestätigen. Nach Einrichtung Datenschutzhinweise und Vorschautexte anpassen, data-send="enabled" am Formular in extensions.py setzen und neu bauen. Mailzustellung vor Veröffentlichung testen. Der Kontaktbereich bleibt eine lokale Anfragevorschau.

## Gestaltung
Weiß, Anthrazit (#25282b), Hellgrau (#f0f0f0) und ein Orange (#f28a00). Alles in assets/style.css. assets/bereiche.js steuert den Bereichswechsel im Startbild per Klick oder Wischgeste.

## Bewegung
assets/bewegung.js lässt Überschriften zeilenweise einlaufen, deckt Bilder auf und blendet die Kopfzeile beim Scrollen aus und ein. assets/lenis.min.js (Lenis 1.3.32, MIT-Lizenz in assets/Lenis-MIT.txt) sorgt für weiches Scrollen mit dem Mausrad. Das Startbild wechselt alle sieben Sekunden und lässt sich anhalten. Die Reiter sitzen im Foto und wachsen aus der orangen Fläche. Seitenübergänge nutzen View Transitions; Browser ohne Unterstützung wechseln normal. Bei der Systemeinstellung „Bewegung reduzieren“ ist alles aus.
