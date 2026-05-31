# Bohnea Café & Rösterei ☕

> Wo jede Tasse eine Geschichte erzählt.

Ein modernes, interaktives Web-Interface für das Kaffeespezialitäten-Café und die lokale Kaffeerösterei **Bohnea** im Herzen der Erfurter Altstadt. Dieses Projekt wurde mit **React**, **Vite**, **Tailwind CSS** und dem **Google Gemini API** SDK entwickelt.

---

## 📸 Screenshot

![Bohnea Café & Rösterei Vorschau](assets/screenshot.png)

---

## ✨ Features

- 🕒 **Echtzeit-Öffnungszeiten**: Ein dynamischer Status-Badge zeigt live an, ob das Café geöffnet ist, inklusive eines Countdowns bis zur Schließzeit.
- 📋 **Interaktive Speisekarte & Bohnenshop**: Filterbare Kategorien für Kaffeespezialitäten, warme/kalte Getränke, hausgemachten Kuchen und direkt gehandelte Kaffeebohnen für zu Hause.
- 📅 **Tischreservierung**: Ein integriertes Buchungsformular zur Reservierung von Tischen.
- 🎓 **Erlebnisse & Events**: Übersicht über Kaffeeseminare, Barista-Kurse und das wöchentliche Kaffeeklatsch-Angebot.
- 💬 **Google-Bewertungen**: Anzeige von echten Gästemeinungen und Empfehlungen.
- 🤖 **Gemini AI Integration**: Unterstützung für intelligente Features und personalisierte Empfehlungen über das Google Gen AI SDK.

---

## 🛠️ Tech-Stack

- **Frontend-Framework:** [React 19](https://react.dev/) mit [TypeScript](https://www.typescriptlang.org/)
- **Build-Tool:** [Vite 6](https://vite.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animationen:** [Motion](https://motion.dev/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **KI-Integration:** [@google/genai](https://www.npmjs.com/package/@google/genai)

---

## 🚀 Lokale Installation & Ausführung

### Voraussetzungen
Stellen Sie sicher, dass Sie [Node.js](https://nodejs.org/) installiert haben.

### 1. Repository klonen
```bash
git clone https://github.com/Moatez-km/bohnea-cafe-roesterei.git
cd bohnea-cafe-roesterei
```

### 2. Abhängigkeiten installieren
```bash
npm install
```

### 3. Umgebungsvariablen einrichten
Erstellen Sie eine `.env.local` Datei im Hauptverzeichnis des Projekts und fügen Sie Ihren Gemini API-Key hinzu:
```env
GEMINI_API_KEY=Ihr_Gemini_API_Key_Hier
```

### 4. Entwicklungsserver starten
Aufgrund von Windows-Pfadkompatibilität mit Sonderzeichen im Ordnernamen ist das Startskript optimiert. Starten Sie das Projekt einfach über:
```bash
npm run dev
```
Das Projekt ist anschließend unter [http://localhost:3000/](http://localhost:3000/) erreichbar.

---

## 📄 Lizenz
Dieses Projekt ist unter der Apache-2.0 Lizenz lizenziert. Siehe `LICENSE` bzw. Lizenzhinweise in den Dateien für weitere Details.
