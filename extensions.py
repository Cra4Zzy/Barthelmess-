purchase = """
<section class="wrap dealer">
<div>
<p class="eyebrow">ANKAUF / FEUCHTWANGEN</p>
<h1>MASCHINE<br><em>ANBIETEN.</em></h1>
<p>Sie verkaufen eine gebrauchte Maschine? Schicken Sie Michael Barthelmeß eine kurze Beschreibung mit Baujahr, Zustand, Standort und Preisvorstellung.</p>
<img src="/assets/straw.webp" alt="Strohmühle als Beispiel für den Ankauf">
<p class="subtle">Fototipp · Gesamtansicht, Typenschild und eine Nahaufnahme von Zubehör oder Gebrauchsspuren.</p>
</div>
<form id="purchase" class="dealer-panel" method="post" enctype="multipart/form-data" action="/api/ankauf">
<p class="eyebrow">01 / IHRE MASCHINE</p>
<label>Hersteller und Modell<input name="subject" required maxlength="120" placeholder="z. B. Himel Strohmühle"></label>
<label>Angaben zur Maschine<textarea name="body" required maxlength="1200" rows="4" placeholder="Baujahr, Zustand, Standort und Preisvorstellung"></textarea></label>
<label>Bis zu drei Fotos (optional)<input type="file" id="pictures" multiple accept="image/jpeg,image/png,image/webp"></label>
<p class="subtle">JPG, PNG oder WebP · je 5 MB und bis zu 24 Megapixel</p>
<div id="previews"></div>
<p class="eyebrow">02 / RÜCKFRAGEN</p>
<label>Ihr Name<input name="person" required autocomplete="name" maxlength="80"></label>
<label>Telefonnummer<input type="tel" name="phone" required autocomplete="tel" maxlength="40"></label>
<a class="text-link" href="/datenschutz/">Datenschutzhinweise ↗</a>
<p role="status" id="notice">Vorschau ohne Versand. Die Fotos bleiben auf Ihrem Gerät.</p>
<button class="btn" type="submit">Anfrage prüfen →</button>
</form></section>"""
extras = """
<section class="wrap dealer">
<div><p class="eyebrow">KAISER WEBDESIGN / OPTIONALE EXTRAS</p>
<h1>HÄNDLER<br><em>PAKET.</em></h1>
<h2>299 € statt 348 €</h2>
<p>Sie sparen 49 € bei gemeinsamer Buchung. Die folgenden Erweiterungen können Sie auch später ergänzen. Der Ankauf mit Bildupload ist bereits im Websitepreis enthalten.</p>
<p class="subtle">Die Beispiele auf dieser Seite speichern oder versenden keine Daten.</p>
<a class="text-link" href="/ankauf/">Ankauf ausprobieren ↗</a></div>
<div class="dealer-panel" id="options">
<p class="eyebrow">01 / MASCHINENVERWALTUNG · 299 €</p>
<p>Inserate selbst anlegen, Bilder und Preise ändern oder eine Maschine als verkauft markieren. Testen Sie hier Preis und Status.</p>
<label>Maschine<select id="choose"></select></label>
<label>Preis in Euro<input id="amount" type="number" min="0" max="9999999"></label>
<label>Status<select id="state"><option>Verfügbar</option><option>Reserviert</option><option>Verkauft</option></select></label>
<img id="sample" alt="Beispielmaschine" src="/assets/hero.webp"><strong id="summary" aria-live="polite"></strong>
<p class="eyebrow">02 / WHATSAPP-DIREKTANFRAGE · 49 €</p>
<p>So würde die Nachricht zur oben ausgewählten Maschine aussehen.</p><blockquote id="message"></blockquote>
<p class="eyebrow">SEPARAT / 99 € JE SPRACHE</p>
<p>Sie liefern die Übersetzungen. Wir integrieren die Sprachwahl in Ihre Website.</p>
<label>Beispiel für die Sprachwahl<select id="lang"><option>Deutsch</option><option>English</option><option>Polski</option></select></label>
<strong id="translated"></strong></div></section>"""
