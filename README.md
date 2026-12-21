# 🚁 ThurSky – Drohnenaufnahmen aus dem Thurgau

Willkommen bei **ThurSky**!

ThurSky ist eine moderne Website für professionelle Drohnenaufnahmen im Thurgau. Kunden können Leistungen anfragen, den Status ihrer Bestellung verfolgen und ihre fertigen Bilder oder Videos sicher herunterladen. Administratoren verwalten Bestellungen, Kunden und Inhalte bequem über ein eigenes Backend.

---

# ✨ Funktionen

## 🌐 Öffentliche Website

- Modernes responsives Design
- Optimiert für Desktop, Tablet und Smartphone
- Burger-Menü auf allen Geräten
- Hero-Bereich
- Leistungsübersicht
- Galerie
- News-System
- Preisübersicht
- Kontaktseite
- Kundenkonto
- Suchmaschinenoptimierung (SEO)

---

## 👤 Kundenkonto

Nach der Anmeldung können Kunden:

- Bestellungen ansehen
- aktuellen Bearbeitungsstatus verfolgen
- Nachrichten vom Administrator lesen
- fertige Dateien herunterladen

---

## 🔒 Admin-Backend

Administratoren können:

- Bestellungen verwalten
- Status ändern
- Nachrichten an Kunden senden
- Dateien hochladen
- mehrere Dateien gleichzeitig hochladen
- Kunden verwalten
- neue Bestellungen erstellen
- Decap CMS öffnen

---

## 📰 Decap CMS

Inhalte können ohne Programmierkenntnisse bearbeitet werden.

Unter anderem:

- News
- Galerie
- Texte
- Bilder

---

# ⚙️ Verwendete Technologien

- HTML5
- CSS3
- JavaScript (Vanilla)
- Netlify
- Netlify Identity
- Netlify Functions
- Supabase
- Supabase Storage
- Decap CMS

---

# 📂 Projektstruktur

```
/
│
├── assets/
│   ├── css/
│   ├── js/
│   ├── images/
│   └── data/
│
├── backend/
├── konto/
├── galerie/
├── leistungen/
├── news/
├── preise/
├── bestellen/
├── kontakt/
├── ueber-mich/
│
├── netlify/
│   └── functions/
│
├── admin/
├── content/
├── robots.txt
├── sitemap.xml
├── favicon.ico
└── index.html
```

---

# ☁️ Deployment

## Winterdesign

Von Dezember bis Ende Februar aktiviert `assets/js/site.js` auf den öffentlichen Seiten automatisch das Winterdesign in `assets/css/style.css`: Eisfarben, fallende Schneeflocken im Hero-Bereich, dicke Schneehauben auf Buttons und Karten im Inhaltsbereich sowie verschneite Tannen am Footer. Kopfleiste und Hero haben keine zusätzlichen Schneeverzierungen. Ab März gilt wieder das normale Design. Das Hero-Bild bleibt unter `/assets/images/hero.jpg` austauschbar.

Der Schalter „Schnee an/aus“ speichert die Auswahl nur lokal im Browser. Auf kleinen Bildschirmen werden weniger Flocken angezeigt; bei reduzierter Bewegung wird kein Schneefall gestartet. Bei aktiviertem Datensparmodus startet er ausgeschaltet. In ausgeblendeten Tabs pausiert die Animation. Admin-Backend und CMS erhalten keine Wintereffekte.

Die Website wird vollständig über **Netlify** bereitgestellt.

Verwendete Dienste:

- Netlify Hosting
- Netlify Functions
- Netlify Identity

Als Datenbank dient:

- Supabase PostgreSQL

Dateien werden gespeichert in:

- Supabase Storage

---

# 🔐 Sicherheit

- geschützte API-Endpunkte
- JWT-Authentifizierung
- private Dateispeicherung
- Admin-Rollen
- Kunden können ausschließlich ihre eigenen Dateien herunterladen
- sichere Uploads über signierte URLs

---

# 🔍 SEO

Die Website ist für Suchmaschinen optimiert.

Unter anderem:

- individuelle Seitentitel
- Meta-Beschreibungen
- robots.txt
- sitemap.xml
- Canonical URLs
- saubere URL-Struktur
- mobilfreundliches Design

---

# 📸 Leistungen

- Luftbilder
- Luftvideos
- Immobilien
- Dächer
- Solaranlagen
- Landwirtschaft
- Baustellen
- Individuelle Projekte

---

# 🚀 Zukünftige Erweiterungen

- automatische E-Mail-Benachrichtigungen
- Kalenderbuchung
- Rechnungsverwaltung
- Mehrsprachigkeit
- Online-Bezahlung
- Kundenbewertungen

---

# 👨‍💻 Entwicklung

Dieses Projekt wurde individuell für ThurSky entwickelt und kontinuierlich erweitert.

---

# 📄 Lizenz

Dieses Projekt ist ausschließlich für ThurSky bestimmt.

Eine Weitergabe oder kommerzielle Nutzung ohne Zustimmung des Eigentümers ist nicht gestattet.

---

# 📞 Kontakt

**ThurSky**

🌍 https://dronenshots-kemmental.ch

📷 Instagram  
https://instagram.com/ThurSky.ch

---

© 2026 ThurSky – Alle Rechte vorbehalten.

