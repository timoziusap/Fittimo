# Fittimo

Fittimo ist ein installierbares Trainingstagebuch und Ernährungstagebuch. Die App speichert alle persönlichen Einträge lokal im Browser und benötigt kein Konto.

Im Admin-Tab lassen sich dauerhafte To Dos anlegen. Sie erscheinen täglich auf der Startseite; erledigte Aufgaben werden ausgeblendet und sind im Tagesverlauf unter „To Do Check-up“ nachvollziehbar.

Die Ernährungsansicht zeigt neben dem bisherigen Verzehr, wie viele Kalorien und wie viel Protein bis zum jeweiligen Tagesziel noch offen sind.

## Kostenlos auf Android bereitstellen

GitHub Pages veröffentlicht die App kostenlos unter einer öffentlichen Webadresse. Der App-Quellcode ist dabei öffentlich sichtbar. Trainings- und Ernährungsdaten werden nicht hochgeladen; sie bleiben im lokalen Speicher des jeweiligen Geräts und Browsers.

1. Bei [GitHub](https://github.com/) anmelden oder kostenlos ein Konto erstellen.
2. Ein neues **öffentliches** Repository erstellen, zum Beispiel `fittimo`.
3. Die Dateien aus diesem Ordner direkt in den Stammordner des Repositorys hochladen und speichern:
   `index.html`, `app.js`, `styles.css`, `service-worker.js`, `manifest.webmanifest`, `icon.svg`, `icon-192.png` und `icon-512.png`.
4. Im Repository **Settings → Pages** öffnen. Unter **Build and deployment** als Quelle **Deploy from a branch**, als Branch **main** und als Ordner **/(root)** wählen und speichern.
5. Warten, bis GitHub Pages die Seite veröffentlicht hat. Die Adresse lautet `https://<dein-github-name>.github.io/fittimo/`.
6. Diese Adresse auf dem Android-Handy in Chrome öffnen und im Browsermenü **App installieren** oder **Zum Startbildschirm hinzufügen** auswählen.

Die App muss auf jedem Gerät einmal online geöffnet werden. Danach kann sie offline verwendet werden. Daten, die bisher unter `file://` auf dem PC gespeichert wurden, werden nicht automatisch auf das Handy übertragen.

## Lokal testen

`index.html` lässt sich direkt im Browser öffnen. Die PWA-Installation und Offline-Funktion benötigen eine sichere HTTPS-Adresse; `file://` eignet sich dafür nicht.
