# Fittimo

Fittimo ist ein installierbares Trainings- und Ernährungstagebuch. Für die Anmeldung und Cloud-Speicherung wird Supabase verwendet. Trainings, Ernährung, Tagesziele, To Dos und Maschinenlisten werden getrennt pro Konto gespeichert. Die Datenbank schützt die Einträge mit Row Level Security (RLS).

Die Anmeldung bleibt auf dem jeweiligen Browser gespeichert. Man muss sich dort normalerweise nur einmal anmelden. Bei einem neuen Gerät oder gelöschten Browserdaten ist eine erneute Anmeldung nötig.

## Supabase einrichten

1. Ein Supabase-Projekt erstellen und **Enable Data API** aktivieren. Für neue Tabellen **Enable RLS on new tables automatically** einschalten. Die automatische API-Freigabe für neue Tabellen kann ausgeschaltet bleiben.
2. In **Project Settings → API Keys** die Projekt-URL und den Publishable Key in `supabase-config.js` eintragen. Der Publishable Key ist für die Browser-App vorgesehen. **Niemals** einen Secret- oder `service_role`-Key in die App-Dateien eintragen.
3. Die Datei `supabase-setup.sql` im Supabase **SQL Editor** öffnen und einmal ausführen. Sie erstellt die Tabelle, RLS-Regeln und eine atomare Speicherfunktion, sodass jeder angemeldete Nutzer nur seine eigenen Daten lesen und ändern darf.
4. Unter **Authentication → Settings** die öffentliche Registrierung ausschalten. Unter **Authentication → Users** die beiden Nutzerkonten anlegen. In den User-Metadaten `{"display_name":"Timo"}` für dein Konto und `{"display_name":"Leon"}` für das deines Kollegen hinterlegen. Fittimo enthält absichtlich keine öffentliche Registrierungsfunktion.
5. Die aktuellen App-Dateien auf der Hosting-Seite veröffentlichen. Die `supabase-config.js` muss mit veröffentlicht werden; sie enthält nur öffentliche Verbindungsdaten, keine geheimen Schlüssel.

Die Free-Version von Supabase hat Nutzungslimits und kann Projekte bei längerer Inaktivität pausieren. Siehe die [Supabase-Preise](https://supabase.com/pricing).

## App auf GitHub Pages veröffentlichen

GitHub Pages kann die App kostenlos unter einer öffentlichen Webadresse bereitstellen. Der Quellcode ist öffentlich sichtbar; private Daten liegen ausschließlich in Supabase und werden durch RLS-Regeln getrennt.

1. Ein GitHub-Repository für die App anlegen.
2. Die Dateien aus diesem Ordner in den Stammordner des Repositorys hochladen: `index.html`, `app.js`, `styles.css`, `service-worker.js`, `manifest.webmanifest`, `manifest-leon.webmanifest`, `supabase-config.js`, `icon.svg`, `icon-leon.svg`, `icon-192.png`, `icon-512.png`, `icon-leon-192.png` und `icon-leon-512.png`.
3. Im Repository **Settings → Pages** öffnen. Unter **Build and deployment** als Quelle **Deploy from a branch**, als Branch **main** und als Ordner **/(root)** wählen und speichern.
4. Die veröffentlichte HTTPS-Adresse auf jedem Gerät öffnen. Die PWA kann installiert werden.

## Datenübernahme und Maschinenlisten

Beim ersten Anmelden auf einem Browser werden dort vorhandene lokale Fittimo-Daten in das Konto übernommen, wenn dieses Konto noch keine Cloud-Daten enthält. Die lokale Kopie wird erst nach erfolgreicher Übertragung entfernt. Wenn im Konto bereits Daten vorhanden sind, fragt Fittimo vor einem Ersetzen nach. Lokale Daten, die zu einem anderen Konto gehören, werden nicht automatisch übernommen. Daten aus `file://` sind für die veröffentlichte HTTPS-App nicht automatisch verfügbar; sie müssen in dem Browser vorhanden sein, in dem die App bisher gehostet geöffnet wurde.

Im Admin-Tab lassen sich Maschinen samt optionalen Bildern als JSON-Datei exportieren und in einem anderen Konto importieren. Ein Import verändert keine Trainings- oder Ernährungsdaten. Bei Maschinen mit derselben ID fragt die App vor dem Ersetzen nach.

Nach der Anmeldung heißen Oberfläche, Browser-Tab und PWA je nach Konto **Fittimo** oder **Fitleon**. Für den personalisierten Android-Namen und das Icon nach dem ersten Login die Seite einmal neu laden und die PWA anschließend installieren. Eine bereits installierte PWA muss gegebenenfalls entfernt und erneut installiert werden.

Die App-Oberfläche wird durch den Service Worker zwischengespeichert. **Trainings- und Ernährungsdaten benötigen eine Internetverbindung** und werden nicht offline synchronisiert. Nach dem ersten Laden werden bei Änderungen nur die betroffenen Einträge übertragen; es gibt keine laufenden Hintergrundabfragen.
