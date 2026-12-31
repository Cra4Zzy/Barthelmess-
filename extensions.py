purchase = """
<section class="feld orange bild-ankauf"><img src="/assets/tractor.webp" width="1536" height="1024" alt="Beispielbild eines Traktors mit Kipper" fetchpriority="high"><div class="feld-text"><div><h1>Wir suchen Ihre Maschine</h1><p>Sie möchten verkaufen? Rufen Sie Michael Barthelmeß an oder schicken Sie ihm Daten und Fotos.</p><p class="actions"><a class="btn" href="tel:+4915153919408">0151 53919408 anrufen</a><a class="btn secondary" href="#anbieten">Daten schicken</a></p></div></div></section>
<section class="gesucht"><div class="wrap"><h2>Das suchen wir</h2><ul><li>Strohmühlen und Strohhexen</li><li>Körnergebläse und Saug-Druckgebläse</li><li>Kipper von 8 bis 24 Tonnen</li></ul></div></section>
<section class="wrap block formular" id="anbieten">
<div class="formular-text">
<h2>Maschine anbieten</h2>
<p>Baujahr, Zustand, Standort und Ihre Preisvorstellung reichen für den Anfang.</p>
<h3>Diese Fotos helfen</h3>
<ul><li>Gesamtansicht der Maschine</li><li>Typenschild</li><li>Zubehör und Gebrauchsspuren von Nahem</li></ul>
<p>Fotos können Sie auch per E-Mail schicken: <a href="mailto:barthelmess.maschinenhandel@gmx.de">barthelmess.maschinenhandel@gmx.de</a></p>
</div>
<form id="purchase" class="form-panel" method="post" enctype="multipart/form-data" action="/api/ankauf">
<div class="form-grid">
<label class="full">Hersteller und Modell<input name="subject" required maxlength="120" placeholder="z. B. Himel Strohmühle"></label>
<label class="full">Angaben zur Maschine<textarea name="body" required maxlength="1200" rows="4" placeholder="Baujahr, Zustand, Standort und Preisvorstellung"></textarea></label>
<label class="full foto-feld">Bis zu drei Fotos, wenn Sie welche haben<input type="file" id="pictures" multiple accept="image/jpeg,image/png,image/webp"><span class="field-hint">JPG, PNG oder WebP, je 5 MB und bis zu 24 Megapixel</span></label>
<div id="previews" class="full"></div>
<label>Ihr Name<input name="person" required autocomplete="name" maxlength="80"></label>
<label>Telefonnummer<input type="tel" name="phone" required autocomplete="tel" maxlength="40"></label>
</div>
<p role="status" id="notice">Vorschau ohne Versand. Die Fotos bleiben auf Ihrem Gerät.</p>
<div class="form-bottom"><a href="/datenschutz/">Datenschutzhinweise</a><button class="btn" type="submit">Anfrage prüfen</button></div>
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
