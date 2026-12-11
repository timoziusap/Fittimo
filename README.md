# Fittimo

Fittimo ist ein privates, installierbares Trainings- und Ernährungstagebuch für den Ersteller und seine Freunde. Es ist für diesen persönlichen Nutzerkreis gedacht, nicht als öffentliches Angebot oder allgemein nutzbarer Fitnessdienst. Die Anwendung enthält keinen öffentlichen Registrierungsbereich.

## Funktionsumfang

- Trainings mit Übungen, Sätzen, Wiederholungen und Gewichten dokumentieren
- Eigene Trainingstage aus Muskelgruppen zusammenstellen und Trainings als Aufwärmtraining markieren
- Trainingsverlauf und persönliche Fortschritte ansehen
- Ernährung mit Kalorien- und Proteinwerten sowie individuellen Tageszielen erfassen und den Durchschnitt der letzten sieben abgeschlossenen Tage ansehen
- Ein vergessenes Passwort über einen persönlichen E-Mail-Link zurücksetzen
- Persönliche To-do-Listen und Maschinenprofile mit Muskelgruppe und optionalen Sitzeinstellungen verwalten
- Maschinenlisten einschließlich optionaler Bilder zwischen den beiden Konten als Datei austauschen
- Oberfläche und App-Branding passend zum jeweiligen Konto anzeigen

## Daten und Technik

Die App ist eine browserbasierte Progressive Web App (PWA). Supabase stellt Anmeldung und Cloud-Datenbank bereit. Trainings-, Ernährungs-, Ziel-, Maschinen- und To-do-Daten werden pro Konto getrennt in der Cloud gespeichert; der Datenbankzugriff ist durch Row Level Security eingeschränkt. Es gibt keine lokale Offline-Synchronisierung, daher benötigt die Arbeit mit persönlichen Daten eine Internetverbindung.

Im Browser bleiben die Anmeldesitzung und wenige Oberflächen-Einstellungen gespeichert. Maschinenlisten können kontoübergreifend exportiert und importiert werden; andere persönliche Daten werden nicht zwischen Konten geteilt.
