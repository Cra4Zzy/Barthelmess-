"""Angebote von Barthelmess Maschinenhandel.
Quelle: seine Inserate auf Kleinanzeigen. Vor jeder Veröffentlichung abgleichen.
Neue Maschine: Zeile kopieren, anpassen, danach python3 build.py ausführen.
Reihenfolge: Gruppe, Name, Kurzbeschreibung, Preis, Adresse des Inserats"""
STAND = '30.12.2026'
_ = 'https://www.kleinanzeigen.de/s-anzeige/'
A = [
 ('Strohmühlen','Himel, Vorführmaschine','Etwa 15 Minuten gelaufen, neues Sieb 30 mm','6.250 € netto',_+'himel-strohmuehle-neuwertig-strohhaecksler-einstreugeraet/3577627185-276-9140'),
 ('Strohmühlen','Himel, sehr guter Zustand','Gebraucht','5.990 €',_+'himel-strohmuehle-top-zustand-strohhaecksler-strohhexe/3592300857-276-9140'),
 ('Strohmühlen','Himel mit Gelenkwelle','Gebraucht, Messer und Gelenkwelle neuwertig, Sieb 20 mm','3.200 €',_+'himel-strohmuehle-3-stueck-strohhaecksler-einstreugeraet/3496023039-276-9140'),
 ('Strohmühlen','Daltec, 11 kW','Gebraucht, baugleich mit Hirlinger','2.550 € VB',_+'strohmuehle-daltec-einstreugeraet-strohhexe/3392003553-276-9140'),
 ('Strohmühlen','Hirlinger SHE 15, 11 kW','Gebraucht, zwei Stück, Preis pro Stück','1.890 € VB',_+'strohmuehle-hirlinger-she-15-11kw-einstreugeraet-strohhexe/3492570185-276-9140'),
 ('Strohmühlen','Hirlinger SHZ für Traktor','Gebraucht, Antrieb über die Zapfwelle','1.790 € VB',_+'strohmuehle-hirlinger-shz-fuer-traktor-einstreugeraet-strohhexe/3595548388-276-9140'),
 ('Strohmühlen','Hirlinger SHE und SHZ, neu','Mit Elektromotor oder für die Zapfwelle','Auf Anfrage',_+'hirlinger-strohmuehle-strohhexe-neu-elektrisch-oder-traktorantrieb/3493614168-276-9140'),
 ('Strohmühlen','Himel, neu','Elektrisch oder mit Gelenkwelle','Auf Anfrage',_+'himel-strohmuehle-neu-elektrisch-oder-mit-gelenkwelle/3490672515-276-9140'),
 ('Strohmühlen','Vakuumat, 11 kW','Gebraucht, noch ein Stück','1.823 € VB',_+'strohmuehle-vakuumat-3-stueck-einstreugeraet-strohhexe/3053419507-276-9140'),
 ('Strohmühlen','Vakuumat, 7,5 kW','Gebraucht','1.700 €',_+'strohmuehle-vakuumat-7-5kw-einstreugeraet-strohhexe/3564455335-276-9140'),
 ('Strohmühlen','Kverneland Taarup 807','Gebraucht, mit Auswurf, Verkauf im Kundenauftrag','7.600 € VB',_+'strohmuehle-strohhaecksler-kverneland-taarup-807-einstreugeraet/3041968872-276-9140'),
 ('Strohmühlen','Kverneland Taarup 807 mit Messerring','Mit Gelenkwelle und Rohrbogen','6.800 € VB',_+'strohmuehle-strohhaecksler-kverneland-taarup-807-einstreugeraet/3587821339-276-9140'),
 ('Strohmühlen','Siebe für Himel','Neu, 7 bis 90 mm, 20 mm auf Lager','Auf Anfrage',_+'sieb-fuer-himel-strohmuehle-neu-20mm-viele-varianten-moeglich/3490666429-276-9140'),
 ('Gebläse','Tornado Saug-Druckgebläse','Für Körner und Getreide','3.450 € netto',_+'saugdruckgeblaese-tornado-koernergeblaese/3587814691-276-9140'),
 ('Gebläse','Kongskilde Körnergebläse, 7,5 kW','Gebraucht, mit Zellradschleuse, zwei Stück','1.800 €',_+'kongskild-koernergeblaese-7-5-kw-mit-zellradschleuse-beispielfotos/3305535418-276-9140'),
 ('Gebläse','Belüftungsgebläse, 3 kW','Neu, steckerfertig, mit Schlauch, zwei Stück','1.199 € netto',_+'belueftungsgeblaese-3kw-neu-getreidebelueftung-getreidesilo-getreide/3482515804-276-9140'),
 ('Gebläse','Kongskilde Überladearm','Gebraucht, zum Verladen auf den LKW','350 €',_+'ueberladearm-saugdruckgeblaese-zubehoer-kongskilde-koernergeblaese/3313991366-276-9140'),
 ('Gebläse','Saugrüssel und Saugschlauch','Neu, 2,5 m, mehrere Stück','Auf Anfrage',_+'saugruessel-saugschlauch-fuer-saugdruckgeblaese-koernergeblaese-neu/3490777708-276-9140'),
 ('Hof und Stall','Deutz-Fahr Agrotron 165.7','Gebraucht, etwa 7.500 Betriebsstunden, Fronthydraulik','Auf Anfrage',_+'deutz-fahr-agrotron-165-7-traktor-schlepper/3521504237-276-9140'),
 ('Hof und Stall','Güllefass, 8.500 Liter','Gebraucht, Bomech Schleppschuhverteiler 8,7 m','Auf Anfrage',_+'guellefass-8500-liter-vakuumfass-schleppschuh-8-7-meter/3484804373-276-9140'),
 ('Hof und Stall','Yale Elektro-Gabelstapler ERP25','Gebraucht, 2,5 t, Baujahr 2007','3.750 € VB',_+'yale-erp25-elektro-gabelstapler-2-5-to-gebraucht-triplex/3587046922-276-9140'),
 ('Hof und Stall','Förster Tränkeautomat','Für Kälber, zwei Stationen, mit Reinigung','2.850 € netto',_+'traenkeautomat-foerster-kaelber-traenke-2-stationen-gea/3595512885-276-9140'),
 ('Hof und Stall','Schmidt Schneeschild','Mit Kommunalplatte, sofort einsatzbereit','2.799 €',_+'schneeschild-schneepflug-winterdienst-streufahrzeug-schmidt/3581606248-276-9140'),
 ('Hof und Stall','Silobehälter, 375 Liter','Gebraucht, mit Kranhaken und Plattenschieber','398 €',_+'silobehaelter-saatgut-silo-kraftfuttersilo-lagersilo-lagertank/3454729899-276-9140'),
 ('Hof und Stall','Silobehälter, 1.000 Liter','Gebraucht, vier Stück, Preis pro Stück','380 €',_+'silobehaelter-silo-fluessigkeitstank-lagersilo-lagertank/3454613441-276-9140'),
]
