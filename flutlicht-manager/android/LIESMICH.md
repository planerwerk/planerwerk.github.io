# Flutlicht Manager für Android

Die App ist eine WebView mit dem Spiel aus den Ordnern darüber (`index.html`, `css`, `js`, `daten`, `schrift`, `bilder`), kopiert beim Bau (`app/build.gradle`, Aufgabe `spielKopieren`). Stand 24.12.2026, Claude.

- **Herunterladen:** https://github.com/planerwerk/planerwerk.github.io/releases/download/android/Flutlicht-Manager.apk (gebaut von `.github/workflows/android-apk.yml` bei jeder Änderung am Spiel auf `claude/eager-tesla-glelt2`).
- **Speichern:** wie in der Windows-App als Datei im Ordner der App (`window.flutlichtApp.lesen/schreiben`, mit Sicherungskopie `.vorher`), ohne die Grenze des Browser-Speichers. „Exportieren“ legt die Datei in `Downloads/Flutlicht Manager`.
- **Zurück-Taste:** schließt ein offenes Fenster oder geht zurück ins Büro, sonst wandert die App in den Hintergrund.
- **Signatur:** Testschlüssel `flutlicht-test.keystore` (Passwort offen in `app/build.gradle`), damit jede neue APK über die alte installiert werden kann. Nur für Testfassungen zum Seitenladen, nicht für einen Store.
- **Selbst bauen:** Android-SDK und JDK 17, dann `./gradlew assembleRelease`. Die APK liegt in `app/build/outputs/apk/release/`.
