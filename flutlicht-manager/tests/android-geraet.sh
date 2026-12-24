#!/bin/bash
# Gerätetest der Android-App im Emulator (K46, läuft in .github/workflows/android-apk.yml, Job geraetetest). Installiert die Testfassung und startet tests/android-geraet.js.
set -euo pipefail
APK=flutlicht-manager/android/app/build/outputs/apk/debug/app-debug.apk
mkdir -p geraet
adb install -r "$APK"
adb shell settings put system screen_off_timeout 600000 || true
node flutlicht-manager/tests/android-geraet.js geraet
