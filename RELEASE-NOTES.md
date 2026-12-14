# Gangsheet Builder v2.66.6 · 14-12-2026

Te uploaden: app.js, index.html

## Gedraaide logo's met kleurverloop niet meer vervormd in de export
- Bij een logo met kleurverloop (EPS, AI of PDF) en wit rond het artboard werd een gedraaide kopie vervormd geëxporteerd: het hele artboard, inclusief het wit, werd in de tegel geperst. Een logo van 42 × 90 mm kwam er als ongeveer 18 × 68 mm uit, platgedrukt.
- Het gold voor de drukproef én de print-ready PDF. Op A3/A4/A5 zag je het het vaakst, omdat opvullen daar logo's kantelt om er meer op het vel te krijgen. Op een DTF-rol blijven ze meestal recht staan.
- Gedraaide tegels worden nu net als rechte tegels bijgesneden tot het logo zelf.
- Nieuwe test: gedraaid logo met kleurverloop en wit rond het artboard moet op de juiste maat in de export komen.

# Gangsheet Builder v2.66.5 · 27-11-2026

Te uploaden: app.js, index.html

## Uploads komen weer 1-op-1 op het vel
- PDF/AI, SVG/EPS en PNG/JPG met DPI-info worden niet meer verkleind naar 90% van de velbreedte. Een A3-PDF op een A3-vel was 267,3 × 378 mm, en is nu 297 × 420 mm.
- Alleen als een bestand echt groter is dan het vel, wordt het verkleind, en dan precies tot het past. Je krijgt daar een melding van met het percentage. Bij een DTF-rol telt alleen de breedte, want de rol groeit in de lengte mee.
- Afrondingsverschillen van een paar duizendste mm (een A3-artboard uit Illustrator is 297,0007 mm breed) zetten we stil op de velmaat, anders paste een vel-vullend bestand net niet.
- Nieuwe test: A3-PDF op A3-vel moet 297 × 420 mm blijven.

# Gangsheet Builder v2.66.4 · 26-11-2026

Te uploaden: app.js, index.html

## Snellere undo bij grote vellen
- Undo-stappen bewaren de beelddata van PNG/JPG-logo's nog maar één keer, in plaats van één keer per kopie. Bij 100 kopieën van een PNG van 3,6 MB: undo-stap van 358 MB naar 0,1 MB, geheugen van ongeveer 1 GB naar ongeveer 22 MB, geen hapering meer bij het begin van slepen. Vanaf ongeveer 150 kopieën crashte de undo eerder ("Invalid string length").
- Eén klik op Ongedaan maken is nu genoeg. Voorheen moest je na veel acties (aantal wijzigen, verwijderen, opvullen) twee keer klikken voordat er iets gebeurde.

# Gangsheet Builder v2.65.0 · 23-11-2026

Te uploaden: app.js, index.html, logo-editor.js

## Logo bewerken > Kleur: nieuwe opzet (A — eerst kiezen wat je wilt doen)
Het paneel opent met drie keuzekaarten; daarna zie je alleen de knoppen van die taak, met "← Andere keuze" om terug te gaan:
1. **Hele logo zwart of wit** — Maak zwart / Maak wit.
2. **Een kleur vervangen** — 1. Welke kleur? (kleuren uit het logo of pipet) · 2. Wordt (kleur, RGB/CMYK) · Vervang kleur.
3. **Losse delen kleuren** (alleen bij vectorlogo's) — delen aanklikken in het voorbeeld (Shift = meer), kleur kiezen uit "Uit dit logo", "Standaard" of "Eigen kleur": de kleur komt direct op de selectie. Kleinere delen / Alles selecteren / Ongedaan / Opnieuw / Herstel alles.

- De schakelaar "Hele logo | Losse delen" uit v2.64 is vervallen.
- Een gekozen maar nog niet bevestigde kleurvervanging vervalt als je een andere keuze maakt (wordt dus niet per ongeluk bij Toepassen meegenomen).
- Terug vanuit "Losse delen" met niet-toegepaste kleuren kan niet: eerst Toepassen of Herstel alles.
- Alle nieuwe teksten ook in het Engels.
