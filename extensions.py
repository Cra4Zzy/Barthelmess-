purchase = """
<section class="wrap dealer">
<div>
<h1>Maschine anbieten</h1>
<p>Sie verkaufen eine gebrauchte Maschine? Schicken Sie Michael Barthelmeß eine kurze Beschreibung mit Baujahr, Zustand, Standort und Preisvorstellung.</p>
<h2>Das suchen wir</h2>
<ul><li>Strohmühlen und Strohhexen</li><li>Körnergebläse und Saug-Druckgebläse</li><li>Kipper von 8 bis 24 Tonnen</li></ul>
<h2>Lieber direkt?</h2>
<p>Rufen Sie an: <a href="tel:+4915153919408">0151 53919408</a><br>Oder schicken Sie Fotos an <a href="mailto:barthelmess.maschinenhandel@gmx.de">barthelmess.maschinenhandel@gmx.de</a></p>
<h2>Diese Fotos helfen</h2>
<p>Gesamtansicht, Typenschild und eine Nahaufnahme von Zubehör oder Gebrauchsspuren.</p>
</div>
<form id="purchase" class="dealer-panel" method="post" enctype="multipart/form-data" action="/api/ankauf">
<h2>Ihre Maschine</h2>
<label>Hersteller und Modell<input name="subject" required maxlength="120" placeholder="z. B. Himel Strohmühle"></label>
<label>Angaben zur Maschine<textarea name="body" required maxlength="1200" rows="4" placeholder="Baujahr, Zustand, Standort und Preisvorstellung"></textarea></label>
<label>Bis zu drei Fotos (optional)<input type="file" id="pictures" multiple accept="image/jpeg,image/png,image/webp"></label>
<p class="small">JPG, PNG oder WebP, je 5 MB und bis zu 24 Megapixel</p>
<div id="previews"></div>
<h2>Für Rückfragen</h2>
<label>Ihr Name<input name="person" required autocomplete="name" maxlength="80"></label>
<label>Telefonnummer<input type="tel" name="phone" required autocomplete="tel" maxlength="40"></label>
<a href="/datenschutz/">Datenschutzhinweise</a>
<p role="status" id="notice">Vorschau ohne Versand. Die Fotos bleiben auf Ihrem Gerät.</p>
<button class="btn" type="submit">Anfrage prüfen</button>
</form></section>"""
extras = """
<section class="wrap dealer">
<div><h1>Händlerpaket</h1>
<h2>299 € statt 348 €</h2>
<p>Sie sparen 49 € bei gemeinsamer Buchung. Die folgenden Erweiterungen können Sie auch später ergänzen. Der Ankauf mit Bildupload ist bereits im Websitepreis enthalten.</p>
<p class="small">Die Beispiele auf dieser Seite speichern oder versenden keine Daten.</p>
<a href="/ankauf/">Ankauf ausprobieren</a></div>
<div class="dealer-panel" id="options">
<h2>Maschinenverwaltung, 299 €</h2>
<p>Inserate selbst anlegen, Bilder und Preise ändern oder eine Maschine als verkauft markieren. Testen Sie hier Preis und Status.</p>
<label>Maschine<select id="choose"></select></label>
<label>Preis in Euro<input id="amount" type="number" min="0" max="9999999"></label>
<label>Status<select id="state"><option>Verfügbar</option><option>Reserviert</option><option>Verkauft</option></select></label>
<img id="sample" alt="Beispielmaschine" src="/assets/foto-bau.webp"><strong id="summary" aria-live="polite"></strong>
<h2>WhatsApp-Direktanfrage, 49 €</h2>
<p>So würde die Nachricht zur oben ausgewählten Maschine aussehen.</p><blockquote id="message"></blockquote>
<h2>Weitere Sprachen, je 99 €</h2>
<p>Sie liefern die Übersetzungen. Wir integrieren die Sprachwahl in Ihre Website.</p>
<label>Beispiel für die Sprachwahl<select id="lang"><option>Deutsch</option><option>English</option><option>Polski</option></select></label>
<strong id="translated"></strong></div></section>"""
