// Brücke zwischen Spiel und Dateien (Desktop-App): nur Lesen und Schreiben benannter Spielstände, kein sonstiger Zugriff auf den Rechner.
// Synchron, damit save() im Spiel so bleibt, wie es ist (js/hilfen.js: speicherLesen, speicherSchreiben).
// Dazu der Seitenzoom für die Einstellung „Größe“ am Zahnrad (30.11., Prüfung HJ10): wie Strg und Plus, damit auch die Umbrüche für schmale Fenster mitgehen.
const {contextBridge,ipcRenderer,webFrame}=require('electron');
contextBridge.exposeInMainWorld('flutlichtApp',{
  lesen:k=>ipcRenderer.sendSync('speicher-lesen',k),
  schreiben:(k,v)=>ipcRenderer.sendSync('speicher-schreiben',k,v),
  ort:()=>ipcRenderer.sendSync('speicher-ort'),
  zoom:f=>{const z=Number(f);if(z>=0.5&&z<=2)webFrame.setZoomFactor(z);},
  zoomJetzt:()=>webFrame.getZoomFactor() /* wirklich gesetzter Zoom, auch nach Strg+Plus (Prüfung IY1) */
});
