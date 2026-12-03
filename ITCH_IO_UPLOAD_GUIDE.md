# 🚀 GründerWerk auf itch.io veröffentlichen (5-Minuten-Anleitung)

Alles im Projekt ist fertig vorbereitet, damit du **GründerWerk** sofort auf **itch.io** hochladen und damit Geld verdienen kannst!

---

## Schritt 1: Upload-Pakete erzeugen (bereits erledigt / jederzeit wiederholbar)
Führe bei jedem neuen Update einfach aus:
```bash
npm run build:itch
```
Dadurch entstehen im Ordner `dist/` zwei fertige ZIP-Dateien:
1. **`dist/gruenderwerk-itch-html5.zip`** → **Das Browser-Spiel für itch.io** (`index.html` liegt direkt im Root!)
2. **`dist/gruenderwerk-desktop-all-os.zip`** → **Optionaler Offline-Download** für Windows, macOS & Linux (inkl. Auto-Installer für Node.js & Git!)

---

## Schritt 2: Projekt auf itch.io anlegen (https://itch.io/game/new)
Stelle genau diese Optionen ein:
- **Title:** `GründerWerk — Startup, Immobilien & Lebens-Simulation`
- **Classification:** `Games`
- **Kind of project:** **`HTML`** *(wichtig, damit es direkt im Browser läuft!)*
- **Pricing:**
  - *Empfohlen zum Start:* **`$0 or donate`** (Pay what you want, z. B. Vorschlag `$4.99`) — bringt maximale Reichweite, Kommentare & erste Einnahmen!
  - *Oder direkt kostenpflichtig:* **`Paid`** (z. B. `$4.99` oder `$6.99`)
- **Uploads:**
  1. Lade **`dist/gruenderwerk-itch-html5.zip`** hoch und setze den Haken bei:
     - ✅ **`This file will be played in the browser`**
  2. *(Optional)* Lade **`dist/gruenderwerk-desktop-all-os.zip`** hoch und aktiviere:
     - ✅ Windows · ✅ macOS · ✅ Linux
- **Embed options:**
  - **Viewport dimensions:** `1280` × `800` px
  - ✅ **`Fullscreen button`** aktivieren
  - ✅ **`Mobile friendly`** aktivieren
  - ✅ **`Automatically start on page load`** (optional)
- **Genre:** `Simulation`
- **Tags:** `tycoon`, `business`, `life-simulation`, `management`, `german`, `strategy`, `real-estate`, `startup`
- **Community:** ✅ **`Comments`** aktivieren (Spieler können ihre kopierten Feedback- & Erweiterungs-Vorschläge aus dem Spiel direkt dort posten!)

---

## Schritt 3: Fertige Shop-Beschreibung zum Kopieren (Deutsch & Englisch)

### 🇩🇪 Deutsche Beschreibung
> **🏛️ GründerWerk — Vom 14-jährigen Schüler oder Startkapital zum weltweiten Multi-Billiarden-Imperium!**
>
> Gründe dein eigenes Unternehmen in **25 realistischen Branchen** (von Frisör-Salon, Autohandel, Taxi & Landwirtschaft über Immobilien-Bestand & 5-Phasen-Bauträger bis zu KI, Raumfahrt & Gigafabriken) — wahlweise direkt in Vollzeit oder ab **14 Jahren** im kompletten Lebensweg!
>
> **✨ Highlights:**
> - 🏢 **25 Branchen & 13 deutsche Gesellschaftsformen** (Einzelunternehmen, UG, GmbH, vvGmbH, Holding, AG, SE u. v. m.) — inkl. situativer Empfehlung durch **Assistentin Nora**
> - 🗺️ **Weltweite Immobilien-Weltkarte** (11 Länder, 28 Städte): kaufen, sanieren, vermieten, neu bauen, verkaufen oder in Firmen übertragen
> - 🤝 **M&A, Fusionen & Börsengang** sowie **realistischer Arbeitsmarkt** (Initiativbewerbungen, teure Zeitarbeit, dynamische Kundenzufriedenheit)
> - 🎓 **Meisterpflicht, Studienpflicht, Umschulungen & Fortbildungen**
> - ❤️ **Tiefes Privatleben & Generationen-Dynastie:** Partner:in, Familie, Familienrat beim Auswandern (inkl. Wegzugsbesteuerung), alternder Avatar, als eigenes Kind weiterspielen (Erbe erst nach Tod beider Eltern!)
> - 🏆 **Globale Bestenliste & Jahres-Vorspulen (1J / 2J / 5J / 10J)**
>
> 💬 **Deine Ideen sind gefragt!** Nutze den **💬 Feedback-Button** direkt im Spiel oder die Kommentare unten für Anregungen & Erweiterungs-Vorschläge!

### 🇬🇧 Short English Tagline
> *Build a business, real estate & multi-generation family empire across 25 industries — featuring realistic German corporate & tax law, global real estate, M&A, emigration with family council, and a full life path from age 14! (Language: German)*

---

## Schritt 4: Letzter Handgriff vor dem Verkauf
- Stelle dein GitHub-Repository (`nicolasb-wq/Gr-nderwerk`) unter **GitHub → Settings → Danger Zone → Change repository visibility** auf **Private**, sobald du das Spiel kommerziell verkaufst.
- **Cover-Bild für itch.io (630×500 px):** Du kannst direkt einen Screenshot vom GründerWerk-Startbildschirm oder der Weltkarte machen und als Cover + 3–4 Screenshots hochladen.
